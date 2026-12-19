import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { ComponentType } from "react";
import { locales, type Locale } from "@/i18n";
import {
  resolveSlug,
  getAllSlugParams,
  type RouteKey,
} from "@/lib/slugResolver";
import { getAllBikeSlugParams, getBikeBySlug } from "@/lib/cms/bikes";
import { UnderConstruction } from "@/components/ui";
import { PhilosophyPage } from "@/components/pages/PhilosophyPage";
import { BambooMaterialsPage } from "@/components/pages/BambooMaterialsPage";
import { SelfBuildWorkshopPage } from "@/components/pages/SelfBuildWorkshopPage";
import { CustomBikesPage } from "@/components/pages/CustomBikesPage";
import { CarbonRepairPage } from "@/components/pages/CarbonRepairPage";
import { FAQPage } from "@/components/pages/FAQPage";
import { ContactPage } from "@/components/pages/ContactPage";
import { PushBikePage } from "@/components/pages/PushBikePage";
import { BmxPage } from "@/components/pages/BmxPage";
import { TricyclePage } from "@/components/pages/TricyclePage";
import { BicyclesPageCms } from "@/components/pages/BicyclesPageCms";
import { CmsBikeDetailPageCms } from "@/components/pages/CmsBikeDetailPageCms";
import { BambooBikeToursPage } from "./_components/BambooBikeToursPage";
import { TourDetailPage } from "./_components/TourDetailPage";
import { getAllTourSlugParams, getTourBySlug } from "@/lib/tours";
import {
  fetchBikeBySlug,
  fetchAllBikes,
  getAllCmsBikeSlugsForStaticParams,
  normalizeCmsGalleryItems,
  resolveCmsString,
} from "@/lib/cms/bikes-api";
import { getSiteTours } from "@/lib/tours-source.server";
import { createPageMetadata, getRouteMetadata } from "@/lib/seo";

// Ensure unrecognised slugs are handled at runtime, not just at build time
export const dynamicParams = true;

// All page component implementations have been extracted to ./_components/
// for better maintainability. This file now only handles routing.

// ─── Pages the client explicitly marked as "under construction" ───────────────
const UNDER_CONSTRUCTION: Set<RouteKey> = new Set([
  // Our Creations – remaining under construction
  "creations",
  "ebikes",
  "classic",
  "prototypes",
  "cargoBike",
  "frames",
  "selfBuildKits",
  "accessories",

  // Workshop landing page only (subpages now have content)
  "workshop",

  // About pages
  "ourStory",

  // Top-level pages
  "about",
  "collaborations",
  "blog",
]);

const ROUTE_COMPONENTS: Partial<
  Record<RouteKey, ComponentType<{ locale: Locale }>>
> = {
  philosophy: PhilosophyPage,
  bambooMaterials: BambooMaterialsPage,
  selfBuildWorkshop: SelfBuildWorkshopPage,
  customBikes: CustomBikesPage,
  carbonRepair: CarbonRepairPage,
  faq: FAQPage,
  contact: ContactPage,
  pushBike: PushBikePage,
  bmx: BmxPage,
  tricycle: TricyclePage,
  bambooBikeTours: BambooBikeToursPage,
};

// ─── Static params: pre-render every locale × slug combination ────────────────
export async function generateStaticParams() {
  const base = [...getAllSlugParams(), ...getAllBikeSlugParams(), ...getAllTourSlugParams()];
  try {
    const cmsParams = await getAllCmsBikeSlugsForStaticParams();
    return [...base, ...cmsParams];
  } catch {
    // CMS unreachable at build time — dynamicParams=true handles runtime rendering
    return base;
  }
}

