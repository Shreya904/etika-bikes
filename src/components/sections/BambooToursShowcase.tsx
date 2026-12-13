import { asset } from "@/lib/site-assets";
import Link from "@/compat/link";
import type { Locale } from "@/i18n";
import { getFullPath } from "@/lib/routes";
import { Container } from "@/components/ui/Container";
import { TourVideoPlayer } from "@/components/sections/TourVideoPlayer";
import { HomeTourIndex } from "@/components/tours/HomeTourIndex";
import { ArrowIcon, BambooStalks } from "@/components/tours/TourOrnaments";
import { useSiteTours } from "@/lib/site-tours";

type ShowcaseCopy = {
  eyebrow: string;
  title: string;
  body: string;
  cta: string;
  note: string;
  video: {
    alt: string;
    playLabel: string;
    caption: string;
    closeLabel: string;
    iframeTitle: string;
  };
  routesLabel: string;
  perks: string[];
  routes: { label: string; detail: string; meta: string }[];
};

const copy: Record<Locale, ShowcaseCopy> = {
  en: {
    eyebrow: "Guided experiences in Barcelona",
    title: "Discover Barcelona by bamboo bike",
    body: "Ride the coast, local neighborhoods, and landmark streets with a local guide. Watch the tour in action, then pick the route that fits your pace.",
    cta: "Explore all 8 tours",
    note: "Available all year round",
    video: {
      alt: "Guided bamboo bicycle tour through Barcelona",
      playLabel: "Watch the tour film",
      caption: "Barcelona · Handmade bamboo frames",
      closeLabel: "Close",
      iframeTitle: "Etika Bikes — Bamboo Bike Tours in Barcelona",
    },
    routesLabel: "Signature tour styles",
    perks: ["Handmade bamboo bikes", "Local guides", "Private & small groups"],
    routes: [
      {
        label: "City classics",
        detail: "Historic center, Gaudí & coastline",
        meta: "2–4h",
      },
      {
        label: "Street art routes",
        detail: "Gòtic alleys & Poblenou murals",
        meta: "3–5h",
      },
      {
        label: "Bike & tapas",
        detail: "Catalan flavors & terrace stops",
        meta: "5h",
      },
      {
        label: "Full Barcelona day",
        detail: "Complete city loop with local lunch",
        meta: "6h",
      },
    ],
  },
  es: {
    eyebrow: "Experiencias guiadas en Barcelona",
    title: "Descubre Barcelona en bicicleta de bambú",
    body: "Recorre la costa, los barrios y las calles emblemáticas con un guía local. Mira el vídeo del recorrido y elige la ruta que mejor encaja contigo.",
    cta: "Explorar los 8 tours",
    note: "Disponible todo el año",
    video: {
      alt: "Tour guiado en bicicleta de bambú por Barcelona",
      playLabel: "Ver el vídeo del tour",
      caption: "Barcelona · Cuadros de bambú hechos a mano",
      closeLabel: "Cerrar",
      iframeTitle: "Etika Bikes — Tours en Bicicleta de Bambú en Barcelona",
    },
    routesLabel: "Estilos de ruta",
    perks: ["Bicis de bambú artesanales", "Guías locales", "Privados y grupos"],
    routes: [
      {
        label: "Clásicos de ciudad",
        detail: "Centro histórico, Gaudí y costa",
        meta: "2–4h",
      },
      {
        label: "Rutas de arte urbano",
        detail: "Barrio Gótico y murales de Poblenou",
        meta: "3–5h",
      },
      {
        label: "Bici y tapas",
        detail: "Gastronomía local y parada en terraza",
        meta: "5h",
      },
      {
        label: "Día completo",
        detail: "Recorrido completo con comida local",
        meta: "6h",
      },
    ],
  },
  ca: {
    eyebrow: "Experiències guiades a Barcelona",
    title: "Descobreix Barcelona amb bicicleta de bambú",
    body: "Recorre la costa, els barris i els carrers emblemàtics amb un guia local. Mira el vídeo de l'experiència i tria la ruta que més s'adapta al teu ritme.",
    cta: "Explorar els 8 tours",
    note: "Disponible tot l'any",
    video: {
      alt: "Tour guiat en bicicleta de bambú per Barcelona",
      playLabel: "Veure el vídeo del tour",
      caption: "Barcelona · Quadres de bambú fets a mà",
      closeLabel: "Tancar",
      iframeTitle: "Etika Bikes — Tours en Bicicleta de Bambú a Barcelona",
    },
    routesLabel: "Estils de ruta",
    perks: ["Bicis de bambú artesanals", "Guies locals", "Privats i grups"],
    routes: [
      {
        label: "Clàssics de ciutat",
        detail: "Centre històric, Gaudí i costa",
        meta: "2–4h",
      },
      {
        label: "Rutes d'art urbà",
        detail: "Barri Gòtic i murals del Poblenou",
        meta: "3–5h",
      },
      {
        label: "Bici i tapes",
        detail: "Gastronomia local i parada en terrassa",
        meta: "5h",
      },
      {
        label: "Dia complet",
        detail: "Recorregut complet amb dinar local",
        meta: "6h",
      },
    ],
  },
};

