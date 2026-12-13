/**
 * BicyclesPageCms — live-CMS-backed bicycle catalogue.
 * One section per bicycle type; every name, photo, price and link comes from the CMS.
 */
import type { CSSProperties } from "react";
import Link from "@/compat/link";
import { FrameLines, NodeRule, WheelRings } from "@/components/decor/BikeDecor";
import { Container } from "@/components/ui/Container";
import { WorkshopClosing, WorkshopLabel } from "@/components/workshop/WorkshopParts";
import { type Locale } from "@/i18n";
import { BIKE_CATEGORIES, getBikePrice, getSafeCategory } from "@/lib/cms/bike-display";
import {
  type CmsBikeCategory,
  type CmsBikeDocument,
  getPublicMediaUrl,
  resolveCmsString,
} from "@/lib/cms/bikes-api";
import { getFullPath } from "@/lib/routes";
import { asset } from "@/lib/site-assets";
import { BikesEmptyState } from "./BikesEmptyState";

interface BicyclesPageCmsProps {
  locale: Locale;
  bikes: CmsBikeDocument[];
}

// ─── Wording (unchanged from the original page) ───────────────────────────────

const CATEGORY_LABELS: Record<CmsBikeCategory, Record<Locale, string>> = {
  ebike: { es: "EBIKES", en: "EBIKES", ca: "EBIKES" },
  classic: { es: "CLÁSICAS", en: "CLASSIC", ca: "CLÀSSIQUES" },
  prototype: { es: "PROTOTIPOS", en: "PROTOTYPES", ca: "PROTOTIPS" },
};

const CATEGORY_SUBTITLES: Record<CmsBikeCategory, Record<Locale, string>> = {
  ebike: {
    es: "Bicicletas eléctricas de bambú con tecnología avanzada para una movilidad urbana sostenible",
    en: "Electric bamboo bicycles with advanced technology for sustainable urban mobility",
    ca: "Bicicletes elèctriques de bambú amb tecnologia avançada per a una mobilitat urbana sostenible",
  },
  classic: {
    es: "Bicicletas clásicas de bambú con diseño atemporal y construcción artesanal",
    en: "Classic bamboo bicycles with timeless design and artisan construction",
    ca: "Bicicletes clàssiques de bambú amb disseny atemporal i construcció artesanal",
  },
  prototype: {
    es: "Proyectos experimentales que exploran nuevas posibilidades del bambú en diferentes disciplinas",
    en: "Experimental projects exploring new possibilities of bamboo in different disciplines",
    ca: "Projectes experimentals que exploren noves possibilitats del bambú en diferents disciplines",
  },
};

const PAGE_COPY = {
  eyebrow: { es: "Nuestras creaciones", en: "Our creations", ca: "Les nostres creacions" },
  title: {
    es: "Nuestras Bicicletas de Bambú",
    en: "Our Bamboo Bicycles",
    ca: "Les Nostres Bicicletes de Bambú",
  },
  subtitle: {
    es: "Cada bicicleta es única, hecha a mano en Barcelona con bambú sostenible",
    en: "Each bicycle is unique, handmade in Barcelona with sustainable bamboo",
    ca: "Cada bicicleta és única, feta a mà a Barcelona amb bambú sostenible",
  },
  viewDetails: { es: "Ver detalles", en: "View details", ca: "Veure detalls" },
  underConstruction: {
    es: "En construcción",
    en: "Under Construction",
    ca: "En construcció",
  },
  illustrationAlt: {
    es: "Ilustración: en construcción",
    en: "Under construction illustration",
    ca: "Il·lustració: en construcció",
  },
  closingLabel: { es: "Hecho para ti", en: "Made for you", ca: "Fet per a tu" },
  closingTitle: {
    es: "¿No encuentras lo que buscas?",
    en: "Can't find what you're looking for?",
    ca: "No trobes el que busques?",
  },
  closingText: {
    es: "Todas nuestras bicicletas se fabrican a medida. Cuéntanos tu proyecto y lo hacemos realidad.",
    en: "All our bicycles are custom-made. Tell us about your project and we'll make it happen.",
    ca: "Totes les nostres bicicletes es fabriquen a mida. Explica'ns el teu projecte i ho fem realitat.",
  },
  customBikes: { es: "Bicicletas a medida", en: "Custom bicycles", ca: "Bicicletes a mida" },
  contact: { es: "Contáctanos", en: "Contact us", ca: "Contacta'ns" },
} satisfies Record<string, Record<Locale, string>>;

