import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locales, type Locale } from "@/i18n";
import { getSiteTours } from "@/lib/tours-source.server";
import { ProductionBookingFlow } from "../_components/ProductionBookingFlow";
import { getWhatsAppBusinessNumber, isSiteBookingEnabled } from "@/lib/booking/config.server";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; tourId: string }>;
}): Promise<Metadata> {
  const { lang, tourId } = await params;
  if (!locales.includes(lang as Locale)) return {};
  const { tours } = await getSiteTours(lang as Locale);
  const tour = tours.find((item) => item.id === tourId);
  return tour ? { title: `Book ${tour.title} | Etika Bikes`, robots: { index: false } } : {};
}

export default async function BookingPage({
  params,
}: {
  params: Promise<{ lang: string; tourId: string }>;
}) {
  const { lang, tourId } = await params;
  if (!locales.includes(lang as Locale)) notFound();
  const locale = lang as Locale;
  const { tours } = await getSiteTours(locale);
  const tour = tours.find((item) => item.id === tourId);
  if (!tour) notFound();
  return (
    <ProductionBookingFlow
      locale={locale}
      tour={tour}
      whatsappBusinessNumber={getWhatsAppBusinessNumber()}
      previewOnly={!isSiteBookingEnabled()}
    />
  );
}
