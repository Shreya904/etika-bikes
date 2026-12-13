import { createFileRoute, notFound, Outlet, useParams } from "@tanstack/react-router";
import { PreviewLaunchLink } from "@/components/booking-preview/PreviewLaunchLink";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { defaultLocale, isLocale } from "@/i18n";
import { getTourBySlug } from "@/lib/tours";

export const Route = createFileRoute("/$lang")({
  beforeLoad: ({ params }) => {
    if (!isLocale(params.lang)) throw notFound();
  },
  component: LocaleLayout,
});

function LocaleLayout() {
  const params = useParams({ strict: false });
  const locale = isLocale(params.lang) ? params.lang : defaultLocale;
  const tourId = params.slug ? getTourBySlug(params.slug, locale)?.id : undefined;
  return (
    <div className="font-poiret antialiased">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      {/* Temporary: shown on development and preview addresses only. */}
      <PreviewLaunchLink locale={locale} tourId={tourId} />
    </div>
  );
}