// ─── Each bicycle type has its own setting ────────────────────────────────────

const CATEGORY_LOOK: Record<
  CmsBikeCategory,
  { section: string; rule: string; frame: string; headerSide: string }
> = {
  ebike: {
    section: "bg-white",
    rule: "var(--color-primary-600)",
    frame: "rounded-[1.75rem] rounded-tr-[4.5rem]",
    headerSide: "",
  },
  classic: {
    section: "bg-bamboo-50",
    rule: "var(--color-bamboo-500)",
    frame: "rounded-[1.75rem] rounded-tl-[4.5rem]",
    headerSide: "lg:order-last",
  },
  prototype: {
    section: "blueprint-grid bg-white",
    rule: "var(--color-primary-600)",
    frame: "rounded-[1.75rem] rounded-br-[4.5rem]",
    headerSide: "",
  },
};

function twoDigits(value: number): string {
  return String(value).padStart(2, "0");
}

/** Where the photo is anchored in its frame, from the CMS focal point when it has one. */
function focalPosition(media: unknown): CSSProperties | undefined {
  let value: unknown = media;
  for (let depth = 0; depth < 3 && value && typeof value === "object"; depth += 1) {
    const doc = value as Record<string, unknown>;
    const x = doc["focalX"];
    const y = doc["focalY"];
    if (typeof x === "number" && typeof y === "number") {
      return { objectPosition: `${x}% ${y}%` };
    }
    value = doc["url"];
  }
  return undefined;
}

// ─── Bicycle cards ────────────────────────────────────────────────────────────

/** A finished bicycle: photo first, then its name, model and the way to its page. */
function BikeCard({
  bike,
  locale,
  category,
  wide,
}: {
  bike: CmsBikeDocument;
  locale: Locale;
  category: CmsBikeCategory;
  wide: boolean;
}) {
  const imgSrc = getPublicMediaUrl(bike.heroImage?.url);
  const title = resolveCmsString(bike.title, locale);
  const modelName = resolveCmsString(bike.modelName, locale);
  const price = getBikePrice(bike, locale);
  const heroAlt = resolveCmsString(bike.heroImage?.alt, locale) || title || "Etika Bikes bicycle";
  const href = `/${locale}/${resolveCmsString(bike.slug, locale)}`;
  const focal = focalPosition(bike.heroImage?.url);

  return (
    <Link
      href={href}
      className={`group block rounded-[1.75rem] outline-offset-8 focus-visible:outline-2 focus-visible:outline-primary-700 ${
        wide ? "sm:grid sm:grid-cols-5 sm:items-end sm:gap-8 lg:gap-10" : ""
      }`}
    >
      <div
        className={`relative aspect-4/3 overflow-hidden bg-bamboo-100 ${CATEGORY_LOOK[category].frame} ${
          wide ? "sm:col-span-3" : ""
        }`}
      >
        {imgSrc ? (
          <img
            src={imgSrc}
            alt={heroAlt}
            loading="lazy"
            decoding="async"
            {...(focal ? { style: focal } : {})}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <FrameLines className="w-2/3 text-bamboo-400" />
          </div>
        )}
        {price && (
          <p className="absolute bottom-4 left-4 flex items-baseline gap-2 rounded-full bg-white/95 px-4 py-2 text-primary-900 shadow-sm">
            <span className="text-[0.65rem] uppercase tracking-[0.18em] text-primary-700">
              {price.label}
            </span>
            <span className="text-base text-primary-900">{price.formatted}</span>
          </p>
        )}
      </div>

      <div className={wide ? "mt-5 sm:col-span-2 sm:mt-0 sm:pb-2" : "mt-5"}>
        <p className="text-xs uppercase tracking-[0.22em] text-bamboo-700">
          {CATEGORY_LABELS[category][locale]}
        </p>
        <h3
          className={`mt-2 text-balance leading-tight text-primary-900 ${
            wide ? "text-3xl lg:text-4xl" : "text-2xl sm:text-3xl"
          }`}
        >
          {title}
        </h3>
        {modelName && <p className="mt-1.5 text-lg leading-snug text-gray-800">{modelName}</p>}
        <p className="mt-5 flex items-center gap-3 text-sm uppercase tracking-[0.18em] text-primary-800">
          <span
            aria-hidden="true"
            className="h-px w-8 bg-primary-700 transition-[width] duration-300 group-hover:w-14 group-focus-visible:w-14"
          />
          {PAGE_COPY.viewDetails[locale]}
        </p>
      </div>
    </Link>
  );
}

