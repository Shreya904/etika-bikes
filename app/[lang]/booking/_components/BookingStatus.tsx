"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import type { Locale } from "@/i18n";
import { bookingCopy } from "@/lib/booking/copy";
import type { PublicBooking } from "@/lib/booking/types";
import { Container } from "@/components/ui/Container";

export function BookingStatus({
  locale,
  reference,
  token,
  cancelled,
  checkoutReturn,
}: {
  locale: Locale;
  reference: string;
  token: string;
  cancelled?: boolean;
  checkoutReturn?: boolean;
}) {
  const t = bookingCopy(locale);
  const [booking, setBooking] = useState<PublicBooking | null>(null);
  const [unreachable, setUnreachable] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const [retrying, setRetrying] = useState(false);
  const [confirmationWaitExpired, setConfirmationWaitExpired] = useState(false);

  const load = useCallback(async () => {
    setUnreachable(false);
    setNotFound(false);
    try {
      const response = await fetch(
        `/api/booking/requests/${encodeURIComponent(reference)}?token=${encodeURIComponent(token)}`,
        { cache: "no-store" },
      );
      if (response.status === 404) {
        setNotFound(true);
        return;
      }
      if (!response.ok) {
        setUnreachable(true);
        return;
      }
      const body = await response.json();
      setBooking(body.data ?? null);
    } catch {
      setUnreachable(true);
    }
  }, [reference, token]);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    if (!checkoutReturn || !["unpaid", "processing"].includes(booking?.paymentStatus ?? "")) return;

    let active = true;
    let attempts = 0;
    let timer: ReturnType<typeof setTimeout>;
    const poll = () => {
      timer = setTimeout(async () => {
        attempts += 1;
        await load();
        if (!active) return;
        if (attempts >= 15) setConfirmationWaitExpired(true);
        else poll();
      }, 2_000);
    };
    poll();
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [booking?.paymentStatus, checkoutReturn, load]);

  const retry = async () => {
    setRetrying(true);
    try {
      const response = await fetch(
        `/api/booking/requests/${encodeURIComponent(reference)}/retry`,
        {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ token }),
        },
      );
      const body = await response.json();
      if (body.success && body.data?.checkoutUrl) {
        window.location.assign(body.data.checkoutUrl);
      }
    } finally {
      setRetrying(false);
    }
  };

  if (notFound) {
    return (
      <StatusShell locale={locale} heading={t.status.notFoundTitle} body={t.status.notFoundBody} />
    );
  }
  if (unreachable) {
    return (
      <StatusShell locale={locale} heading={t.status.unreachableTitle} body={t.status.unreachableBody} action={
        <button type="button" onClick={() => void load()} className="rounded-full border border-bamboo-300 px-6 py-3">{t.status.reload}</button>
      } />
    );
  }
  if (!booking) {
    return (
      <StatusShell locale={locale} heading={t.status.processingTitle} body={t.status.processingBody} />
    );
  }

  let heading = t.status.receivedTitle;
  let body = t.status.receivedBody;
  if (cancelled) {
    heading = t.status.cancelledCheckoutTitle;
    body = t.status.cancelledCheckoutBody;
  } else if (booking.paymentStatus === "processing" || (checkoutReturn && booking.paymentStatus === "unpaid")) {
    heading = t.status.processingTitle;
    body = confirmationWaitExpired ? t.status.processingLate : t.status.processingBody;
  } else if (booking.paymentStatus === "unpaid") {
    heading = t.status.cancelledCheckoutTitle;
    body = t.status.cancelledCheckoutBody;
  } else if (booking.paymentStatus === "payment_failed") {
    heading = t.status.failedTitle;
    body = t.status.failedBody;
  } else if (booking.bookingStatus === "confirmed") {
    heading = t.status.confirmedTitle;
    body = t.status.confirmedBody;
  } else if (booking.bookingStatus === "cancelled") {
    heading = t.status.cancelledTitle;
    body = t.status.cancelledBody;
  } else if (booking.bookingStatus === "rejected") {
    heading = t.status.receivedTitle;
  }

  const amount = new Intl.NumberFormat(locale === "ca" ? "es-ES" : locale, {
    style: "currency",
    currency: booking.pricing.currency,
  }).format(booking.pricing.total);

  return (
    <Container maxWidth="xl" className="py-16 lg:py-24">
      <div className="mx-auto max-w-3xl rounded-[2rem] border border-bamboo-200 bg-white p-7 shadow-[0_30px_70px_-40px_rgba(49,39,26,.5)] sm:p-10">
        <p className="text-xs uppercase tracking-[0.22em] text-primary-800">{booking.tourTitle}</p>
        <h1 className="mt-4 text-4xl text-gray-900 sm:text-5xl">{heading}</h1>
        <p className="mt-5 text-lg leading-relaxed text-gray-700">{body}</p>

        <dl className="mt-8 grid gap-4 rounded-2xl bg-bamboo-50 p-5 sm:grid-cols-2">
          <StatusFact label={t.status.reference} value={booking.reference} />
          <StatusFact label={booking.paymentStatus === "paid" ? t.status.amountPaid : t.status.amountDue} value={amount} />
          <StatusFact label={t.requested} value={`${booking.requestedDate} · ${booking.requestedTime}`} />
          {booking.confirmedDate ? (
            <StatusFact label={t.status.confirmedSchedule} value={`${booking.confirmedDate} · ${booking.confirmedStartTime ?? ""}`} />
          ) : null}
        </dl>

        {booking.canRetryPayment && !(checkoutReturn && booking.paymentStatus === "unpaid") ? (
          <button type="button" disabled={retrying} onClick={() => void retry()} className="mt-7 rounded-full bg-primary-800 px-7 py-3 text-white disabled:opacity-60">
            {retrying ? t.sending : t.status.retry}
          </button>
        ) : null}

        <div className="mt-8 border-t border-bamboo-200 pt-6">
          <Link href={`/${locale}/bamboo-bike-tours`} className="text-sm uppercase tracking-[0.16em] text-primary-800">
            ← {t.status.backToTours}
          </Link>
        </div>
      </div>
    </Container>
  );
}

function StatusFact({ label, value }: { label: string; value: string }) {
  return <div><dt className="text-xs uppercase tracking-[0.14em] text-gray-600">{label}</dt><dd className="mt-1 text-gray-900">{value}</dd></div>;
}

function StatusShell({ locale, heading, body, action }: { locale: Locale; heading: string; body: string; action?: React.ReactNode }) {
  return (
    <Container maxWidth="xl" className="py-20 text-center">
      <h1 className="text-4xl text-gray-900">{heading}</h1>
      <p className="mx-auto mt-5 max-w-xl text-lg text-gray-700">{body}</p>
      {action ? <div className="mt-7">{action}</div> : null}
      <Link href={`/${locale}/bamboo-bike-tours`} className="mt-8 inline-flex text-sm uppercase tracking-[0.16em] text-primary-800">← {bookingCopy(locale).status.backToTours}</Link>
    </Container>
  );
}
