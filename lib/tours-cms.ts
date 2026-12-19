// Turns the CMS tour catalogue (GET /api/booking/tours) into the website's tour shape.
// Plain functions with no server access, so the mapping can be tested on its own.

import type { TourDetail } from "@/lib/tours";

const BADGE_DOT_CLASSES: Record<string, string> = {
  yellow: "bg-amber-500",
  red: "bg-red-500",
  blue: "bg-blue-500",
  green: "bg-[#4d8233]",
  "street-art": "bg-primary-800",
  "street-art-2": "bg-primary-700",
  "street-art-3": "bg-emerald-700",
  purple: "bg-purple-700",
};
const CATEGORIES = ["city", "street-art", "culinary"] as const;

const text = (value: unknown): string => (typeof value === "string" ? value.trim() : "");
const strings = (value: unknown): string[] => (Array.isArray(value) ? value.map(text).filter(Boolean) : []);
const record = (value: unknown): Record<string, unknown> =>
  value && typeof value === "object" && !Array.isArray(value) ? (value as Record<string, unknown>) : {};

/**
 * The price a tour page shows. The number always comes from the CMS booking price; the
 * owner's display wording ("€80", "80 €") only decides how it is written.
 */
export function displayPrice(adultPrice: number | null, wording: string, currency: string): string | undefined {
  if (adultPrice === null) return wording || undefined;
  const amount = Number.isInteger(adultPrice) ? String(adultPrice) : adultPrice.toFixed(2);
  if (/\d/.test(wording)) return wording.replace(/\d+(?:[.,]\d+)?/, amount);
  return currency === "EUR" ? `€${amount}` : `${amount} ${currency}`;
}

/**
 * One CMS tour in one language, or null when it cannot be shown as a page
 * (no identifier, or no address and name in that language).
 * `resolveImage` turns the stored image address into one the browser can load.
 */
export function mapCmsTour(
  raw: unknown,
  locale: string,
  resolveImage: (address: string, tourId: string) => string,
): TourDetail | null {
  const tour = record(raw);
  const id = text(tour["tourId"]);
  const content = record(record(tour["content"])[locale]);
  const slug = text(content["slug"]);
  const title = text(content["title"]);
  if (!/^[a-z0-9-]{1,80}$/.test(id) || !slug || !title) return null;

  const category = CATEGORIES.find((item) => item === tour["category"]) ?? "city";
  const adultPrice = typeof tour["adultPrice"] === "number" && tour["adultPrice"] > 0 ? tour["adultPrice"] : null;
  const currency = text(tour["currency"]) || "EUR";
  const price = displayPrice(adultPrice, text(content["price"]), currency);
  const bookingUrl = text(content["bookingUrl"]);
  const pairs = <K extends "name" | "title">(value: unknown, key: K) =>
    (Array.isArray(value) ? value : [])
      .map((row) => ({ [key]: text(record(row)[key]), description: text(record(row)["description"]) }))
      .filter((row) => row[key]) as Record<K | "description", string>[];

  return {
    id,
    slug,
    category,
    badge: text(content["badge"]),
    badgeDotClass: BADGE_DOT_CLASSES[text(tour["badgeStyle"])] ?? "bg-primary-800",
    title,
    shortDescription: text(content["shortDescription"]),
    duration: text(content["duration"]),
    ...(price ? { price } : {}),
    ...(adultPrice !== null ? {
      bookingPricing: {
        adultPrice,
        ...(typeof tour["minorPrice"] === "number" && tour["minorPrice"] >= 0 ? { minorPrice: tour["minorPrice"] } : {}),
        ...(typeof tour["soloSupplement"] === "number" && tour["soloSupplement"] >= 0 ? { soloSupplement: tour["soloSupplement"] } : {}),
        currency,
        ...(typeof tour["minParticipants"] === "number" ? { minParticipants: tour["minParticipants"] } : {}),
        ...(typeof tour["maxParticipants"] === "number" ? { maxParticipants: tour["maxParticipants"] } : {}),
      },
    } : {}),
    ...(bookingUrl ? { bookingUrl } : {}),
    stops: strings(content["stops"]),
    image: resolveImage(text(tour["image"]), id),
    includes: strings(content["includes"]),
    sitesIntro: text(content["sitesIntro"]),
    keySites: pairs(content["keySites"], "name"),
    closingNarrative: text(content["closingNarrative"]),
    pillars: pairs(content["pillars"], "title"),
    closingCta: text(content["closingCta"]),
    bookable: tour["bookable"] === true,
  };
}

/** Every showable tour of a CMS answer, in the CMS order. Empty when the answer is not a catalogue. */
export function mapCmsTours(
  body: unknown,
  locale: string,
  resolveImage: (address: string, tourId: string) => string,
): TourDetail[] {
  const response = record(body);
  // Payload REST collections return `docs`; keep support for the legacy catalogue wrapper.
  const list = Array.isArray(response["docs"]) ? response["docs"] : response["tours"];
  if (!Array.isArray(list)) return [];
  const seen = new Set<string>();
  const tours: TourDetail[] = [];
  for (const item of list) {
    const tour = mapCmsTour(item, locale, resolveImage);
    if (!tour || seen.has(tour.id) || tours.some((other) => other.slug === tour.slug)) continue;
    seen.add(tour.id);
    tours.push(tour);
  }
  return tours;
}
