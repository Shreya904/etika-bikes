import { isLocale, type Locale } from "@/i18n";
import {
  fetchAllBikes,
  fetchBikeBySlug,
  normalizeCmsGalleryItems,
  type CmsBikeDocument,
  type NormalizedCmsGalleryItem,
} from "@/lib/cms/bikes-api";
import { isSiteBookingEnabled } from "@/lib/booking/config.server";
import { setCmsBaseUrl } from "@/lib/cms/config";
import { getServerCmsBaseUrl } from "@/lib/cms/config.server";
import { getPageMetadata, type PageMetadata } from "@/lib/page-metadata";
import { resolveSlug, type RouteKey } from "@/lib/slugResolver";
import { getTourBySlug, type TourDetail } from "@/lib/tours";
import { getSiteTours } from "@/lib/tours-source.server";
import { UNDER_CONSTRUCTION } from "@/lib/under-construction";

// CMS documents travel as JSON text: their shape is owned by the CMS, not this app.
export type SlugPageData =
  | { kind: "notFound" }
  | { kind: "tour"; meta: PageMetadata; bookingEnabled: boolean; tourId: string; tours: TourDetail[] }
  | { kind: "bicycles"; meta: PageMetadata; cmsBaseUrl: string; bikesJson: string }
  | {
      kind: "cmsBike";
      meta: PageMetadata;
      cmsBaseUrl: string;
      bikeJson: string;
      gallery: NormalizedCmsGalleryItem[];
    }
  | { kind: "underConstruction"; meta: PageMetadata }
  | {
      kind: "route";
      meta: PageMetadata;
      routeKey: RouteKey;
      /** Present on the tours catalogue only. */
      tours?: TourDetail[];
      bookingEnabled?: boolean;
    };

// Bicycle pages the CMS can serve or override. Every other fixed page skips the CMS lookup,
// so it never waits on (or fails with) the CMS.
const CMS_BIKE_ROUTES: ReadonlySet<RouteKey> = new Set<RouteKey>([
  "bicycles",
  "ebikes",
  "ebikeMtb",
  "ebikeUrban",
  "classic",
  "pushBike",
  "prototypes",
  "bmx",
  "tricycle",
  "cargoBike",
]);

function fixedPage(locale: Locale, slug: string, routeKey: RouteKey): SlugPageData {
  const meta = getPageMetadata(locale, slug, null);
  if (UNDER_CONSTRUCTION.has(routeKey)) return { kind: "underConstruction", meta };
  return { kind: "route", meta, routeKey };
}

function tourPage(tour: TourDetail, tours: TourDetail[]): SlugPageData {
  return {
    kind: "tour",
    meta: { title: `${tour.title} | Etika Bikes`, description: tour.shortDescription },
    // A plain website setting: whether tour buttons open the booking form at all.
    bookingEnabled: isSiteBookingEnabled(),
    tourId: tour.id,
    tours,
  };
}

// Tours first, then fixed content pages, then the live bicycle list and bicycle detail,
// and last the bicycle pages that have a built-in fallback.
export async function resolveSlugPage(lang: string, slug: string): Promise<SlugPageData> {
  if (!isLocale(lang)) return { kind: "notFound" };
  const locale = lang;
  const routeKey = resolveSlug(slug, locale);

  // Tour text, photos and prices come from the CMS tours collection (see getSiteTours).
  const knownTour = getTourBySlug(slug, locale);
  if (knownTour) {
    const site = await getSiteTours(locale);
    const tour = site.tours.find((item) => item.slug === slug) ?? (site.source === "bundled" ? knownTour : null);
    // A tour the owner removed or renamed in the CMS no longer has a page at this address.
    if (tour) return tourPage(tour, site.tours);
  }

  if (routeKey && !CMS_BIKE_ROUTES.has(routeKey)) {
    const page = fixedPage(locale, slug, routeKey);
    if (routeKey === "bambooBikeTours" && page.kind === "route") {
      const site = await getSiteTours(locale);
      return { ...page, tours: site.tours, bookingEnabled: isSiteBookingEnabled() };
    }
    return page;
  }

  // An address the website does not know may be a tour the owner added in the CMS.
  if (!routeKey && !knownTour) {
    const site = await getSiteTours(locale);
    const tour = site.source === "cms" ? site.tours.find((item) => item.slug === slug) : null;
    if (tour) return tourPage(tour, site.tours);
  }

  const cmsBaseUrl = getServerCmsBaseUrl();
  setCmsBaseUrl(cmsBaseUrl);

  if (routeKey === "bicycles") {
    const bikes = await fetchAllBikes(locale);
    return {
      kind: "bicycles",
      meta: getPageMetadata(locale, slug, null),
      cmsBaseUrl,
      bikesJson: JSON.stringify(bikes),
    };
  }

  const bike: CmsBikeDocument | null = await fetchBikeBySlug(slug, locale);
  if (bike) {
    const gallery = bike.gallery ? await normalizeCmsGalleryItems(bike.gallery, locale) : [];
    return {
      kind: "cmsBike",
      meta: getPageMetadata(locale, slug, bike),
      cmsBaseUrl,
      bikeJson: JSON.stringify(bike),
      gallery,
    };
  }

  if (!routeKey) return { kind: "notFound" };
  return fixedPage(locale, slug, routeKey);
}
