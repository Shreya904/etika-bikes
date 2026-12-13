import { Link as RouterLink } from "@tanstack/react-router";
import Link from "@/compat/link";
import { Container } from "@/components/ui/Container";
import { HeroImageLightbox } from "./HeroImageLightbox";
import Image from "@/compat/image";
import { useSiteTours, useTourBookable } from "@/lib/site-tours";
import type { TourDetail } from "@/lib/tours";
import {
  ArrowIcon,
  BambooStalks,
  RoutePath,
  TourBadge,
  tourNumber,
} from "@/components/tours/TourOrnaments";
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
  // When online booking is on and this tour can be booked, the button opens the request form.
  const bookingEnabled = useTourBookable(tour);
  const t = uiCopy[locale] ?? uiCopy.en;
  const toursHref = getFullPath("bambooBikeTours", locale);
  const bookingHref =
    tour.bookingUrl ??
    `${getFullPath("contact", locale)}?tour=${encodeURIComponent(tour.id)}`;

  const tours = useSiteTours(locale);
  const position = tours.findIndex((item) => item.id === tour.id);
  const previous = tours[(position - 1 + tours.length) % tours.length];
  const next = tours[(position + 1) % tours.length];
  const neighbours = [
    { item: previous, direction: "left" as const },
    { item: next, direction: "right" as const },
  ];

  return (
    <div className="overflow-x-clip bg-bamboo-50">
      {/* Introduction: photograph in an organic frame beside the title */}
      <section className="relative">
        <BambooStalks className="pointer-events-none absolute -left-4 bottom-0 hidden h-[26rem] text-bamboo-200 2xl:block" />
        <Container maxWidth="2xl" className="relative pb-16 pt-8 lg:pb-24 lg:pt-12">
          <Link
            href={toursHref}
            className="group/back inline-flex items-center gap-3 text-sm text-primary-800 transition-colors hover:text-primary-900"
          >
            <ArrowIcon
              direction="left"
              className="h-5 w-5 transition-transform duration-300 group-hover/back:-translate-x-1"
            />
            {t.backToTours}
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:mt-10 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="relative lg:order-2 lg:col-span-6">
              <div
                aria-hidden="true"
                className="absolute inset-0 -translate-x-4 translate-y-4 rounded-[2rem] rounded-tr-[6rem] bg-bamboo-200 sm:rounded-tr-[12rem] lg:-translate-x-6 lg:translate-y-6"
              />
              <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] rounded-tr-[6rem] bg-bamboo-100 sm:rounded-tr-[12rem]">
                <HeroImageLightbox src={tour.image} alt={tour.title} locale={locale} />
              </div>
              <span
                aria-hidden="true"
                className={`absolute -bottom-3 left-8 h-6 w-24 rounded-full ${tour.badgeDotClass}`}
              />
            </div>

            <div className="lg:order-1 lg:col-span-6">
              <div className="flex items-end gap-5">
                <span className="tour-numeral text-7xl lg:text-8xl">
                  {tourNumber(Math.max(position, 0))}
                </span>
                <div className="pb-2">
                  <TourBadge dotClass={tour.badgeDotClass}>
                    {tour.badge} · {tour.duration}
                  </TourBadge>
                </div>
              </div>

              <h1 className="mt-6 text-4xl leading-[1.1] text-gray-900 sm:text-5xl xl:text-6xl">
                {tour.title}
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-800 lg:text-xl">
                {tour.shortDescription}
              </p>

              <dl className="mt-9 flex flex-wrap gap-x-12 gap-y-6 border-t border-bamboo-300 pt-7">
                <div>
                  <dt className="text-xs uppercase tracking-[0.2em] text-primary-900">{t.duration}</dt>
                  <dd className="mt-2 text-3xl text-gray-900">{tour.duration}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.2em] text-primary-900">{t.price}</dt>
                  <dd className="mt-2 flex items-baseline gap-2">
                    {tour.price ? (
                      <>
                        <span className="text-3xl text-gray-900">{tour.price}</span>
                        <span className="text-sm text-gray-700">{t.perPerson}</span>
                      </>
                    ) : (
                      <span className="text-xl text-gray-900">{t.priceOnRequest}</span>
                    )}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </Container>
      </section>

      {/* Route overview: the stops as a single line */}
      <section className="border-y border-bamboo-200 bg-white py-8 lg:py-10">
        <Container maxWidth="2xl">
          <div className="grid gap-4 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-center lg:gap-12">
            <p className="text-xs uppercase tracking-[0.2em] text-primary-900">{t.route}</p>
            <RoutePath stops={tour.stops} label={t.route} className="lg:text-base" />
          </div>
        </Container>
      </section>

      {/* Itinerary beside the practical summary */}
      <section className="py-16 lg:py-28">
        <Container maxWidth="2xl">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-7">
              <h2 className="tour-reveal text-3xl leading-[1.15] text-gray-900 sm:text-4xl lg:text-5xl">
                {t.sitesHeading}
              </h2>
              <p className="tour-reveal mt-5 max-w-2xl text-lg leading-relaxed text-gray-800">
                {tour.sitesIntro}
              </p>

              {/* A bamboo stem: one node per stop */}
              <ol className="relative mt-12">
                <span
                  aria-hidden="true"
                  className="absolute bottom-6 left-[1.4rem] top-6 w-1 rounded-full bg-bamboo-300 sm:left-[1.9rem]"
                />
                {tour.keySites.map((site, index) => (
                  <li
                    key={site.name}
                    className="tour-reveal relative grid grid-cols-[3rem_minmax(0,1fr)] gap-5 pb-10 last:pb-0 sm:grid-cols-[4rem_minmax(0,1fr)] sm:gap-8"
                  >
                    <span className="relative flex h-12 w-12 items-center justify-center rounded-full border-2 border-primary-700 bg-bamboo-50 text-base text-primary-800 sm:h-16 sm:w-16 sm:text-xl">
                      {tourNumber(index)}
                    </span>
                    <div className="pt-1 sm:pt-3">
                      <h3 className="text-2xl leading-snug text-gray-900">{site.name}</h3>
                      <p className="mt-2 max-w-xl text-base leading-relaxed text-gray-800">
                        {site.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="tour-reveal mt-14 rounded-[2rem] rounded-tl-[4rem] bg-bamboo-100 p-7 sm:p-10">
                <p className="text-lg leading-relaxed text-gray-900 lg:text-xl">
                  {tour.closingNarrative}
                </p>
              </div>
            </div>

            {/* Sticky summary: price, duration, existing booking link, what is included */}
            <aside className="lg:col-span-5 xl:col-span-4 xl:col-start-9">
              <div className="sticky top-24 overflow-hidden rounded-[2rem] rounded-br-[5rem] bg-white shadow-[0_30px_60px_-30px_rgba(49,39,26,0.35)]">
                <div aria-hidden="true" className={`h-2 w-full ${tour.badgeDotClass}`} />
                <div className="p-7 sm:p-9">
                  <div className="flex items-end justify-between gap-6 border-b border-bamboo-200 pb-6">
                    <div>
                      <span className="text-xs uppercase tracking-[0.2em] text-primary-900">
                        {t.price}
                      </span>
                      <div className="mt-2">
                        {tour.price ? (
                          <>
                            <span className="text-5xl leading-none text-gray-900">{tour.price}</span>
                            <span className="ml-2 text-sm text-gray-700">{t.perPerson}</span>
                          </>
                        ) : (
                          <span className="text-lg text-gray-900">{t.priceOnRequest}</span>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs uppercase tracking-[0.2em] text-primary-900">
                        {t.duration}
                      </span>
                      <div className="mt-2 text-xl text-gray-900">{tour.duration}</div>
                    </div>
                  </div>

                  {bookingEnabled ? (
                    <RouterLink
                      to="/$lang/booking/$tourId"
                      params={{ lang: locale, tourId: tour.id }}
                      className="group/book mt-7 flex w-full items-center justify-between gap-4 rounded-full bg-primary-800 py-3 pl-8 pr-3 text-base transition-colors hover:bg-primary-900"
                    >
                      <span className="text-white">{t.bookThisTour}</span>
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white transition-transform duration-300 group-hover/book:translate-x-1">
                        <ArrowIcon className="h-5 w-5 text-primary-800" />
                      </span>
                    </RouterLink>
                  ) : (
                    <Link href={bookingHref} className="group/book mt-7 flex w-full items-center justify-between gap-4 rounded-full bg-primary-800 py-3 pl-8 pr-3 text-base transition-colors hover:bg-primary-900">
                      <span className="text-white">{t.bookThisTour}</span>
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white transition-transform duration-300 group-hover/book:translate-x-1">
                        <ArrowIcon className="h-5 w-5 text-primary-800" />
                      </span>
                    </Link>
                  )}

                  <h3 className="mt-9 text-xs uppercase tracking-[0.2em] text-primary-900">
                    {t.includesTitle}
                  </h3>
                  <ul className="mt-4">
                    {tour.includes.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 border-t border-bamboo-200 py-3 text-sm leading-relaxed text-gray-800"
                      >
                        <svg
                          className="mt-1 h-4 w-4 shrink-0 text-primary-700"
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

      {/* Why ride this tour */}
      <section className="relative overflow-hidden bg-primary-900 py-20 lg:py-28">
        <BambooStalks className="pointer-events-none absolute right-0 bottom-0 hidden h-[24rem] text-primary-800 md:block lg:right-10 lg:h-[30rem]" />
        <Container maxWidth="2xl" className="relative">
          <h2 className="tour-reveal max-w-3xl text-3xl leading-[1.15] text-white sm:text-4xl lg:text-5xl">
            {t.experienceHeading}
          </h2>
          <div className="mt-12 grid gap-12 md:grid-cols-3 md:gap-10 lg:mt-16 lg:gap-16">
            {tour.pillars.map((pillar, index) => (
              <div key={pillar.title} className="tour-reveal border-t border-primary-600 pt-7">
                <span aria-hidden="true" className="text-5xl leading-none text-primary-400">
                  {tourNumber(index)}
                </span>
                <h3 className="mt-5 text-2xl leading-snug text-white">{pillar.title}</h3>
                <p className="mt-4 text-base leading-relaxed text-primary-100">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Move between tours */}
      {tours.length > 1 && (
        <nav aria-label={t.backToTours} className="py-16 lg:py-24">
          <Container maxWidth="2xl">
            <div className="grid gap-10 md:grid-cols-2 md:gap-8 lg:gap-16">
              {neighbours.map(({ item, direction }) =>
                item ? (
                  <Link
                    key={direction}
                    href={`/${locale}/${item.slug}`}
                    className={`group/tour grid grid-cols-[6rem_minmax(0,1fr)] items-center gap-5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-7 ${
                      direction === "right" ? "md:grid-cols-[minmax(0,1fr)_9rem] md:text-right" : ""
                    }`}
                  >
                    <span
                      className={`relative block aspect-square overflow-hidden bg-bamboo-100 ${
                        direction === "right"
                          ? "rounded-[2rem] rounded-tr-[4rem] md:order-2"
                          : "rounded-[2rem] rounded-tl-[4rem]"
                      }`}
                    >
                      <Image
                        src={item.image}
                        alt=""
                        fill
                        sizes="144px"
                        className="object-cover transition-transform duration-700 ease-out group-hover/tour:scale-110"
                      />
                    </span>
                    <span className="block min-w-0">
                      <span
                        className={`flex items-center gap-3 text-primary-800 ${
                          direction === "right" ? "md:justify-end" : ""
                        }`}
                      >
                        {direction === "left" && (
                          <ArrowIcon
                            direction="left"
                            className="h-5 w-5 transition-transform duration-300 group-hover/tour:-translate-x-1"
                          />
                        )}
                        <TourBadge dotClass={item.badgeDotClass}>{item.badge}</TourBadge>
                        {direction === "right" && (
                          <ArrowIcon className="h-5 w-5 transition-transform duration-300 group-hover/tour:translate-x-1" />
                        )}
                      </span>
                      <span className="mt-3 block text-xl leading-snug text-gray-900 transition-colors group-hover/tour:text-primary-800 lg:text-2xl">
                        {item.title}
                      </span>
                    </span>
                  </Link>
                ) : null,
              )}
            </div>

            <div className="mt-12 flex justify-center border-t border-bamboo-300 pt-10">
              <Link
                href={toursHref}
                className="inline-flex items-center border-b border-primary-700 pb-1 text-base text-primary-800 transition-colors hover:border-primary-900"
              >
                {t.backToTours}
              </Link>
            </div>
          </Container>
        </nav>
      )}

      <ToursSharedCta locale={locale} />
    </div>
  );
}
