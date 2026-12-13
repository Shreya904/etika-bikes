import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/pages/HomePage";
import { defaultLocale, isLocale, type Locale } from "@/i18n";

const meta: Record<Locale, { title: string; description: string }> = {
  es: {
    title: "Etika Bikes | Bicicletas artesanales de bambú desde Barcelona",
    description:
      "Construye tu propia bicicleta de bambú. Talleres en Barcelona, kits DIY enviados a todo el mundo. Sostenible, único e inconfundiblemente tuyo.",
  },
  en: {
    title: "Etika Bikes | Handmade bamboo bicycles from Barcelona",
    description:
      "Build your own bamboo bicycle. Workshops in Barcelona, DIY kits shipped worldwide. Sustainable, unique, and unmistakably yours.",
  },
  ca: {
    title: "Etika Bikes | Bicicletes artesanals de bambú des de Barcelona",
    description:
      "Construeix la teva pròpia bicicleta de bambú. Tallers a Barcelona, kits DIY enviats arreu del món. Sostenible, únic i inconfusiblement teu.",
  },
};

export const Route = createFileRoute("/$lang/")({
  head: ({ params }) => {
    const m = meta[isLocale(params.lang) ? params.lang : defaultLocale];
    return {
      meta: [
        { title: m.title },
        { name: "description", content: m.description },
        { property: "og:title", content: m.title },
        { property: "og:description", content: m.description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: HomeRoute,
});

function HomeRoute() {
  const { lang } = Route.useParams();
  return <HomePage locale={isLocale(lang) ? lang : defaultLocale} />;
}
