import Link from "@/compat/link";
import { WorkshopClosing } from "@/components/workshop/WorkshopParts";
import { type Locale } from "@/i18n";
import { getFullPath } from "@/lib/routes";

interface BikeSharedCtaProps {
  locale: Locale;
}

const COPY = {
  label: { es: "Hecho para ti", en: "Made for you", ca: "Fet per a tu" },
  title: {
    es: "Construyamos tu bicicleta ideal",
    en: "Let's build your ideal bicycle",
    ca: "Construïm la teva bicicleta ideal",
  },
  text: {
    es: "Diseñamos cada bici a medida. Cuéntanos tu idea y te ayudaremos a definir la configuración perfecta.",
    en: "Every bike is custom-built. Tell us your idea and we will help you define the perfect setup.",
    ca: "Dissenyem cada bici a mida. Explica'ns la teva idea i t'ajudarem a definir la configuració perfecta.",
  },
  button: { es: "Contactar", en: "Contact us", ca: "Contactar" },
} satisfies Record<string, Record<Locale, string>>;

/** The closing block every bicycle page ends on, on bamboo paper above the footer. */
export function BikeSharedCta({ locale }: BikeSharedCtaProps) {
  return (
    <WorkshopClosing label={COPY.label[locale]} title={COPY.title[locale]} decor="wheel">
      <p className="text-xl leading-relaxed">{COPY.text[locale]}</p>
      <div className="pt-4">
        <Link
          href={getFullPath("contact", locale)}
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-primary-700 px-8 py-3 text-base text-white transition-colors hover:bg-primary-800"
        >
          {COPY.button[locale]}
        </Link>
      </div>
    </WorkshopClosing>
  );
}
