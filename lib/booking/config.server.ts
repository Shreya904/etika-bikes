import { getServerCmsBaseUrl } from "@/lib/cms/config.server";

export function isSiteBookingEnabled(): boolean {
  return (
    (process.env["BOOKING_ENABLED"] ?? "").trim().toLowerCase() === "true" &&
    Boolean(process.env["BOOKING_DATABASE_URL"]?.trim())
  );
}

export function getWhatsAppBusinessNumber(): string | null {
  const digits = (process.env["WHATSAPP_BUSINESS_NUMBER"] ?? "").replace(/\D/g, "");
  return /^[1-9]\d{7,14}$/.test(digits) ? digits : null;
}

export function getBookingApiBaseUrl(): string {
  const override = process.env["BOOKING_API_BASE_URL"]?.trim();
  return (override || getServerCmsBaseUrl()).replace(/\/$/, "");
}
