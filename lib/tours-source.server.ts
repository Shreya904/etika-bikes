import type { Locale } from "@/i18n";
import { getBookingApiBaseUrl, isSiteBookingEnabled } from "@/lib/booking/config.server";
import { getPublicMediaUrl } from "@/lib/cms/bikes-api";
import { getTours, type TourDetail } from "@/lib/tours";
import { mapCmsTours } from "@/lib/tours-cms";

export type SiteTours = { source: "cms" | "bundled"; tours: TourDetail[] };

const FRESH_MS = 60_000;
const cache = new Map<Locale, { at: number; value: SiteTours }>();

export function clearSiteToursCache(): void {
  cache.clear();
}

export async function getSiteTours(locale: Locale): Promise<SiteTours> {
  const cached = cache.get(locale);
  const now = Date.now();
  if (cached && now - cached.at < FRESH_MS) return cached.value;

  const base = getBookingApiBaseUrl();
  let value: SiteTours | null = null;
  try {
    const response = await fetch(`${base}/booking/tours?locale=${locale}`, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(4000),
    });
    if (response.ok) {
      const bundled = getTours(locale);
      const bundledById = new Map(bundled.map((tour) => [tour.id, tour]));
      const tours = mapCmsTours(await response.json(), locale, (address, tourId) => {
        if (!address) return bundled.find((tour) => tour.id === tourId)?.image ?? "";
        if (address.startsWith("/") && !address.startsWith("/api/") && !address.startsWith("/media/")) {
          return address;
        }
        return getPublicMediaUrl(address);
      });
      if (tours.length > 0) {
        const checkoutEnabled = isSiteBookingEnabled();
        value = {
          source: "cms",
          tours: tours.map((tour) => {
            const fallbackTour = bundledById.get(tour.id);
            const price = tour.price ?? fallbackTour?.price;
            const bookingPricing = tour.bookingPricing ?? fallbackTour?.bookingPricing;
            const hasPrice = Boolean(bookingPricing || price);
            return {
              ...tour,
              ...(price ? { price } : {}),
              ...(bookingPricing ? { bookingPricing } : {}),
              // Saved catalogue tours remain bookable when the CMS omits its flag.
              // Unknown CMS tours still need an explicit bookable flag and pricing.
              bookable: checkoutEnabled && hasPrice && (tour.bookable === true || Boolean(fallbackTour)),
            };
          }),
        };
      }
      else console.warn(`CMS returned no usable tours for locale ${locale}; using the saved tour catalogue.`);
    } else {
      console.warn(`CMS tour request failed with status ${response.status}; using the saved tour catalogue.`);
    }
  } catch (error) {
    console.error("Tour catalogue request to the CMS failed", error instanceof Error ? error.message : error);
  }

  // A failed or unusable CMS response always falls back to the complete saved catalogue.
  // Stale CMS data can omit records or localized fields and is not a safe fallback.
  value ??= {
    source: "bundled",
    tours: getTours(locale).map((tour) => ({
      ...tour,
      bookable: isSiteBookingEnabled() && Boolean(tour.bookingPricing || tour.price),
    })),
  };
  cache.set(locale, { at: now, value });
  return value;
}
