import { getRequestHeader } from "@tanstack/react-start/server";

import { todayInBarcelona } from "../../../payload-cms/src/booking/core/schedule";
import { getBookingApiBaseUrl, isSiteBookingEnabled } from "./config.server";
import type {
  BookingStatusResult,
  BookingUnavailableReason,
  CheckoutStartResult,
  PublicBooking,
  TourBookingInfo,
  TourBookingPricing,
} from "./types";

type CmsAnswer = { status: number; body: Record<string, unknown> | null };

/** Calls a booking endpoint in the CMS. status 0 means the CMS could not be reached. */
async function cms(path: string, init: { method?: string; body?: unknown } = {}): Promise<CmsAnswer> {
  const forward = (name: string) => {
    try {
      return getRequestHeader(name) ?? "";
    } catch {
      return "";
    }
  };
  try {
    const response = await fetch(`${getBookingApiBaseUrl()}${path}`, {
      method: init.method ?? "GET",
      headers: {
        Accept: "application/json",
        ...(init.body === undefined ? {} : { "Content-Type": "application/json" }),
        // The CMS limits requests per visitor, so it needs the visitor's address, not this server's.
        "x-forwarded-for": forward("cf-connecting-ip") || forward("x-forwarded-for"),
        "x-real-ip": forward("x-real-ip"),
      },
      ...(init.body === undefined ? {} : { body: JSON.stringify(init.body) }),
      signal: AbortSignal.timeout(15000),
    });
    const text = await response.text();
    let body: Record<string, unknown> | null = null;
    try {
      body = text ? (JSON.parse(text) as Record<string, unknown>) : null;
    } catch {
      body = null;
    }
    return { status: response.status, body };
  } catch (error) {
    console.error("Booking request to the CMS failed", error instanceof Error ? error.message : error);
    return { status: 0, body: null };
  }
}

const unavailable = (reason: BookingUnavailableReason): TourBookingInfo => ({ available: false, reason });

export async function fetchTourBookingInfo(tourId: string, locale: string): Promise<TourBookingInfo> {
  if (!isSiteBookingEnabled()) return unavailable("site_disabled");
  const answer = await cms("/booking/config");
  if (answer.status !== 200 || !answer.body) return unavailable("unreachable");
  if (answer.body["enabled"] !== true) {
    return unavailable(answer.body["reason"] === "booking_disabled" ? "booking_disabled" : "not_configured");
  }
  const tours = Array.isArray(answer.body["tours"]) ? (answer.body["tours"] as Record<string, unknown>[]) : [];
  const tour = tours.find((item) => item["tourId"] === tourId);
  if (!tour || typeof tour["adultPrice"] !== "number") return unavailable("tour_not_bookable");
  const pricing: TourBookingPricing = {
    adultPrice: tour["adultPrice"],
    minorPrice: typeof tour["minorPrice"] === "number" ? tour["minorPrice"] : null,
    soloSupplement: typeof tour["soloSupplement"] === "number" ? tour["soloSupplement"] : 0,
    currency: typeof tour["currency"] === "string" ? tour["currency"] : "EUR",
    min: typeof tour["min"] === "number" ? tour["min"] : 1,
    max: typeof tour["max"] === "number" ? tour["max"] : 50,
  };
  const policy = (answer.body["policyText"] ?? {}) as Record<string, unknown>;
  return {
    available: true,
    paymentMode: String(answer.body["paymentMode"] ?? "demo"),
    pricing,
    policyText: typeof policy[locale] === "string" ? (policy[locale] as string) : "",
    today: todayInBarcelona(),
  };
}

function toCheckoutResult(answer: CmsAnswer): CheckoutStartResult {
  const data = answer.body?.["data"] as Record<string, unknown> | undefined;
  if (answer.status >= 200 && answer.status < 300 && answer.body?.["success"] === true && data) {
    return {
      ok: true,
      reference: String(data["reference"]),
      token: String(data["token"]),
      paymentMode: String(data["paymentMode"] ?? "demo"),
      checkoutUrl: typeof data["checkoutUrl"] === "string" ? data["checkoutUrl"] : null,
    };
  }
  const fieldErrors = answer.body?.["fieldErrors"];
  return {
    ok: false,
    error: answer.status === 0 ? "unreachable" : String(answer.body?.["error"] ?? "request_failed"),
    ...(fieldErrors && typeof fieldErrors === "object" ? { fieldErrors: fieldErrors as Record<string, string> } : {}),
  };
}

export async function submitBooking(body: Record<string, unknown>): Promise<CheckoutStartResult> {
  if (!isSiteBookingEnabled()) return { ok: false, error: "booking_disabled" };
  return toCheckoutResult(await cms("/booking/requests", { method: "POST", body }));
}

export async function retryBookingCheckout(reference: string, token: string): Promise<CheckoutStartResult> {
  return toCheckoutResult(
    await cms(`/booking/requests/${encodeURIComponent(reference)}/retry`, { method: "POST", body: { token } }),
  );
}

export async function fetchBookingStatus(reference: string, token: string): Promise<BookingStatusResult> {
  const answer = await cms(
    `/booking/requests/${encodeURIComponent(reference)}?token=${encodeURIComponent(token)}`,
  );
  if (answer.status === 200 && answer.body?.["success"] === true) {
    return { found: true, booking: answer.body["data"] as PublicBooking };
  }
  return { found: false, unreachable: answer.status === 0 || answer.status >= 500 };
}

export async function runDemoCheckout(
  reference: string,
  token: string,
  outcome: "paid" | "failed" | "cancelled",
): Promise<{ ok: boolean; error?: string }> {
  const answer = await cms("/booking/demo-checkout", { method: "POST", body: { reference, token, outcome } });
  if (answer.status === 200 && answer.body?.["success"] === true) return { ok: true };
  return { ok: false, error: answer.status === 0 ? "unreachable" : String(answer.body?.["error"] ?? "request_failed") };
}