/** A bicycle still being built: a quiet row with no link, as before. */
function UnderConstructionCard({
  bike,
  locale,
  category,
}: {
  bike: CmsBikeDocument;
  locale: Locale;
  category: CmsBikeCategory;
}) {
  const imgSrc = getPublicMediaUrl(bike.heroImage?.url);
  const title = resolveCmsString(bike.title, locale);
  const heroAlt = resolveCmsString(bike.heroImage?.alt, locale) || title || "Etika Bikes bicycle";

  return (
    <div className="grid grid-cols-[6rem_minmax(0,1fr)] items-center gap-5 rounded-[1.5rem] border border-dashed border-bamboo-400 bg-white p-3 pr-5 sm:grid-cols-[7.5rem_minmax(0,1fr)]">
      <div className="aspect-square overflow-hidden rounded-[1.1rem] bg-bamboo-100">
        <img
          src={imgSrc || asset("/assets/bike-illustration.jpeg")}
          alt={imgSrc ? heroAlt : PAGE_COPY.illustrationAlt[locale]}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover opacity-80"
        />
      </div>
      <div className="min-w-0">
        <p className="text-[0.65rem] uppercase tracking-[0.22em] text-bamboo-700">
          {CATEGORY_LABELS[category][locale]}
        </p>
        <h3 className="mt-1 text-xl leading-snug text-primary-900">{title}</h3>
        <p className="mt-2 inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-primary-800">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-primary-600" />
          {PAGE_COPY.underConstruction[locale]}
        </p>
      </div>
    </div>
  );
}

// ─── Category section ─────────────────────────────────────────────────────────

