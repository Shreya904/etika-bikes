import { NextResponse } from "next/server";

const unavailable = () =>
  NextResponse.json(
    { success: false, error: "booking_storage_not_configured" },
    { status: 503, headers: { "cache-control": "no-store" } },
  );

// Booking operations stay local to Next.js. Checkout remains unavailable until an
// independent persistent store and its booking handlers are configured.
export const GET = unavailable;
export const POST = unavailable;
