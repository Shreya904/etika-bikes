"use client";

import { asset } from "@/lib/site-assets";
import { useState, useEffect, useCallback, type CSSProperties } from "react";
import Image from "@/compat/image";
import Link from "@/compat/link";
import { useParams } from "@/compat/navigation";
import { type Locale } from "@/i18n";
import { getFullPath } from "@/lib/routes";
import { Container } from "@/components/ui/Container";
import { WheelRings } from "@/components/decor/BikeDecor";
import { ArrowIcon } from "@/components/tours/TourOrnaments";

const FIRST_SLIDE = "https://images.unsplash.com/photo-1571188654248-7a89213915f7";
// The same first photo at three widths, so phones do not download the desktop size.
const FIRST_SLIDE_SRCSET = [828, 1280, 1920]
  .map((width) => `${FIRST_SLIDE}?w=${width}&q=85&fit=crop&auto=format ${width}w`)
  .join(", ");

const slides = [
  {
    id: 0,
    image: `${FIRST_SLIDE}?w=1920&q=85&fit=crop&auto=format`,
    alt: "Cyclist on a scenic mountain road surrounded by nature",
  },
  {
    id: 1,
    image: asset("/assets/Bamboo forest.jpg"),
    alt: "Bamboo forest — the raw material behind every Etika bicycle",
  },
  {
    id: 2,
    image: asset("/assets/Workshop2.jpeg"),
    alt: "Craftsman working on a handmade bicycle frame in a workshop",
  },
  {
    id: 3,
    image: asset("/assets/etikabikes.jpg"),
    alt: "Building your own bamboo bicycle with your hands",
  },
];

const copy: Record<
  Locale,
  {
    slides: { eyebrow: string; headline: string; sub: string }[];
    cta1: string;
    cta2: string;
  }
> = {
  en: {
    slides: [
      {
        eyebrow: "Handmade in Barcelona",
        headline: "Ride something worth\nbelieving in.",
        sub: "Bamboo bicycles built by hand — sustainable, unique, and unmistakably yours.",
      },
      {
        eyebrow: "From the forest to the street",
        headline: "Nature is the\nbest engineer.",
        sub: "We source bamboo grown in Catalonia and turn it into frames that last a lifetime.",
      },
      {
        eyebrow: "Etika Workshop",
        headline: "Craft, not\nfactory.",
        sub: "Every joint wrapped by hand. Every frame tested and certified. Zero compromise.",
      },
      {
        eyebrow: "Build your own",
        headline: "Your bike,\nyour hands.",
        sub: "Join our self-build workshop and leave with a fully functional bamboo bicycle you made yourself.",
      },
    ],
    cta1: "Discover our bikes",
    cta2: "Visit the workshop",
  },
  es: {
    slides: [
      {
        eyebrow: "Fabricadas a mano en Barcelona",
        headline: "Pedalea algo en lo\nque creer.",
        sub: "Bicicletas de bambú hechas a mano — sostenibles, únicas e inconfundiblemente tuyas.",
      },
      {
        eyebrow: "Del bosque a la calle",
        headline: "La naturaleza es\nel mejor ingeniero.",
        sub: "Usamos bambú cultivado en Cataluña y lo convertimos en cuadros que duran toda la vida.",
      },
      {
        eyebrow: "Taller Etika",
        headline: "Artesanía,\nno fábrica.",
        sub: "Cada unión envuelta a mano. Cada cuadro probado y certificado. Sin concesiones.",
      },
      {
        eyebrow: "Construye la tuya",
        headline: "Tu bici,\ntus manos.",
        sub: "Únete a nuestro taller de autoconstrucción y vete con una bicicleta de bambú que hiciste tú mismo.",
      },
    ],
    cta1: "Descubre nuestras bicis",
    cta2: "Visita el taller",
  },
  ca: {
    slides: [
      {
        eyebrow: "Fetes a mà a Barcelona",
        headline: "Pedala alguna cosa\nen la qual creure.",
        sub: "Bicicletes de bambú fetes a mà — sostenibles, úniques i inconfusiblement teves.",
      },
      {
        eyebrow: "Del bosc al carrer",
        headline: "La natura és\nel millor enginyer.",
        sub: "Usem bambú conreat a Catalunya i el convertim en quadres que duren tota la vida.",
      },
      {
        eyebrow: "Taller Etika",
        headline: "Artesania,\nno fàbrica.",
        sub: "Cada unió embolicada a mà. Cada quadre provat i certificat. Sense concessions.",
      },
      {
        eyebrow: "Construeix la teva",
        headline: "La teva bici,\nles teves mans.",
        sub: "Uneix-te al nostre taller d'autoconstrucció i marxa amb una bicicleta de bambú que has fet tu mateix.",
      },
    ],
    cta1: "Descobreix les nostres bicis",
    cta2: "Visita el taller",
  },
};

