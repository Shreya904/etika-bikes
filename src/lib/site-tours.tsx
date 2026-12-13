import { createContext, useContext, type ReactNode } from "react";

import type { Locale } from "@/i18n";
import { getTours, type TourDetail } from "@/lib/tours";

type SiteToursValue = { tours: TourDetail[]; bookingEnabled: boolean };
const SiteToursContext = createContext<SiteToursValue | null>(null);

/** Hands the tours a page loaded from the CMS to every tour section below it. */
export function SiteToursProvider({
  tours,
  bookingEnabled = false,
  children,
}: {
  tours: TourDetail[];
  /** The website's booking switch: when off, every tour button keeps its contact destination. */
  bookingEnabled?: boolean;
  children: ReactNode;
}) {
  return <SiteToursContext.Provider value={{ tours, bookingEnabled }}>{children}</SiteToursContext.Provider>;
}

/** The tours loaded for this page; the website's own copy when a page loaded none. */
export function useSiteTours(locale: Locale): TourDetail[] {
  return useContext(SiteToursContext)?.tours ?? getTours(locale);
}

/** Whether this tour's button opens the booking form: booking is on and the CMS says it can be booked. */
export function useTourBookable(tour: TourDetail): boolean {
  const value = useContext(SiteToursContext);
  return value?.bookingEnabled === true && tour.bookable !== false && !tour.bookingUrl;
}
