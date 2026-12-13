import { afterEach, describe, expect, it, vi } from "vitest";

import { resolveSlugPage } from "@/lib/slug-page.server";

describe("resolveSlugPage", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("serves fixed content pages without asking the CMS", async () => {
    const fetchSpy = vi.fn(() => Promise.reject(new Error("CMS unreachable")));
    vi.stubGlobal("fetch", fetchSpy);

    const pages = await Promise.all([
      resolveSlugPage("en", "carbon-frame-repair"),
      resolveSlugPage("es", "taller-autoconstruccion-bicicleta-bambu"),
      resolveSlugPage("ca", "bicicletes-bambu-a-mida"),
    ]);

    expect(pages.map((page) => page.kind)).toEqual(["route", "route", "route"]);
    expect(pages.map((page) => (page.kind === "route" ? page.routeKey : null))).toEqual([
      "carbonRepair",
      "selfBuildWorkshop",
      "customBikes",
    ]);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("still asks the CMS for bicycle pages it can override", async () => {
    const fetchSpy = vi.fn(() => Promise.reject(new Error("CMS unreachable")));
    vi.stubGlobal("fetch", fetchSpy);

    const page = await resolveSlugPage("en", "bamboo-bmx");

    expect(fetchSpy).toHaveBeenCalled();
    expect(page.kind).toBe("route");
  });
});
