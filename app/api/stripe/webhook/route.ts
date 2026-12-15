import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    { received: false, error: "booking_storage_not_configured" },
    { status: 503, headers: { "cache-control": "no-store" } },
  );
}
