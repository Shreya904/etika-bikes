import { type Locale } from "@/i18n";
import {
  type CmsBikeCategory,
  type CmsBikeDocument,
  resolveCmsString,
} from "@/lib/cms/bikes-api";

/** The catalogue's three sections, in the order they are shown. */
export const BIKE_CATEGORIES: CmsBikeCategory[] = ["ebike", "classic", "prototype"];

/** Bicycles with an unknown category are shown with the classics. */
export function getSafeCategory(category: unknown): CmsBikeCategory {
  if (category === "ebike" || category === "classic" || category === "prototype") {
    return category;
  }
  return "classic";
}

const DEFAULT_PRICE_LABEL: Record<Locale, string> = {
  es: "Desde",
  en: "From",
  ca: "Des de",
};

/** The price a bicycle shows, or null when the CMS gives no amount above zero. */
export function getBikePrice(
  bike: CmsBikeDocument,
  locale: Locale,
): { label: string; formatted: string } | null {
  const amount = bike.priceInfo?.amount;
  if (typeof amount !== "number" || !Number.isFinite(amount) || amount <= 0) return null;

  const cmsLabel = resolveCmsString(bike.priceInfo?.label, locale).trim();
  const label =
    cmsLabel && cmsLabel.toLowerCase() !== "n/a" ? cmsLabel : DEFAULT_PRICE_LABEL[locale];

  const formatted = new Intl.NumberFormat(locale === "ca" ? "es-ES" : locale, {
    style: "currency",
    currency: bike.priceInfo?.currency ?? "EUR",
    maximumFractionDigits: 0,
  }).format(amount);

  return { label, formatted };
}