// ─── Metadata ─────────────────────────────────────────────────────────────────
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!locales.includes(lang as Locale)) return {};
  const locale = lang as Locale;
  const routeKey = resolveSlug(slug, locale);
  if (routeKey !== "bicycles") {
    const cmsBikeDoc = await fetchBikeBySlug(slug, locale);
    if (cmsBikeDoc) {
      const title = `${resolveCmsString(cmsBikeDoc.title, locale)} | Etika Bikes`;
      const description =
        resolveCmsString(cmsBikeDoc.seo?.metaDescription, locale) ||
        resolveCmsString(cmsBikeDoc.modelName, locale) ||
        "Handmade bamboo bicycles crafted in Barcelona.";
      return {
        ...createPageMetadata({
          locale,
          title,
          description,
          path: `/${locale}/${slug}`,
        }),
      };
    }
  }

  const cmsBike = getBikeBySlug(slug, locale);

  if (!routeKey && cmsBike) {
    const title = `${cmsBike.title[locale] ?? cmsBike.title.en} | Etika Bikes`;
    return {
      ...createPageMetadata({
        locale,
        title,
        description:
          cmsBike.shortDescription[locale] ?? cmsBike.shortDescription.en,
        path: `/${locale}/${slug}`,
      }),
    };
  }

  const tour = getTourBySlug(slug, locale);
  if (tour) {
    const title = `${tour.title} | Etika Bikes`;
    return {
      ...createPageMetadata({
        locale,
        title,
        description: tour.shortDescription,
        path: `/${locale}/${slug}`,
      }),
    };
  }

  if (!routeKey) {
    return {};
  }

  // Philosophy page metadata
  if (routeKey === "philosophy") {
    const titles: Record<Locale, string> = {
      es: "Nuestra Filosofía | Bicicletas Artesanales de Bambú desde Barcelona – Etika Bikes",
      en: "Our Philosophy | Handmade Bamboo Bicycles from Barcelona – Etika Bikes",
      ca: "La Nostra Filosofia | Bicicletes Artesanals de Bambú des de Barcelona – Etika Bikes",
    };

    const descriptions: Record<Locale, string> = {
      es: "Descubre la filosofía de Etika Bikes: bicicletas artesanales de bambú desde Barcelona, combinando sostenibilidad, artesanía, innovación y movilidad responsable.",
      en: "Discover Etika Bikes' philosophy: handmade bamboo bicycles from Barcelona, combining sustainability, craftsmanship, innovation and responsible mobility.",
      ca: "Descobreix la filosofia d'Etika Bikes: bicicletes artesanals de bambú des de Barcelona, combinant sostenibilitat, artesania, innovació i mobilitat responsable.",
    };

    return getRouteMetadata(routeKey, locale, {
      title: titles[locale] ?? titles.en,
      description: descriptions[locale] ?? descriptions.en,
    });
  }

  // Bamboo Materials page metadata
  if (routeKey === "bambooMaterials") {
    const titles: Record<Locale, string> = {
      es: "¿Por qué Bambú? | Bicicletas Sostenibles y Resistentes – Etika Bikes",
      en: "Why Bamboo Bicycles? | Sustainable and Strong Bicycles – Etika Bikes",
      ca: "Per què Bambú? | Bicicletes Sostenibles i Resistents – Etika Bikes",
    };

    const descriptions: Record<Locale, string> = {
      es: "Descubre por qué el bambú es el material perfecto para bicicletas: naturalmente fuerte como el acero, increíblemente sostenible y cómodo para pedalear.",
      en: "Discover why bamboo is the perfect material for bicycles: naturally strong as steel, incredibly sustainable and comfortable to ride.",
      ca: "Descobreix per què el bambú és el material perfecte per a bicicletes: naturalment fort com l'acer, increïblement sostenible i còmode per pedalejar.",
    };

    return getRouteMetadata(routeKey, locale, {
      title: titles[locale] ?? titles.en,
      description: descriptions[locale] ?? descriptions.en,
    });
  }

  // Self-Build Workshop page metadata
  if (routeKey === "selfBuildWorkshop") {
    const titles: Record<Locale, string> = {
      es: "Taller de Auto-Construcción de Bicicletas de Bambú en Barcelona | Etika Bikes",
      en: "Bamboo Bicycle Self-Build Workshop in Barcelona | Etika Bikes",
      ca: "Taller d'Auto-Construcció de Bicicletes de Bambú a Barcelona | Etika Bikes",
    };

    const descriptions: Record<Locale, string> = {
      es: "Construye tu propia bicicleta artesanal de bambú en Barcelona. Taller práctico con materiales naturales y guía experta.",
      en: "Build your own handmade bamboo bicycle in Barcelona. Practical workshop with natural materials and expert guidance.",
      ca: "Construeix la teva pròpia bicicleta artesanal de bambú a Barcelona. Taller pràctic amb materials naturals i guia experta.",
    };

    return getRouteMetadata(routeKey, locale, {
      title: titles[locale] ?? titles.en,
      description: descriptions[locale] ?? descriptions.en,
    });
  }

  // Custom Bikes page metadata
  if (routeKey === "customBikes") {
    const titles: Record<Locale, string> = {
      es: "Bicicletas de Bambú Hechas a Medida | Diseño Personalizado en Barcelona – Etika Bikes",
      en: "Custom Made Bamboo Bicycles | Personalized Design in Barcelona – Etika Bikes",
      ca: "Bicicletes de Bambú Fetes a Mida | Disseny Personalitzat a Barcelona – Etika Bikes",
    };

    const descriptions: Record<Locale, string> = {
      es: "Diseñamos y construimos bicicletas de bambú personalizadas en Barcelona, combinando ergonomía, artesanía y sostenibilidad para crear tu bicicleta perfecta.",
      en: "We design and build custom bamboo bicycles in Barcelona, combining ergonomics, craftsmanship and sustainability to create your perfect bicycle.",
      ca: "Dissenyem i construïm bicicletes de bambú personalitzades a Barcelona, combinant ergonomia, artesania i sostenibilitat per crear la teva bicicleta perfecta.",
    };

    return getRouteMetadata(routeKey, locale, {
      title: titles[locale] ?? titles.en,
      description: descriptions[locale] ?? descriptions.en,
    });
  }

  // Carbon Repair page metadata
  if (routeKey === "carbonRepair") {
    const titles: Record<Locale, string> = {
      es: "Reparación de Cuadros de Carbono en Barcelona | Etika Bikes",
      en: "Carbon Frame Repair in Barcelona | Etika Bikes",
      ca: "Reparació de Quadres de Carboni a Barcelona | Etika Bikes",
    };

    const descriptions: Record<Locale, string> = {
      es: "Reparamos cuadros de carbono en Barcelona usando técnicas precisas y un enfoque sostenible para alargar la vida de tu bicicleta.",
      en: "We repair carbon frames in Barcelona using precise techniques and a sustainable approach to extend the life of your bicycle.",
      ca: "Reparem quadres de carboni a Barcelona utilitzant tècniques precises i un enfocament sostenible per allargar la vida de la teva bicicleta.",
    };

    return getRouteMetadata(routeKey, locale, {
      title: titles[locale] ?? titles.en,
      description: descriptions[locale] ?? descriptions.en,
    });
  }

  // FAQ page metadata
  if (routeKey === "faq") {
    const titles: Record<Locale, string> = {
      es: "Preguntas Frecuentes | Bicicletas de Bambú Artesanales – Etika Bikes",
      en: "Frequently Asked Questions | Handmade Bamboo Bicycles – Etika Bikes",
      ca: "Preguntes Freqüents | Bicicletes de Bambú Artesanals – Etika Bikes",
    };

    const descriptions: Record<Locale, string> = {
      es: "Respuestas a las preguntas más frecuentes sobre nuestras bicicletas artesanales de bambú: resistencia, cuidados, ventajas y sostenibilidad.",
      en: "Answers to the most frequently asked questions about our handmade bamboo bicycles: strength, care, advantages and sustainability.",
      ca: "Respostes a les preguntes més freqüents sobre les nostres bicicletes artesanals de bambú: resistència, cures, avantatges i sostenibilitat.",
    };

    return getRouteMetadata(routeKey, locale, {
      title: titles[locale] ?? titles.en,
      description: descriptions[locale] ?? descriptions.en,
    });
  }

  // Contact page metadata
  if (routeKey === "contact") {
    const titles: Record<Locale, string> = {
      es: "Contacto | Visita Nuestro Taller y Tienda en Barcelona – Etika Bikes",
      en: "Contact | Visit Our Workshop and Store in Barcelona – Etika Bikes",
      ca: "Contacte | Visita el Nostre Taller i Botiga a Barcelona – Etika Bikes",
    };

    const descriptions: Record<Locale, string> = {
      es: "Contacta con Etika Bikes. Visita nuestro taller en L'Hospitalet o nuestra tienda Bamboo Bike Tours en Barcelona. Teléfono y email disponibles.",
      en: "Contact Etika Bikes. Visit our workshop in L'Hospitalet or our Bamboo Bike Tours store in Barcelona. Phone and email available.",
      ca: "Contacta amb Etika Bikes. Visita el nostre taller a l'Hospitalet o la nostra botiga Bamboo Bike Tours a Barcelona. Telèfon i email disponibles.",
    };

    return getRouteMetadata(routeKey, locale, {
      title: titles[locale] ?? titles.en,
      description: descriptions[locale] ?? descriptions.en,
    });
  }

  // Under construction pages metadata
  if (UNDER_CONSTRUCTION.has(routeKey)) {
    return {
      ...getRouteMetadata(routeKey, locale),
      robots: { index: false },
    };
  }

  return getRouteMetadata(routeKey, locale);
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default async function SlugPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;

  // Validate locale
  if (!locales.includes(lang as Locale)) notFound();

  const locale = lang as Locale;
  const routeKey = resolveSlug(slug, locale);

  const staticTour = getTourBySlug(slug, locale);
  if (staticTour) {
    const site = await getSiteTours(locale);
    const tour =
      site.tours.find((item) => item.slug === slug) ??
      (site.source === "bundled" ? staticTour : null);
    if (tour) return <TourDetailPage locale={locale} tour={tour} />;
  }

  if (!routeKey) {
    const site = await getSiteTours(locale);
    const tour = site.source === "cms"
      ? site.tours.find((item) => item.slug === slug)
      : null;
    if (tour) return <TourDetailPage locale={locale} tour={tour} />;
  }

  // ── Live CMS listing page ────────────────────────────────────────────────
  if (routeKey === "bicycles") {
    const liveBikes = await fetchAllBikes(locale);
    return <BicyclesPageCms locale={locale} bikes={liveBikes} />;
  }

  // ── Live CMS detail pages take priority over hardcoded route matches ─────
  const cmsBikeDoc = await fetchBikeBySlug(slug, locale);
  if (cmsBikeDoc) {
    const gallery = cmsBikeDoc.gallery
      ? await normalizeCmsGalleryItems(cmsBikeDoc.gallery, locale)
      : [];
    return <CmsBikeDetailPageCms locale={locale} bike={cmsBikeDoc} gallery={gallery} />;
  }

  // ── Unknown route: try fetching from live CMS by slug ────────────────────
  if (!routeKey) {
    notFound();
  }

  // Under-construction routes
  if (UNDER_CONSTRUCTION.has(routeKey)) {
    return <UnderConstruction />;
  }

  const RouteComponent = ROUTE_COMPONENTS[routeKey];
  if (RouteComponent) {
    return <RouteComponent locale={locale} />;
  }

  // All other recognised routes are not yet built – return 404 for now.
  // They will be replaced one by one during subsequent build phases.
  notFound();
}
