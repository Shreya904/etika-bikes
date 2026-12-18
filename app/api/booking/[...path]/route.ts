import { NextResponse } from "next/server";
import { isBookingInfrastructureConfigured } from "@/lib/booking/config.server";
import { getBookingConfiguration, createBookingRequest, readBooking, retryBookingPayment } from "@/lib/booking/runtime.server";
import { locales, type Locale } from "@/i18n";

type RouteContext = { params: Promise<{ path: string[] }> };
const json = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: { "cache-control": "no-store" } });

export async function GET(request: Request, { params }: RouteContext) {
  if (!isBookingInfrastructureConfigured()) return json({ enabled: false, reason: "not_configured" });
  const { path = [] } = await params;
  if (path.length === 1 && path[0] === "config") {
    const localeParam = new URL(request.url).searchParams.get("locale") ?? "en";
    if (!locales.includes(localeParam as Locale)) return json({ enabled: false, reason: "invalid_locale" }, 400);
    return json(await getBookingConfiguration(localeParam as Locale));
  }
  if (path.length === 2 && path[0] === "requests") {
    const url = new URL(request.url);
    const result = await readBooking(path[1] ?? "", url.searchParams.get("token") ?? "");
    return json(result.body, result.status);
  }
  return json({ success: false, error: "not_found" }, 404);
}

export async function POST(request: Request, { params }: RouteContext) {
  if (!isBookingInfrastructureConfigured()) return json({ success: false, error: "not_configured" }, 503);
  const { path = [] } = await params;
  if (path.length === 1 && path[0] === "requests") {
    const contentLength = Number(request.headers.get("content-length") ?? 0);
    if (contentLength > 20_000) return json({ success: false, error: "too_large" }, 413);
    let body: unknown;
    try { body = await request.json(); } catch { return json({ success: false, error: "invalid" }, 400); }
    const result = await createBookingRequest(body);
    return json(result.body, result.status);
  }
  if (path.length === 3 && path[0] === "requests" && path[2] === "retry") {
    let body: { token?: unknown };
    try { body = await request.json() as { token?: unknown }; } catch { return json({ success: false, error: "invalid" }, 400); }
    const result = await retryBookingPayment(path[1] ?? "", typeof body.token === "string" ? body.token : "");
    return json(result.body, result.status);
  }
  return json({ success: false, error: "not_found" }, 404);
}
