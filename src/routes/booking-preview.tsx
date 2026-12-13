import { createFileRoute, notFound, type ErrorComponentProps } from "@tanstack/react-router";

import { BookingPreview } from "@/components/booking-preview/BookingPreview";
import { isLocale } from "@/i18n";
import { getBookingPreviewAccess } from "@/lib/booking-preview/access.functions";

// TEMPORARY: an isolated, mock-data preview of the customer booking journey.
// To remove it, delete this file, src/components/booking-preview/ and src/lib/booking-preview/,
// and the PreviewLaunchLink line in src/routes/$lang.tsx. Nothing else depends on it.
export const Route = createFileRoute("/booking-preview")({
  validateSearch: (search: Record<string, unknown>): { lang?: string; tour?: string } => {
    const lang = search["lang"];
    const tour = search["tour"];
    return {
      ...(typeof lang === "string" && lang ? { lang } : {}),
      ...(typeof tour === "string" && tour ? { tour } : {}),
    };
  },
  loader: async () => {
    const access = await getBookingPreviewAccess();
    if (!access.allowed) throw notFound();
    return null;
  },
  head: () => ({
    meta: [
      { title: "Booking preview (demo) | Etika Bikes" },
      {
        name: "description",
        content:
          "Temporary demo of the Etika Bikes tour booking journey. No real payment is charged.",
      },
      { property: "og:title", content: "Booking preview (demo) | Etika Bikes" },
      {
        property: "og:description",
        content:
          "Temporary demo of the Etika Bikes tour booking journey. No real payment is charged.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: BookingPreviewRoute,
  notFoundComponent: PreviewMessage,
  errorComponent: PreviewError,
});

function BookingPreviewRoute() {
  const { lang, tour } = Route.useSearch();
  const locale = isLocale(lang) ? lang : "en";
  // A new language or tour link starts a fresh preview.
  return (
    <BookingPreview key={`${locale}:${tour ?? ""}`} locale={locale} initialTourId={tour ?? null} />
  );
}

function PreviewMessage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 text-center">
      <div>
        <h1 className="text-6xl font-bold text-primary-800">404</h1>
        <p className="mt-4 text-lg text-gray-600">Page not found</p>
      </div>
    </div>
  );
}

function PreviewError({ error }: ErrorComponentProps) {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 text-center">
      <div>
        <h1 className="text-2xl font-bold text-primary-800">The booking preview didn't load</h1>
        <p className="mt-3 text-base text-gray-600">
          {error instanceof Error ? error.message : "Please reload the page."}
        </p>
      </div>
    </div>
  );
}
