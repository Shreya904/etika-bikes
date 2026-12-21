import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locales, type Locale } from "@/i18n";
import { BookingStatus } from "../../_components/BookingStatus";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; reference: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!locales.includes(lang as Locale)) return {};
  return { title: "Booking Status | Etika Bikes", robots: { index: false } };
}

export default async function BookingStatusPage({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string; reference: string }>;
  searchParams: Promise<{ t?: string; from?: string }>;
}) {
  const { lang, reference } = await params;
  const search = await searchParams;
  if (!locales.includes(lang as Locale)) notFound();
  return (
    <BookingStatus
      locale={lang as Locale}
      reference={reference}
      token={search.t ?? ""}
      cancelled={search.from === "cancelled"}
      checkoutReturn={search.from === "checkout"}
    />
  );
}
