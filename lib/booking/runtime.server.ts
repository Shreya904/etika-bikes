import "server-only";

import { createHmac, createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { Collection, type Db } from "mongodb";
import type { Locale } from "@/i18n";
import { getSiteTours } from "@/lib/tours-source.server";
import type { TourDetail } from "@/lib/tours";
import { getBookingDb } from "./database.server";
import { getServerCmsBaseUrl } from "@/lib/cms/config.server";
import { isBookingInfrastructureConfigured, isSiteBookingEnabled } from "./config.server";
import { computeQuote } from "./core/pricing";
import { parseBookingRequest } from "./core/validation";
import { todayInBarcelona } from "./core/schedule";
import type { BookingRequestInput } from "./core/validation";
import type { PublicBooking } from "./types";
import { renderEmailLayout, type EmailDetailRow } from "@/lib/emailLayout";

type BookingRecord = {
  reference: string;
  statusTokenHash: string;
  idempotencyKey: string;
  request: BookingRequestInput;
  tourTitle: string;
  tourDuration: string;
  tourDescription: string;
  bookingStatus: string;
  paymentStatus: string;
  paymentMode: "stripe";
  pricing: PublicBooking["pricing"];
  stripeSessionId?: string;
  checkoutUrl?: string;
  stripePaymentIntentId?: string;
  confirmedDate: string | null;
  confirmedStartTime: string | null;
  confirmedEndTime: string | null;
  refundedAmount: number;
  createdAt: Date;
  updatedAt: Date;
  customerEmailSentAt?: Date;
  ownerEmailSentAt?: Date;
  cmsBookingSubmittedAt?: Date;
  cmsBookingId?: string;
};

type StripeEventRecord = { _id: string; status: "processing" | "done" | "failed"; lockUntil: Date; updatedAt: Date };

const globalBookingIndexes = globalThis as typeof globalThis & { etikaBookingIndexes?: Promise<void> };
let database: Promise<Db> | undefined;
const getDb = () => (database ??= getBookingDb());

async function collection<T extends object>(name: string): Promise<Collection<T>> {
  const db = await getDb();
  if (!globalBookingIndexes.etikaBookingIndexes) {
    globalBookingIndexes.etikaBookingIndexes = Promise.all([
      db.collection<BookingRecord>("bookings").createIndex({ reference: 1 }, { unique: true }),
      db.collection<BookingRecord>("bookings").createIndex({ idempotencyKey: 1 }, { unique: true }),
      db.collection<BookingRecord>("bookings").createIndex({ stripeSessionId: 1 }, { unique: true, sparse: true }),
      db.collection<StripeEventRecord>("bookingWebhookEvents").createIndex({ status: 1, lockUntil: 1 }),
    ]).then(() => undefined);
  }
  await globalBookingIndexes.etikaBookingIndexes;
  return db.collection<T>(name);
}

function priceFromText(text: string | undefined): number | null {
  const match = text?.match(/[0-9]+(?:[.,][0-9]{1,2})?/);
  if (!match) return null;
  const amount = Number(match[0].replace(",", "."));
  return Number.isFinite(amount) && amount > 0 ? amount : null;
}

function tourPricing(tour: TourDetail) {
  const source = tour.bookingPricing;
  const adultPrice = source?.adultPrice ?? priceFromText(tour.price);
  if (adultPrice === null) return null;
  return {
    adultPrice,
    minorPrice: source?.minorPrice ?? null,
    soloSupplement: source?.soloSupplement ?? 20,
    currency: source?.currency || "EUR",
    minParticipants: source?.minParticipants ?? 1,
    maxParticipants: source?.maxParticipants ?? 50,
    bookingEnabled: true,
  };
}

function publicBooking(record: BookingRecord): PublicBooking {
  return {
    reference: record.reference,
    tourId: record.request.tourId,
    tourTitle: record.tourTitle,
    locale: record.request.locale,
    adults: record.request.adults,
    minors: record.request.minors,
    requestedDate: record.request.requestedDate,
    requestedTime: record.request.requestedTime,
    confirmedDate: record.confirmedDate,
    confirmedStartTime: record.confirmedStartTime,
    confirmedEndTime: record.confirmedEndTime,
    bookingStatus: record.bookingStatus,
    paymentStatus: record.paymentStatus,
    pricing: record.pricing,
    refundedAmount: record.refundedAmount,
    paymentMode: record.paymentMode,
    canRetryPayment: ["unpaid", "payment_failed", "expired"].includes(record.paymentStatus),
  };
}

const hash = (value: string) => createHash("sha256").update(value).digest("hex");
function statusToken(idempotencyKey: string) {
  return createHmac("sha256", process.env["STRIPE_SECRET_KEY"]!).update(`booking-status:${idempotencyKey}`).digest("hex");
}

function secureEqual(left: string, right: string) {
  const a = Buffer.from(left);
  const b = Buffer.from(right);
  return a.length === b.length && timingSafeEqual(a, b);
}

function bookingUrl(record: BookingRecord, token: string) {
  const base = (process.env["NEXT_PUBLIC_APP_URL"] || "http://localhost:3000").replace(/\/$/, "");
  return `${base}/${record.request.locale}/booking/status/${encodeURIComponent(record.reference)}?t=${encodeURIComponent(token)}`;
}

async function createStripeSession(record: BookingRecord, token: string, attempt: number) {
  const secret = process.env["STRIPE_SECRET_KEY"]?.trim();
  if (!secret) throw new Error("Stripe is not configured");
  const params = new URLSearchParams({
    mode: "payment",
    customer_email: record.request.email,
    success_url: `${bookingUrl(record, token)}&from=checkout`,
    cancel_url: `${bookingUrl(record, token)}&from=cancelled`,
    "metadata[bookingReference]": record.reference,
    "payment_intent_data[metadata][bookingReference]": record.reference,
    "line_items[0][price_data][currency]": record.pricing.currency.toLowerCase(),
    "line_items[0][price_data][unit_amount]": String(Math.round(record.pricing.adultUnitPrice * 100)),
    "line_items[0][price_data][product_data][name]": record.tourTitle,
    "line_items[0][quantity]": String(record.request.adults),
  });
  let line = 1;
  if (record.request.minors > 0) {
    params.set(`line_items[${line}][price_data][currency]`, record.pricing.currency.toLowerCase());
    params.set(`line_items[${line}][price_data][unit_amount]`, String(Math.round(record.pricing.minorUnitPrice * 100)));
    params.set(`line_items[${line}][price_data][product_data][name]`, `${record.tourTitle} — minors`);
    params.set(`line_items[${line}][quantity]`, String(record.request.minors));
    line += 1;
  }
  if (record.pricing.supplement > 0) {
    params.set(`line_items[${line}][price_data][currency]`, record.pricing.currency.toLowerCase());
    params.set(`line_items[${line}][price_data][unit_amount]`, String(Math.round(record.pricing.supplement * 100)));
    params.set(`line_items[${line}][price_data][product_data][name]`, "Single participant supplement");
    params.set(`line_items[${line}][quantity]`, "1");
  }
  const response = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${secret}`,
      "Content-Type": "application/x-www-form-urlencoded",
      "Idempotency-Key": `booking-${record.reference}-${attempt}`,
    },
    body: params,
    cache: "no-store",
  });
  const result = await response.json() as { id?: string; url?: string; error?: { message?: string } };
  if (!response.ok || !result.id || !result.url) throw new Error(result.error?.message || "Stripe checkout could not be created");
  return { id: result.id, url: result.url };
}

async function sendResendEmail(to: string, subject: string, text: string, html: string, idempotencyKey: string) {
  const apiKey = process.env["RESEND_API_KEY"]?.trim();
  const from = process.env["RESEND_FROM_EMAIL"]?.trim();
  if (!apiKey || !from) throw new Error("Email delivery is not configured");
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json", "Idempotency-Key": idempotencyKey },
    body: JSON.stringify({ from, to: [to], subject, text, html }),
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`Email delivery failed with status ${response.status}`);
}

function confirmationCopy(record: BookingRecord) {
  const dateTime = `${record.request.requestedDate} at ${record.request.requestedTime} (Barcelona time)`;
  const amount = new Intl.NumberFormat(record.request.locale === "ca" ? "ca-ES" : record.request.locale === "es" ? "es-ES" : "en-IE", {
    style: "currency", currency: record.pricing.currency,
  }).format(record.pricing.total);
  if (record.request.locale === "es") {
    return { subject: `Reserva confirmada: ${record.tourTitle}`, body: `Tu pago está confirmado y tu reserva está confirmada.\n\nTour: ${record.tourTitle}\nDetalles: ${record.tourDescription}\nDuración: ${record.tourDuration}\nFecha y hora: ${dateTime}\nParticipantes: ${record.request.adults} adultos, ${record.request.minors} menores\nTotal pagado: ${amount}\nReferencia: ${record.reference}` };
  }
  if (record.request.locale === "ca") {
    return { subject: `Reserva confirmada: ${record.tourTitle}`, body: `El pagament està confirmat i la reserva està confirmada.\n\nTour: ${record.tourTitle}\nDetalls: ${record.tourDescription}\nDurada: ${record.tourDuration}\nData i hora: ${dateTime}\nParticipants: ${record.request.adults} adults, ${record.request.minors} menors\nTotal pagat: ${amount}\nReferència: ${record.reference}` };
  }
  return { subject: `Booking confirmed: ${record.tourTitle}`, body: `Your payment and booking are confirmed.\n\nTour: ${record.tourTitle}\nDetails: ${record.tourDescription}\nDuration: ${record.tourDuration}\nDate and time: ${dateTime}\nParticipants: ${record.request.adults} adults, ${record.request.minors} minors\nAmount paid: ${amount}\nReference: ${record.reference}` };
}

function bookingEmailHtml(record: BookingRecord, owner: boolean) {
  const rows: [string, string][] = [
    [record.request.locale === "es" ? "Referencia" : record.request.locale === "ca" ? "Referència" : "Booking reference", record.reference],
    ["Tour", record.tourTitle],
    [record.request.locale === "es" ? "Detalles" : record.request.locale === "ca" ? "Detalls" : "Details", record.tourDescription],
    [record.request.locale === "es" ? "Duración" : record.request.locale === "ca" ? "Durada" : "Duration", record.tourDuration],
    [record.request.locale === "es" ? "Fecha" : record.request.locale === "ca" ? "Data" : "Date", record.request.requestedDate],
    [record.request.locale === "es" ? "Hora de inicio" : record.request.locale === "ca" ? "Hora d'inici" : "Start time", `${record.request.requestedTime} (${record.request.locale === "es" ? "hora de Barcelona" : record.request.locale === "ca" ? "hora de Barcelona" : "Barcelona time"})`],
    [record.request.locale === "es" ? "Participantes" : record.request.locale === "ca" ? "Participants" : "Participants", `${record.request.adults} ${record.request.locale === "es" ? "adultos" : record.request.locale === "ca" ? "adults" : "adults"}, ${record.request.minors} ${record.request.locale === "es" ? "menores" : record.request.locale === "ca" ? "menors" : "minors"}`],
    [record.request.locale === "es" ? "Total pagado" : record.request.locale === "ca" ? "Total pagat" : "Total paid", new Intl.NumberFormat(record.request.locale === "ca" ? "ca-ES" : record.request.locale === "es" ? "es-ES" : "en-IE", { style: "currency", currency: record.pricing.currency }).format(record.pricing.total)],
  ];
  if (owner) rows.push(["Customer", record.request.fullName], ["Email", record.request.email], ["Phone", record.request.phone], ["Notes", record.request.notes || "—"]);
  const emailRows: EmailDetailRow[] = rows.map(([label, value]) => ({ label, value }));
  const isSpanish = record.request.locale === "es";
  const isCatalan = record.request.locale === "ca";
  const title = owner ? (isSpanish ? "Nueva reserva pagada" : isCatalan ? "Nova reserva pagada" : "New paid booking") : (isSpanish ? "Tu tour está confirmado" : isCatalan ? "El teu tour està confirmat" : "Your tour is confirmed");
  const intro = owner ? (isSpanish ? "Un cliente ha completado el pago de este tour." : isCatalan ? "Un client ha completat el pagament d'aquest tour." : "A customer has completed payment for this tour.") : (isSpanish ? "El pago se ha realizado correctamente y tu reserva está confirmada." : isCatalan ? "El pagament s'ha completat correctament i la reserva està confirmada." : "Your payment was successful and your tour booking is confirmed.");
  const footer = isSpanish ? "Gracias por elegir Etika Bikes. Si necesitas ayuda, responde a este correo." : isCatalan ? "Gràcies per triar Etika Bikes. Si necessites ajuda, respon a aquest correu." : "Thank you for choosing Etika Bikes. If you need help, reply to this email.";
  return renderEmailLayout({
    lang: record.request.locale,
    subject: owner ? `Etika Bikes · ${title}` : title,
    preheader: intro,
    eyebrow: owner ? "Tour booking · Owner notification" : "Tour booking",
    heading: title,
    status: { label: isSpanish ? "Pago recibido" : isCatalan ? "Pagament rebut" : "Payment received", tone: "positive" },
    blocks: [
      { type: "text", paragraphs: [intro] },
      { type: "reference", label: isSpanish ? "Referencia" : isCatalan ? "Referència" : "Booking reference", value: record.reference },
      { type: "details", title: isSpanish ? "Datos de la reserva" : isCatalan ? "Detalls de la reserva" : "Booking details", rows: emailRows },
      { type: "text", paragraphs: [footer] },
    ],
    footerNote: "Etika Bikes · Barcelona",
  });
}

async function sendBookingEmails(record: BookingRecord) {
  const bookings = await collection<BookingRecord>("bookings");
  const copy = confirmationCopy(record);
  if (!record.customerEmailSentAt) {
    await sendResendEmail(record.request.email, copy.subject, copy.body, bookingEmailHtml(record, false), `booking-${record.reference}-customer-confirmation`);
    await bookings.updateOne({ reference: record.reference, customerEmailSentAt: { $exists: false } }, { $set: { customerEmailSentAt: new Date() } });
  }
  if (!record.ownerEmailSentAt) {
    const owner = process.env["BOOKING_OWNER_EMAIL"]?.trim() || "shreyasrivastava92006@gmail.com";
    const privateDetails = `\n\nCustomer: ${record.request.fullName}\nEmail: ${record.request.email}\nPhone: ${record.request.phone}\nNotes: ${record.request.notes || "—"}`;
    await sendResendEmail(owner, copy.subject, `${copy.body}${privateDetails}`, bookingEmailHtml(record, true), `booking-${record.reference}-owner-notification`);
    await bookings.updateOne({ reference: record.reference, ownerEmailSentAt: { $exists: false } }, { $set: { ownerEmailSentAt: new Date() } });
  }
}

async function submitConfirmedBookingToCms(record: BookingRecord) {
  if (record.cmsBookingSubmittedAt) return;
  const secret = process.env["BOOKING_SUBMISSION_SECRET"]?.trim();
  if (!secret) throw new Error("Booking CMS submission is not configured");
  const bookingData = {
    reference: record.reference,
    tourId: record.request.tourId,
    tourTitle: record.tourTitle,
    tourDuration: record.tourDuration,
    tourDescription: record.tourDescription,
    locale: record.request.locale,
    customer: {
      name: record.request.fullName,
      email: record.request.email,
      phone: record.request.phone,
      notes: record.request.notes,
    },
    participants: { adults: record.request.adults, minors: record.request.minors },
    requestedDate: record.request.requestedDate,
    requestedTime: record.request.requestedTime,
    confirmedDate: record.confirmedDate,
    confirmedStartTime: record.confirmedStartTime,
    payment: {
      status: record.paymentStatus,
      mode: record.paymentMode,
      amount: record.pricing.total,
      currency: record.pricing.currency,
      stripePaymentIntentId: record.stripePaymentIntentId ?? null,
    },
    createdAt: record.createdAt.toISOString(),
  };
  const response = await fetch(`${getServerCmsBaseUrl()}/booking-submissions`, {
    method: "POST",
    headers: {
      authorization: `Bearer ${secret}`,
      "content-type": "application/json",
    },
    body: JSON.stringify({ bookingData }),
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
  const result = await response.json().catch(() => null) as { success?: boolean; bookingId?: unknown; error?: string } | null;
  if (!response.ok || result?.success !== true) {
    throw new Error(`CMS booking submission failed with status ${response.status}`);
  }
  const bookings = await collection<BookingRecord>("bookings");
  await bookings.updateOne({ reference: record.reference, cmsBookingSubmittedAt: { $exists: false } }, {
    $set: {
      cmsBookingSubmittedAt: new Date(),
      ...(typeof result.bookingId === "string" ? { cmsBookingId: result.bookingId } : {}),
    },
  });
}

export async function getBookingConfiguration(locale: Locale) {
  if (!isSiteBookingEnabled()) return { enabled: false as const, reason: "not_configured" };
  const db = await getDb();
  await db.command({ ping: 1 });
  const { tours } = await getSiteTours(locale);
  const configuredTours = tours.flatMap((tour) => {
    const pricing = tourPricing(tour);
    if (!tour.bookable || !pricing) return [];
    return [{
      tourId: tour.id,
      adultPrice: pricing.adultPrice,
      minorPrice: pricing.minorPrice,
      soloSupplement: pricing.soloSupplement,
      currency: pricing.currency,
      min: pricing.minParticipants,
      max: pricing.maxParticipants,
    }];
  });
  return { enabled: true as const, paymentMode: "stripe", policyText: { en: "Payment confirms the selected tour date and start time.", es: "El pago confirma la fecha y hora de inicio seleccionadas.", ca: "El pagament confirma la data i l'hora d'inici seleccionades." }, tours: configuredTours };
}

export async function createBookingRequest(body: unknown) {
  if (!isSiteBookingEnabled() || !isBookingInfrastructureConfigured()) return { status: 503, body: { success: false, error: "not_configured" } };
  const parsed = parseBookingRequest(body, todayInBarcelona());
  if (!parsed.ok) return { status: 400, body: { success: false, error: "invalid", fieldErrors: parsed.fieldErrors } };
  const request = parsed.value;
  const { tours } = await getSiteTours(request.locale);
  const tour = tours.find((item) => item.id === request.tourId);
  const pricing = tour ? tourPricing(tour) : null;
  if (!tour || !tour.bookable || !pricing) return { status: 400, body: { success: false, error: "tour_not_bookable" } };
  const quote = computeQuote(pricing, request.adults, request.minors);
  if (!quote.ok) return { status: 400, body: { success: false, error: quote.error } };

  const bookings = await collection<BookingRecord>("bookings");
  const token = statusToken(request.idempotencyKey);
  let record: BookingRecord | null = await bookings.findOne({ idempotencyKey: request.idempotencyKey });
  if (!record) {
    const now = new Date();
    const ref = `ETK-${randomBytes(5).toString("hex").toUpperCase()}`;
    const p = quote.quote;
    const fresh: BookingRecord = {
      reference: ref,
      statusTokenHash: hash(token),
      idempotencyKey: request.idempotencyKey,
      request,
      tourTitle: tour.title,
      tourDuration: tour.duration,
      tourDescription: tour.shortDescription,
      bookingStatus: "pending_payment",
      paymentStatus: "unpaid",
      paymentMode: "stripe",
      pricing: {
        adultUnitPrice: p.adultUnitCents / 100,
        minorUnitPrice: p.minorUnitCents / 100,
        adultSubtotal: p.adultSubtotalCents / 100,
        minorSubtotal: p.minorSubtotalCents / 100,
        supplement: p.supplementCents / 100,
        total: p.totalCents / 100,
        currency: p.currency,
      },
      confirmedDate: null,
      confirmedStartTime: null,
      confirmedEndTime: null,
      refundedAmount: 0,
      createdAt: now,
      updatedAt: now,
    };
    try {
      await bookings.insertOne(fresh);
      record = fresh;
    } catch (error) {
      record = await bookings.findOne({ idempotencyKey: request.idempotencyKey });
      if (!record) throw error;
    }
  }
  if (!record) throw new Error("Booking record could not be created");
  if (record.checkoutUrl && record.paymentStatus === "unpaid") {
    return { status: 200, body: { success: true, data: { reference: record.reference, token, paymentMode: "stripe", checkoutUrl: record.checkoutUrl } } };
  }
  const attempt = await bookings.countDocuments({ idempotencyKey: record.idempotencyKey });
  const session = await createStripeSession(record, token, attempt + 1);
  await bookings.updateOne({ reference: record.reference }, { $set: { stripeSessionId: session.id, checkoutUrl: session.url, paymentStatus: "unpaid", updatedAt: new Date() } });
  return { status: 200, body: { success: true, data: { reference: record.reference, token, paymentMode: "stripe", checkoutUrl: session.url } } };
}

export async function readBooking(reference: string, token: string) {
  if (!isBookingInfrastructureConfigured()) return { status: 503, body: { success: false, error: "not_configured" } };
  const bookings = await collection<BookingRecord>("bookings");
  const record = await bookings.findOne({ reference });
  if (!record || !secureEqual(record.statusTokenHash, hash(token))) return { status: 404, body: { success: false, error: "not_found" } };
  return { status: 200, body: { success: true, data: publicBooking(record) } };
}

export async function retryBookingPayment(reference: string, token: string) {
  if (!isSiteBookingEnabled() || !isBookingInfrastructureConfigured()) return { status: 503, body: { success: false, error: "not_configured" } };
  const bookings = await collection<BookingRecord>("bookings");
  const record = await bookings.findOne({ reference });
  if (!record || !secureEqual(record.statusTokenHash, hash(token))) return { status: 404, body: { success: false, error: "not_found" } };
  if (!["unpaid", "payment_failed", "expired"].includes(record.paymentStatus)) return { status: 409, body: { success: false, error: "payment_not_retryable" } };
  const session = await createStripeSession(record, token, Date.now());
  await bookings.updateOne({ reference }, { $set: { stripeSessionId: session.id, checkoutUrl: session.url, paymentStatus: "unpaid", updatedAt: new Date() } });
  return { status: 200, body: { success: true, data: { checkoutUrl: session.url } } };
}

function verifyStripeSignature(rawBody: string, signature: string) {
  const secret = process.env["STRIPE_WEBHOOK_SECRET"]?.trim();
  if (!secret) return false;
  const parts = signature.split(",").map((part) => part.split("=", 2));
  const timestamp = parts.find(([key]) => key === "t")?.[1];
  const signatures = parts.filter(([key]) => key === "v1").map(([, value]) => value ?? "");
  if (!timestamp || Math.abs(Date.now() / 1000 - Number(timestamp)) > 300) return false;
  const expected = createHmac("sha256", secret).update(`${timestamp}.${rawBody}`).digest("hex");
  return signatures.some((candidate) => secureEqual(expected, candidate));
}

export async function handleStripeWebhook(rawBody: string, signature: string | null) {
  if (!isBookingInfrastructureConfigured()) return { status: 503, body: { received: false, error: "not_configured" } };
  if (!signature || !verifyStripeSignature(rawBody, signature)) return { status: 400, body: { received: false, error: "invalid_signature" } };
  let event: { id?: string; type?: string; data?: { object?: Record<string, unknown> } };
  try { event = JSON.parse(rawBody) as typeof event; } catch { return { status: 400, body: { received: false, error: "invalid_payload" } }; }
  if (!event.id || !event.type) return { status: 400, body: { received: false, error: "invalid_payload" } };

  const db = await getDb();
  const events = await collection<StripeEventRecord>("bookingWebhookEvents");
  const now = new Date();
  try {
    await events.insertOne({ _id: event.id, status: "processing", lockUntil: new Date(now.getTime() + 2 * 60_000), updatedAt: now });
  } catch {
    const prior = await events.findOne({ _id: event.id });
    if (prior?.status === "done" || (prior?.status === "processing" && prior.lockUntil > now)) return { status: 200, body: { received: true } };
    await events.updateOne({ _id: event.id }, { $set: { status: "processing", lockUntil: new Date(now.getTime() + 2 * 60_000), updatedAt: now } });
  }

  try {
    const object = event.data?.object ?? {};
    const metadata = object["metadata"] && typeof object["metadata"] === "object" ? object["metadata"] as Record<string, unknown> : {};
    const reference = typeof metadata["bookingReference"] === "string" ? metadata["bookingReference"] : "";
    if (!reference) throw new Error("Missing booking reference metadata");
    const bookings = db.collection<BookingRecord>("bookings");
    const record = await bookings.findOne({ reference });
    if (!record) throw new Error("Booking record not found");

    if (event.type === "checkout.session.completed" && object["payment_status"] !== "paid") {
      await bookings.updateOne({ reference, paymentStatus: { $ne: "paid" } }, { $set: { paymentStatus: "processing", updatedAt: new Date() } });
    } else if (["checkout.session.completed", "checkout.session.async_payment_succeeded"].includes(event.type!)) {
      if (object["payment_status"] === "paid" || event.type === "checkout.session.async_payment_succeeded") {
        const paymentIntent = object["payment_intent"];
        const paymentIntentId = typeof paymentIntent === "string" ? paymentIntent : undefined;
        await bookings.updateOne({ reference, paymentStatus: { $ne: "paid" } }, { $set: {
          paymentStatus: "paid",
          bookingStatus: "confirmed",
          confirmedDate: record.request.requestedDate,
          confirmedStartTime: record.request.requestedTime,
          stripePaymentIntentId: paymentIntentId,
          updatedAt: new Date(),
        } });
        const paid = await bookings.findOne({ reference });
        if (paid) {
          await submitConfirmedBookingToCms(paid);
          await sendBookingEmails(paid);
        }
      }
    } else if (event.type === "checkout.session.expired" || event.type === "checkout.session.async_payment_failed" || event.type === "payment_intent.payment_failed") {
      await bookings.updateOne({ reference, paymentStatus: { $ne: "paid" } }, { $set: { paymentStatus: event.type === "checkout.session.expired" ? "expired" : "payment_failed", updatedAt: new Date() } });
    }
    await events.updateOne({ _id: event.id }, { $set: { status: "done", updatedAt: new Date() } });
    return { status: 200, body: { received: true } };
  } catch (error) {
    await events.updateOne({ _id: event.id }, { $set: { status: "failed", lockUntil: new Date(0), updatedAt: new Date() } });
    console.error("Booking webhook handling failed", error instanceof Error ? error.message : "unknown error");
    return { status: 500, body: { received: false } };
  }
}
