"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { type TourCategory, type TourDetail } from "@/lib/tours";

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
      {/* Filter Bar */}
      <div className="mb-10 flex flex-col justify-between gap-4 border-b border-gray-200 pb-6 sm:flex-row sm:items-center">
        <div
          className="flex flex-wrap gap-2.5"
          role="group"
          aria-label="Tour categories"
        >
          {keys.map((key) => {
            const active = category === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(key)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-[#2f521e] text-white shadow-xs"
                    : "border border-gray-300 bg-white text-gray-800 hover:border-[#4d8233] hover:text-[#2f521e]"
                }`}
              >
                <span>{labels.filters[key]}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {counts[key]}
                </span>
              </button>
            );
          })}
        </div>

        <p className="text-sm font-medium text-gray-700" aria-live="polite">
          {visible.length} {labels.showing}
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((tour) => {
          const detailHref = `/${locale}/${tour.slug}`;
          return (
            <article
              key={tour.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4d8233] hover:shadow-lg"
            >
              {/* Clean Image — no floating text over photo */}
              <Link
                href={detailHref}
                className="relative block aspect-[16/10] overflow-hidden bg-gray-100"
              >
                <Image
                  src={tour.image}
                  alt={tour.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                {/* Metadata Row: Badge + Duration */}
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#eef5e9] px-3 py-1 text-xs font-bold text-[#244016]">
                    <span
                      className={`h-2 w-2 rounded-full ${tour.badgeDotClass}`}
                    />
                    {tour.badge}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-700">
                    <svg
                      className="h-4 w-4 text-[#4d8233]"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm.75-13a.75.75 0 00-1.5 0v5c0 .414.336.75.75.75h4a.75.75 0 000-1.5h-3.25V5z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {tour.duration}
                  </span>
                </div>

                {/* Title */}
                <Link href={detailHref} className="mt-4 block">
                  <h3 className="text-xl font-bold leading-snug text-gray-900 transition-colors group-hover:text-[#2f521e]">
                    {tour.title}
                  </h3>
                </Link>

                {/* Description */}
                <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-gray-700">
                  {tour.shortDescription}
                </p>

                {/* Route Stops */}
                <div className="mt-5 rounded-xl border-l-4 border-[#4d8233] bg-[#f4f8f1] px-3.5 py-2.5 text-xs leading-relaxed text-gray-800">
                  <span className="font-bold uppercase tracking-wide text-[#244016]">
                    {labels.route}:{" "}
                  </span>
                  <span className="font-medium">{tour.stops.join(" → ")}</span>
                </div>

                {/* Footer: Price + Actions */}
                <div className="mt-6 flex items-center justify-between gap-3 border-t border-gray-200 pt-5">
                  <div>
                    {tour.price ? (
                      <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-bold text-gray-900">
                          {tour.price}
                        </span>
                        <span className="text-xs font-medium text-gray-600">
                          {labels.perPerson}
                        </span>
                      </div>
                    ) : (
                      <span className="text-sm font-semibold text-gray-800">
                        {labels.priceOnRequest}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      href={detailHref}
                      className="rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-900 transition-colors hover:border-[#2f521e] hover:bg-[#f4f8f1] hover:text-[#244016]"
                    >
                      {labels.viewDetails}
                    </Link>
                    <Link
                      href={
                        tour.bookingUrl ??
                        `${contactHref}?tour=${encodeURIComponent(tour.id)}`
                      }
                      className="inline-flex items-center gap-2 rounded-xl bg-[#2f521e] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#4d8233]"
                    >
                      <svg
                        className="h-4 w-4"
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
                      {labels.book}
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
