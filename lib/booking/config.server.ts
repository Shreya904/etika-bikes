import { getServerCmsBaseUrl } from "@/lib/cms/config.server";

export function isSiteBookingEnabled(): boolean {
  return (process.env["BOOKING_ENABLED"] ?? "").trim().toLowerCase() === "true";
}

export function getBookingApiBaseUrl(): string {
  const override = process.env["BOOKING_API_BASE_URL"]?.trim();
  return (override || getServerCmsBaseUrl()).replace(/\/$/, "");
}
