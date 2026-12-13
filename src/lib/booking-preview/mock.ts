// Local stand-in data and state for the booking preview. Nothing here talks to the CMS,
// a database, a payment service or an email service, and production booking code never imports it.

import type { Locale } from "@/i18n";
import { getTours } from "@/lib/tours";

import type { TourPricing } from "../../../payload-cms/src/booking/core/pricing";

export type PreviewTour = {
  id: string;
  slug: string;
  badge: string;
  badgeDotClass: string;
  title: string;
  shortDescription: string;
  duration: string;
  image: string;
  /** null when the website has no price for the tour: it is shown but cannot be booked. */
  pricing: TourPricing | null;
};

/** "€80" or "35 €" as a number; null when there is no price. */
export function parsePrice(price: string | undefined): number | null {
  const match = price?.replace(",", ".").match(/\d+(?:\.\d+)?/);
  const amount = match ? Number(match[0]) : NaN;
  return amount > 0 ? amount : null;
}

/**
 * The website's own tours with their own prices. Minors are charged the tour price until a
 * minor price exists, and the €20 single-participant supplement comes from the tours' own text.
 */
export function previewTours(locale: Locale): PreviewTour[] {
  return getTours(locale).map((tour) => {
    const adultPrice = parsePrice(tour.price);
    return {
      id: tour.id,
      slug: tour.slug,
      badge: tour.badge,
      badgeDotClass: tour.badgeDotClass,
      title: tour.title,
      shortDescription: tour.shortDescription,
      duration: tour.duration,
      image: tour.image,
      pricing:
        adultPrice === null
          ? null
          : {
              adultPrice,
              minorPrice: null,
              soloSupplement: 20,
              currency: "EUR",
              minParticipants: 1,
              maxParticipants: null,
            },
    };
  });
}

export const PREVIEW_STEPS = [
  "tours",
  "participants",
  "schedule",
  "details",
  "summary",
  "payment",
  "confirmation",
] as const;
export type PreviewStep = (typeof PREVIEW_STEPS)[number];

export type PreviewValues = {
  adults: number;
  minors: number;
  requestedDate: string;
  requestedTime: string;
  fullName: string;
  email: string;
  phone: string;
  notes: string;
  acknowledged: boolean;
};

export type PaymentOutcome = "paid" | "failed" | "cancelled";

export type MockBooking = {
  reference: string;
  tourId: string;
  bookingStatus: "pending_review";
  paymentStatus: "paid";
  createdAt: string;
};

export type PreviewState = {
  step: PreviewStep;
  tourId: string | null;
  values: PreviewValues;
  payment: "idle" | "processing" | "failed" | "cancelled";
  attempts: number;
  booking: MockBooking | null;
  log: { time: string; text: string }[];
};

export type PreviewAction =
  | { type: "selectTour"; tourId: string; time: string }
  | { type: "set"; values: Partial<PreviewValues> }
  | { type: "goTo"; step: PreviewStep; time: string }
  | { type: "paymentStarted"; time: string }
  | { type: "paymentFinished"; outcome: PaymentOutcome; reference: string; time: string }
  | { type: "paymentRetry"; time: string }
  | { type: "reset" };

const EMPTY_VALUES: PreviewValues = {
  adults: 2,
  minors: 0,
  requestedDate: "",
  requestedTime: "",
  fullName: "",
  email: "",
  phone: "",
  notes: "",
  acknowledged: false,
};

export function initialPreviewState(tourId: string | null = null): PreviewState {
  return {
    step: tourId ? "participants" : "tours",
    tourId,
    values: EMPTY_VALUES,
    payment: "idle",
    attempts: 0,
    booking: null,
    log: [],
  };
}

export function previewReducer(state: PreviewState, action: PreviewAction): PreviewState {
  const logged = (text: string, time: string) => [...state.log, { time, text }];
  switch (action.type) {
    case "selectTour":
      return {
        ...state,
        tourId: action.tourId,
        step: "participants",
        log: logged(`Tour chosen: ${action.tourId}`, action.time),
      };
    case "set":
      return { ...state, values: { ...state.values, ...action.values } };
    case "goTo":
      // A finished booking cannot be edited, and payment needs a chosen tour.
      if (state.booking || (action.step !== "tours" && !state.tourId)) return state;
      if (action.step === "confirmation") return state;
      return {
        ...state,
        step: action.step,
        payment: "idle",
        log: logged(`Step: ${action.step}`, action.time),
      };
    case "paymentStarted":
      if (state.step !== "payment" || state.booking) return state;
      return {
        ...state,
        payment: "processing",
        attempts: state.attempts + 1,
        log: logged("Simulated payment started", action.time),
      };
    case "paymentFinished":
      if (state.payment !== "processing" || !state.tourId) return state;
      if (action.outcome !== "paid") {
        return {
          ...state,
          payment: action.outcome,
          log: logged(`Simulated payment ${action.outcome} — no booking created`, action.time),
        };
      }
      return {
        ...state,
        step: "confirmation",
        payment: "idle",
        booking: {
          reference: action.reference,
          tourId: state.tourId,
          bookingStatus: "pending_review",
          paymentStatus: "paid",
          createdAt: action.time,
        },
        log: logged(
          `Simulated payment succeeded — booking ${action.reference} is pending_review / paid`,
          action.time,
        ),
      };
    case "paymentRetry":
      return { ...state, payment: "idle", log: logged("Payment retry", action.time) };
    case "reset":
      return initialPreviewState();
  }
}

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

/** A reference that cannot be mistaken for a real one: real references start with "ETK-". */
export function demoReference(random: () => number = Math.random): string {
  let out = "";
  for (let index = 0; index < 8; index += 1)
    out += ALPHABET[Math.floor(random() * ALPHABET.length)] ?? "A";
  return `DEMO-${out.slice(0, 4)}-${out.slice(4)}`;
}