export function BambooToursShowcase({ locale }: { locale: Locale }) {
  const t = copy[locale] ?? copy.en;
  const toursHref = getFullPath("bambooBikeTours", locale);
  const tours = useSiteTours(locale);

  return (
    <section className="relative overflow-hidden bg-bamboo-50 py-20 lg:py-32">
      <BambooStalks className="pointer-events-none absolute -right-6 top-10 hidden h-[34rem] text-bamboo-200 md:block lg:right-6" />

      <Container maxWidth="2xl" className="relative">
        {/* Intro: oversized title against a quieter column */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="tour-reveal lg:col-span-7">
            <p className="flex items-center gap-4 text-xs uppercase tracking-[0.24em] text-primary-900">
              <span aria-hidden="true" className="h-px w-12 bg-primary-700" />
              {t.eyebrow}
            </p>
            <h2 className="mt-6 text-5xl leading-[1.08] text-gray-900 sm:text-6xl xl:text-7xl">
              {t.title}
            </h2>
          </div>

          <div className="tour-reveal lg:col-span-5 lg:pb-3">
            <p className="text-lg leading-relaxed text-gray-800">{t.body}</p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              {t.perks.map((perk) => (
                <li key={perk} className="flex items-center gap-2 text-sm text-secondary-700">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-primary-600" />
                  {perk}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Film with the tour styles panel layered over its corner */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:mt-20 lg:grid-cols-12 lg:gap-0">
          <div className="tour-reveal lg:col-start-1 lg:col-end-9 lg:row-start-1 lg:h-[36rem]">
            <TourVideoPlayer
              thumbnailSrc={asset("/assets/tours/tour.jpg")}
              alt={t.video.alt}
              playLabel={t.video.playLabel}
              caption={t.video.caption}
              closeLabel={t.video.closeLabel}
              iframeTitle={t.video.iframeTitle}
              className="rounded-[2rem] rounded-tl-[5rem] border-0 shadow-none sm:rounded-tl-[9rem] lg:rounded-br-[5rem]"
            />
          </div>

          <div className="tour-reveal relative z-10 rounded-[2rem] rounded-br-[4rem] bg-white p-6 shadow-[0_30px_60px_-30px_rgba(49,39,26,0.35)] sm:p-9 lg:col-start-8 lg:col-end-13 lg:row-start-1 lg:mt-24 lg:self-start">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs uppercase tracking-[0.2em] text-primary-900">{t.routesLabel}</p>
              <span className="inline-flex items-center gap-2 text-xs text-secondary-700">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-primary-600" />
                {t.note}
              </span>
            </div>

            <ul className="mt-5 border-t border-bamboo-200">
              {t.routes.map((route) => (
                <li key={route.label} className="border-b border-bamboo-200">
                  <Link
                    href={toursHref}
                    className="group/route grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-4 transition-[padding] duration-300 hover:pl-2"
                  >
                    <span className="block min-w-0">
                      <span className="block text-lg text-gray-900 transition-colors group-hover/route:text-primary-800">
                        {route.label}
                      </span>
                      <span className="mt-0.5 block text-sm text-gray-700">{route.detail}</span>
                    </span>
                    <span className="tour-numeral shrink-0 text-2xl transition-colors group-hover/route:text-primary-700">
                      {route.meta}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Every tour, each linking to its own page */}
        <div className="mt-20 lg:mt-32">
          <HomeTourIndex tours={tours} locale={locale} label={t.title} />
        </div>

        <div className="mt-12 flex justify-center lg:mt-20 lg:justify-end">
          <Link
            href={toursHref}
            className="group/cta inline-flex items-center gap-5 rounded-full bg-primary-800 py-3 pl-8 pr-3 text-base transition-colors hover:bg-primary-900"
          >
            <span className="text-white">{t.cta}</span>
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white transition-transform duration-300 group-hover/cta:translate-x-1">
              <ArrowIcon className="h-5 w-5 text-primary-800" />
            </span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
