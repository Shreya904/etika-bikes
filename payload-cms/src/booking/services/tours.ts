import type { Payload } from "payload";

import { participantLimits } from "../core/pricing";
import { BOOKING_LOCALES, isBookingLocale, SLUGS, type BookingLocale } from "../core/types";
import { find, type Doc } from "../db";
import { bookingUnavailableReason, tourPricing } from "./bookings";

export type PublicTourContent = {
  slug: string;
  title: string;
  badge: string;
  shortDescription: string;
  duration: string;
  /** Display wording kept by the owner (e.g. "€80"). The website shows adultPrice in this style. */
  price: string;
  bookingUrl: string;
  stops: string[];
  includes: string[];
  sitesIntro: string;
  keySites: { name: string; description: string }[];
  closingNarrative: string;
  pillars: { title: string; description: string }[];
  closingCta: string;
};

export type PublicTour = {
  tourId: string;
  title: string;
  category: string;
  displayOrder: number;
  badgeStyle: string;
  /** An uploaded CMS image address, otherwise the stored image address, otherwise "". */
  image: string;
  adultPrice: number | null;
  minorPrice: number | null;
  soloSupplement: number;
  currency: string;
  durationMinutes: number | null;
  min: number;
  max: number;
  /** True only when this tour can be paid for right now: enabled, with a valid price. */
  bookable: boolean;
  content: Partial<Record<BookingLocale, PublicTourContent>>;
};

const text = (value: unknown): string => (typeof value === "string" ? value.trim() : "");
const labels = (value: unknown): string[] =>
  Array.isArray(value)
    ? value.map((row) => text((row as Doc | null)?.["label"])).filter(Boolean)
    : [];
const pairs = <K extends string>(value: unknown, key: K): Record<K | "description", string>[] =>
  Array.isArray(value)
    ? (value
        .map((row) => ({
          [key]: text((row as Doc | null)?.[key]),
          description: text((row as Doc | null)?.["description"]),
        }))
        .filter((row) => row[key]) as Record<K | "description", string>[])
    : [];

function contentOf(raw: unknown): PublicTourContent | null {
  const group = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const slug = text(group["slug"]);
  const title = text(group["title"]);
  // A language without an address or a name cannot be shown as a page.
  if (!slug || !title) return null;
  return {
    slug,
    title,
    badge: text(group["badge"]),
    shortDescription: text(group["shortDescription"]),
    duration: text(group["duration"]),
    price: text(group["price"]),
    bookingUrl: text(group["bookingUrl"]),
    stops: labels(group["stops"]),
    includes: labels(group["includes"]),
    sitesIntro: text(group["sitesIntro"]),
    keySites: pairs(group["keySites"], "name"),
    closingNarrative: text(group["closingNarrative"]),
    pillars: pairs(group["pillars"], "title"),
    closingCta: text(group["closingCta"]),
  };
}

const imageOf = (tour: Doc): string => {
  const upload = tour["image"];
  if (upload && typeof upload === "object" && typeof upload.url === "string" && upload.url)
    return upload.url;
  return text(tour["imageUrl"]);
};

/**
 * The tour catalogue for the website: public content, prices and whether each tour can be
 * booked right now. Paused tours stay listed (they are still tours) but are not bookable.
 * Nothing private is read: only the public tours collection and the booking on/off state.
 */
export async function getPublicTours(payload: Payload, locale?: unknown) {
  const wanted: readonly BookingLocale[] = isBookingLocale(locale) ? [locale] : BOOKING_LOCALES;
  const unavailable = await bookingUnavailableReason(payload);
  const docs = await find(payload, SLUGS.tours, {}, { limit: 200, depth: 1 });
  const tours: PublicTour[] = docs
    .map((tour, index) => {
      const pricing = tourPricing(tour);
      const priced = typeof pricing.adultPrice === "number" && pricing.adultPrice > 0;
      const content: PublicTour["content"] = {};
      for (const lang of wanted) {
        const group = contentOf(tour["content"]?.[lang]);
        if (group) content[lang] = group;
      }
      const order = typeof tour["displayOrder"] === "number" ? tour["displayOrder"] : 1000 + index;
      return {
        tourId: text(tour["tourId"]),
        title: text(tour["title"]),
        category: text(tour["category"]),
        displayOrder: order,
        badgeStyle: text(tour["badgeStyle"]),
        image: imageOf(tour),
        adultPrice: priced ? pricing.adultPrice : null,
        minorPrice:
          typeof pricing.minorPrice === "number" && pricing.minorPrice >= 0
            ? pricing.minorPrice
            : null,
        soloSupplement: typeof pricing.soloSupplement === "number" ? pricing.soloSupplement : 0,
        currency: pricing.currency,
        durationMinutes:
          typeof tour["durationMinutes"] === "number" ? tour["durationMinutes"] : null,
        ...participantLimits(pricing),
        bookable: !unavailable && priced && pricing.bookingEnabled !== false,
        content,
      };
    })
    .filter((tour) => tour.tourId && Object.keys(tour.content).length > 0)
    .sort((a, b) => a.displayOrder - b.displayOrder);
  return { bookingAvailable: !unavailable, ...(unavailable ? { reason: unavailable } : {}), tours };
}
