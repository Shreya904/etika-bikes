import { createFileRoute, redirect, useRouter, type ErrorComponentProps } from "@tanstack/react-router";

import { BookingNotFound, DemoCheckout } from "@/components/booking/BookingViews";
import { defaultLocale, isLocale } from "@/i18n";
import { getBookingStatus } from "@/lib/booking/booking.functions";
import { bookingCopy } from "@/lib/booking/copy";
import type { BookingStatusResult } from "@/lib/booking/types";

const REFERENCE = /^[A-Z0-9-]{6,24}$/;
const TOKEN = /^[a-f0-9]{64}$/;

// Simulated checkout, used only while the CMS runs in demo payment mode.
export const Route = createFileRoute("/$lang/booking/checkout/$reference")({
  validateSearch: (search: Record<string, unknown>): { t?: string; from?: string } => ({
    ...(typeof search["t"] === "string" ? { t: search["t"] } : {}),
    ...(typeof search["from"] === "string" ? { from: search["from"] } : {}),
  }),
  loaderDeps: ({ search }) => ({ token: search.t ?? "" }),
  loader: async ({ params, deps }): Promise<BookingStatusResult> => {
    // A malformed link is simply "not found"; the CMS is not asked.
    if (!REFERENCE.test(params.reference) || !TOKEN.test(deps.token)) return { found: false, unreachable: false };
    const result = await getBookingStatus({ data: { reference: params.reference, token: deps.token } });
    // Only an unpaid demo request has a simulated checkout; anything else goes to its status page.
    if (result.found && !(result.booking.paymentMode === "demo" && result.booking.canRetryPayment)) {
      throw redirect({
        to: "/$lang/booking/status/$reference",
        params: { lang: params.lang, reference: params.reference },
        search: { t: deps.token },
      });
    }
    return result;
  },
  head: ({ params }) => {
    const locale = isLocale(params.lang) ? params.lang : defaultLocale;
    const title = `${bookingCopy(locale).eyebrow} | Etika Bikes`;
    return {
      meta: [
        { title },
        { name: "description", content: bookingCopy(locale).status.reference },
        { property: "og:title", content: title },
        { property: "og:description", content: bookingCopy(locale).status.reference },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
        { name: "robots", content: "noindex" },
      ],
    };
  },
  component: BookingRoute,
  notFoundComponent: () => <RouteMissing />,
  errorComponent: RouteError,
});

function BookingRoute() {
  const result = Route.useLoaderData();
  const { lang } = Route.useParams();
  const search = Route.useSearch();
  const locale = isLocale(lang) ? lang : defaultLocale;
  if (!result.found) return <BookingNotFound locale={locale} unreachable={result.unreachable} />;
  return <DemoCheckout locale={locale} booking={result.booking} token={search.t ?? ""} />;
}

function RouteMissing() {
  const { lang } = Route.useParams();
  return <BookingNotFound locale={isLocale(lang) ? lang : defaultLocale} unreachable={false} />;
}

function RouteError({ reset }: ErrorComponentProps) {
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
