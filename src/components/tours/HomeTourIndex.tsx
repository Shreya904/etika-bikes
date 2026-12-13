import { useState } from "react";
import Link from "@/compat/link";
import Image from "@/compat/image";
import type { TourDetail } from "@/lib/tours";
import { ArrowIcon, ClockIcon, TourBadge, tourNumber } from "./TourOrnaments";

const CARD_SHAPES = [
  "rounded-t-full rounded-b-3xl",
  "rounded-3xl rounded-tl-[6rem]",
  "rounded-3xl rounded-br-[6rem]",
  "rounded-[3rem]",
];

/**
 * Homepage tour previews. Desktop: an index of tours whose photo swaps as each
 * row is hovered or focused. Mobile: a swipeable strip of shaped photo cards.
 */
export function HomeTourIndex({
  tours,
  locale,
  label,
}: {
  tours: TourDetail[];
  locale: string;
  label: string;
}) {
  const [active, setActive] = useState(0);
  const activeTour = tours[active] ?? tours[0];

  return (
    <nav aria-label={label}>
      {/* Desktop: interactive index */}
      <div className="hidden gap-14 lg:grid lg:grid-cols-12 xl:gap-20">
        <div className="lg:col-span-5">
          <div className="sticky top-28">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-5 translate-y-5 rounded-t-full rounded-b-[2rem] bg-bamboo-200"
              />
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[2rem] bg-bamboo-100">
                {tours.map((tour, index) => (
                  <Image
                    key={tour.id}
                    src={tour.image}
                    alt=""
                    fill
                    sizes="40vw"
                    className={`object-cover transition-[opacity,transform] duration-700 ease-out ${
                      index === active ? "scale-100 opacity-100" : "scale-105 opacity-0"
                    }`}
                  />
                ))}
              </div>
              {activeTour?.price && (
                <span className="absolute -right-3 bottom-10 flex h-24 w-24 items-center justify-center rounded-full bg-primary-800 text-2xl text-white shadow-lg">
                  {activeTour.price}
                </span>
              )}
            </div>
          </div>
        </div>

        <ol className="border-t border-bamboo-300 lg:col-span-7">
          {tours.map((tour, index) => {
            const isActive = index === active;
            return (
              <li key={tour.id} className="border-b border-bamboo-300">
                <Link
                  href={`/${locale}/${tour.slug}`}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  className={`group/row grid grid-cols-[3.5rem_minmax(0,1fr)_auto] items-center gap-5 py-5 transition-[padding] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700 ${
                    isActive ? "pl-4" : "pl-0"
                  }`}
                >
                  <span
                    className={`tour-numeral text-3xl ${isActive ? "tour-numeral-active" : ""}`}
                  >
                    {tourNumber(index)}
                  </span>
                  <span className="block min-w-0">
                    <span
                      className={`block text-xl leading-snug transition-colors xl:text-2xl ${
                        isActive ? "text-primary-800" : "text-gray-900"
                      }`}
                    >
                      {tour.title}
                    </span>
                    <span className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1">
                      <TourBadge dotClass={tour.badgeDotClass}>{tour.badge}</TourBadge>
                      <span className="inline-flex items-center gap-1.5 text-sm text-gray-700">
                        <ClockIcon className="h-4 w-4 text-primary-700" />
                        {tour.duration}
                      </span>
                    </span>
                  </span>
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors ${
                      isActive
                        ? "border-primary-800 bg-primary-800 text-white"
                        : "border-bamboo-400 text-primary-800"
                    }`}
                  >
                    <ArrowIcon className={`h-5 w-5 ${isActive ? "text-white" : ""}`} />
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Mobile and tablet: swipeable photo cards */}
      <ol className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-6 sm:-mx-6 sm:px-6 lg:hidden">
        {tours.map((tour, index) => (
          <li key={tour.id} className="w-[76vw] max-w-xs shrink-0 snap-center sm:w-72">
            <Link href={`/${locale}/${tour.slug}`} className="block">
              <span className="relative block">
                <span
                  className={`relative block aspect-[4/5] overflow-hidden bg-bamboo-100 ${
                    CARD_SHAPES[index % CARD_SHAPES.length] ?? ""
                  }`}
                >
                  <Image
                    src={tour.image}
                    alt={tour.title}
                    fill
                    sizes="76vw"
                    className="object-cover"
                  />
                </span>
                {tour.price && (
                  <span className="absolute -bottom-3 right-3 flex h-16 w-16 items-center justify-center rounded-full bg-primary-800 text-lg text-white shadow-md">
                    {tour.price}
                  </span>
                )}
              </span>
              <span className="mt-5 flex items-baseline gap-3">
                <span className="tour-numeral text-3xl">{tourNumber(index)}</span>
                <TourBadge dotClass={tour.badgeDotClass}>{tour.badge}</TourBadge>
              </span>
              <span className="mt-2 block text-xl leading-snug text-gray-900">{tour.title}</span>
              <span className="mt-2 inline-flex items-center gap-1.5 text-sm text-gray-700">
                <ClockIcon className="h-4 w-4 text-primary-700" />
                {tour.duration}
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
