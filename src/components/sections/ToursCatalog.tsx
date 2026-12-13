import { useState } from "react";
import Link from "@/compat/link";
import Image from "@/compat/image";
import { type TourCategory, type TourDetail } from "@/lib/tours";
import {
  ArrowIcon,
  ClockIcon,
  RoutePath,
  TourBadge,
  tourNumber,
} from "@/components/tours/TourOrnaments";

type SpreadLayout = {
  image: string;
  text: string;
  aspect: string;
  radius: string;
  offset: string;
  stamp: string;
};

const LAYOUT_FALLBACK: SpreadLayout = {
  image: "md:col-span-7",
  text: "md:col-span-5",
  aspect: "aspect-[16/11]",
  radius: "rounded-[2rem] rounded-tl-[6rem] lg:rounded-tl-[10rem]",
  offset: "translate-x-4",
  stamp: "-bottom-6 right-6",
};

// One composition per position, cycled: wide left, arch right, wide left, pebble right.
const LAYOUTS: SpreadLayout[] = [
  LAYOUT_FALLBACK,
  {
    image: "mx-auto w-full max-w-md md:order-2 md:col-span-5 md:col-start-8 md:max-w-none",
    text: "md:order-1 md:col-span-6",
    aspect: "aspect-[4/5]",
    radius: "rounded-t-full rounded-b-[2rem]",
    offset: "-translate-x-4",
    stamp: "-left-2 bottom-8 sm:-left-6",
  },
  {
    image: "md:col-span-7",
    text: "md:col-span-5",
    aspect: "aspect-[16/11]",
    radius: "rounded-[2rem] rounded-br-[6rem] lg:rounded-br-[10rem]",
    offset: "translate-x-4",
    stamp: "-top-6 right-6",
  },
  {
    image: "mx-auto w-full max-w-md md:order-2 md:col-span-5 md:col-start-8 md:max-w-none",
    text: "md:order-1 md:col-span-6",
    aspect: "aspect-square",
    radius: "rounded-[58%_42%_47%_53%/48%_55%_45%_52%]",
    offset: "-translate-x-4",
    stamp: "-left-2 top-6 sm:-left-4",
  },
];

type Labels = {
  filters: Record<TourCategory, string>;
  showing: string;
  route: string;
  perPerson: string;
  priceOnRequest: string;
  viewDetails: string;
  book: string;
};

export function ToursCatalog({
  tours,
  labels,
  locale,
  contactHref,
}: {
  tours: TourDetail[];
  labels: Labels;
  locale: string;
  contactHref: string;
}) {
  const [category, setCategory] = useState<TourCategory>("all");
  const keys: TourCategory[] = ["all", "city", "street-art", "culinary"];

  const counts: Record<TourCategory, number> = {
    all: tours.length,
    city: tours.filter((t) => t.category === "city").length,
    "street-art": tours.filter((t) => t.category === "street-art").length,
    culinary: tours.filter((t) => t.category === "culinary").length,
  };

  const visible =
    category === "all"
      ? tours
      : tours.filter((tour) => tour.category === category);

  return (
    <>
      {/* Filter bar */}
      <div className="mb-16 flex flex-col justify-between gap-5 border-b border-bamboo-300 pb-6 sm:flex-row sm:items-end lg:mb-24">
        <div className="flex flex-wrap gap-x-7 gap-y-3" role="group" aria-label="Tour categories">
          {keys.map((key) => {
            const active = category === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(key)}
                className={`group/filter inline-flex cursor-pointer items-baseline gap-2 border-b-2 pb-2 text-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-700 sm:text-xl ${
                  active
                    ? "border-primary-700"
                    : "border-transparent hover:border-bamboo-400"
                }`}
              >
                <span className={active ? "text-primary-800" : "text-gray-700"}>
                  {labels.filters[key]}
                </span>
                <span className={`tour-numeral text-sm ${active ? "tour-numeral-active" : ""}`}>
                  {counts[key]}
                </span>
              </button>
            );
          })}
        </div>

        <p className="text-sm text-secondary-700" aria-live="polite">
          {visible.length} {labels.showing}
        </p>
      </div>

      {/* Editorial spreads: each tour gets its own composition */}
      <div className="space-y-24 lg:space-y-36">
        {visible.map((tour) => {
          const number = tours.indexOf(tour);
          const layout = LAYOUTS[number % LAYOUTS.length] ?? LAYOUT_FALLBACK;
          const detailHref = `/${locale}/${tour.slug}`;
          return (
            <article
              key={tour.id}
              className="group grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-10 lg:gap-16"
            >
              {/* Photograph in its own shape, with a bamboo-toned shadow shape behind */}
              <div className={`tour-reveal relative ${layout.image}`}>
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 translate-y-4 bg-bamboo-200 ${layout.offset} ${layout.radius}`}
                />
                <Link
                  href={detailHref}
                  className={`relative block overflow-hidden bg-bamboo-100 ${layout.aspect} ${layout.radius}`}
                >
                  <Image
                    src={tour.image}
                    alt={tour.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 55vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </Link>
                {tour.price && (
                  <p
                    className={`absolute flex h-24 w-24 flex-col items-center justify-center rounded-full bg-primary-800 shadow-lg sm:h-28 sm:w-28 ${layout.stamp}`}
                  >
                    <span className="text-2xl leading-none text-white sm:text-3xl">{tour.price}</span>
                    <span className="mt-1 text-[11px] leading-none text-white">{labels.perPerson}</span>
                  </p>
                )}
              </div>

              {/* Words */}
              <div className={`tour-reveal ${layout.text}`}>
                <div className="flex items-end gap-5">
                  <span className="tour-numeral text-7xl lg:text-8xl">{tourNumber(number)}</span>
                  <div className="flex flex-col gap-2 pb-2">
                    <TourBadge dotClass={tour.badgeDotClass}>{tour.badge}</TourBadge>
                    <span className="inline-flex items-center gap-1.5 text-sm text-gray-700">
                      <ClockIcon className="h-4 w-4 text-primary-700" />
                      {tour.duration}
                    </span>
                  </div>
                </div>

                <Link href={detailHref} className="mt-6 block">
                  <h3 className="text-3xl leading-[1.15] text-gray-900 transition-colors group-hover:text-primary-800 lg:text-4xl">
                    {tour.title}
                  </h3>
                </Link>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-800 lg:text-lg">
                  {tour.shortDescription}
                </p>

                <div className="mt-7 border-l-2 border-bamboo-400 pl-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-primary-900">{labels.route}</p>
                  <RoutePath stops={tour.stops} label={labels.route} className="mt-3" />
                </div>

                <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
                  {!tour.price && (
                    <span className="text-sm text-gray-800">{labels.priceOnRequest}</span>
                  )}
                  <Link
                    href={detailHref}
                    className="group/details inline-flex items-center gap-3 border-b border-primary-700 pb-1 text-base text-primary-800 transition-colors hover:border-primary-900"
                  >
                    {labels.viewDetails}
                    <ArrowIcon className="h-5 w-5 transition-transform duration-300 group-hover/details:translate-x-1" />
                  </Link>
                  <Link
                    href={
                      tour.bookingUrl ??
                      `${contactHref}?tour=${encodeURIComponent(tour.id)}`
                    }
                    className="inline-flex items-center rounded-full bg-primary-800 px-7 py-3 text-base transition-colors hover:bg-primary-900"
                  >
                    <span className="text-white">{labels.book}</span>
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
