import { formatMoney, type BookingLocale } from "./types";

export const CUSTOMER_TEMPLATES = [
  "customer_request_received",
  "customer_payment_failed",
  "customer_schedule_confirmed",
  "customer_schedule_changed",
  "customer_reschedule_proposed",
  "customer_cancelled",
  "customer_refund_full",
  "customer_refund_partial",
] as const;
export const OWNER_TEMPLATES = [
  "owner_new_paid_request",
  "owner_payment_failed",
  "owner_refund_completed",
  "owner_booking_cancelled",
] as const;
export type EmailTemplate = (typeof CUSTOMER_TEMPLATES)[number] | (typeof OWNER_TEMPLATES)[number];

export type EmailData = {
  reference: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  tourTitle: string;
  adults: number;
  minors: number;
  requestedDate: string;
  requestedTime: string;
  totalCents: number;
  currency: string;
  confirmedDate?: string;
  confirmedStartTime?: string;
  confirmedEndTime?: string;
  /** Owner's message to the customer (proposed alternative, cancellation reason). */
  message?: string;
  refundCents?: number;
  /** Optional booking policy text managed in the CMS. Never invented here. */
  policyText?: string;
  isDemo?: boolean;
};

export type BuiltEmail = { subject: string; text: string; html: string };

type Copy = {
  greeting: (name: string) => string;
  signoff: string;
  labels: {
    reference: string;
    tour: string;
    participants: string;
    adults: string;
    minors: string;
    requested: string;
    confirmed: string;
    paid: string;
    refunded: string;
    message: string;
  };
  subjects: Record<(typeof CUSTOMER_TEMPLATES)[number], (reference: string) => string>;
  bodies: Record<(typeof CUSTOMER_TEMPLATES)[number], string[]>;
  demo: string;
};

