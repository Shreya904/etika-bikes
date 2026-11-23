import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { ToursCatalog } from "@/components/sections/ToursCatalog";
import { getTours, type TourCategory } from "@/lib/tours";
import { type Locale } from "@/i18n";
import { getFullPath } from "@/lib/routes";
import { ToursSharedCta } from "@/components/sections/SharedToursCta";

const pageCopy: Record<
  Locale,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    heroImageAlt: string;
    pillars: { value: string; label: string }[];
    labels: {
      filters: Record<TourCategory, string>;
      showing: string;
      route: string;
      perPerson: string;
      priceOnRequest: string;
      viewDetails: string;
      book: string;
    };
  }
> = {
  en: {
    eyebrow: "Etika Bikes × Bamboo Bike Tours",
    title: "Explore Barcelona on Handmade Bamboo Bicycles",
    subtitle:
      "Choose your pace—from a 2-hour coastal spin to a full-day culinary or street art adventure. Every tour is ridden on our sustainable, locally crafted bamboo frames.",
    heroImageAlt:
      "Riders exploring Barcelona on handmade Etika bamboo bicycles",
    pillars: [
      { value: "8", label: "Curated Routes" },
      { value: "2h – 6h", label: "Flexible Durations" },
      { value: "100%", label: "Handmade Bamboo Bikes" },
      { value: "Local", label: "Barcelona Guides" },
    ],
    labels: {
      filters: {
        all: "All Tours",
        city: "City Classics",
        "street-art": "Street Art",
        culinary: "Food & Full Day",
      },
      showing: "tours available",
      route: "Route",
      perPerson: "/ person",
      priceOnRequest: "Check availability",
      viewDetails: "Details",
      book: "Book",
    },
  },
  es: {
    eyebrow: "Etika Bikes × Bamboo Bike Tours",
    title: "Explora Barcelona en Bicicletas de Bambú Hechas a Mano",
    subtitle:
      "Elige tu ritmo: desde un recorrido costero de 2 horas hasta una experiencia completa con tapas o arte urbano.",
    heroImageAlt:
      "Ciclistas recorriendo Barcelona en bicicletas de bambú Etika",
    pillars: [
      { value: "8", label: "Rutas Diseñadas" },
      { value: "2h – 6h", label: "Duraciones Flexibles" },
      { value: "100%", label: "Bicis de Bambú" },
      { value: "Local", label: "Guías de Barcelona" },
    ],
    labels: {
      filters: {
        all: "Todos",
        city: "Clásicos",
        "street-art": "Arte Urbano",
        culinary: "Gastronomía",
      },
      showing: "tours disponibles",
      route: "Ruta",
      perPerson: "/ persona",
      priceOnRequest: "Consultar",
      viewDetails: "Detalles",
      book: "Reservar",
    },
  },
  ca: {
    eyebrow: "Etika Bikes × Bamboo Bike Tours",
    title: "Explora Barcelona en Bicicletes de Bambú Fetes a Mà",
    subtitle:
      "Tria el teu ritme: des d'una ruta costanera de 2 hores fins a una experiència completa amb tapes o art urbà.",
    heroImageAlt: "Ciclistes recorrent Barcelona en bicicletes de bambú Etika",
    pillars: [
      { value: "8", label: "Rutes Dissenyades" },
      { value: "2h – 6h", label: "Durades Flexibles" },
      { value: "100%", label: "Bicis de Bambú" },
      { value: "Local", label: "Guies de Barcelona" },
    ],
    labels: {
      filters: {
        all: "Tots",
        city: "Clàssics",
        "street-art": "Art Urbà",
        culinary: "Gastronomia",
      },
      showing: "tours disponibles",
      route: "Ruta",
      perPerson: "/ persona",
      priceOnRequest: "Consultar",
      viewDetails: "Detalls",
      book: "Reservar",
    },
  },
};

export function BambooBikeToursPage({ locale }: { locale: Locale }) {
  const t = pageCopy[locale] ?? pageCopy.en;
  const tours = getTours(locale);
  const contactHref = getFullPath("contact", locale);

  return (
    <div className="bg-[#f8f9f6]">
      {/* Hero Banner (preserved height & width) */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <Image
          src="/assets/etikabikes.jpg"
          alt={t.heroImageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Uniform dark scrim so white typography always has high contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-neutral-950/70"
        />

        <Container maxWidth="2xl" className="relative z-10">
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#2f521e] px-4 py-1.5 text-sm font-semibold text-white shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#9be074]" />
              {t.eyebrow}
            </span>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-white lg:text-6xl">
              {t.title}
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-gray-100 lg:text-xl">
              {t.subtitle}
            </p>
          </div>

          {/* Solid White Stats Strip — zero background bleed */}
          <div className="mx-auto mt-14 grid max-w-4xl grid-cols-2 divide-y divide-gray-200 overflow-hidden rounded-2xl bg-white shadow-xl sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {t.pillars.map((pillar) => (
              <div key={pillar.label} className="px-5 py-5 text-center">
                <div className="text-2xl font-bold text-[#2f521e] lg:text-3xl">
                  {pillar.value}
                </div>
                <div className="mt-1 text-xs font-semibold text-gray-700 lg:text-sm">
                  {pillar.label}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Listings */}
      <section className="py-20 lg:py-28">
        <Container maxWidth="2xl">
          <ToursCatalog
            tours={tours}
            labels={t.labels}
            locale={locale}
            contactHref={contactHref}
          />
        </Container>
      </section>
      <ToursSharedCta locale={locale} />
    </div>
  );
}
