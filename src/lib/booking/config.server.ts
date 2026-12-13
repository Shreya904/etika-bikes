import { getServerCmsBaseUrl } from "@/lib/cms/config.server";

/**
 * Online booking stays off until BOOKING_ENABLED=true is set for the website, so tour
 * buttons keep leading to the contact page until the CMS booking files are installed.
 */
export function isSiteBookingEnabled(): boolean {
  return (process.env["BOOKING_ENABLED"] ?? "").trim().toLowerCase() === "true";
}

/** Booking endpoints live in the CMS; BOOKING_API_BASE_URL overrides the address for local testing. */
export function getBookingApiBaseUrl(): string {
  const override = process.env["BOOKING_API_BASE_URL"]?.trim();
  return (override || getServerCmsBaseUrl()).replace(/\/$/, "");
}