export function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [playing, setPlaying] = useState(false);

  const params = useParams();
  const locale = (params.lang as Locale) ?? "en";
  const c = copy[locale] ?? copy.en;

  // Later slides fetch their photo only once they are up next, not on first load.
  const [wanted, setWanted] = useState<ReadonlySet<number>>(() => new Set([0]));
  useEffect(() => {
    setWanted((seen) => {
      const upNext = (current + 1) % slides.length;
      if (seen.has(current) && seen.has(upNext)) return seen;
      return new Set([...seen, current, upNext]);
    });
  }, [current]);

  const goTo = useCallback((index: number) => setCurrent(index), []);
  const next = useCallback(() => setCurrent((value) => (value + 1) % slides.length), []);
  const prev = useCallback(
    () => setCurrent((value) => (value - 1 + slides.length) % slides.length),
    [],
  );

  // Decided after mount: visitors who prefer reduced motion get a still first slide.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing || isHovered) return;
    const timer = setInterval(next, 5500);
    return () => clearInterval(timer);
  }, [playing, isHovered, next]);

  const slide = c.slides[current];
  if (!slide) return null;

  const roundButton =
    "flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-primary-600 transition-colors hover:border-white hover:bg-primary-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

  return (
    <div className="bg-bamboo-50">
      <section
        className="relative isolate overflow-hidden rounded-bl-[3.5rem] bg-primary-900 lg:rounded-bl-[7rem]"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Photograph stage: unobstructed, in a deep organic curve */}
        <div className="relative h-[42svh] min-h-72 overflow-hidden rounded-bl-[5rem] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[54%] lg:rounded-bl-[15rem]">
          {slides.map((s, i) => (
            <div
              key={s.id}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                i === current ? "opacity-100" : "opacity-0"
              }`}
            >
              {wanted.has(i) && (
                <Image
                  src={s.image}
                  {...(i === 0 ? { srcSet: FIRST_SLIDE_SRCSET } : {})}
                  alt={s.alt}
                  fill
                  priority={i === 0}
                  className={`object-cover transition-transform duration-[7000ms] ease-out motion-reduce:transition-none ${
                    i === current ? "scale-100" : "scale-110"
                  }`}
                  sizes="(max-width: 1024px) 100vw, 54vw"
                />
              )}
            </div>
          ))}
        </div>

        {/* A wheel, half tucked behind the fold between words and photograph */}
        <WheelRings className="wheel-spin pointer-events-none absolute -bottom-44 left-[60%] hidden h-[24rem] w-[24rem] -translate-x-1/2 text-bamboo-200 opacity-70 lg:block" />

        <Container maxWidth="2xl" className="relative">
          <div className="flex flex-col justify-center py-10 sm:py-14 lg:min-h-[min(46rem,calc(100svh-5rem))] lg:w-[43%] lg:py-20">
            <div key={current}>
              <div className="rise-in flex items-center gap-4">
                <span className="h-px w-10 bg-bamboo-300" />
                <span className="text-xs uppercase tracking-[0.22em] text-white">
                  {slide.eyebrow}
                </span>
              </div>

              <h1
                className="rise-in mt-6 whitespace-pre-line text-4xl leading-[1.08] text-white sm:text-5xl lg:text-[2.75rem] xl:text-[3.25rem] 2xl:text-7xl"
                style={{ "--rise-delay": "90ms" } as CSSProperties}
              >
                {slide.headline}
              </h1>

              <p
                className="rise-in mt-6 max-w-md text-base leading-relaxed text-white sm:text-lg"
                style={{ "--rise-delay": "180ms" } as CSSProperties}
              >
                {slide.sub}
              </p>
            </div>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href={getFullPath("creations", locale)}
                className="group/cta inline-flex items-center gap-4 rounded-full bg-white py-2 pl-7 pr-2 text-sm text-primary-900 transition-colors hover:bg-bamboo-100"
              >
                {c.cta1}
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-700 transition-transform duration-300 group-hover/cta:translate-x-0.5">
                  <ArrowIcon className="h-4 w-4 text-white" />
                </span>
              </Link>
              <Link
                href={getFullPath("workshop", locale)}
                className="inline-flex items-center rounded-full border border-primary-500 px-7 py-3 text-sm transition-colors hover:border-white hover:bg-primary-800"
              >
                <span className="text-white">{c.cta2}</span>
              </Link>
            </div>

            {/* Slide controls */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-5 border-t border-primary-700 pt-6 lg:mt-14">
              <div className="flex items-center gap-1">
                {slides.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Go to slide ${i + 1}`}
                    aria-current={i === current ? "true" : undefined}
                    className="group/dot flex h-11 cursor-pointer items-center gap-2 px-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span className={`text-sm text-white ${i === current ? "" : "opacity-50"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`h-px bg-bamboo-300 transition-[width] duration-500 ${
                        i === current ? "w-10" : "w-0 group-hover/dot:w-4"
                      }`}
                    />
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2.5">
                <button type="button" onClick={prev} aria-label="Previous slide" className={roundButton}>
                  <ArrowIcon direction="left" className="h-5 w-5 text-white" />
                </button>
                <button
                  type="button"
                  onClick={() => setPlaying((value) => !value)}
                  aria-label={playing ? "Pause slides" : "Play slides"}
                  className={roundButton}
                >
                  <svg className="h-4 w-4 text-white" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    {playing ? <path d="M7 5h3v14H7zM14 5h3v14h-3z" /> : <path d="M8 5.14v14l11-7-11-7z" />}
                  </svg>
                </button>
                <button type="button" onClick={next} aria-label="Next slide" className={roundButton}>
                  <ArrowIcon className="h-5 w-5 text-white" />
                </button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
