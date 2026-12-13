import { afterEach, describe, expect, it } from "vitest";
import { getBikePrice } from "@/lib/cms/bike-display";
import {
  type CmsBikeDocument,
  getMediaDimensions,
  getPublicMediaUrl,
} from "@/lib/cms/bikes-api";
import { setCmsBaseUrl } from "@/lib/cms/config";

afterEach(() => setCmsBaseUrl(""));

function bike(priceInfo: CmsBikeDocument["priceInfo"]): CmsBikeDocument {
  return { priceInfo } as CmsBikeDocument;
}

describe("bicycle price", () => {
  it("shows no price when the CMS amount is missing or zero", () => {
    expect(getBikePrice(bike({ label: "N/A", amount: 0, currency: "EUR" }), "en")).toBeNull();
    expect(getBikePrice(bike({ label: "", currency: "EUR" }), "en")).toBeNull();
  });

  it("keeps the CMS label and falls back to the language's own word for N/A", () => {
    const withLabel = getBikePrice(
      bike({ label: { es: "A partir de", en: "Starting at" }, amount: 3200, currency: "EUR" }),
      "en",
    );
    expect(withLabel?.label).toBe("Starting at");
    expect(withLabel?.formatted).toContain("3,200");

    const fallback = getBikePrice(bike({ label: "N/A", amount: 3200, currency: "EUR" }), "ca");
    expect(fallback?.label).toBe("Des de");
  });
});

describe("CMS media", () => {
  it("serves files stored with the CMS's former address from the current CMS", () => {
    setCmsBaseUrl("https://cms.etikabikes.com/api");
    expect(getPublicMediaUrl("http://72.145.2.103:4000/api/media/file/main-3.jpg")).toBe(
      "https://cms.etikabikes.com/api/media/file/main-3.jpg",
    );
    expect(getPublicMediaUrl("/api/media-file?id=abc")).toBe(
      "https://cms.etikabikes.com/api/media-file?id=abc",
    );
    expect(getPublicMediaUrl("https://images.example.com/photo.jpg")).toBe(
      "https://images.example.com/photo.jpg",
    );
  });

  it("reads the photo size from a nested media reference", () => {
    expect(getMediaDimensions({ url: { url: "/x.jpg", width: 1800, height: 1230 } })).toEqual({
      width: 1800,
      height: 1230,
    });
    expect(getMediaDimensions({ url: "/x.jpg" })).toBeNull();
  });
});
