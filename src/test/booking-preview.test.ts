import { describe, expect, test } from "vitest";

import {
  demoReference,
  initialPreviewState,
  parsePrice,
  previewReducer,
  previewTours,
} from "@/lib/booking-preview/mock";
import { isPreviewHost } from "@/lib/booking-preview/preview-host";

describe("booking preview is limited to development and preview addresses", () => {
  test.each([
    "localhost",
    "id-preview--5ed574c9-30d0-452a-b337-7f0421ec7668.lovable.app",
    "id-preview-6--5ed574c9-30d0-452a-b337-7f0421ec7668.lovable.app",
    "preview--etika-bikes.lovable.app",
    "project--5ed574c9-30d0-452a-b337-7f0421ec7668-dev.lovable.app",
    "5ed574c9-30d0-452a-b337-7f0421ec7668.lovableproject.com",
  ])("%s is a preview address", (host) => expect(isPreviewHost(host)).toBe(true));

  test.each([
    "etikabikes.com",
    "www.etikabikes.com",
    "etika-bikes.lovable.app",
    "project--5ed574c9-30d0-452a-b337-7f0421ec7668.lovable.app",
    "id-preview--x.lovable.app.evil.com",
  ])("%s is public", (host) => expect(isPreviewHost(host)).toBe(false));
});

describe("booking preview data and state", () => {
  test("tours use the website's own prices", () => {
    expect(parsePrice("€80")).toBe(80);
    expect(parsePrice("35 €")).toBe(35);
    expect(parsePrice(undefined)).toBeNull();
    const red = previewTours("en").find((tour) => tour.id === "red-tour-2h");
    expect(red?.pricing?.adultPrice).toBe(35);
    expect(previewTours("es").map((tour) => tour.pricing?.adultPrice)).toEqual(
      previewTours("en").map((tour) => tour.pricing?.adultPrice),
    );
  });

  const atPayment = () => {
    let state = previewReducer(initialPreviewState(), {
      type: "selectTour",
      tourId: "red-tour-2h",
      time: "t",
    });
    state = previewReducer(state, { type: "goTo", step: "payment", time: "t" });
    return previewReducer(state, { type: "paymentStarted", time: "t" });
  };

  test("a failed or cancelled simulated payment creates no booking and can be retried", () => {
    for (const outcome of ["failed", "cancelled"] as const) {
      let state = previewReducer(atPayment(), {
        type: "paymentFinished",
        outcome,
        reference: "DEMO-AAAA-BBBB",
        time: "t",
      });
      expect(state.booking).toBeNull();
      expect(state.step).toBe("payment");
      expect(state.payment).toBe(outcome);
      state = previewReducer(state, { type: "paymentRetry", time: "t" });
      expect(state.payment).toBe("idle");
    }
  });

  test("a successful simulated payment creates a paid booking that is pending review", () => {
    const state = previewReducer(atPayment(), {
      type: "paymentFinished",
      outcome: "paid",
      reference: "DEMO-AAAA-BBBB",
      time: "t",
    });
    expect(state.step).toBe("confirmation");
    expect(state.booking).toMatchObject({
      reference: "DEMO-AAAA-BBBB",
      tourId: "red-tour-2h",
      bookingStatus: "pending_review",
      paymentStatus: "paid",
    });
    // A finished booking cannot be edited; reset starts again.
    expect(previewReducer(state, { type: "goTo", step: "participants", time: "t" })).toBe(state);
    expect(previewReducer(state, { type: "reset" })).toEqual(initialPreviewState());
  });

  test("a payment result without a started payment is ignored", () => {
    const state = previewReducer(initialPreviewState(), {
      type: "paymentFinished",
      outcome: "paid",
      reference: "X",
      time: "t",
    });
    expect(state.booking).toBeNull();
  });

  test("demo references are marked as demo", () => {
    expect(demoReference(() => 0)).toBe("DEMO-AAAA-AAAA");
    expect(demoReference()).toMatch(/^DEMO-[A-Z2-9]{4}-[A-Z2-9]{4}$/);
  });
});
