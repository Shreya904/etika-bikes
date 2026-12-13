import {
  createFileRoute,
  notFound,
  useRouter,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import type { ComponentType } from "react";
import { BambooBikeToursPage } from "@/components/pages/BambooBikeToursPage";
import { BambooMaterialsPage } from "@/components/pages/BambooMaterialsPage";
import { BicyclesPageCms } from "@/components/pages/BicyclesPageCms";
import { BmxPage } from "@/components/pages/BmxPage";
import { CarbonRepairPage } from "@/components/pages/CarbonRepairPage";
import { CmsBikeDetailPageCms } from "@/components/pages/CmsBikeDetailPageCms";
import { ContactPage } from "@/components/pages/ContactPage";
import { CustomBikesPage } from "@/components/pages/CustomBikesPage";
import { FAQPage } from "@/components/pages/FAQPage";
import { PhilosophyPage } from "@/components/pages/PhilosophyPage";
import { PushBikePage } from "@/components/pages/PushBikePage";
import { SelfBuildWorkshopPage } from "@/components/pages/SelfBuildWorkshopPage";
import { TourDetailPage } from "@/components/pages/TourDetailPage";
import { TricyclePage } from "@/components/pages/TricyclePage";
import { UnderConstruction } from "@/components/ui/UnderConstruction";
import { defaultLocale, isLocale, type Locale } from "@/i18n";
import type { CmsBikeDocument } from "@/lib/cms/bikes-api";
import { setCmsBaseUrl } from "@/lib/cms/config";
import { loadSlugPage } from "@/lib/slug-page.functions";
import type { RouteKey } from "@/lib/slugResolver";
import { SiteToursProvider } from "@/lib/site-tours";

const ROUTE_COMPONENTS: Partial<Record<RouteKey, ComponentType<{ locale: Locale }>>> = {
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

export const Route = createFileRoute("/$lang/$slug")({
  loader: async ({ params }) => {
    const page = await loadSlugPage({ data: { lang: params.lang, slug: params.slug } });
    if (page.kind === "notFound") throw notFound();
    // Recognised pages that have no content yet answer "not found", as in the original site.
    if (page.kind === "route" && !ROUTE_COMPONENTS[page.routeKey]) throw notFound();
    return page;
  },
  head: ({ loaderData, params }) => {
    const meta = loaderData?.meta;
    const pageName = params.slug.replaceAll("-", " ");
    const title = meta?.title || `${pageName} | Etika Bikes`;
    const description = meta?.description || `${pageName} — Etika Bikes, handmade bamboo bicycles and guided experiences in Barcelona.`;
    return {
      meta: [
        { title },
        { property: "og:title", content: title },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "description", content: description },
        { property: "og:description", content: description },
        ...(!meta || meta.robots?.index === false ? [{ name: "robots", content: "noindex" }] : []),
      ],
    };
  },
  component: SlugRoute,
  notFoundComponent: SlugNotFound,
  errorComponent: SlugError,
});

function SlugRoute() {
  const page = Route.useLoaderData();
  const { lang } = Route.useParams();
  const locale = isLocale(lang) ? lang : defaultLocale;

  switch (page.kind) {
    case "tour": {
      const tour = page.tours.find((item) => item.id === page.tourId);
      return tour ? (
        <SiteToursProvider tours={page.tours} bookingEnabled={page.bookingEnabled}>
          <TourDetailPage locale={locale} tour={tour} />
        </SiteToursProvider>
      ) : (
        <SlugNotFound />
      );
    }
    case "bicycles": {
      setCmsBaseUrl(page.cmsBaseUrl);
      const bikes = JSON.parse(page.bikesJson) as CmsBikeDocument[];
      return <BicyclesPageCms locale={locale} bikes={bikes} />;
    }
    case "cmsBike": {
      setCmsBaseUrl(page.cmsBaseUrl);
      const bike = JSON.parse(page.bikeJson) as CmsBikeDocument;
      return <CmsBikeDetailPageCms locale={locale} bike={bike} gallery={page.gallery} />;
    }
    case "underConstruction":
      return <UnderConstruction />;
    case "route": {
      const RouteComponent = ROUTE_COMPONENTS[page.routeKey];
      if (!RouteComponent) return <SlugNotFound />;
      return page.tours ? (
        <SiteToursProvider tours={page.tours} bookingEnabled={page.bookingEnabled === true}>
          <RouteComponent locale={locale} />
        </SiteToursProvider>
      ) : (
        <RouteComponent locale={locale} />
      );
    }
    default:
      return <SlugNotFound />;
  }
}

function SlugNotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4 text-center">
      <div>
        <h1 className="text-6xl font-bold text-primary-800">404</h1>
        <p className="mt-4 text-lg text-gray-600">Page not found</p>
      </div>
    </div>
  );
}

function SlugError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4 text-center">
      <div>
        <h1 className="text-2xl font-bold text-primary-800">This page didn't load</h1>
        <button
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="mt-6 rounded-lg bg-primary-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-primary-800"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
