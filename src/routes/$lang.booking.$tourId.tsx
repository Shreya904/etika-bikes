import { createFileRoute, notFound, useRouter, type ErrorComponentProps } from "@tanstack/react-router";

import { BookingFlow } from "@/components/booking/BookingFlow";
import { BookingUnavailable } from "@/components/booking/BookingViews";
import { defaultLocale, isLocale } from "@/i18n";
import { getTourBookingInfo } from "@/lib/booking/booking.functions";
import { bookingCopy } from "@/lib/booking/copy";
import { getTours } from "@/lib/tours";

// Booking request form for one tour. Tour text and photo come from the site's tour content;
// prices and limits come from the CMS.
export const Route = createFileRoute("/$lang/booking/$tourId")({
  loader: async ({ params }) => {
    const locale = isLocale(params.lang) ? params.lang : defaultLocale;
    if (!getTours(locale).some((tour) => tour.id === params.tourId)) throw notFound();
    return getTourBookingInfo({ data: { tourId: params.tourId, locale } });
  },
  head: ({ params }) => {
    const locale = isLocale(params.lang) ? params.lang : defaultLocale;
    const tour = getTours(locale).find((item) => item.id === params.tourId);
    const title = `${bookingCopy(locale).title}${tour ? ` – ${tour.title}` : ""} | Etika Bikes`;
    const description = bookingCopy(locale).scheduleNote;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
        { name: "robots", content: "noindex" },
      ],
    };
  },
  component: BookingRoute,
  notFoundComponent: BookingRouteNotFound,
  errorComponent: BookingRouteError,
});

function BookingRoute() {
  const info = Route.useLoaderData();
  const { lang, tourId } = Route.useParams();
  const locale = isLocale(lang) ? lang : defaultLocale;
  const tour = getTours(locale).find((item) => item.id === tourId);
  if (!tour) return <BookingRouteNotFound />;
  return info.available ? (
    <BookingFlow locale={locale} tour={tour} info={info} />
  ) : (
    <BookingUnavailable locale={locale} tour={tour} />
  );
}

function BookingRouteNotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4 text-center">
      <div>
        <h1 className="text-6xl font-bold text-primary-800">404</h1>
        <p className="mt-4 text-lg text-gray-600">Page not found</p>
      </div>
    </div>
  );
}

function BookingRouteError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4 text-center">
      <div>
        <h1 className="text-2xl font-bold text-primary-800">This page didn't load</h1>
        <button
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="mt-6 rounded-lg bg-primary-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-primary-800"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
