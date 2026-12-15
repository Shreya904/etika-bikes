import { describe, expect, it } from "vitest";

import { computeQuote } from "../../lib/booking/core/pricing";
import {
  isPermittedTourStartTime,
  isSameDayBookingWithinFourHours,
} from "../../lib/booking/core/schedule";
import { parseBookingRequest } from "../../lib/booking/core/validation";

describe("booking rules", () => {
  it("calculates participant pricing on the server-owned rules", () => {
    const quote = computeQuote({ adultPrice: 45, minorPrice: 25, currency: "EUR" }, 2, 1);
    expect(quote.ok && quote.quote.totalCents).toBe(11500);
  });

  it("allows start times from 10:00 through 18:00 only", () => {
    expect(isPermittedTourStartTime("10:00")).toBe(true);
    expect(isPermittedTourStartTime("18:00")).toBe(true);
    expect(isPermittedTourStartTime("09:55")).toBe(false);
    expect(isPermittedTourStartTime("18:05")).toBe(false);
  });

  it("treats exactly four hours as eligible and anything closer on the same day as too soon", () => {
    const now = new Date("2026-01-02T08:00:00.000Z"); // 09:00 in Barcelona
    expect(isSameDayBookingWithinFourHours("2026-01-02", "13:00", now)).toBe(false);
    expect(isSameDayBookingWithinFourHours("2026-01-02", "12:55", now)).toBe(true);
    expect(isSameDayBookingWithinFourHours("2026-01-03", "10:00", now)).toBe(false);
  });

  it("compares real instants across the Barcelona daylight-saving change", () => {
    const oneSecondCloserThanFourHours = new Date("2026-03-29T04:00:01.000Z");
    const exactlyFourHours = new Date("2026-03-29T04:00:00.000Z");
    expect(isSameDayBookingWithinFourHours("2026-03-29", "12:00", exactlyFourHours)).toBe(false);
    expect(isSameDayBookingWithinFourHours("2026-03-29", "12:00", oneSecondCloserThanFourHours)).toBe(true);
  });

  it("rejects invalid start times in server-side request validation", () => {
    const result = parseBookingRequest(
      {
        tourId: "red-tour-2h",
        adults: 1,
        minors: 0,
        requestedDate: "2026-01-03",
        requestedTime: "18:05",
        fullName: "Test Customer",
        email: "customer@example.com",
        phone: "+34 600 000 000",
        notes: "",
        locale: "en",
        acknowledged: true,
        idempotencyKey: "idempotency-key-12345",
      },
      "2026-01-02",
      new Date("2026-01-02T08:00:00.000Z"),
    );
    expect(result.ok).toBe(false);
    expect(!result.ok && result.fieldErrors.requestedTime).toBe("time_window");
  });
});
