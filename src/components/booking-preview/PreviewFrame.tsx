import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { Container } from "@/components/ui/Container";
import { locales, type Locale } from "@/i18n";
import { bookingCopy } from "@/lib/booking/copy";
import { previewCopy } from "@/lib/booking-preview/copy";
import type { PreviewState } from "@/lib/booking-preview/mock";
import { asset } from "@/lib/site-assets";

/** The preview's own page frame: it is deliberately not the site header and footer. */
export function PreviewFrame({
  locale,
  onRestart,
  children,
}: {
  locale: Locale;
  onRestart: () => void;
  children: ReactNode;
}) {
  const p = previewCopy(locale);
  return (
    <div className="font-poiret flex min-h-screen flex-col overflow-x-clip bg-bamboo-50 antialiased">
      <header className="border-b border-bamboo-200 bg-white">
        <Container
          maxWidth="lg"
          className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-4"
        >
          <Link
            to="/$lang"
            params={{ lang: locale }}
            className="flex min-w-0 items-center gap-4"
            aria-label={p.backToSite}
          >
            <img
              src={asset("/logos/etika_main_logo.png")}
              alt="Etika Bikes"
              width={160}
              height={48}
              className="h-9 w-auto object-contain sm:h-11"
            />
            <span className="truncate text-xs uppercase tracking-[0.2em] text-primary-900 max-sm:hidden">
              {p.bar}
            </span>
          </Link>
          <div className="flex shrink-0 items-center gap-3">
            <nav aria-label="Language" className="flex items-center gap-1">
              {locales.map((item) => (
                <Link
                  key={item}
                  to="/booking-preview"
                  search={(prev) => ({ ...prev, lang: item })}
                  aria-current={item === locale ? "true" : undefined}
                  className={`flex h-10 w-10 items-center justify-center rounded-full text-sm uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-800 ${
                    item === locale
                      ? "bg-primary-800 text-white"
                      : "text-gray-800 hover:bg-bamboo-100"
                  }`}
                >
                  {item}
                </Link>
              ))}
            </nav>
            <button
              type="button"
              onClick={onRestart}
              className="min-h-10 rounded-full border border-bamboo-400 bg-white px-4 text-sm text-gray-900 transition-colors hover:border-primary-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-800"
            >
              {p.restart}
            </button>
          </div>
        </Container>
      </header>
      <p
        role="note"
        className="border-b border-bamboo-300 bg-bamboo-100 px-4 py-3 text-center text-sm font-semibold tracking-wide text-bamboo-900"
      >
        {bookingCopy(locale).demoBanner}
      </p>
      <main className="flex-1">{children}</main>
    </div>
  );
}

/** Small testing aid at the foot of the preview. It is not part of the customer experience. */
export function DemoPanel({ state, total }: { state: PreviewState; total: string }) {
  const rows: [string, string][] = [
    ["Step", state.step],
    ["Tour", state.tourId ?? "—"],
    ["Participants", `${state.values.adults} adults, ${state.values.minors} minors`],
    ["Total", total],
    ["Payment attempts", String(state.attempts)],
    ["Simulated payment", state.payment],
    ["Booking status", state.booking?.bookingStatus ?? "no booking yet"],
    ["Payment status", state.booking?.paymentStatus ?? "unpaid"],
    ["Reference", state.booking?.reference ?? "—"],
  ];
  return (
    <Container maxWidth="lg" className="pb-10">
      <details className="rounded-2xl border border-dashed border-bamboo-400 bg-white/60 p-4 font-sans">
        <summary className="cursor-pointer text-sm text-gray-800">
          Demo panel — for testing only, customers never see this
        </summary>
        <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
          <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1 text-sm">
            {rows.map(([label, value]) => (
              <div key={label} className="contents">
                <dt className="text-gray-600">{label}</dt>
                <dd className="break-words text-gray-900">{value}</dd>
              </div>
            ))}
          </dl>
          <ol className="max-h-48 space-y-1 overflow-y-auto text-sm" aria-label="State changes">
            {state.log.length === 0 ? (
              <li className="text-gray-600">No state changes yet.</li>
            ) : null}
            {state.log.map((entry, index) => (
              <li key={index} className="text-gray-900">
                <span className="text-gray-600">{entry.time}</span> {entry.text}
              </li>
            ))}
          </ol>
        </div>
        <p className="mt-4 text-sm text-gray-600">
          Everything here lives in this browser tab only. Nothing is saved to the CMS, no email is
          sent and no payment is requested.
        </p>
      </details>
    </Container>
  );
}
