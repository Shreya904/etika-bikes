import Link from "next/link";
import type { Locale } from "@/i18n";
import { getFullPath } from "@/lib/routes";
import { Container } from "@/components/ui/Container";
import { TourVideoPlayer } from "@/components/sections/TourVideoPlayer";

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

  return (
    <section className="bg-[#f6f3ec] py-20 lg:py-28">
      <Container maxWidth="2xl">
        {/* Section Intro */}
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#dfd6c4] bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#244016]">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[#4d8233]"
            />
            {t.eyebrow}
          </p>

          <h2 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl">
            {t.title}
          </h2>

          <p className="mt-5 text-lg leading-relaxed text-gray-700">{t.body}</p>
        </div>

        {/* Main Split: Expandable YouTube Video + Updated Route Panel */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:mt-12 lg:grid-cols-12 lg:items-stretch lg:gap-8">
          {/* Left: Expandable Video Thumbnail */}
          <div className="lg:col-span-7">
            <TourVideoPlayer
              thumbnailSrc="/assets/tours/tour.jpg"
              alt={t.video.alt}
              playLabel={t.video.playLabel}
              caption={t.video.caption}
              closeLabel={t.video.closeLabel}
              iframeTitle={t.video.iframeTitle}
            />
          </div>

          {/* Right: Curated Tour Styles & CTA Panel */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#dfd6c4] bg-white p-6 shadow-xs sm:p-8 lg:col-span-5">
            <div>
              {/* Header Row */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-200 pb-4">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#244016]">
                  {t.routesLabel}
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef5e9] px-3 py-1 text-xs font-semibold text-[#244016]">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#4d8233]"
                  />
                  {t.note}
                </span>
              </div>

              {/* Quick Experience Perks */}
              <div className="mt-4 flex flex-wrap gap-2">
                {t.perks.map((perk) => (
                  <span
                    key={perk}
                    className="rounded-lg bg-[#f6f3ec] px-3 py-1 text-xs font-semibold text-gray-800"
                  >
                    {perk}
                  </span>
                ))}
              </div>

              {/* Route Style Cards */}
              <ul className="mt-5 space-y-2.5">
                {t.routes.map((route) => (
                  <li key={route.label}>
                    <Link
                      href={toursHref}
                      className="group/route flex items-center justify-between gap-4 rounded-xl border border-gray-200 bg-[#fafaf7] px-4 py-3.5 transition-all hover:border-[#4d8233] hover:bg-[#f4f8f1]"
                    >
                      <div className="min-w-0">
                        <p className="font-bold text-gray-900 transition-colors group-hover/route:text-[#2f521e]">
                          {route.label}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-gray-600">
                          {route.detail}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#2f521e] ring-1 ring-gray-200 transition-colors group-hover/route:bg-[#2f521e] group-hover/route:text-white group-hover/route:ring-[#2f521e]">
                        {route.meta}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Primary CTA */}
            <div className="mt-7 pt-1">
              <Link
                href={toursHref}
                className="group/cta inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#4d8233] px-6 py-4 text-base font-semibold text-white! transition-all hover:bg-[#2f521e] hover:shadow-md"
              >
                <span className="text-white! text-white">{t.cta}</span>
                <svg
                  className="h-5 w-5 transition-transform duration-200 group-hover/cta:translate-x-1"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                    clipRule="evenodd"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
