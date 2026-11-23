import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { HeroImageLightbox } from "./HeroImageLightbox";
import type { TourDetail } from "@/lib/tours";
import { type Locale } from "@/i18n";
import { getFullPath } from "@/lib/routes";
import { ToursSharedCta } from "@/components/sections/SharedToursCta";

const uiCopy: Record<
  Locale,
  {
    backToTours: string;
    bookThisTour: string;
    duration: string;
    price: string;
    perPerson: string;
    priceOnRequest: string;
    includesTitle: string;
    route: string;
    sitesHeading: string;
    experienceHeading: string;
    readyHeading: string;
  }
> = {
  en: {
    backToTours: "All Bamboo Bike Tours",
    bookThisTour: "Book this tour",
    duration: "Duration",
    price: "Price",
    perPerson: "per person",
    priceOnRequest: "Contact for pricing",
    includesTitle: "Includes",
    route: "Route overview",
    sitesHeading: "Key Sites and Neighborhoods Explored",
    experienceHeading: "Why Ride This Tour",
    readyHeading: "Ready to Ride?",
  },
  es: {
    backToTours: "Todos los Tours en Bici de Bambú",
    bookThisTour: "Reservar este tour",
    duration: "Duración",
    price: "Precio",
    perPerson: "por persona",
    priceOnRequest: "Consultar precio",
    includesTitle: "Incluye",
    route: "Recorrido",
    sitesHeading: "Lugares Clave y Barrios Explorados",
    experienceHeading: "Por Qué Elegir Este Tour",
    readyHeading: "¿Listo para Pedalear?",
  },
  ca: {
    backToTours: "Tots els Tours en Bici de Bambú",
    bookThisTour: "Reservar aquest tour",
    duration: "Durada",
    price: "Preu",
    perPerson: "per persona",
    priceOnRequest: "Consultar preu",
    includesTitle: "Inclou",
    route: "Recorregut",
    sitesHeading: "Llocs Clau i Barris Explorats",
    experienceHeading: "Per Què Triar Aquest Tour",
    readyHeading: "Preparat per Pedalar?",
  },
};

export function TourDetailPage({
  locale,
  tour,
}: {
  locale: Locale;
  tour: TourDetail;
}) {
  const t = uiCopy[locale] ?? uiCopy.en;
  const toursHref = getFullPath("bambooBikeTours", locale);
  const bookingHref =
    tour.bookingUrl ??
    `${getFullPath("contact", locale)}?tour=${encodeURIComponent(tour.id)}`;

  return (
    <div className="bg-[#f8f9f6]">
      {/* Editorial Split Hero: Clean Text Left, Interactive Zoomable Image Right */}
      <section className="border-b border-gray-200 bg-white py-12 lg:py-20">
        <Container maxWidth="2xl">
          <Link
            href={toursHref}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#2f521e] transition-colors hover:text-[#4d8233]"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M17 10a.75.75 0 01-.75.75H5.612l4.158 3.96a.75.75 0 11-1.04 1.08l-5.5-5.25a.75.75 0 010-1.08l5.5-5.25a.75.75 0 111.04 1.08L5.612 9.25H16.25A.75.75 0 0117 10z"
                clipRule="evenodd"
              />
            </svg>
            {t.backToTours}
          </Link>

          <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Title, Summary & Route Stops */}
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#eef5e9] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#244016]">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${tour.badgeDotClass}`}
                />
                {tour.badge} · {tour.duration}
              </span>

              <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl">
                {tour.title}
              </h1>

              <p className="mt-5 text-lg leading-relaxed text-gray-700">
                {tour.shortDescription}
              </p>

              <div className="mt-7 border-t border-gray-200 pt-6">
                <p className="text-xs font-bold uppercase tracking-wider text-[#244016]">
                  {t.route}
                </p>
                <ul className="mt-3 flex flex-wrap gap-2" aria-label={t.route}>
                  {tour.stops.map((stop) => (
                    <li
                      key={stop}
                      className="rounded-full border border-gray-200 bg-[#f4f8f1] px-3.5 py-1.5 text-sm font-medium text-gray-800"
                    >
                      {stop}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: Unobstructed Click-to-Expand & Zoomable Image */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-gray-100 shadow-xl">
                <HeroImageLightbox
                  src={tour.image}
                  alt={tour.title}
                  locale={locale}
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Main Content + Sticky Booking Sidebar */}
      <section className="py-16 lg:py-24">
        <Container maxWidth="2xl">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Column: Key Sites, Narrative & Pillars */}
            <div className="space-y-16 lg:col-span-8">
              {/* Key Sites & Neighborhoods */}
              <div>
                <h2 className="text-2xl font-bold uppercase tracking-wide text-gray-900 sm:text-3xl">
                  {t.sitesHeading}
                </h2>
                <p className="mt-3 text-base text-gray-700">
                  {tour.sitesIntro}
                </p>

                <ol className="mt-8 space-y-4">
                  {tour.keySites.map((site, index) => (
                    <li
                      key={site.name}
                      className="flex gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-xs"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2f521e] text-sm font-bold text-white">
                        {index + 1}
                      </span>
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">
                          {site.name}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-gray-700">
                          {site.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>

                <p className="mt-8 text-base leading-relaxed text-gray-700">
                  {tour.closingNarrative}
                </p>
              </div>

              {/* 3 Experience Pillars */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                  {t.experienceHeading}
                </h2>
                <div className="mt-6 grid gap-6 sm:grid-cols-3">
                  {tour.pillars.map((pillar) => (
                    <div
                      key={pillar.title}
                      className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs"
                    >
                      <div className="mb-3 h-1.5 w-10 rounded-full bg-[#4d8233]" />
                      <h3 className="text-lg font-bold text-gray-900">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-gray-700">
                        {pillar.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Column: Sticky Booking Summary Card */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
                <div className="flex items-baseline justify-between border-b border-gray-200 pb-5">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#244016]">
                      {t.price}
                    </span>
                    <div className="mt-1">
                      {tour.price ? (
                        <>
                          <span className="text-4xl font-bold text-gray-900">
                            {tour.price}
                          </span>
                          <span className="ml-1.5 text-sm text-gray-600">
                            {t.perPerson}
                          </span>
                        </>
                      ) : (
                        <span className="text-lg font-bold text-gray-900">
                          {t.priceOnRequest}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#244016]">
                      {t.duration}
                    </span>
                    <div className="mt-1 text-lg font-bold text-gray-900">
                      {tour.duration}
                    </div>
                  </div>
                </div>

                <Link
                  href={bookingHref}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#2f521e] px-6 py-4 text-base font-semibold text-white transition-all hover:bg-[#4d8233] hover:shadow-md"
                >
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="9" cy="20" r="1" />
                    <circle cx="19" cy="20" r="1" />
                    <path d="M3 4h2l2.4 11.2a2 2 0 002 1.6h7.7a2 2 0 001.9-1.4L21 8H6" />
                  </svg>
                  {t.bookThisTour}
                </Link>

                <div className="mt-8">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900">
                    {t.includesTitle}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {tour.includes.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-gray-700"
                      >
                        <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#eef5e9] text-[#2f521e]">
                          <svg
                            className="h-3 w-3"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path
                              fillRule="evenodd"
                              d="M16.704 5.29a1 1 0 010 1.42l-7.5 7.5a1 1 0 01-1.415 0l-3.5-3.5a1 1 0 111.415-1.42l2.792 2.793 6.793-6.793a1 1 0 011.415 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>
      <ToursSharedCta locale={locale} />
    </div>
  );
}
