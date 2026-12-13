import type { Payload } from "payload";
import { describe, expect, test } from "vitest";

import { createFakePayload } from "../../../test-stubs/fakePayload";
import { tourContentFields } from "../collections/tourContentFields";
import { missingTourContent } from "../core/tourContent";
import websiteTourContent from "../data/website-tours.json";
import { importWebsiteTours } from "../services/demo";

describe("tour catalogue content import", () => {
  test("imports eight records with three languages, stable identifiers, ordering and original image associations", async () => {
    const fake = createFakePayload();
    const result = await importWebsiteTours(fake as unknown as Payload);
    const records = fake.tables.get("bookableTours") ?? [];
    expect(result.created).toHaveLength(8);
    expect(records).toHaveLength(8);
    expect(new Set(records.map((record) => record["tourId"])).size).toBe(8);
    for (const snapshot of websiteTourContent) {
      const record = records.find((item) => item["tourId"] === snapshot.tourId);
      if (!record) throw new Error(`Missing ${snapshot.tourId}`);
      expect(record["imageUrl"]).toBe(snapshot.imageUrl);
      expect(record["displayOrder"]).toBe(snapshot.displayOrder);
      const content = record["content"] as Record<string, Record<string, unknown>>;
      expect(Object.keys(content).sort()).toEqual(["ca", "en", "es"]);
      for (const locale of ["en", "es", "ca"] as const) {
        const language = content[locale];
        if (!language) throw new Error(`Missing ${locale}`);
        expect(language["slug"]).toBe(snapshot.content[locale].slug);
        expect(language["stops"]).toHaveLength(snapshot.content[locale].stops.length);
        expect(language["includes"]).toHaveLength(snapshot.content[locale].includes.length);
        expect(language["keySites"]).toHaveLength(snapshot.content[locale].keySites.length);
        expect(language["pillars"]).toHaveLength(snapshot.content[locale].pillars.length);
      }
    }
  });

  test("adds content to existing booking tours without changing prices, limits, duration, availability or uploads", async () => {
    const fake = createFakePayload();
    const original = await fake.create({
      collection: "bookableTours",
      data: {
        tourId: "red-tour-2h", title: "Owner record", adultPrice: 42, minorPrice: 12,
        soloSupplement: 9, minParticipants: 2, maxParticipants: 7,
        durationMinutes: 150, bookingEnabled: false, image: "existing-upload",
        content: { es: { slug: "owner-route", stops: [], title: "Owner title" } },
      },
    });
    const result = await importWebsiteTours(fake as unknown as Payload);
    expect(result.enriched).toEqual(["red-tour-2h"]);
    expect(result.created).toHaveLength(7);
    const updated = await fake.findByID({ collection: "bookableTours", id: original.id });
    const { updatedAt: _saved, ...kept } = original as Record<string, unknown>;
    expect(updated).toMatchObject(kept);
    expect(updated["category"]).toBe("city");
    const content = updated["content"] as Record<string, Record<string, unknown>>;
    expect(content["es"]?.["stops"]).toEqual([]);
    expect(Object.keys(content).sort()).toEqual(["ca", "en", "es"]);
  });

  test("re-importing is idempotent and keeps deliberately empty or edited fields", async () => {
    const fake = createFakePayload();
    await importWebsiteTours(fake as unknown as Payload);
    const record = fake.tables.get("bookableTours")?.[0];
    if (!record) throw new Error("Missing tour");
    await fake.update({ collection: "bookableTours", id: record.id, data: { imageUrl: "", displayOrder: 99 } });
    const before = structuredClone(fake.tables.get("bookableTours"));
    const result = await importWebsiteTours(fake as unknown as Payload);
    expect(result).toMatchObject({ created: [], enriched: [] });
    expect(result.kept).toHaveLength(8);
    expect(fake.tables.get("bookableTours")).toEqual(before);
  });

  test("missing-field merge preserves arrays and empty values while filling missing nested properties", () => {
    const existing = { content: { en: { stops: [], price: "", pillars: null } }, displayOrder: 0 };
    const source = { content: { en: { stops: [{ label: "source" }], price: "source", pillars: [{ title: "source" }] }, ca: {} }, displayOrder: 1 };
    expect(missingTourContent(existing, source)).toEqual({
      content: { en: { stops: [], price: "", pillars: [{ title: "source" }] }, ca: {} },
    });
    expect(existing.content.en.pillars).toBeNull();
  });

  test("every imported catalogue property has a collection field, including nested language content", () => {
    const topFields = tourContentFields.flatMap((field) => "name" in field ? [field.name] : []);
    for (const snapshot of websiteTourContent) {
      for (const key of Object.keys(snapshot).filter((key) => key !== "tourId")) {
        expect(topFields).toContain(key);
      }
    }
    const content = tourContentFields.find((field) => "name" in field && field.name === "content");
    if (!content || content.type !== "group") throw new Error("Missing content group");
    const tabs = content.fields.find((field) => field.type === "tabs");
    if (!tabs || tabs.type !== "tabs") throw new Error("Missing language tabs");
    expect(tabs.tabs.map((tab) => "name" in tab ? tab.name : null)).toEqual(["en", "es", "ca"]);
    for (const tab of tabs.tabs) {
      const names = tab.fields.flatMap((field) => "name" in field ? [field.name] : []);
      for (const snapshot of websiteTourContent) {
        for (const key of Object.keys(snapshot.content.en)) expect(names).toContain(key);
      }
    }
  });
});