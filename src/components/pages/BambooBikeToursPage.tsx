import { asset } from "@/lib/site-assets";
import Image from "@/compat/image";
import { Container } from "@/components/ui/Container";
import { ToursCatalog } from "@/components/sections/ToursCatalog";
import { getTours, type TourCategory } from "@/lib/tours";
import { type Locale } from "@/i18n";
import { getFullPath } from "@/lib/routes";
import { ToursSharedCta } from "@/components/sections/SharedToursCta";
import { BambooStalks } from "@/components/tours/TourOrnaments";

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
    <div className="overflow-x-clip bg-bamboo-50">
      {/* Hero: full-bleed photograph, title set low and left */}
      <section className="relative isolate overflow-hidden bg-primary-900">
        <Image
          src={asset("/assets/etikabikes.jpg")}
          alt={t.heroImageAlt}
          fill
          priority
          sizes="100vw"
          className="tour-parallax object-cover object-center"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-neutral-950/65" />

        <Container maxWidth="2xl" className="relative z-10 pb-36 pt-20 sm:pb-40 lg:pb-48 lg:pt-32">
          <p className="flex items-center gap-4 text-xs uppercase tracking-[0.24em] text-white sm:text-sm">
            <span aria-hidden="true" className="h-px w-10 bg-primary-400 sm:w-14" />
            {t.eyebrow}
          </p>
          <h1 className="mt-7 max-w-5xl text-4xl leading-[1.1] text-white sm:text-6xl xl:text-7xl">
            {t.title}
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white lg:text-xl">
            {t.subtitle}
          </p>
        </Container>
      </section>

      {/* Facts strip, lifted over the photograph */}
      <Container maxWidth="2xl" className="relative z-10 -mt-20 sm:-mt-24">
        <dl className="grid grid-cols-2 overflow-hidden rounded-[2rem] rounded-tl-[4rem] bg-white shadow-[0_30px_60px_-30px_rgba(49,39,26,0.4)] lg:ml-auto lg:max-w-5xl lg:grid-cols-4">
          {t.pillars.map((pillar, index) => (
            <div
              key={pillar.label}
              className={`flex flex-col-reverse px-5 py-7 text-center sm:px-8 sm:py-9 ${
                index % 2 === 1 ? "border-l border-bamboo-200" : "lg:border-l lg:border-bamboo-200"
              } ${index > 1 ? "border-t border-bamboo-200 lg:border-t-0" : ""} ${
                index === 0 ? "lg:border-l-0" : ""
              }`}
            >
              <dt className="mt-2 text-xs uppercase tracking-[0.14em] text-secondary-700">
                {pillar.label}
              </dt>
              <dd className="text-3xl text-primary-800 sm:text-4xl">{pillar.value}</dd>
            </div>
          ))}
        </dl>
      </Container>

      {/* Catalogue */}
      <section className="relative py-20 lg:py-28">
        <BambooStalks className="pointer-events-none absolute left-2 top-24 hidden h-[30rem] text-bamboo-200 2xl:block" />
        <Container maxWidth="2xl" className="relative">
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
