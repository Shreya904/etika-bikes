import type { Payload } from "payload";

import { SLUGS } from "../core/types";
import { missingTourContent } from "../core/tourContent";
import websiteTourContent from "../data/website-tours.json";
import { create, find, findOne, remove, update } from "../db";
import { createBookingRequest, demoCheckout, findBookingForCustomer } from "./bookings";
import { performOwnerAction } from "./ownerActions";
import { type Actor } from "./runtime";

/**
 * The eight tours as they are published on the website today (identifier, English title,
 * price per person, duration, and the €20 single-participant supplement from the
 * "what's included" lists). Minor prices are left empty, so minors pay the tour price.
 */
export const WEBSITE_TOURS = [
  { tourId: "red-tour-2h", title: "Red Tour – 2 hours", adultPrice: 35, durationMinutes: 120 },
  { tourId: "blue-tour-3h", title: "Blue Tour – 3 hours", adultPrice: 47, durationMinutes: 180 },
  { tourId: "green-tour-4h", title: "Green Tour – 4 hours", adultPrice: 65, durationMinutes: 240 },
  { tourId: "yellow-tour-5h", title: "Yellow Tour – 5 hours (Bike & Tapas)", adultPrice: 80, durationMinutes: 300 },
  { tourId: "full-barcelona-6h", title: "Barcelona in 1 Day – 6 hours", adultPrice: 100, durationMinutes: 360 },
  { tourId: "street-art-alt", title: "Street Art by Bike – Alternative Barcelona Route", adultPrice: 35, durationMinutes: 120 },
  { tourId: "street-art-urban-2", title: "Street Art Bike Tour – Urban Culture 2", adultPrice: 35, durationMinutes: 120 },
  { tourId: "street-art-complete-3", title: "Guided Street Art Tour of Barcelona 3", adultPrice: 80, durationMinutes: 300 },
] as const;

/** Adds missing tours and public content, without replacing any existing CMS value or booking fact. */
export async function importWebsiteTours(payload: Payload): Promise<{ created: string[]; kept: string[]; enriched: string[] }> {
  const created: string[] = [];
  const kept: string[] = [];
  const enriched: string[] = [];
  for (const tour of WEBSITE_TOURS) {
    const snapshot = websiteTourContent.find((item) => item.tourId === tour.tourId);
    if (!snapshot) throw new Error(`Missing catalogue content for ${tour.tourId}`);
    const { tourId: _tourId, ...catalogue } = snapshot;
    const existing = await findOne(payload, SLUGS.tours, { tourId: { equals: tour.tourId } });
    if (existing) {
      const patch = missingTourContent(existing, catalogue);
      if (Object.keys(patch).length > 0) {
        await update(payload, SLUGS.tours, existing.id, patch);
        enriched.push(tour.tourId);
      }
      kept.push(tour.tourId);
      continue;
    }
    await create(payload, SLUGS.tours, {
      ...tour,
      ...catalogue,
      soloSupplement: 20,
      currency: "EUR",
      minParticipants: 1,
      bookingEnabled: true,
    });
    created.push(tour.tourId);
  }
  return { created, kept, enriched };
}

const isoDate = (daysAhead: number): string => {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() + daysAhead);
  return date.toISOString().slice(0, 10);
};

const key = (label: string) => `demoseed-${label}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

/**
 * Creates clearly fictional bookings by running the REAL workflow
 * (request → simulated payment → owner actions), so the samples are consistent with what a
 * customer would produce. Demo payment mode only.
 */
export async function seedDemoData(payload: Payload, actor: Actor) {
  await importWebsiteTours(payload);
  const tours = await find(payload, SLUGS.tours, {});
  const tourByKey = new Map(tours.map((tour) => [tour["tourId"] as string, tour]));

  const samples = [
    { tourId: "red-tour-2h", adults: 2, minors: 1, day: 7, time: "10:00", stage: "paid" },
    { tourId: "blue-tour-3h", adults: 1, minors: 0, day: 8, time: "09:30", stage: "negotiating" },
    { tourId: "street-art-alt", adults: 4, minors: 0, day: 7, time: "10:00", stage: "confirmed" },
    { tourId: "green-tour-4h", adults: 2, minors: 2, day: 9, time: "09:00", stage: "cancelled_refunded" },
    { tourId: "yellow-tour-5h", adults: 3, minors: 0, day: 10, time: "11:00", stage: "payment_failed" },
  ] as const;

  const references: string[] = [];
  for (const [index, sample] of samples.entries()) {
    if (!tourByKey.has(sample.tourId)) continue;
    const started = await createBookingRequest(payload, {
      tourId: sample.tourId,
      adults: sample.adults,
      minors: sample.minors,
      requestedDate: isoDate(sample.day),
      requestedTime: sample.time,
      fullName: `DEMO Customer ${index + 1} (sample)`,
      email: `demo.customer.${index + 1}@example.com`,
      phone: `+34 600 000 10${index}`,
      notes: "Sample booking created by the demo seed.",
      locale: (["en", "es", "ca"] as const)[index % 3],
      acknowledged: true,
      idempotencyKey: key(String(index)),
    });
    if (!started.ok) continue;
    const { reference, token } = started.data;
    references.push(reference);
    await demoCheckout(payload, { reference, token, outcome: sample.stage === "payment_failed" ? "failed" : "paid" });
    const booking = await findBookingForCustomer(payload, reference, token);
    if (!booking || sample.stage === "paid" || sample.stage === "payment_failed") continue;

    await performOwnerAction(payload, booking.id, "mark_contacted", { note: "Sample step." }, actor);
    if (sample.stage === "negotiating") {
      await performOwnerAction(payload, booking.id, "mark_negotiating", {}, actor);
    }
    if (sample.stage === "confirmed") {
      await performOwnerAction(
        payload,
        booking.id,
        "confirm",
        { confirmedDate: isoDate(sample.day), confirmedStartTime: sample.time },
        actor,
      );
    }
    if (sample.stage === "cancelled_refunded") {
      await performOwnerAction(payload, booking.id, "cancel", { reason: "Sample cancellation." }, actor);
      await performOwnerAction(
        payload,
        booking.id,
        "refund",
        { amount: "full", reason: "Sample full refund.", idempotencyKey: key("refund") },
        actor,
      );
    }
  }
  return { bookings: references };
}

/** Removes every record flagged as demo. Real bookings and tours are never touched. */
export async function resetDemoData(payload: Payload) {
  const removed: Record<string, number> = {};
  for (const slug of [
    SLUGS.notifications,
    SLUGS.paymentEvents,
    SLUGS.payments,
    SLUGS.bookings,
  ]) {
    const docs = await find(payload, slug, { isDemo: { equals: true } }, { limit: 5000 });
    for (const doc of docs) await remove(payload, slug, doc.id);
    removed[slug] = docs.length;
  }
  return removed;
}
