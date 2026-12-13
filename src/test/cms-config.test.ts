import { afterEach, describe, expect, it, vi } from "vitest";
import { getServerCmsBaseUrl } from "../lib/cms/config.server";

afterEach(() => vi.unstubAllEnvs());

describe("CMS address", () => {
  it("fetches from the supplied HTTPS CMS API by default", () => {
    vi.stubEnv("CMS_API_BASE_URL", "");
    expect(getServerCmsBaseUrl()).toBe("https://cms.etikabikes.com/api");
  });

  it("preserves the environment override and removes its trailing slash", () => {
    vi.stubEnv("CMS_API_BASE_URL", " https://cms.example.com/api/ ");
    expect(getServerCmsBaseUrl()).toBe("https://cms.example.com/api");
  });
});