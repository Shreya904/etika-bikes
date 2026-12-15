import type { Metadata } from "next";
import { HomePage } from "@/src/components/pages/HomePage";
import { type Locale, locales } from "@/i18n";

const homeMetadata: Record<Locale, { title: string; description: string }> = {
  es: {
    title: "Etika Bikes | Bicicletas artesanales de bambú desde Barcelona",
    description: "Bicicletas de bambú hechas a mano, talleres y tours desde Barcelona.",
  },
  en: {
    title: "Etika Bikes | Handmade bamboo bicycles from Barcelona",
    description: "Handmade bamboo bicycles, workshops and tours from Barcelona.",
  },
  ca: {
    title: "Etika Bikes | Bicicletes artesanals de bambú des de Barcelona",
    description: "Bicicletes de bambú fetes a mà, tallers i tours des de Barcelona.",
  },
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const metadata = homeMetadata[lang] ?? homeMetadata.es;
  return {
    ...metadata,
    openGraph: { title: metadata.title, description: metadata.description, type: "website" },
    twitter: { card: "summary_large_image", title: metadata.title, description: metadata.description },
  };
}

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}) {
  const { lang } = await params;
  return <HomePage locale={lang} />;
}
