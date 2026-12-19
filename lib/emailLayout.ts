// Etika Bikes email design system.
// Pure presentation: builds email-safe HTML (tables, inline styles) from already-prepared
// content. It never sends anything, reads no settings and holds no customer or sample data.
// Every Etika email (tour bookings, contact enquiries) is drawn with these building blocks.

/** Colours taken from the website's palette (greens, bamboo, warm neutrals). */
export const EMAIL_COLORS = {
  green: "#316423",
  greenDark: "#204b17",
  greenTint: "#f0f9e8",
  brown: "#6d5b4a",
  bambooText: "#6d5940",
  bamboo: "#e8dcc4",
  bambooDeep: "#d4c5a9",
  paper: "#faf8f4",
  ink: "#2c2c2c",
  muted: "#6b6b6b",
  white: "#ffffff",
} as const;

const HEADING_FONT = "'Poiret One','Trebuchet MS',Helvetica,Arial,sans-serif";
const BODY_FONT = "Helvetica,Arial,sans-serif";

export type EmailBrand = {
  name: string;
  /** Absolute public address of the logo. When empty, the name is shown as a wordmark. */
  logoUrl: string;
  websiteUrl: string;
  email: string;
  phone: string;
  location: string;
  instagramUrl: string;
  facebookUrl: string;
};

/** Contact details as shown on the website. */
export const DEFAULT_EMAIL_BRAND: EmailBrand = {
  name: "Etika Bikes",
  logoUrl: "https://etikabikes.com/logos/etika_main_logo.png",
  websiteUrl: "https://etikabikes.com",
  email: "flo@bamboobiketour.com",
  phone: "+34 672 778 731",
  location: "Barcelona, Spain",
  instagramUrl: "https://www.instagram.com/etikabikes/",
  facebookUrl: "https://www.facebook.com/profile.php?id=61550244862047",
};

export type EmailDetailRow = {
  label: string;
  value: string;
  /** Makes the value a link (mailto:, tel: or https:). */
  href?: string;
  highlight?: boolean;
};

export type EmailBlock =
  | { type: "text"; paragraphs: string[] }
  | { type: "reference"; label: string; value: string }
  | { type: "details"; title?: string; rows: EmailDetailRow[] }
  | { type: "message"; label: string; text: string }
  | { type: "button"; label: string; href: string }
  | { type: "note"; text: string }
  | { type: "contact"; text: string }
  | { type: "signoff"; text: string };

export type EmailStatus = { label: string; tone: "positive" | "pending" | "neutral" };

export type EmailLayoutInput = {
  lang: string;
  subject: string;
  /** Short inbox preview line; defaults to the subject. */
  preheader?: string;
  brand?: Partial<EmailBrand>;
  eyebrow: string;
  heading: string;
  status?: EmailStatus;
  /** A photo shown under the header. Needs an absolute public address. */
  image?: { url: string; alt: string };
  blocks: EmailBlock[];
  footerNote?: string;
  demoNotice?: string;
};

export const escapeHtml = (value: string): string =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const SAFE_LINK = /^(https?:|mailto:|tel:)/i;
const link = (href: string, label: string, style: string): string =>
  SAFE_LINK.test(href)
    ? `<a href="${escapeHtml(href)}" style="${style}">${escapeHtml(label)}</a>`
    : escapeHtml(label);

const C = EMAIL_COLORS;
const WRAP = "word-break:break-word;overflow-wrap:anywhere";
const LABEL = `font-family:${BODY_FONT};font-size:11px;line-height:20px;letter-spacing:1.3px;text-transform:uppercase;color:${C.brown}`;
const TEXT = `font-family:${BODY_FONT};font-size:15px;line-height:24px;color:${C.ink}`;
const LINK = `color:${C.green};text-decoration:underline`;
const table = `role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"`;

const STATUS_TONES: Record<
  EmailStatus["tone"],
  { bg: string; border: string; text: string; dot: string }
