import type { RouteKey } from "@/lib/slugResolver";

// Pages the client explicitly marked as "under construction".
export const UNDER_CONSTRUCTION: Set<RouteKey> = new Set([
  "creations",
  "ebikes",
  "classic",
  "prototypes",
  "cargoBike",
  "frames",
  "selfBuildKits",
  "accessories",
  "workshop",
  "ourStory",
  "about",
  "collaborations",
  "blog",
]);
