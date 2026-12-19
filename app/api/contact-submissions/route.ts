import { NextResponse } from "next/server";
import { createHash } from "node:crypto";
import { locales, type Locale } from "@/i18n";

type ContactSubmissionPayload = {
  name?: string;
  email?: string;
  message?: string;
  locale?: string;
  consentAccepted?: boolean;
  phone?: string;
  subject?: string;
  sourcePage?: string;
  honeypot?: string;
};

function isValidLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export async function POST(request: Request) {
  const cmsApiBaseUrl = process.env.CMS_API_BASE_URL?.trim();

  if (!cmsApiBaseUrl) {
    return NextResponse.json(
      {
        success: false,
        error: "CMS_API_BASE_URL is not configured.",
      },
      { status: 500 },
    );
  }

  let payload: ContactSubmissionPayload;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid JSON payload." },
      { status: 400 },
    );
  }

  const name = payload.name?.trim();
  const email = payload.email?.trim();
  const message = payload.message?.trim();
  const locale = payload.locale?.trim();
  const phone = payload.phone?.trim() || undefined;
  const subject = payload.subject?.trim() || undefined;
  const sourcePage = payload.sourcePage?.trim() || undefined;
  const honeypot = payload.honeypot?.trim() || "";
  const consentAccepted = payload.consentAccepted === true;

  if (!name || !email || !message || !locale || !isValidLocale(locale)) {
    return NextResponse.json(
      {
        success: false,
        error: "Missing required fields or invalid locale.",
      },
      { status: 400 },
    );
  }

  if (!consentAccepted) {
    return NextResponse.json(
      {
        success: false,
        error: "Consent is required.",
      },
      { status: 400 },
    );
  }

  if (honeypot) {
    return NextResponse.json(
      { success: false, error: "Bot submission rejected." },
      { status: 400 },
    );
  }

  const cmsResponse = await fetch(
    `${cmsApiBaseUrl.replace(/\/$/, "")}/contact-submissions`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-forwarded-for": request.headers.get("x-forwarded-for") ?? "",
        "x-real-ip": request.headers.get("x-real-ip") ?? "",
        "cf-connecting-ip": request.headers.get("cf-connecting-ip") ?? "",
        "user-agent": request.headers.get("user-agent") ?? "",
      },
      body: JSON.stringify({
        name,
        email,
        message,
        locale,
        consentAccepted,
        phone,
        subject,
        sourcePage,
        honeypot,
      }),
    },
  );

  const responseText = await cmsResponse.text();
  const data = responseText ? safeJsonParse(responseText) : null;

  if (!cmsResponse.ok) {
    return NextResponse.json(
      {
        success: false,
        error:
          getErrorMessage(data) ??
          `CMS request failed with status ${cmsResponse.status}.`,
      },
      { status: cmsResponse.status },
    );
  }

  try {
    await sendContactEmail({ name, email, message, locale, phone, subject, sourcePage });
    return NextResponse.json({ ...(data && typeof data === "object" ? data : {}), success: true, emailSent: true });
  } catch (error) {
    console.error("Contact notification email failed", error instanceof Error ? error.name : "unknown error");
    return NextResponse.json({ ...(data && typeof data === "object" ? data : {}), success: true, emailSent: false });
  }
}

async function sendContactEmail(contact: {
  name: string;
  email: string;
  message: string;
  locale: string;
  phone?: string;
  subject?: string;
  sourcePage?: string;
}) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.RESEND_FROM_EMAIL?.trim();
  const to = process.env.CONTACT_RECIPIENT_EMAIL?.trim();
  if (!apiKey || !from || !to) throw new Error("Contact email configuration is incomplete");

  const labels = contact.locale === "es"
    ? { name: "Nombre", email: "Correo", phone: "Teléfono", subject: "Asunto", page: "Página de origen", message: "Mensaje" }
    : contact.locale === "ca"
      ? { name: "Nom", email: "Correu", phone: "Telèfon", subject: "Assumpte", page: "Pàgina d'origen", message: "Missatge" }
      : { name: "Name", email: "Email", phone: "Phone", subject: "Subject", page: "Source page", message: "Message" };
  const esc = (value: string) => value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]!);
  const rows: [string, string][] = [
    [labels.name, contact.name],
    [labels.email, contact.email],
    ...(contact.phone ? [[labels.phone, contact.phone] as [string, string]] : []),
    ...(contact.subject ? [[labels.subject, contact.subject] as [string, string]] : []),
    ...(contact.sourcePage ? [[labels.page, contact.sourcePage] as [string, string]] : []),
  ];
  const details = rows.map(([label, value]) => `<tr><td style="padding:10px 0;border-bottom:1px solid #e5e7df;color:#526052;font-size:14px">${esc(label)}</td><td style="padding:10px 0;border-bottom:1px solid #e5e7df;color:#173d2a;font-size:15px;text-align:right">${esc(value)}</td></tr>`).join("");
  const html = `<!doctype html><html><body style="margin:0;background:#f5f4ed;font-family:Arial,Helvetica,sans-serif;color:#173d2a"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f5f4ed;padding:24px 12px"><tr><td align="center"><table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background:#fff;border-radius:20px;overflow:hidden"><tr><td style="background:#164b34;padding:24px 28px;color:#fff;font-size:13px;letter-spacing:2px;text-transform:uppercase">ETIKA BIKES · CONTACT</td></tr><tr><td style="padding:28px"><h1 style="margin:0 0 20px;font-size:24px;color:#173d2a">New website enquiry</h1><table role="presentation" width="100%" cellspacing="0" cellpadding="0">${details}</table><h2 style="margin:24px 0 8px;font-size:16px;color:#173d2a">${labels.message}</h2><div style="padding:16px;border-radius:12px;background:#f5f4ed;color:#34483b;font-size:15px;line-height:1.6;white-space:pre-wrap;overflow-wrap:anywhere">${esc(contact.message)}</div><p style="margin:24px 0 0;color:#697268;font-size:12px">Reply to this email to respond directly to ${esc(contact.name)}.</p></td></tr></table></td></tr></table></body></html>`;
  const text = [
    "New Etika Bikes website enquiry",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    `${labels.message}:\n${contact.message}`,
  ].join("\n\n");
  const subject = `Website enquiry: ${contact.name.replace(/[\r\n]+/g, " ").slice(0, 100)}`;
  const idempotencyKey = `contact-${createHash("sha256").update(JSON.stringify(contact)).digest("hex").slice(0, 48)}`;
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json", "Idempotency-Key": idempotencyKey },
    body: JSON.stringify({ from, to: [to], reply_to: contact.email, subject, text, html }),
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`Resend responded with status ${response.status}`);
}

function safeJsonParse(value: string) {
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}

function getErrorMessage(value: unknown) {
  if (!value || typeof value !== "object") return null;

  const error = (value as { error?: unknown }).error;
  if (typeof error === "string") return error;

  const message = (value as { message?: unknown }).message;
  if (typeof message === "string") return message;

  return null;
}
