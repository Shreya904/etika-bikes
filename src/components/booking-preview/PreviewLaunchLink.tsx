import { useEffect, useState } from "react";

import type { Locale } from "@/i18n";
import { isPreviewHost } from "@/lib/booking-preview/preview-host";

/**
 * Opens the booking preview in a new browser tab. It appears only on development and preview
 * addresses, never on the published site.
 */
export function PreviewLaunchLink({
  locale,
  tourId,
}: {
  locale: Locale;
  tourId?: string | undefined;
}) {
  const [show, setShow] = useState(false);
  useEffect(() => setShow(import.meta.env.DEV || isPreviewHost(window.location.hostname)), []);
  if (!show) return null;
  const query = new URLSearchParams({ lang: locale, ...(tourId ? { tour: tourId } : {}) });
  return (
    <a
      href={`/booking-preview?${query.toString()}`}
      target="_blank"
      rel="noopener"
      className="fixed bottom-4 left-4 z-40 inline-flex min-h-11 items-center gap-2 rounded-full border border-bamboo-400 bg-white px-4 text-sm text-gray-900 shadow-lg transition-colors hover:border-primary-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-800 print:hidden"
    >
      <span className="h-2 w-2 rounded-full bg-primary-700" aria-hidden="true" />
      <span className="text-gray-900">Booking preview ↗</span>
    </a>
  );
}
