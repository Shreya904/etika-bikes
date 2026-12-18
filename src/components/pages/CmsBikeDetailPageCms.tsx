/**
 * CmsBikeDetailPageCms — live-CMS-backed bicycle detail page.
 *
 * Renders a CmsBikeDocument (the projected API shape from GET /api/bicycles).
 * Data is fetched by the route loader and passed in as props; every name, text, photo,
 * film, specification and price shown here comes from the CMS.
 */
import type { CSSProperties } from "react";
import Link from "@/compat/link";
import { GalleryVideo } from "@/components/bikes/GalleryVideo";
import { NodeRule, WheelRings } from "@/components/decor/BikeDecor";
import { Container } from "@/components/ui/Container";
import { WorkshopLabel } from "@/components/workshop/WorkshopParts";
import { type Locale } from "@/i18n";
import { getBikePrice, getSafeCategory } from "@/lib/cms/bike-display";
import {
  type CmsBikeDocument,
  type NormalizedCmsGalleryItem,
  extractRichTextParagraphs,
  getMediaDimensions,
  getPublicMediaUrl,
  resolveCmsString,
} from "@/lib/cms/bikes-api";
import { getFullPath } from "@/lib/routes";
import { asset } from "@/lib/site-assets";
import { BikeSharedCta } from "./BikeSharedCta";
import { HeroImageLightbox } from "./HeroImageLightbox";
import { PrototypeStatusCard } from "./PrototypeStatusCard";

interface CmsBikeDetailPageCmsProps {
  locale: Locale;
  bike: CmsBikeDocument;
  gallery: NormalizedCmsGalleryItem[];
}

// ─── Wording (unchanged from the original page) ───────────────────────────────

const CATEGORY_BADGE: Record<CmsBikeDocument["category"], Record<Locale, string>> = {
  ebike: { es: "E-Bike", en: "E-Bike", ca: "E-Bike" },
  classic: { es: "Clásica", en: "Classic", ca: "Clàssica" },
  prototype: { es: "Prototipo", en: "Prototype", ca: "Prototip" },
};

const COPY = {
  // The catalogue's own title, used for the way back to it.
  catalogue: {
    es: "Nuestras Bicicletas de Bambú",
    en: "Our Bamboo Bicycles",
    ca: "Les Nostres Bicicletes de Bambú",
  },
  comingSoon: { es: "Próximamente", en: "Coming soon", ca: "Pròximament" },
  contact: { es: "Contactar", en: "Contact us", ca: "Contactar" },
  galleryTitle: {
    es: "Diseñada para cada detalle",
    en: "Designed for every detail",
    ca: "Dissenyada per a cada detall",
  },
  gallerySubtitle: {
    es: "Cada ángulo cuenta la historia del trabajo artesanal",
    en: "Every angle tells the story of the craft",
    ca: "Cada angle explica la història del treball artesanal",
  },
  prototypeGalleryTitle: {
    es: "Registro del prototipo",
    en: "Prototype log",
    ca: "Registre del prototip",
  },
  prototypeGallerySubtitle: {
    es: "Un proceso en evolución, documentado en cada etapa",
    en: "An evolving build documented at every stage",
    ca: "Un procés en evolució, documentat en cada etapa",
  },
  specsLabel: { es: "Especificaciones", en: "Specifications", ca: "Especificacions" },
  specsTitle: {
    es: "Componentes y Equipamiento",
    en: "Components & Equipment",
    ca: "Components i Equipament",
  },
  videoFallback: {
    es: "Tu navegador no puede reproducir este vídeo.",
    en: "Your browser does not support the video tag.",
    ca: "El teu navegador no pot reproduir aquest vídeo.",
  },
} satisfies Record<string, Record<Locale, string>>;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function BackToCatalogue({ locale }: { locale: Locale }) {
  return (
    <Link
      href={getFullPath("bicycles", locale)}
      className="group inline-flex min-h-11 items-center gap-3 text-sm uppercase tracking-[0.18em] text-primary-800 outline-offset-4 focus-visible:outline-2 focus-visible:outline-primary-700"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:-translate-x-1"
      >
        <path d="M19 12H5m6-6-6 6 6 6" />
      </svg>
      {COPY.catalogue[locale]}
    </Link>
  );
}