> = {
  positive: { bg: C.greenTint, border: "#b4e18b", text: C.green, dot: C.green },
  pending: { bg: C.paper, border: C.bambooDeep, text: C.bambooText, dot: "#b5a082" },
  neutral: { bg: "#f5f5f5", border: "#d4d4d4", text: "#525252", dot: "#a3a3a3" },
};

function statusHtml(status: EmailStatus): string {
  const tone = STATUS_TONES[status.tone];
  return (
    `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 24px"><tr>` +
    `<td style="background-color:${tone.bg};border:1px solid ${tone.border};padding:6px 12px;font-family:${BODY_FONT};font-size:11px;line-height:16px;letter-spacing:1.2px;text-transform:uppercase;color:${tone.text}">` +
    `<span style="color:${tone.dot}">&#9679;</span>&nbsp;&nbsp;${escapeHtml(status.label)}</td></tr></table>`
  );
}

function detailRow(row: EmailDetailRow): string {
  const tint = row.highlight ? `background-color:${C.greenTint};` : "";
  const value = row.href
    ? link(row.href, row.value, LINK)
    : escapeHtml(row.value).replace(/\n/g, "<br>");
  return (
    `<tr${row.highlight ? ' class="etk-hl"' : ""}>` +
    `<td class="etk-label" width="38%" style="${tint}width:38%;padding:12px 12px 12px ${row.highlight ? 12 : 0}px;border-top:1px solid ${C.bamboo};vertical-align:top;${LABEL}">${escapeHtml(row.label)}</td>` +
    `<td class="etk-value" style="${tint}padding:12px ${row.highlight ? 12 : 0}px 12px 0;border-top:1px solid ${C.bamboo};vertical-align:top;${TEXT};line-height:22px;${row.highlight ? `font-weight:bold;color:${C.green};` : ""}${WRAP}">${value}</td>` +
    `</tr>`
  );
}

function blockHtml(block: EmailBlock, brand: EmailBrand): string {
  switch (block.type) {
    case "text":
      return block.paragraphs
        .map((p) => `<p style="margin:0 0 16px;${TEXT};${WRAP}">${escapeHtml(p)}</p>`)
        .join("");
    case "reference":
      return (
        `<table ${table} style="margin:8px 0 24px"><tr>` +
        `<td style="background-color:${C.paper};border-left:3px solid ${C.green};padding:14px 18px">` +
        `<div style="${LABEL}">${escapeHtml(block.label)}</div>` +
        `<div style="font-family:${BODY_FONT};font-size:20px;line-height:28px;letter-spacing:1.5px;color:${C.greenDark};${WRAP}">${escapeHtml(block.value)}</div>` +
        `</td></tr></table>`
      );
    case "details":
      return (
        (block.title
          ? `<h2 style="margin:8px 0 10px;font-family:${HEADING_FONT};font-size:20px;line-height:26px;font-weight:400;color:${C.greenDark}">${escapeHtml(block.title)}</h2>`
          : "") +
        `<table ${table} style="margin:0 0 24px;border-collapse:collapse;border-bottom:1px solid ${C.bamboo}">` +
        block.rows.map(detailRow).join("") +
        `</table>`
      );
    case "message":
      return (
        `<div style="margin:8px 0 6px;${LABEL}">${escapeHtml(block.label)}</div>` +
        `<table ${table} style="margin:0 0 24px"><tr>` +
        `<td style="background-color:${C.paper};border-left:3px solid ${C.bambooDeep};padding:16px 18px;${TEXT};white-space:pre-wrap;${WRAP}">${escapeHtml(block.text)}</td>` +
        `</tr></table>`
      );
    case "button":
      if (!SAFE_LINK.test(block.href)) return "";
      return (
        `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:4px 0 28px"><tr>` +
        `<td bgcolor="${C.green}" style="background-color:${C.green};border-radius:999px">` +
        `<a href="${escapeHtml(block.href)}" style="display:inline-block;padding:13px 28px;font-family:${BODY_FONT};font-size:14px;line-height:20px;letter-spacing:0.6px;color:${C.white};text-decoration:none">${escapeHtml(block.label)}&nbsp;&rarr;</a>` +
        `</td></tr></table>`
      );
    case "note":
      return `<p style="margin:0 0 20px;padding-left:14px;border-left:2px solid ${C.bamboo};font-family:${BODY_FONT};font-size:13px;line-height:21px;color:${C.brown};white-space:pre-line;${WRAP}">${escapeHtml(block.text)}</p>`;
    case "contact":
      return (
        `<p style="margin:0 0 20px;font-family:${BODY_FONT};font-size:14px;line-height:22px;color:${C.brown}">${escapeHtml(block.text)}<br>` +
        link(`mailto:${brand.email}`, brand.email, LINK) +
        (brand.phone
          ? ` &nbsp;&middot;&nbsp; ${link(`tel:${brand.phone.replace(/\s+/g, "")}`, brand.phone, LINK)}`
          : "") +
        `</p>`
      );
    case "signoff":
      return `<p style="margin:8px 0 0;font-family:${HEADING_FONT};font-size:18px;line-height:26px;color:${C.greenDark}">${escapeHtml(block.text)}</p>`;
  }
}