function CategorySection({
  category,
  number,
  bikes,
  locale,
}: {
  category: CmsBikeCategory;
  number: number;
  bikes: CmsBikeDocument[];
  locale: Locale;
}) {
  if (bikes.length === 0) return null;

  const look = CATEGORY_LOOK[category];
  const published = bikes.filter((bike) => bike.status === "published");
  const underConstruction = bikes.filter((bike) => bike.status === "under-construction");
  const ruleStyle = { "--rule-color": look.rule } as CSSProperties;

  return (
    <section
      id={category}
      aria-labelledby={`${category}-title`}
      className={`relative scroll-mt-24 overflow-hidden pb-16 lg:pb-28 ${look.section}`}
    >
      {category === "ebike" && (
        <WheelRings className="wheel-spin pointer-events-none absolute -bottom-64 -left-56 hidden h-[34rem] w-[34rem] text-bamboo-100 lg:block" />
      )}
      {category === "classic" && (
        <FrameLines className="pointer-events-none absolute -right-10 bottom-8 hidden w-[24rem] text-bamboo-200 lg:block" />
      )}

      <Container maxWidth="2xl" className="relative">
        <div style={ruleStyle}>
          <NodeRule />
        </div>

        <div className="grid gap-10 pt-12 lg:grid-cols-12 lg:gap-16 lg:pt-20">
          <header className={`lg:col-span-4 ${look.headerSide}`}>
            <div className="lg:sticky lg:top-28">
              <p aria-hidden="true" className="tour-numeral text-6xl sm:text-7xl lg:text-8xl">
                {twoDigits(number)}
              </p>
              <h2
                id={`${category}-title`}
                className="mt-4 text-4xl leading-[1.08] text-primary-900 sm:text-5xl"
              >
                {CATEGORY_LABELS[category][locale]}
              </h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-gray-800">
                {CATEGORY_SUBTITLES[category][locale]}
              </p>
              {category === "prototype" && (
                <div aria-hidden="true" className="measure-rule mt-8 w-40" style={ruleStyle} />
              )}
            </div>
          </header>

          <div className="lg:col-span-8">
            {published.length > 0 && (
              <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:gap-x-10 lg:gap-y-16">
                {published.map((bike, index) => {
                  const wide = index === 0 && published.length % 2 === 1;
                  return (
                    <li key={bike.id} className={`tour-reveal ${wide ? "sm:col-span-2" : ""}`}>
                      <BikeCard bike={bike} locale={locale} category={category} wide={wide} />
                    </li>
                  );
                })}
              </ul>
            )}

            {underConstruction.length > 0 && (
              <ul
                className={`grid gap-4 sm:grid-cols-2 lg:gap-6 ${
                  published.length > 0 ? "mt-12 lg:mt-16" : ""
                }`}
              >
                {underConstruction.map((bike) => (
                  <li key={bike.id} className="tour-reveal">
                    <UnderConstructionCard bike={bike} locale={locale} category={category} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export function BicyclesPageCms({ locale, bikes }: BicyclesPageCmsProps) {
  const groups = BIKE_CATEGORIES.map((category) => ({
    category,
    bikes: bikes.filter((bike) => getSafeCategory(bike.category) === category),
  })).filter((group) => group.bikes.length > 0);

  return (
    <div className="overflow-x-clip bg-white">
      {/* Opening: the title and the collection's contents beside the workshop photo */}
      <section className="relative overflow-hidden bg-bamboo-50">
        <WheelRings className="wheel-spin pointer-events-none absolute -bottom-72 -right-56 h-[30rem] w-[30rem] text-bamboo-200 lg:-right-72 lg:h-[40rem] lg:w-[40rem]" />
        <Container maxWidth="2xl" className="relative">
          <div className="grid gap-10 pb-14 pt-10 lg:grid-cols-12 lg:items-center lg:gap-16 lg:pb-24 lg:pt-16">
            <div className="lg:col-span-6 xl:col-span-5">
              <div className="rise-in">
                <WorkshopLabel>{PAGE_COPY.eyebrow[locale]}</WorkshopLabel>
              </div>
              <h1
                className="rise-in mt-6 text-balance text-5xl leading-[1.04] text-primary-900 sm:text-6xl xl:text-7xl"
                style={{ "--rise-delay": "90ms" } as CSSProperties}
              >
                {PAGE_COPY.title[locale]}
              </h1>
              <p
                className="rise-in mt-6 max-w-xl text-xl leading-relaxed text-gray-900"
                style={{ "--rise-delay": "180ms" } as CSSProperties}
              >
                {PAGE_COPY.subtitle[locale]}
              </p>

              {groups.length > 0 && (
                <nav
                  aria-label={PAGE_COPY.title[locale]}
                  className="rise-in mt-10"
                  style={{ "--rise-delay": "270ms" } as CSSProperties}
                >
                  <ol className="border-t border-bamboo-300">
                    {groups.map((group, index) => (
                      <li key={group.category} className="border-b border-bamboo-300">
                        <a
                          href={`#${group.category}`}
                          className="group grid grid-cols-[3rem_minmax(0,1fr)_auto] items-baseline gap-3 py-4 outline-offset-4 focus-visible:outline-2 focus-visible:outline-primary-700"
                        >
                          <span className="tour-numeral text-2xl transition-colors group-hover:text-primary-700">
                            {twoDigits(index + 1)}
                          </span>
                          <span className="text-xl text-primary-900 transition-transform duration-300 group-hover:translate-x-1.5">
                            {CATEGORY_LABELS[group.category][locale]}
                          </span>
                          <span className="text-base text-bamboo-700">{group.bikes.length}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}
            </div>

            <div className="lg:col-span-6 xl:col-span-7">
              <div className="rise-in aspect-4/3 overflow-hidden rounded-[2rem] rounded-tl-[5rem] bg-bamboo-100 lg:aspect-[5/4] lg:rounded-tl-[11rem] xl:aspect-[16/11]">
                <img
                  src={asset("/assets/etikabikes.jpg")}
                  alt="Etika Bikes - Bamboo Bicycles"
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* The collection, one section per bicycle type */}
      {groups.length === 0 ? (
        <BikesEmptyState locale={locale} />
      ) : (
        groups.map((group, index) => (
          <CategorySection
            key={group.category}
            category={group.category}
            number={index + 1}
            bikes={group.bikes}
            locale={locale}
          />
        ))
      )}

      {/* Closing — always shown */}
      <WorkshopClosing
        label={PAGE_COPY.closingLabel[locale]}
        title={PAGE_COPY.closingTitle[locale]}
        decor="frame"
      >
        <p className="text-xl leading-relaxed">{PAGE_COPY.closingText[locale]}</p>
        <div className="flex flex-col gap-4 pt-4 sm:flex-row">
          <Link
            href={getFullPath("customBikes", locale)}
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-primary-700 px-8 py-3 text-base text-white transition-colors hover:bg-primary-800"
          >
            {PAGE_COPY.customBikes[locale]}
          </Link>
          <Link
            href={getFullPath("contact", locale)}
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-primary-700 px-8 py-3 text-base text-primary-800 transition-colors hover:bg-primary-700 hover:text-white"
          >
            {PAGE_COPY.contact[locale]}
          </Link>
        </div>
      </WorkshopClosing>
    </div>
  );
}
