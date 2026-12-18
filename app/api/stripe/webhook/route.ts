import { NextResponse } from "next/server";
import { handleStripeWebhook } from "@/lib/booking/runtime.server";

export async function POST(request: Request) {
  const rawBody = await request.text();
  const result = await handleStripeWebhook(rawBody, request.headers.get("stripe-signature"));
  return NextResponse.json(result.body, { status: result.status, headers: { "cache-control": "no-store" } });
}
