import type { Locale } from "@/i18n";
import { getBookingApiBaseUrl } from "@/lib/booking/config.server";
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
      const tours = mapCmsTours(await response.json(), locale, (address, tourId) => {
        if (!address) return bundled.find((tour) => tour.id === tourId)?.image ?? "";
        if (address.startsWith("/") && !address.startsWith("/api/") && !address.startsWith("/media/")) {
          return address;
        }
        return getPublicMediaUrl(address);
      });
      if (tours.length > 0) value = { source: "cms", tours };
    }
  } catch (error) {
    console.error("Tour catalogue request to the CMS failed", error instanceof Error ? error.message : error);
  }

  value ??= cached?.value.source === "cms" ? cached.value : { source: "bundled", tours: getTours(locale) };
  cache.set(locale, { at: now, value });
  return value;
}