export function CmsBikeDetailPageCms({
  locale,
  bike,
  gallery: normalizedGallery,
}: CmsBikeDetailPageCmsProps) {
  const safeCategory = getSafeCategory(bike.category);
  const isPrototype = safeCategory === "prototype";

  // Resolve all potentially-localized string fields
  const title = resolveCmsString(bike.title, locale);
  const modelName = resolveCmsString(bike.modelName, locale);
  const heroAlt = resolveCmsString(bike.heroImage?.alt, locale) || title || "Etika Bikes bicycle";
  const price = getBikePrice(bike, locale);

  // Project rich text to paragraphs (handles localized LexicalDoc objects)
  const allParagraphs = extractRichTextParagraphs(bike.description, locale);
  const leadParagraph = allParagraphs[0] ?? "";
  const bodyParagraphs = allParagraphs.slice(1);
  // A long opening paragraph reads as text, a short one as a statement.
  const leadSize =
    leadParagraph.length > 220
      ? "text-xl leading-relaxed sm:text-2xl"
      : "text-2xl leading-snug sm:text-3xl lg:text-4xl";

  const heroSrc = getPublicMediaUrl(bike.heroImage?.url);
  const heroSize = getMediaDimensions(bike.heroImage?.url);
  // The photo keeps its own proportions (within reason), so the bicycle is never cut off.
  const heroRatio = heroSize ? clamp(heroSize.width / heroSize.height, 0.8, 1.6) : 4 / 3;
  const heroFrame: CSSProperties = {
    aspectRatio: heroRatio,
    maxWidth: `calc(76svh * ${heroRatio.toFixed(3)})`,
  };

  return (
    <div className="overflow-x-clip bg-white">
      {/* ── Opening: the bicycle itself, with its name beside it ─────────────── */}
      <section className="relative overflow-hidden bg-bamboo-50">
        <WheelRings className="wheel-spin pointer-events-none absolute -bottom-56 -right-56 h-[32rem] w-[32rem] text-bamboo-200 lg:h-[44rem] lg:w-[44rem]" />
        <Container maxWidth="2xl" className="relative">
          <nav aria-label={COPY.catalogue[locale]} className="pt-5 lg:pt-8">
            <BackToCatalogue locale={locale} />
          </nav>

          <div className="grid gap-8 pb-14 pt-6 lg:grid-cols-12 lg:items-center lg:gap-16 lg:pb-24 lg:pt-10">
            <div className="lg:order-last lg:col-span-7">
              <div
                className="rise-in relative ml-auto w-full overflow-hidden rounded-[2rem] rounded-tl-[5rem] bg-bamboo-100 shadow-[0_40px_70px_-45px_rgba(49,39,26,0.6)] lg:rounded-tl-[10rem]"
                style={heroFrame}
              >
                <HeroImageLightbox src={heroSrc} alt={heroAlt} locale={locale} />
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rise-in" style={{ "--rise-delay": "90ms" } as CSSProperties}>
                <WorkshopLabel>{CATEGORY_BADGE[safeCategory][locale]}</WorkshopLabel>
              </div>
              <h1
                className="rise-in mt-6 text-balance text-5xl leading-[1.04] text-primary-900 sm:text-6xl xl:text-7xl"
                style={{ "--rise-delay": "160ms" } as CSSProperties}
              >
                {title}
              </h1>
              {modelName && (
                <p
                  className="rise-in mt-5 text-xl leading-relaxed text-gray-800 sm:text-2xl"
                  style={{ "--rise-delay": "230ms" } as CSSProperties}
                >
                  {modelName}
                </p>
              )}

              {bike.isAvailable === false && (
                <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-bamboo-500 bg-bamboo-100 px-4 py-2 text-sm text-bamboo-800">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-bamboo-600" />
                  {COPY.comingSoon[locale]}
                </p>
              )}

              {price && (
                <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 border-y border-bamboo-300 py-5">
                  <p className="leading-tight">
                    <span className="block text-xs uppercase tracking-[0.2em] text-primary-700">
                      {price.label}
                    </span>
                    <span className="mt-1 block text-3xl text-primary-900">{price.formatted}</span>
                  </p>
                  <Link
                    href={getFullPath("contact", locale)}
                    className="inline-flex min-h-12 items-center justify-center rounded-full bg-primary-700 px-7 py-3 text-sm text-white transition-colors hover:bg-primary-800"
                  >
                    {COPY.contact[locale]}
                  </Link>
                </div>
              )}

              <NodeRule className="mt-10 w-28" />
            </div>
          </div>
        </Container>
      </section>

      {/* ── Description ──────────────────────────────────────────────────── */}
      {allParagraphs.length > 0 && (
        <section className="bg-white py-16 lg:py-28">
          <Container maxWidth="2xl">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-20">
              <div className="tour-reveal lg:col-span-7">
                {leadParagraph && <p className={`text-primary-900 ${leadSize}`}>{leadParagraph}</p>}
                {bodyParagraphs.length > 0 && (
                  <div className="mt-8 max-w-2xl space-y-5">
                    {bodyParagraphs.map((para, i) => (
                      <p key={i} className="text-lg leading-relaxed text-gray-800">
                        {para}
                      </p>
                    ))}
                  </div>
                )}
              </div>

              <div className="lg:col-span-5">
                <div className="mask-reveal aspect-4/3 overflow-hidden rounded-[2rem] rounded-br-[5rem] bg-bamboo-100 lg:rounded-br-[8rem]">
                  <img
                    src={asset("/assets/etikabikes.jpg")}
                    alt="Etika Bikes"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* ── Gallery ──────────────────────────────────────────────────────── */}
      {normalizedGallery.length > 0 && (
        <GallerySection gallery={normalizedGallery} isPrototype={isPrototype} locale={locale} />
      )}

      {/* ── Specifications ────────────────────────────────────────────────── */}
      {!isPrototype && bike.specifications && bike.specifications.length > 0 && (
        <SpecificationsSection specs={bike.specifications} locale={locale} />
      )}

      {/* Prototype note */}
      {isPrototype && <PrototypeStatusCard locale={locale} />}

      {/* The way back to the collection, then the shared closing */}
      <div className="bg-white">
        <Container maxWidth="2xl">
          <div className="py-8 lg:py-10">
            <BackToCatalogue locale={locale} />
          </div>
        </Container>
      </div>
      <BikeSharedCta locale={locale} />
    </div>
  );
}

// ─── Gallery section ──────────────────────────────────────────────────────────

function GallerySection({
  gallery,
  isPrototype,
  locale,
}: {
  gallery: NormalizedCmsGalleryItem[];
  isPrototype: boolean;
  locale: Locale;
}) {
  const items = [...gallery]
    .sort(
      (left, right) =>
        (left.order ?? Number.MAX_SAFE_INTEGER) - (right.order ?? Number.MAX_SAFE_INTEGER),
    )
    .slice(0, 5);

  const title = isPrototype ? COPY.prototypeGalleryTitle[locale] : COPY.galleryTitle[locale];
  const subtitle = isPrototype
    ? COPY.prototypeGallerySubtitle[locale]
    : COPY.gallerySubtitle[locale];

  // Every photo and film keeps its own shape. Items are dealt into columns, each one going
  // to the shortest column so far, so the columns end at about the same height.
  const allWidePhotos = items.every(
    (item) =>
      item.mediaKind === "image" && item.width && item.height && item.width / item.height > 1.3,
  );
  // An odd set of wide photos opens with the first one across the full width.
  const lead = allWidePhotos && items.length > 1 && items.length % 2 === 1 ? items[0] : undefined;
  const rest = lead ? items.slice(1) : items;
  const columnCount = rest.length === 1 ? 1 : allWidePhotos || rest.length < 4 ? 2 : 3;
  const columns = dealIntoColumns(rest, columnCount);
  const grid =
    columnCount === 1
      ? "mx-auto max-w-4xl"
      : columnCount === 2
        ? `md:grid-cols-2 ${lead ? "" : "mx-auto max-w-5xl"}`
        : "md:grid-cols-3";

  return (
    <section className={`py-16 lg:py-28 ${isPrototype ? "bg-white" : "bg-bamboo-50"}`}>
      <Container maxWidth="2xl">
        <div className="tour-reveal grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-16">
          <h2 className="text-balance text-4xl leading-[1.08] text-primary-900 sm:text-5xl lg:col-span-7">
            {title}
          </h2>
          <p className="text-lg leading-relaxed text-gray-800 lg:col-span-5 lg:pb-1.5">
            {subtitle}
          </p>
        </div>
        <NodeRule className="mt-10" />

        <div className="mt-10 space-y-5 lg:mt-14 lg:space-y-6">
          {lead && <GalleryFigure item={lead} locale={locale} />}
          <div className={`grid gap-5 lg:gap-6 ${grid}`}>
            {columns.map((column, columnIndex) => (
              <div key={columnIndex} className="flex flex-col gap-5 lg:gap-6">
                {column.map((item, i) => (
                  <GalleryFigure key={`${item.src}-${i}`} item={item} locale={locale} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Width-to-height of a gallery item; films are assumed 16:9 until the browser reads them. */
function galleryShape(item: NormalizedCmsGalleryItem): number {
  if (item.mediaKind === "video") return 16 / 9;
  return item.width && item.height ? clamp(item.width / item.height, 0.56, 2.4) : 4 / 3;
}

function dealIntoColumns(
  items: NormalizedCmsGalleryItem[],
  count: number,
): NormalizedCmsGalleryItem[][] {
  const columns = Array.from({ length: count }, () => ({
    items: [] as NormalizedCmsGalleryItem[],
    height: 0,
  }));
  for (const item of items) {
    const shortest = columns.reduce((best, column) =>
      column.height < best.height ? column : best,
    );
    shortest.items.push(item);
    shortest.height += 1 / galleryShape(item);
  }
  return columns.map((column) => column.items).filter((column) => column.length > 0);
}

function GalleryFigure({ item, locale }: { item: NormalizedCmsGalleryItem; locale: Locale }) {
  return (
    <figure className="tour-reveal overflow-hidden rounded-[1.5rem] bg-bamboo-100 shadow-[0_24px_50px_-34px_rgba(49,39,26,0.65)] ring-1 ring-bamboo-300/70">
      {!item.src ? (
        <div className="aspect-4/3" />
      ) : item.mediaKind === "video" ? (
        <GalleryVideo src={item.src} label={item.alt} fallback={COPY.videoFallback[locale]} />
      ) : (
        <div className="relative" style={{ aspectRatio: galleryShape(item) }}>
          <HeroImageLightbox src={item.src} alt={item.alt} locale={locale} lazy />
        </div>
      )}
    </figure>
  );
}

// ─── Specifications section ───────────────────────────────────────────────────

function SpecificationsSection({
  specs,
  locale,
}: {
  specs: NonNullable<CmsBikeDocument["specifications"]>;
  locale: Locale;
}) {
  return (
    <section className="blueprint-grid bg-white py-16 lg:py-28">
      <Container maxWidth="2xl">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <header className="lg:col-span-4">
            <div className="tour-reveal lg:sticky lg:top-28">
              <WorkshopLabel>{COPY.specsLabel[locale]}</WorkshopLabel>
              <h2 className="mt-6 text-balance text-4xl leading-[1.08] text-primary-900 sm:text-5xl">
                {COPY.specsTitle[locale]}
              </h2>
              <div aria-hidden="true" className="measure-rule mt-8 w-40" />
            </div>
          </header>

          <dl className="rounded-[2rem] rounded-tr-[4rem] border border-bamboo-300 bg-white px-6 sm:px-10 lg:col-span-8">
            {specs.map((spec, i) => (
              <div
                key={i}
                className="grid gap-x-8 gap-y-2 border-b border-bamboo-200 py-6 last:border-b-0 md:grid-cols-[14rem_minmax(0,1fr)]"
              >
                <dt className="flex items-baseline gap-4 text-xl leading-snug text-primary-800">
                  <span aria-hidden="true" className="tour-numeral w-8 shrink-0 text-lg">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {resolveCmsString(spec.key, locale)}
                </dt>
                <dd className="pl-12 text-lg leading-relaxed text-gray-800 md:pl-0">
                  {resolveCmsString(spec.value, locale)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
