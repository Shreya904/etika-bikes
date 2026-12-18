import { getServerCmsBaseUrl } from "@/lib/cms/config.server";

export function isSiteBookingEnabled(): boolean {
  return (process.env["BOOKING_ENABLED"] ?? "").trim().toLowerCase() === "true" &&
    isBookingInfrastructureConfigured();
}

export function isBookingInfrastructureConfigured(): boolean {
  const stripeSecret = process.env["STRIPE_SECRET_KEY"]?.trim() ?? "";
  const publishable = process.env["NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY"]?.trim() ?? "";
  return Boolean(
    process.env["MONGODB_URI"]?.trim() &&
    stripeSecret.startsWith("sk_test_") &&
    (!publishable || publishable.startsWith("pk_test_")) &&
    process.env["STRIPE_WEBHOOK_SECRET"]?.trim() &&
    process.env["RESEND_API_KEY"]?.trim() &&
    process.env["RESEND_FROM_EMAIL"]?.trim()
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
