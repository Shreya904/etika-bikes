import type { ReactNode } from "react";

import { Container } from "@/components/ui/Container";
import type { Locale } from "@/i18n";
import { bookingCopy, formatDay, formatPrice, type BookingCopy } from "@/lib/booking/copy";

/** Page frame shared by the booking form, the simulated checkout and the status page. */
export function BookingShell({
  eyebrow,
  title,
  demo,
  locale,
  children,
}: {
  eyebrow: string;
  title: string;
  demo?: boolean;
  locale: Locale;
  children: ReactNode;
}) {
  const t = bookingCopy(locale);
  return (
    <div className="overflow-x-clip bg-bamboo-50">
      {demo ? <DemoBanner text={t.demoBanner} /> : null}
      <Container maxWidth="lg" className="pb-20 pt-10 lg:pb-28 lg:pt-14">
        <p className="text-xs uppercase tracking-[0.2em] text-primary-900">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-4xl leading-[1.1] text-gray-900 sm:text-5xl">{title}</h1>
        <div className="mt-10">{children}</div>
      </Container>
    </div>
  );
}

export function DemoBanner({ text }: { text: string }) {
  return (
    <p
      role="note"
      className="border-b border-bamboo-300 bg-bamboo-100 px-4 py-3 text-center text-sm font-semibold tracking-wide text-bamboo-900"
    >
      {text}
    </p>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-[2rem] bg-white p-6 shadow-[0_30px_60px_-30px_rgba(49,39,26,0.35)] sm:p-9 ${className}`}
    >
      {children}
    </div>
  );
}

export const primaryButton =
  "inline-flex min-h-12 items-center justify-center rounded-full bg-primary-800 px-7 py-3 text-base text-white transition-colors hover:bg-primary-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-900 disabled:cursor-not-allowed disabled:opacity-60";
export const quietButton =
  "inline-flex min-h-12 items-center justify-center rounded-full border border-bamboo-400 bg-white px-7 py-3 text-base text-gray-900 transition-colors hover:border-primary-800 hover:text-primary-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-900 disabled:cursor-not-allowed disabled:opacity-60";

export type PriceLines = {
  adults: number;
  minors: number;
  adultUnit: number;
  minorUnit: number;
  adultSubtotal: number;
  minorSubtotal: number;
  supplement: number;
  total: number;
  currency: string;
};

/** Unit prices, subtotals and total. Used before payment and on the status page. */
export function PriceBreakdown({
  lines,
  locale,
  t,
  totalLabel,
}: {
  lines: PriceLines;
  locale: Locale;
  t: BookingCopy;
  totalLabel?: string;
}) {
  const money = (value: number) => formatPrice(value, lines.currency, locale);
  const row = "flex items-baseline justify-between gap-4 py-2";
  return (
    <dl>
      <div className={row}>
        <dt className="text-gray-800">
          {lines.adults} × {t.adults.toLowerCase()}{" "}
          <span className="text-sm text-gray-600">
            ({money(lines.adultUnit)} {t.perAdult})
          </span>
        </dt>
        <dd className="shrink-0 text-gray-900">{money(lines.adultSubtotal)}</dd>
      </div>
      {lines.minors > 0 ? (
        <div className={row}>
          <dt className="text-gray-800">
            {lines.minors} × {t.minors.toLowerCase()}{" "}
            <span className="text-sm text-gray-600">
              ({money(lines.minorUnit)} {t.perMinor})
            </span>
          </dt>
          <dd className="shrink-0 text-gray-900">{money(lines.minorSubtotal)}</dd>
        </div>
      ) : null}
      {lines.supplement > 0 ? (
        <div className={row}>
          <dt className="text-gray-800">{t.supplement}</dt>
          <dd className="shrink-0 text-gray-900">{money(lines.supplement)}</dd>
        </div>
      ) : null}
      <div className="mt-2 flex items-baseline justify-between gap-4 border-t border-bamboo-300 pt-4">
        <dt className="text-xs uppercase tracking-[0.2em] text-primary-900">{totalLabel ?? t.total}</dt>
        <dd className="shrink-0 text-3xl leading-none text-gray-900" data-testid="booking-total">
          {money(lines.total)}
        </dd>
      </div>
    </dl>
  );
}

export function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="border-t border-bamboo-200 py-4 first:border-t-0 first:pt-0">
      <dt className="text-xs uppercase tracking-[0.2em] text-primary-900">{label}</dt>
      <dd className="mt-1 break-words text-lg text-gray-900">{children}</dd>
    </div>
  );
}

export function requestedText(date: string, time: string, locale: Locale): string {
  return `${formatDay(date, locale)} · ${time}`;
}
