import { getServerCmsBaseUrl } from "@/lib/cms/config.server";

export function isSiteBookingEnabled(): boolean {
  return (process.env["BOOKING_ENABLED"] ?? "").trim().toLowerCase() === "true" &&
    isBookingInfrastructureConfigured();
}

export function isBookingInfrastructureConfigured(): boolean {
  const stripeSecret = process.env["STRIPE_SECRET_KEY"]?.trim() ?? "";
  const publishable = process.env["NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY"]?.trim() ?? "";
  const secretMode = stripeSecret.startsWith("sk_test_")
    ? "test"
    : stripeSecret.startsWith("sk_live_")
      ? "live"
      : null;
  const publishableMode = publishable.startsWith("pk_test_")
    ? "test"
    : publishable.startsWith("pk_live_")
      ? "live"
      : null;
  return Boolean(
    process.env["MONGODB_URI"]?.trim() &&
    secretMode &&
    (!publishable || publishableMode === secretMode) &&
    process.env["STRIPE_WEBHOOK_SECRET"]?.trim() &&
    process.env["RESEND_API_KEY"]?.trim() &&
    process.env["RESEND_FROM_EMAIL"]?.trim() &&
    process.env["BOOKING_SUBMISSION_SECRET"]?.trim()
  );
}

export function getWhatsAppBusinessNumber(): string | null {
  const digits = (process.env["WHATSAPP_BUSINESS_NUMBER"] ?? "").replace(/\D/g, "");
  return /^[1-9]\d{7,14}$/.test(digits) ? digits : null;
}

export function getBookingApiBaseUrl(): string {
  // The tour catalogue is an external content API; booking state stays in MongoDB.
  const override = process.env["BOOKING_API_BASE_URL"]?.trim();
  return (override || getServerCmsBaseUrl()).replace(/\/$/, "");
}
