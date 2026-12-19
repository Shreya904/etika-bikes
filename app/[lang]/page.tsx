import { HomePage } from "./_components/HomePage";
import { type Locale, locales } from "@/i18n";
import { getRouteMetadata } from "@/lib/seo";
import type { Metadata } from "next";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return getRouteMetadata("home", lang);
}

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}) {
  const { lang } = await params;
  return <HomePage locale={lang} />;
}
