import { createFileRoute, redirect } from "@tanstack/react-router";
import { defaultLocale } from "@/i18n";

// The site lives under a language prefix; the bare address opens the default language.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Etika Bikes | Barcelona Bamboo Bicycles and Tours" },
      { name: "description", content: "Discover Etika Bikes: handmade bamboo bicycles, workshops and guided tours in Barcelona." },
      { property: "og:title", content: "Etika Bikes | Barcelona Bamboo Bicycles and Tours" },
      { property: "og:description", content: "Discover Etika Bikes: handmade bamboo bicycles, workshops and guided tours in Barcelona." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  beforeLoad: () => {
    throw redirect({ to: "/$lang", params: { lang: defaultLocale } });
  },
});
