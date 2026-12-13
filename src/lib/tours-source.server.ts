import type { Locale } from "@/i18n";
import { getBookingApiBaseUrl } from "@/lib/booking/config.server";
import { getPublicMediaUrl } from "@/lib/cms/bikes-api";
import { setCmsBaseUrl } from "@/lib/cms/config";
import { getTours, type TourDetail } from "@/lib/tours";
import { mapCmsTours } from "@/lib/tours-cms";

/** Where the tours on a page came from: the CMS, or the website's own copy of the client's tours. */
export type SiteTours = { source: "cms" | "bundled"; tours: TourDetail[] };

const FRESH_MS = 60_000;
const TIMEOUT_MS = 4_000;
const cache = new Map<Locale, { at: number; value: SiteTours }>();

/** For tests: forget what was fetched. */
export function clearSiteToursCache(): void {
  cache.clear();
}

/**
 * Tours for the website. The CMS tours collection is the source: titles, texts, photos,
 * prices and new tours appear here without a code change. The website's own copy of the
 * client's tours is used only while the CMS has no tour catalogue yet or cannot be reached,
 * so tour pages never go blank.
 */
export async function getSiteTours(locale: Locale): Promise<SiteTours> {
  const cached = cache.get(locale);
  const now = Date.now();
  if (cached && now - cached.at < FRESH_MS) return cached.value;

  const base = getBookingApiBaseUrl();
  let value: SiteTours | null = null;
  try {
    const response = await fetch(`${base}/booking/tours?locale=${locale}`, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (response.ok) {
      setCmsBaseUrl(base);
      const bundled = getTours(locale);
      const tours = mapCmsTours(await response.json(), locale, (address, tourId) => {
        // No photo in the CMS: keep the tour's existing website photo rather than an empty frame.
        if (!address) return bundled.find((tour) => tour.id === tourId)?.image ?? "";
        // Photos already on the website keep their address; CMS uploads are served by the CMS.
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

  // A CMS catalogue that was read earlier outlives a short outage; otherwise the website's copy.
  value ??= cached?.value.source === "cms" ? cached.value : { source: "bundled", tours: getTours(locale) };
  cache.set(locale, { at: now, value });
  return value;
}