const COPY: Record<BookingLocale, Copy> = {
  en: {
    greeting: (name) => `Hello ${name},`,
    signoff: "The Etika Bikes team",
    labels: {
      reference: "Booking reference",
      tour: "Tour",
      participants: "Participants",
      adults: "adults",
      minors: "minors",
      requested: "Requested date and time",
      confirmed: "Confirmed date and time",
      paid: "Amount paid",
      refunded: "Amount refunded",
      message: "Message from Etika Bikes",
    },
    subjects: {
      customer_request_received: (r) => `We received your booking request ${r}`,
      customer_payment_failed: (r) => `Your payment for booking request ${r} did not go through`,
      customer_schedule_confirmed: (r) => `Your tour is confirmed – ${r}`,
      customer_schedule_changed: (r) => `Your tour has a new confirmed time – ${r}`,
      customer_reschedule_proposed: (r) => `A new time proposed for your tour – ${r}`,
      customer_cancelled: (r) => `Your booking ${r} has been cancelled`,
      customer_refund_full: (r) => `Your booking ${r} has been refunded`,
      customer_refund_partial: (r) => `A partial refund for your booking ${r}`,
    },
    bodies: {
      customer_request_received: [
        "Thank you. Your payment was received and your booking request is now with the Etika team.",
        "Please note that the date and time you chose are preferences, not a guaranteed reservation. We will contact you to agree on the final date and time.",
      ],
      customer_payment_failed: [
        "Your payment could not be completed, so your booking request has not been sent to the team yet.",
        "No amount was charged. You can try again from the booking page.",
      ],
      customer_schedule_confirmed: [
        "Good news: your tour schedule is now confirmed. The final details are below.",
      ],
      customer_schedule_changed: [
        "The confirmed date and time of your tour have changed. The new confirmed schedule is below and replaces the earlier one.",
      ],
      customer_reschedule_proposed: [
        "We could not offer exactly the date and time you asked for, so we would like to propose an alternative.",
        "Please reply to this email or call us to agree on the final schedule.",
      ],
      customer_cancelled: ["Your booking has been cancelled."],
      customer_refund_full: ["We have refunded your booking in full."],
      customer_refund_partial: ["We have issued a partial refund for your booking."],
    },
    demo: "DEMO MODE — this message was generated for testing. No real payment was charged.",
  },
  es: {
    greeting: (name) => `Hola, ${name}:`,
    signoff: "El equipo de Etika Bikes",
    labels: {
      reference: "Referencia de la reserva",
      tour: "Tour",
      participants: "Participantes",
      adults: "adultos",
      minors: "menores",
      requested: "Fecha y hora solicitadas",
      confirmed: "Fecha y hora confirmadas",
      paid: "Importe pagado",
      refunded: "Importe reembolsado",
      message: "Mensaje de Etika Bikes",
    },
    subjects: {
      customer_request_received: (r) => `Hemos recibido tu solicitud de reserva ${r}`,
      customer_payment_failed: (r) => `No se ha podido completar el pago de tu solicitud ${r}`,
      customer_schedule_confirmed: (r) => `Tu tour está confirmado – ${r}`,
      customer_schedule_changed: (r) => `Tu tour tiene un nuevo horario confirmado – ${r}`,
      customer_reschedule_proposed: (r) => `Te proponemos un nuevo horario para tu tour – ${r}`,
      customer_cancelled: (r) => `Tu reserva ${r} ha sido cancelada`,
      customer_refund_full: (r) => `Hemos reembolsado tu reserva ${r}`,
      customer_refund_partial: (r) => `Reembolso parcial de tu reserva ${r}`,
    },
    bodies: {
      customer_request_received: [
        "Gracias. Hemos recibido tu pago y tu solicitud de reserva ya está en manos del equipo de Etika.",
        "Ten en cuenta que la fecha y la hora que has elegido son preferencias, no una reserva garantizada. Nos pondremos en contacto contigo para acordar la fecha y la hora definitivas.",
      ],
      customer_payment_failed: [
        "No se ha podido completar el pago, por lo que tu solicitud de reserva todavía no se ha enviado al equipo.",
        "No se ha cobrado ningún importe. Puedes volver a intentarlo desde la página de reserva.",
      ],
      customer_schedule_confirmed: [
        "Buenas noticias: el horario de tu tour ya está confirmado. Estos son los datos definitivos.",
      ],
      customer_schedule_changed: [
        "La fecha y la hora confirmadas de tu tour han cambiado. El nuevo horario confirmado aparece a continuación y sustituye al anterior.",
      ],
      customer_reschedule_proposed: [
        "No podemos ofrecerte exactamente la fecha y la hora que pediste, así que nos gustaría proponerte una alternativa.",
        "Responde a este correo o llámanos para acordar el horario definitivo.",
      ],
      customer_cancelled: ["Tu reserva ha sido cancelada."],
      customer_refund_full: ["Hemos reembolsado tu reserva íntegramente."],
      customer_refund_partial: ["Hemos emitido un reembolso parcial de tu reserva."],
    },
    demo: "MODO DEMO — este mensaje se ha generado para pruebas. No se ha cobrado ningún pago real.",
  },
  ca: {
    greeting: (name) => `Hola, ${name}:`,
    signoff: "L'equip d'Etika Bikes",
    labels: {
      reference: "Referència de la reserva",
      tour: "Tour",
      participants: "Participants",
      adults: "adults",
      minors: "menors",
      requested: "Data i hora sol·licitades",
      confirmed: "Data i hora confirmades",
      paid: "Import pagat",
      refunded: "Import reemborsat",
      message: "Missatge d'Etika Bikes",
    },
    subjects: {
      customer_request_received: (r) => `Hem rebut la teva sol·licitud de reserva ${r}`,
      customer_payment_failed: (r) => `No s'ha pogut completar el pagament de la teva sol·licitud ${r}`,
      customer_schedule_confirmed: (r) => `El teu tour està confirmat – ${r}`,
      customer_schedule_changed: (r) => `El teu tour té un nou horari confirmat – ${r}`,
      customer_reschedule_proposed: (r) => `Et proposem un nou horari per al teu tour – ${r}`,
      customer_cancelled: (r) => `La teva reserva ${r} ha estat cancel·lada`,
      customer_refund_full: (r) => `Hem reemborsat la teva reserva ${r}`,
      customer_refund_partial: (r) => `Reemborsament parcial de la teva reserva ${r}`,
    },
    bodies: {
      customer_request_received: [
        "Gràcies. Hem rebut el teu pagament i la teva sol·licitud de reserva ja és en mans de l'equip d'Etika.",
        "Tingues en compte que la data i l'hora que has triat són preferències, no una reserva garantida. Ens posarem en contacte amb tu per acordar la data i l'hora definitives.",
      ],
      customer_payment_failed: [
        "No s'ha pogut completar el pagament, de manera que la teva sol·licitud de reserva encara no s'ha enviat a l'equip.",
        "No s'ha cobrat cap import. Pots tornar-ho a provar des de la pàgina de reserva.",
      ],
      customer_schedule_confirmed: [
        "Bones notícies: l'horari del teu tour ja està confirmat. Aquestes són les dades definitives.",
      ],
      customer_schedule_changed: [
        "La data i l'hora confirmades del teu tour han canviat. El nou horari confirmat apareix a continuació i substitueix l'anterior.",
      ],
      customer_reschedule_proposed: [
        "No et podem oferir exactament la data i l'hora que vas demanar, així que ens agradaria proposar-te una alternativa.",
        "Respon a aquest correu o truca'ns per acordar l'horari definitiu.",
      ],
      customer_cancelled: ["La teva reserva ha estat cancel·lada."],
      customer_refund_full: ["Hem reemborsat la teva reserva íntegrament."],
      customer_refund_partial: ["Hem emès un reemborsament parcial de la teva reserva."],
    },
    demo: "MODE DEMO — aquest missatge s'ha generat per a proves. No s'ha cobrat cap pagament real.",
  },
};

