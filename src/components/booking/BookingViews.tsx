import { useMutation } from "@tanstack/react-query";
import { Link, useNavigate, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";

import CompatLink from "@/compat/link";
import type { Locale } from "@/i18n";
import { retryBookingPayment, simulateDemoPayment } from "@/lib/booking/booking.functions";
import { bookingCopy, formatPrice } from "@/lib/booking/copy";
import type { PublicBooking } from "@/lib/booking/types";
import { getFullPath } from "@/lib/routes";
import { getTours, type TourDetail } from "@/lib/tours";

import {
  BookingShell,
  Card,
  Fact,
  PriceBreakdown,
  primaryButton,
  quietButton,
  requestedText,
  type PriceLines,
} from "./BookingParts";

/** The tour's name as the website shows it in this language; the CMS name is the fallback. */
const tourName = (booking: PublicBooking, locale: Locale): string =>
  getTours(locale).find((tour) => tour.id === booking.tourId)?.title ?? booking.tourTitle;

const linesOf = (booking: PublicBooking): PriceLines => ({
  adults: booking.adults,
  minors: booking.minors,
  adultUnit: booking.pricing.adultUnitPrice,
  minorUnit: booking.pricing.minorUnitPrice,
  adultSubtotal: booking.pricing.adultSubtotal,
  minorSubtotal: booking.pricing.minorSubtotal,
  supplement: booking.pricing.supplement,
  total: booking.pricing.total,
  currency: booking.pricing.currency,
});

/** Shown when online booking is switched off, not set up yet, or the CMS cannot be reached. */
export function BookingUnavailable({ locale, tour }: { locale: Locale; tour: TourDetail }) {
  const t = bookingCopy(locale);
  // The tour's original booking destination, unchanged.
  const contactHref = tour.bookingUrl ?? `${getFullPath("contact", locale)}?tour=${encodeURIComponent(tour.id)}`;
  return (
    <BookingShell eyebrow={t.eyebrow} title={t.unavailable.title} locale={locale}>
      <Card className="max-w-2xl">
        <p className="text-2xl text-gray-900">{tour.title}</p>
        <p className="mt-4 text-lg text-gray-800">{t.unavailable.body}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <CompatLink href={contactHref} className={primaryButton}>
            {t.unavailable.cta}
          </CompatLink>
          <Link to="/$lang/$slug" params={{ lang: locale, slug: tour.slug }} className={quietButton}>
            {t.backToTour}
          </Link>
        </div>
      </Card>
    </BookingShell>
  );
}

/**
 * Stand-in for the payment page while the system runs in demo mode. It never asks for card
 * details. The buttons ask the CMS to record the simulated outcome; the CMS refuses outside demo mode.
 */
export function DemoCheckout({ locale, booking, token }: { locale: Locale; booking: PublicBooking; token: string }) {
  const t = bookingCopy(locale);
  const navigate = useNavigate();
  const simulate = useServerFn(simulateDemoPayment);
  const [error, setError] = useState("");

  const mutation = useMutation({
    mutationFn: (outcome: "paid" | "failed" | "cancelled") =>
      simulate({ data: { reference: booking.reference, token, outcome } }).then((result) => ({ result, outcome })),
    onSuccess: ({ result, outcome }) => {
      if (!result.ok) {
        setError(result.error === "unreachable" ? t.errors.unreachable : t.errors.generic);
        return;
      }
      void navigate({
        to: "/$lang/booking/status/$reference",
        params: { lang: locale, reference: booking.reference },
        search: { t: token, from: outcome === "paid" ? "checkout" : outcome },
      });
    },
    onError: () => setError(t.errors.generic),
  });

  return (
    <BookingShell eyebrow={t.eyebrow} title={t.demo.title} demo locale={locale}>
      <Card className="max-w-2xl">
        <p className="rounded-2xl border border-bamboo-400 bg-bamboo-100 p-4 text-base font-semibold text-bamboo-900">
          {t.demoBanner}
        </p>
        <p className="mt-4 text-lg text-gray-800">{t.demo.intro}</p>
        <dl className="mt-6">
          <Fact label={t.status.reference}>{booking.reference}</Fact>
          <Fact label={t.tour}>{tourName(booking, locale)}</Fact>
          <Fact label={t.requested}>{requestedText(booking.requestedDate, booking.requestedTime, locale)}</Fact>
        </dl>
        <div className="mt-2 border-t border-bamboo-200 pt-4">
          <PriceBreakdown lines={linesOf(booking)} locale={locale} t={t} totalLabel={t.demo.amount} />
        </div>
        {error ? (
          <p role="alert" className="mt-6 rounded-2xl bg-red-50 p-4 text-base text-red-900">
            {error}
          </p>
        ) : null}
        <div className="mt-8 flex flex-col gap-3">
          <button type="button" className={primaryButton} disabled={mutation.isPending} onClick={() => mutation.mutate("paid")}>
            {mutation.isPending ? t.demo.working : t.demo.paid}
          </button>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              className={`${quietButton} flex-1`}
              disabled={mutation.isPending}
              onClick={() => mutation.mutate("failed")}
            >
              {t.demo.failed}
            </button>
            <button
              type="button"
              className={`${quietButton} flex-1`}
              disabled={mutation.isPending}
              onClick={() => mutation.mutate("cancelled")}
            >
              {t.demo.cancelled}
            </button>
          </div>
        </div>
      </Card>
    </BookingShell>
  );
}

type View = "processing" | "cancelledCheckout" | "failed" | "unpaid" | "received" | "proposed" | "confirmed" | "completed" | "cancelled";

function viewOf(booking: PublicBooking, from: string | undefined): View {
  if (booking.bookingStatus === "cancelled") return "cancelled";
  if (booking.bookingStatus === "completed") return "completed";
  if (booking.bookingStatus === "confirmed") return "confirmed";
  if (booking.bookingStatus === "reschedule_requested") return "proposed";
  if (booking.bookingStatus === "pending_payment") {
    if (from === "cancelled") return "cancelledCheckout";
    if (booking.paymentStatus === "payment_failed") return "failed";
    return from === "checkout" ? "processing" : "unpaid";
  }
  return "received";
}

/**
 * The customer's view of their request. What it says comes from the CMS record: arriving
 * here from the payment page proves nothing, so an unpaid request shows "confirming payment".
 */
export function BookingStatusView({
  locale,
  booking,
  token,
  from,
}: {
  locale: Locale;
  booking: PublicBooking;
  token: string;
  from: string | undefined;
}) {
  const t = bookingCopy(locale);
  const s = t.status;
  const router = useRouter();
  const navigate = useNavigate();
  const retry = useServerFn(retryBookingPayment);
  const view = viewOf(booking, from);
  const [checks, setChecks] = useState(0);
  const [error, setError] = useState("");
  const waiting = view === "processing" && checks < 10;

  // After a real payment the confirmation arrives separately; look again a few times.
  useEffect(() => {
    if (!waiting) return;
    const timer = window.setTimeout(() => {
      setChecks((count) => count + 1);
      void router.invalidate();
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [waiting, checks, router]);

  const retryMutation = useMutation({
    mutationFn: () => retry({ data: { reference: booking.reference, token } }),
    onSuccess: (result) => {
      if (!result.ok) {
        setError((t.errors as Record<string, string>)[result.error] ?? t.errors.generic);
        return;
      }
      if (result.checkoutUrl) {
        window.location.assign(result.checkoutUrl);
        return;
      }
      void navigate({
        to: "/$lang/booking/checkout/$reference",
        params: { lang: locale, reference: booking.reference },
        search: { t: token },
      });
    },
    onError: () => setError(t.errors.generic),
  });

  const headings: Record<View, [string, string]> = {
    processing: [s.processingTitle, waiting ? s.processingBody : s.processingLate],
    cancelledCheckout: [s.cancelledCheckoutTitle, s.cancelledCheckoutBody],
    failed: [s.failedTitle, s.failedBody],
    unpaid: [s.unpaidTitle, s.unpaidBody],
    received: [s.receivedTitle, s.receivedBody],
    proposed: [s.proposedTitle, s.proposedBody],
    confirmed: [s.confirmedTitle, s.confirmedBody],
    completed: [s.completedTitle, s.completedBody],
    cancelled: [s.cancelledTitle, s.cancelledBody],
  };
  const [title, body] = headings[view];
  const paid = booking.paymentStatus === "paid" || booking.paymentStatus === "partially_refunded" || booking.paymentStatus === "refunded";
  const money = (value: number) => formatPrice(value, booking.pricing.currency, locale);
  const confirmedText =
    booking.confirmedDate && booking.confirmedStartTime
      ? `${requestedText(booking.confirmedDate, booking.confirmedStartTime, locale)}${booking.confirmedEndTime ? `–${booking.confirmedEndTime}` : ""}`
      : null;
  const showsConfirmed = (view === "confirmed" || view === "completed") && confirmedText;

  return (
    <BookingShell eyebrow={t.eyebrow} title={title} demo={booking.paymentMode === "demo"} locale={locale}>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="min-w-0 lg:col-span-7">
          <Card>
            <p className="text-xl leading-relaxed text-gray-800" role="status" aria-live="polite">
              {body}
            </p>
            {booking.paymentStatus === "refunded" ? <p className="mt-3 text-lg text-gray-800">{s.refundedNote}</p> : null}
            {booking.paymentStatus === "partially_refunded" ? (
              <p className="mt-3 text-lg text-gray-800">{s.partialRefundNote}</p>
            ) : null}

            {view === "received" ? (
              <div className="mt-8">
                <h2 className="text-xs uppercase tracking-[0.2em] text-primary-900">{s.nextTitle}</h2>
                <ol className="mt-4 space-y-3">
                  {s.next.map((item, index) => (
                    <li key={item} className="flex gap-4 text-lg text-gray-900">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-800 text-sm text-white">
                        {index + 1}
                      </span>
                      <span className="text-gray-900">{item}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ) : null}

            {error ? (
              <p role="alert" className="mt-6 rounded-2xl bg-red-50 p-4 text-base text-red-900">
                {error}
              </p>
            ) : null}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {booking.canRetryPayment && view !== "processing" ? (
                <button type="button" className={primaryButton} disabled={retryMutation.isPending} onClick={() => retryMutation.mutate()}>
                  {retryMutation.isPending ? t.demo.working : s.retry}
                </button>
              ) : null}
              <CompatLink href={getFullPath("bambooBikeTours", locale)} className={quietButton}>
                {s.backToTours}
              </CompatLink>
            </div>
          </Card>
        </div>

        <aside className="min-w-0 lg:col-span-5">
          <Card>
            <dl>
              <Fact label={s.reference}>
                <span className="text-2xl tracking-wide text-gray-900" data-testid="booking-reference">
                  {booking.reference}
                </span>
              </Fact>
              <Fact label={t.tour}>{tourName(booking, locale)}</Fact>
              <Fact label={t.participants}>
                {t.adults}: {booking.adults} · {t.minors}: {booking.minors}
              </Fact>
              {showsConfirmed ? (
                <Fact label={s.confirmedSchedule}>{confirmedText}</Fact>
              ) : (
                <Fact label={t.requested}>{requestedText(booking.requestedDate, booking.requestedTime, locale)}</Fact>
              )}
            </dl>
            <div className="mt-2 border-t border-bamboo-200 pt-4">
              <PriceBreakdown lines={linesOf(booking)} locale={locale} t={t} totalLabel={paid ? s.amountPaid : s.amountDue} />
              {booking.refundedAmount > 0 ? (
                <p className="mt-3 flex items-baseline justify-between gap-4 text-base">
                  <span className="text-gray-800">{s.refunded}</span>
                  <span className="text-gray-900">{money(booking.refundedAmount)}</span>
                </p>
              ) : null}
            </div>
          </Card>
        </aside>
      </div>
    </BookingShell>
  );
}

export function BookingNotFound({ locale, unreachable }: { locale: Locale; unreachable: boolean }) {
  const s = bookingCopy(locale).status;
  const router = useRouter();
  return (
    <BookingShell eyebrow={bookingCopy(locale).eyebrow} title={unreachable ? s.unreachableTitle : s.notFoundTitle} locale={locale}>
      <Card className="max-w-2xl">
        <p className="text-lg text-gray-800">{unreachable ? s.unreachableBody : s.notFoundBody}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          {unreachable ? (
            <button type="button" className={primaryButton} onClick={() => void router.invalidate()}>
              {s.reload}
            </button>
          ) : null}
          <CompatLink href={getFullPath("bambooBikeTours", locale)} className={quietButton}>
            {s.backToTours}
          </CompatLink>
        </div>
      </Card>
    </BookingShell>
  );
}