function footerHtml(brand: EmailBrand, note?: string, demoNotice?: string): string {
  const footLink = `color:${C.green};text-decoration:none`;
  const host = brand.websiteUrl.replace(/^https?:\/\//i, "").replace(/\/$/, "");
  const contact = [
    brand.websiteUrl ? link(brand.websiteUrl, host, footLink) : "",
    brand.email ? link(`mailto:${brand.email}`, brand.email, footLink) : "",
    brand.phone ? link(`tel:${brand.phone.replace(/\s+/g, "")}`, brand.phone, footLink) : "",
  ].filter(Boolean);
  const social = [
    brand.instagramUrl ? link(brand.instagramUrl, "Instagram", footLink) : "",
    brand.facebookUrl ? link(brand.facebookUrl, "Facebook", footLink) : "",
  ].filter(Boolean);
  const small = `font-family:${BODY_FONT};font-size:12px;line-height:20px;color:${C.brown}`;
  return (
    `<tr><td class="etk-pad" style="background-color:${C.paper};border-top:1px solid ${C.bamboo};padding:26px 36px 28px">` +
    (brand.logoUrl
      ? `<img src="${escapeHtml(brand.logoUrl)}" alt="${escapeHtml(brand.name)}" width="122" style="display:block;border:0;width:122px;max-width:100%;height:auto">`
      : `<div style="font-family:${HEADING_FONT};font-size:18px;line-height:24px;letter-spacing:3px;text-transform:uppercase;color:${C.green}">${escapeHtml(brand.name)}</div>`) +
    `<div style="${small};margin-top:2px">${escapeHtml(brand.location)}</div>` +
    (contact.length
      ? `<div style="${small};margin-top:12px;${WRAP}">${contact.join(" &nbsp;&middot;&nbsp; ")}</div>`
      : "") +
    (social.length
      ? `<div style="${small};margin-top:4px">${social.join(" &nbsp;&middot;&nbsp; ")}</div>`
      : "") +
    (note
      ? `<div style="${small};margin-top:14px;color:${C.muted}">${escapeHtml(note)}</div>`
      : "") +
    (demoNotice
      ? `<div style="${small};margin-top:10px;padding:8px 10px;border:1px dashed ${C.bambooDeep};color:${C.bambooText}">${escapeHtml(demoNotice)}</div>`
      : "") +
    `</td></tr>`
  );
}

/** Draws one complete email document. */
export function renderEmailLayout(input: EmailLayoutInput): string {
  const brand: EmailBrand = { ...DEFAULT_EMAIL_BRAND, ...input.brand };
  const logo = brand.logoUrl
    ? `<img src="${escapeHtml(brand.logoUrl)}" alt="${escapeHtml(brand.name)}" width="122" style="display:block;border:0;width:122px;max-width:100%;height:auto">`
    : `<span style="font-family:${HEADING_FONT};font-size:24px;line-height:32px;letter-spacing:4px;text-transform:uppercase;color:${C.green}">${escapeHtml(brand.name)}</span>`;
  const header =
    brand.websiteUrl && SAFE_LINK.test(brand.websiteUrl)
      ? `<a href="${escapeHtml(brand.websiteUrl)}" style="text-decoration:none">${logo}</a>`
      : logo;

  return (
    `<!DOCTYPE html><html lang="${escapeHtml(input.lang)}"><head>` +
    `<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">` +
    `<meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light">` +
    `<title>${escapeHtml(input.subject)}</title>` +
    `<link href="https://fonts.googleapis.com/css2?family=Poiret+One&amp;display=swap" rel="stylesheet">` +
    `<style>` +
    `body{margin:0;padding:0}` +
    `@media only screen and (max-width:620px){` +
    `.etk-outer{padding:0!important}` +
    `.etk-card{border-left:0!important;border-right:0!important}` +
    `.etk-pad{padding-left:20px!important;padding-right:20px!important}` +
    `.etk-h1{font-size:27px!important;line-height:34px!important}` +
    `.etk-photo{height:190px!important}` +
    `.etk-label,.etk-value{display:block!important;width:auto!important}` +
    `.etk-label{padding-bottom:0!important}` +
    `.etk-value{border-top:0!important;padding-top:2px!important}` +
    `.etk-hl .etk-value{padding-left:12px!important}` +
    `}` +
    `</style></head>` +
    `<body style="margin:0;padding:0;background-color:${C.paper}">` +
    `<div style="display:none;max-height:0;overflow:hidden;opacity:0;font-size:1px;line-height:1px;color:${C.paper}">${escapeHtml(input.preheader ?? input.subject)}</div>` +
    `<table ${table} style="background-color:${C.paper}"><tr><td class="etk-outer" align="center" style="padding:32px 12px">` +
    `<table ${table} class="etk-card" style="max-width:600px;background-color:${C.white};border:1px solid ${C.bamboo};border-top:3px solid ${C.green}">` +
    // Header
    `<tr><td class="etk-pad" style="padding:26px 36px 22px;border-bottom:1px solid ${C.bamboo}">` +
    `<table ${table}><tr>` +
    `<td style="vertical-align:middle">${header}</td>` +
    `<td align="right" style="vertical-align:middle;${LABEL}">${escapeHtml(brand.location)}</td>` +
    `</tr></table></td></tr>` +
    // Photo
    (input.image && /^https?:|^\//.test(input.image.url)
      ? `<tr><td><img class="etk-photo" src="${escapeHtml(input.image.url)}" alt="${escapeHtml(input.image.alt)}" width="600" style="display:block;border:0;width:100%;height:250px;object-fit:cover"></td></tr>`
      : "") +
    // Content
    `<tr><td class="etk-pad" style="padding:36px 36px 34px">` +
    `<div style="margin:0 0 10px;${LABEL};color:${C.green}">${escapeHtml(input.eyebrow)}</div>` +
    `<h1 class="etk-h1" style="margin:0 0 18px;font-family:${HEADING_FONT};font-size:32px;line-height:40px;font-weight:400;color:${C.greenDark};${WRAP}">${escapeHtml(input.heading)}</h1>` +
    (input.status ? statusHtml(input.status) : "") +
    input.blocks.map((block) => blockHtml(block, brand)).join("") +
    `</td></tr>` +
    footerHtml(brand, input.footerNote, input.demoNotice) +
    `</table></td></tr></table></body></html>`
  );
}
