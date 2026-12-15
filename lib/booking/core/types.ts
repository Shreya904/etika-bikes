// Shared booking vocabulary and money helpers. This module has no CMS dependencies.

export const BOOKING_LOCALES = ["en", "es", "ca"] as const;
export type BookingLocale = (typeof BOOKING_LOCALES)[number];

export function isBookingLocale(value: unknown): value is BookingLocale {
  return typeof value === "string" && (BOOKING_LOCALES as readonly string[]).includes(value);
}

/** Tour prices are stored in major units (80 = €80.00) and computed in cents. */
export const toCents = (amount: number): number => Math.round(amount * 100);
export const fromCents = (cents: number): number => Math.round(cents) / 100;

export function formatMoney(cents: number, currency: string, locale: BookingLocale = "en"): string {
  const tag = locale === "en" ? "en-IE" : locale === "es" ? "es-ES" : "ca-ES";
  try {
    return new Intl.NumberFormat(tag, { style: "currency", currency }).format(cents / 100);
  } catch {
    return `${(cents / 100).toFixed(2)} ${currency}`;
  }
}