const OWNER_SUBJECTS: Record<(typeof OWNER_TEMPLATES)[number], (r: string) => string> = {
  owner_new_paid_request: (r) => `New paid booking request ${r} – awaiting your review`,
  owner_payment_failed: (r) => `Payment failed for booking request ${r}`,
  owner_refund_completed: (r) => `Refund completed for booking ${r}`,
  owner_booking_cancelled: (r) => `Booking ${r} cancelled`,
};
const OWNER_BODIES: Record<(typeof OWNER_TEMPLATES)[number], string[]> = {
  owner_new_paid_request: [
    "A customer has paid for a booking request. The date and time below are the customer's preference, not a confirmed schedule.",
    "Open the booking in the CMS to contact the customer, agree the final date and time, then confirm the booking.",
  ],
  owner_payment_failed: ["A customer's payment did not go through. No action is needed unless they contact you."],
  owner_refund_completed: ["The refund below has been completed."],
  owner_booking_cancelled: ["This booking has been cancelled. Check whether a refund is still outstanding."],
};

const escapeHtml = (value: string): string =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function isOwnerTemplate(template: EmailTemplate): template is (typeof OWNER_TEMPLATES)[number] {
  return (OWNER_TEMPLATES as readonly string[]).includes(template);
}

/** Builds the exact email (subject, plain text and HTML) for one event. Used by demo and real delivery alike. */
export function buildEmail(template: EmailTemplate, locale: BookingLocale, data: EmailData): BuiltEmail {
  const owner = isOwnerTemplate(template);
  const lang: BookingLocale = owner ? "en" : locale;
  const copy = COPY[lang];
  const money = (cents: number) => formatMoney(cents, data.currency, lang);

  const subject = owner ? OWNER_SUBJECTS[template](data.reference) : copy.subjects[template](data.reference);
  const paragraphs = owner ? OWNER_BODIES[template] : copy.bodies[template];

  const rows: [string, string][] = [
    [copy.labels.reference, data.reference],
    [copy.labels.tour, data.tourTitle],
    [
      copy.labels.participants,
      `${data.adults} ${copy.labels.adults}, ${data.minors} ${copy.labels.minors}`,
    ],
  ];
  // What the customer asked for is always shown; the confirmed slot is a separate, labelled row.
  rows.push([copy.labels.requested, `${data.requestedDate} · ${data.requestedTime}`]);
  const showsConfirmed =
    (template === "customer_schedule_confirmed" || template === "customer_schedule_changed") && data.confirmedDate;
  if (showsConfirmed) {
    const end = data.confirmedEndTime ? `–${data.confirmedEndTime}` : "";
    rows.push([copy.labels.confirmed, `${data.confirmedDate} · ${data.confirmedStartTime ?? ""}${end}`]);
  }
  const isRefund =
    template === "customer_refund_full" ||
    template === "customer_refund_partial" ||
    template === "owner_refund_completed";
  if (isRefund && typeof data.refundCents === "number") {
    rows.push([copy.labels.refunded, money(data.refundCents)]);
  }
  if (template !== "customer_payment_failed" && template !== "owner_payment_failed") {
    rows.push([copy.labels.paid, money(data.totalCents)]);
  }
  if (owner) {
    rows.push(["Customer", data.customerName], ["Email", data.customerEmail], ["Phone", data.customerPhone]);
  }
  if (data.message) rows.push([copy.labels.message, data.message]);

  const intro = owner ? "Hello," : copy.greeting(data.customerName);
  const footer: string[] = [];
  if (!owner && template === "customer_request_received" && data.policyText) footer.push(data.policyText);
  if (data.isDemo) footer.push(copy.demo);

  const text = [
    intro,
    "",
    ...paragraphs,
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    ...footer,
    ...(footer.length ? [""] : []),
    copy.signoff,
  ].join("\n");

  // Etika's own colours: bamboo paper, deep green, warm brown rules. Inline styles only,
  // because email programs ignore stylesheets.
  const highlight = showsConfirmed ? copy.labels.confirmed : "";
  const html = [
    `<div style="background:#f6f1e7;padding:24px 12px;font-family:Arial,Helvetica,sans-serif;color:#1f2a1f;line-height:1.55">`,
    `<div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:18px;overflow:hidden;border:1px solid #e4dccb">`,
    `<div style="background:#2f4a26;padding:22px 28px">`,
    `<div style="font-size:22px;letter-spacing:3px;color:#ffffff">ETIKA BIKES</div>`,
    `<div style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#d8c9a3;margin-top:4px">${escapeHtml(subject)}</div>`,
    `</div>`,
    `<div style="padding:26px 28px 8px">`,
    `<p style="margin:0 0 14px">${escapeHtml(intro)}</p>`,
    ...paragraphs.map((p) => `<p style="margin:0 0 14px">${escapeHtml(p)}</p>`),
    `<table role="presentation" style="border-collapse:collapse;width:100%;margin:18px 0">`,
    ...rows.map(([label, value]) => {
      const strong = label === highlight;
      return `<tr><td style="padding:10px 12px 10px 0;border-top:1px solid #e4dccb;color:#6b5a3c;font-size:12px;letter-spacing:1px;text-transform:uppercase;vertical-align:top;width:42%">${escapeHtml(label)}</td><td style="padding:10px 0;border-top:1px solid #e4dccb;vertical-align:top;${strong ? "font-weight:bold;color:#2f4a26" : ""}">${escapeHtml(value)}</td></tr>`;
    }),
    `</table>`,
    ...footer.map((line) => `<p style="font-size:13px;color:#6b5a3c;margin:0 0 12px;white-space:pre-line">${escapeHtml(line)}</p>`),
    `<p style="margin:18px 0 22px">${escapeHtml(copy.signoff)}</p>`,
    `</div>`,
    `</div>`,
    `</div>`,
  ].join("");

  return { subject, text, html };
}
