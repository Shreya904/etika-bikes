import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { locales, type Locale } from "@/i18n";
import { ProductionBookingFlow } from "@/app/[lang]/booking/_components/ProductionBookingFlow";
import { isPreviewHost } from "@/lib/booking-preview/preview-host";
import { getTours } from "@/lib/tours";

export const metadata: Metadata = {
  title: "Booking preview (demo) | Etika Bikes",
  description: "Temporary demo of the Etika Bikes tour booking journey. No real payment is charged.",
  robots: { index: false, follow: false },
};

export default async function BookingPreviewPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string; tour?: string }>;
}) {
  const requestHeaders = await headers();
  const hostname = (requestHeaders.get("host") ?? "").split(":")[0].toLowerCase();
  const permitted =
    process.env.NODE_ENV === "development" ||
    process.env["BOOKING_PREVIEW_ENABLED"] === "true" ||
    isPreviewHost(hostname);
  if (!permitted) notFound();

  const query = await searchParams;
  const locale = locales.includes(query.lang as Locale) ? (query.lang as Locale) : "en";
  const tours = getTours(locale);
  const tour = tours.find((item) => item.id === query.tour) ?? tours[0];
  if (!tour) notFound();

  return (
    <ProductionBookingFlow
      key={`${locale}:${tour.id}`}
      locale={locale}
      tour={tour}
      whatsappBusinessNumber={null}
      previewOnly
    />
  );
}
