import { NextRequest, NextResponse } from "next/server";
import { getBookingApiBaseUrl } from "@/lib/booking/config.server";

export async function GET(request: NextRequest) {
  return proxy(request);
}

export async function POST(request: NextRequest) {
  return proxy(request);
}

async function proxy(request: NextRequest) {
  const base = getBookingApiBaseUrl();
  const suffix = request.nextUrl.pathname.replace(/^\/api/, "");
  const url = `${base}${suffix}${request.nextUrl.search}`;

  const headers = new Headers({
    accept: "application/json",
  });
  const forwardedFor =
    request.headers.get("x-forwarded-for") ??
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-real-ip");
  if (forwardedFor) headers.set("x-forwarded-for", forwardedFor);
  if (request.headers.get("x-real-ip")) {
    headers.set("x-real-ip", request.headers.get("x-real-ip")!);
  }

  const init: RequestInit = {
    method: request.method,
    headers,
    cache: "no-store",
  };
  if (request.method !== "GET" && request.method !== "HEAD") {
    headers.set("content-type", "application/json");
    init.body = await request.text();
  }

  try {
    const response = await fetch(url, init);
    const body = await response.text();
    return new NextResponse(body || null, {
      status: response.status,
      headers: {
        "content-type": response.headers.get("content-type") ?? "application/json",
        "cache-control": "no-store",
      },
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "unreachable" },
      { status: 503, headers: { "cache-control": "no-store" } },
    );
  }
}
