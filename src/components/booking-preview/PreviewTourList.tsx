import { Container } from "@/components/ui/Container";
import type { Locale } from "@/i18n";
import { formatPrice } from "@/lib/booking/copy";
import { previewCopy } from "@/lib/booking-preview/copy";
import type { PreviewTour } from "@/lib/booking-preview/mock";

import { primaryButton } from "../booking/BookingParts";

/** Step 1: the website's own tours, each with its prices and a booking button. */
export function PreviewTourList({
  locale,
  tours,
  onBook,
}: {
  locale: Locale;
  tours: PreviewTour[];
  onBook: (tourId: string) => void;
}) {
  const p = previewCopy(locale);
  return (
    <Container maxWidth="lg" className="pb-16 pt-10 lg:pb-24 lg:pt-14">
      <p className="text-xs uppercase tracking-[0.2em] text-primary-900">{p.toursEyebrow}</p>
      <h1 className="mt-3 max-w-3xl text-4xl leading-[1.1] text-gray-900 sm:text-5xl">
        {p.toursTitle}
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-800">{p.toursIntro}</p>

      <ul className="mt-12 space-y-12 lg:space-y-16">
        {tours.map((tour, index) => {
          const price = tour.pricing
            ? formatPrice(tour.pricing.adultPrice, tour.pricing.currency, locale)
            : null;
          const minor = tour.pricing
            ? formatPrice(
                tour.pricing.minorPrice ?? tour.pricing.adultPrice,
                tour.pricing.currency,
                locale,
              )
            : null;
          return (
            <li key={tour.id}>
              <article className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-10">
                <div
                  className={`min-w-0 md:col-span-5 ${index % 2 === 1 ? "md:order-2 md:col-start-8" : ""}`}
                >
                  <img
                    src={tour.image}
                    alt=""
                    width={800}
                    height={560}
                    loading={index === 0 ? "eager" : "lazy"}
                    fetchPriority={index === 0 ? "high" : "auto"}
                    className={`aspect-[10/7] w-full bg-bamboo-100 object-cover ${
                      index % 2 === 1
                        ? "rounded-[2rem] rounded-bl-[5rem]"
                        : "rounded-[2rem] rounded-br-[5rem]"
                    }`}
                  />
                </div>
                <div
                  className={`min-w-0 md:col-span-7 ${index % 2 === 1 ? "md:order-1 md:col-start-1 md:row-start-1" : ""}`}
                >
                  <p className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-primary-900">
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full ${tour.badgeDotClass}`}
                      aria-hidden="true"
                    />
                    <span className="text-primary-900">{tour.badge}</span>
                  </p>
                  <h2 className="mt-3 text-3xl leading-tight text-gray-900">{tour.title}</h2>
                  <p className="mt-3 text-lg leading-relaxed text-gray-800">
                    {tour.shortDescription}
                  </p>
                  <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-3 border-t border-bamboo-300 pt-5">
                    <div>
                      <dt className="sr-only">Duration</dt>
                      <dd className="text-xl text-gray-900">{tour.duration}</dd>
                    </div>
                    {price && minor ? (
                      <>
                        <div className="flex items-baseline gap-2">
                          <dt className="text-xs uppercase tracking-[0.2em] text-primary-900">
                            {p.adultPrice}
                          </dt>
                          <dd className="text-xl text-gray-900">{price}</dd>
                        </div>
                        <div className="flex items-baseline gap-2">
                          <dt className="text-xs uppercase tracking-[0.2em] text-primary-900">
                            {p.minorPrice}
                          </dt>
                          <dd className="text-xl text-gray-900">{minor}</dd>
                        </div>
                      </>
                    ) : null}
                  </dl>
                  {tour.pricing ? (
                    <button
                      type="button"
                      className={`${primaryButton} mt-6`}
                      onClick={() => onBook(tour.id)}
                      aria-label={`${p.book}: ${tour.title}`}
                    >
                      {p.book}
                    </button>
                  ) : (
                    <p className="mt-6 text-base text-gray-700">{p.noPrice}</p>
                  )}
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </Container>
  );
}
