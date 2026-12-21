"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import type { Locale } from "@/i18n";
import type { TourDetail } from "@/lib/tours";
import { bookingCopy } from "@/lib/booking/copy";
import { computeQuote } from "@/lib/booking/pricing";
import { isPermittedTourStartTime, isSameDayBookingWithinFourHours, todayInBarcelona } from "@/lib/booking/core/schedule";
import { Container } from "@/components/ui/Container";
import { CaneSection, FrameLines, NodeRule, WheelRings } from "@/components/decor/BikeDecor";
import { ArrowIcon, BambooStalks } from "@/components/tours/TourOrnaments";
import { getFullPath } from "@/lib/routes";

type ConfigTour = {
  tourId: string;
  adultPrice: number;
  minorPrice: number | null;
  soloSupplement: number;
  currency: string;
  min: number;
  max: number;
};

type ConfigResponse =
  | { enabled: true; paymentMode: string; policyText: Record<Locale, string>; tours: ConfigTour[] }
  | { enabled: false; reason: string };

const steps = [0, 1, 2, 3] as const;
const inputClass =
  "mt-2 block h-12 w-full min-w-0 rounded-full border border-bamboo-300 bg-white px-5 text-lg text-gray-900 placeholder:text-gray-500 focus:border-primary-700 focus:outline-2 focus:outline-offset-2 focus:outline-primary-700";

const newKey = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`;

function formatMoney(cents: number, currency: string, locale: Locale) {
  return new Intl.NumberFormat(locale === "ca" ? "es-ES" : locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(cents / 100);
}

export function ProductionBookingFlow({
  locale,
  tour,
  whatsappBusinessNumber,
  previewOnly = false,
}: {
  locale: Locale;
  tour: TourDetail;
  whatsappBusinessNumber: string | null;
  previewOnly?: boolean;
}) {
  const t = bookingCopy(locale);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [step, setStep] = useState(0);
  const [config, setConfig] = useState<ConfigResponse | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [adults, setAdults] = useState(2);
  const [minors, setMinors] = useState(0);
  const [requestedDate, setRequestedDate] = useState("");
  const [requestedTime, setRequestedTime] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [acknowledged, setAcknowledged] = useState(false);

  useEffect(() => {
    if (previewOnly) {
      const parsedPrice = tour.price?.match(/[0-9]+(?:[.,][0-9]{1,2})?/);
      const adultPrice = parsedPrice ? Number(parsedPrice[0].replace(",", ".")) : 0;
      if (adultPrice > 0) {
        setConfig({
          enabled: true,
          paymentMode: "preview",
          policyText: {
            en: "Preview only. No booking is submitted or stored.",
            es: "Solo vista previa. No se envía ni se guarda ninguna reserva.",
            ca: "Només vista prèvia. No s'envia ni es desa cap reserva.",
          },
          tours: [{ tourId: tour.id, adultPrice, minorPrice: null, soloSupplement: 20, currency: "EUR", min: 1, max: 50 }],
        });
      } else {
        setLoadError(true);
      }
      return;
    }
    let active = true;
    fetch("/api/booking/config", { cache: "no-store" })
      .then(async (response) => ({ response, body: await response.json() }))
      .then(({ response, body }) => {
        if (!active) return;
        if (!response.ok) setLoadError(true);
        else setConfig(body as ConfigResponse);
      })
      .catch(() => active && setLoadError(true));
    return () => {
      active = false;
    };
  }, [previewOnly, tour.id, tour.price]);

  useEffect(() => {
    headingRef.current?.focus();
  }, [step]);

  const configTour = config?.enabled
    ? config.tours.find((item) => item.tourId === tour.id)
    : undefined;
  const pricing = useMemo(
    () =>
      configTour
        ? {
            adultPrice: configTour.adultPrice,
            minorPrice: configTour.minorPrice,
            soloSupplement: configTour.soloSupplement,
            currency: configTour.currency,
            minParticipants: configTour.min,
            maxParticipants: configTour.max,
            bookingEnabled: true,
          }
        : null,
    [configTour],
  );
  const quote = pricing ? computeQuote(pricing, adults, minors) : null;
  const currency = configTour?.currency ?? "EUR";
  const totalCents =
    quote && quote.ok ? quote.quote.totalCents : 0;
  const total = formatMoney(totalCents, currency, locale);
  const today = todayInBarcelona();
  const isSameDayBooking = requestedDate === today;
  const sameDayTooSoon = isSameDayBooking && requestedTime !== "" &&
    isSameDayBookingWithinFourHours(requestedDate, requestedTime);

  const validateStep = (target: number) => {
    if (target === 0) {
      if (quote && !quote.ok) return ((t.errors as Record<string, string>)[quote.error] ?? t.errors.invalid);
    }
    if (target === 1) {
      if (!requestedDate) return t.errors.required;
      if (requestedDate < today) return t.errors.past_date;
      if (!requestedTime) return t.errors.required;
      if (!isPermittedTourStartTime(requestedTime)) return t.errors.time_window;
      if (isSameDayBooking && isSameDayBookingWithinFourHours(requestedDate, requestedTime)) return t.errors.too_soon;
    }
    if (target === 2) {
      if (fullName.trim().length < 2) return t.errors.required;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) return t.errors.invalid;
      if (!/^[+0-9 ().-]{6,30}$/.test(phone.trim())) return t.errors.invalid;
    }
    if (target === 3 && !acknowledged) return t.errors.must_accept;
    return "";
  };

  const goNext = (event: FormEvent) => {
    event.preventDefault();
    const error = validateStep(step);
    if (error) {
      setFormError(error);
      return;
    }
    setFormError("");
    if (step < 3) setStep(step + 1);
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (previewOnly) return;
    const error = validateStep(3);
    if (error) {
      setFormError(error);
      return;
    }
    setSubmitting(true);
    setFormError("");
    try {
      const response = await fetch("/api/booking/requests", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          tourId: tour.id,
          adults,
          minors,
          requestedDate,
          requestedTime,
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          notes: notes.trim(),
          locale,
          acknowledged,
          idempotencyKey: newKey(),
        }),
      });
      const body = await response.json();
      if (!response.ok || body.success !== true) {
        const code = body.error ?? "generic";
        setFormError((t.errors as Record<string, string>)[code] ?? t.errors.generic);
        return;
      }
      const data = body.data;
      if (data.checkoutUrl) {
        window.location.assign(data.checkoutUrl);
        return;
      }
      window.location.assign(`/${locale}/booking/status/${encodeURIComponent(data.reference)}?t=${encodeURIComponent(data.token)}&from=checkout`);
    } catch {
      setFormError(t.errors.unreachable);
    } finally {
      setSubmitting(false);
    }
  };

  if (loadError) {
    return (
      <Unavailable locale={locale} tour={tour} title={t.unavailable.title} body={t.unavailable.body} cta={t.unavailable.cta} />
    );
  }
  if (!config) {
    return <Container maxWidth="xl" className="py-24 text-center text-gray-700">{t.sending}</Container>;
  }
  if (!config.enabled || !configTour || !pricing) {
    return (
      <Unavailable locale={locale} tour={tour} title={t.unavailable.title} body={t.unavailable.body} cta={t.unavailable.cta} />
    );
  }

  const counter = (kind: "adults" | "minors", label: string, hint?: string) => {
    const value = kind === "adults" ? adults : minors;
    const atMax = adults + minors >= (configTour?.max ?? 50);
    const setValue = kind === "adults" ? setAdults : setMinors;
    const minimum = kind === "adults" ? 1 : 0;
    const unitPrice = kind === "adults" ? configTour?.adultPrice : (configTour?.minorPrice ?? configTour?.adultPrice);
    return (
      <div className="flex items-center justify-between gap-4 border-t border-bamboo-200 py-5 first:border-t-0">
        <div>
          <p className="text-xl text-gray-900">{label}</p>
          {unitPrice !== undefined ? <p className="mt-1 text-base text-gray-700">{formatMoney(Math.round(unitPrice * 100), currency, locale)} {kind === "adults" ? t.perAdult : t.perMinor}</p> : null}
          {hint ? <p className="mt-1 text-sm text-gray-700">{hint}</p> : null}
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <button type="button" disabled={value <= minimum} onClick={() => setValue(Math.max(minimum, value - 1))}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-bamboo-400 text-2xl disabled:opacity-40">−</button>
          <output className="min-w-8 text-center text-2xl text-primary-900">{value}</output>
          <button type="button" disabled={atMax} onClick={() => setValue(value + 1)}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-bamboo-400 text-2xl disabled:opacity-40">+</button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-bamboo-50">
      <Container maxWidth="lg" className="pb-16 pt-10 lg:pb-24 lg:pt-14">
        {previewOnly ? (
          <p className="mb-5 rounded-xl border border-amber-300 bg-amber-50 px-5 py-3 text-sm text-amber-950">
            {t.previewOnly}
          </p>
        ) : null}
        <Link href={`/${locale}/${tour.slug}`} className="text-sm uppercase tracking-[0.16em] text-primary-800">
          ← {t.backToTour}
        </Link>
        <div className="mt-8 overflow-hidden rounded-[2rem] rounded-br-[5rem] border border-bamboo-200 bg-white shadow-[0_30px_70px_-40px_rgba(49,39,26,.5)]">
          <div className="border-b border-bamboo-200 px-6 py-6 sm:px-10">
            <p className="text-xs uppercase tracking-[0.22em] text-primary-800">{t.eyebrow}</p>
            <h1 ref={headingRef} tabIndex={-1} className="mt-3 text-4xl text-gray-900 sm:text-5xl">{t.title}</h1>
            <ol aria-label={t.stepOf(step + 1, steps.length)} className="mt-7 grid grid-cols-4 gap-2">
              {t.steps.map((label, index) => (
                <li key={label} aria-current={index === step ? "step" : undefined} className={`min-w-0 ${index === step ? "" : "max-sm:hidden"}`}>
                  <div className="flex items-center gap-2">
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm ${index <= step ? "bg-primary-800 text-white" : "bg-bamboo-200 text-gray-800"}`}>{index + 1}</span>
                    <span className="truncate text-sm text-gray-900">{label}</span>
                  </div>
                </li>
              ))}
              <li className="text-sm text-gray-700 sm:hidden">{t.stepOf(step + 1, steps.length)}</li>
            </ol>
          </div>

          <form onSubmit={step === 3 ? submit : goNext} className="grid lg:grid-cols-[minmax(0,1fr)_22rem]">
            <div className="min-w-0 p-6 sm:p-10">
              {step === 0 ? (
                <>
                  <h2 className="text-3xl text-gray-900">{t.participantsTitle}</h2>
                  <div className="mt-6">
                    {counter("adults", t.adults)}
                    {counter("minors", t.minors, t.minorsHint)}
                  </div>
                  <p className="mt-4 text-sm text-gray-600">{t.groupLimit(configTour.max)}</p>
                </>
              ) : null}

              {step === 1 ? (
                <>
                  <h2 className="text-3xl text-gray-900">{t.scheduleTitle}</h2>
                  <label className="mt-7 block max-w-sm text-sm uppercase tracking-[0.15em] text-primary-900">{t.preferredDate}
                    <input type="date" min={today} value={requestedDate} onChange={(event) => setRequestedDate(event.target.value)} className={inputClass} />
                  </label>
                  <label className="mt-5 block max-w-sm text-sm uppercase tracking-[0.15em] text-primary-900">
                    <span className="flex items-baseline justify-between gap-3">
                      <span>{t.preferredTime}</span>
                      <span className="text-xs normal-case tracking-normal text-gray-600">{t.barcelonaTime}</span>
                    </span>
                    <input type="time" min="10:00" max="18:00" step={300} value={requestedTime} onChange={(event) => setRequestedTime(event.target.value)} className={inputClass} />
                  </label>
                  {sameDayTooSoon ? (
                    <div role="status" className="mt-6 rounded-2xl border border-bamboo-300 bg-bamboo-50 p-6 text-gray-900">
                      <h3 className="text-xl font-semibold text-primary-900">{t.sameDayTitle}</h3>
                      <p className="mt-2 leading-relaxed">{t.sameDayBody}</p>
                      <a href="tel:+34672778731" className="mt-5 inline-flex min-h-12 items-center justify-center rounded-full bg-primary-800 px-6 py-3 font-semibold text-white hover:bg-primary-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-800">
                        {t.callForBooking}: +34 672 778 731
                      </a>
                    </div>
                  ) : null}
                  <p className="mt-6 rounded-2xl bg-bamboo-50 p-5 text-sm leading-relaxed text-gray-800">{t.scheduleNote}</p>
                </>
              ) : null}

              {step === 2 ? (
                <>
                  <h2 className="text-3xl text-gray-900">{t.detailsTitle}</h2>
                  <div className="mt-7 grid gap-5 sm:grid-cols-2">
                    <label className="text-sm uppercase tracking-[0.15em] text-primary-900">{t.fullName}
                      <input value={fullName} onChange={(event) => setFullName(event.target.value)} className={inputClass} />
                    </label>
                    <label className="text-sm uppercase tracking-[0.15em] text-primary-900">{t.email}
                      <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} className={inputClass} />
                    </label>
                    <label className="text-sm uppercase tracking-[0.15em] text-primary-900 sm:col-span-2">{t.phone}
                      <input type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} className={inputClass} />
                    </label>
                    <label className="text-sm uppercase tracking-[0.15em] text-primary-900 sm:col-span-2">{t.notes}
                      <textarea rows={4} value={notes} onChange={(event) => setNotes(event.target.value)} className="mt-2 w-full rounded-[1.5rem] border border-bamboo-300 bg-white px-5 py-4 text-lg text-gray-900" />
                    </label>
                  </div>
                </>
              ) : null}

              {step === 3 ? (
                <>
                  <h2 className="text-3xl text-gray-900">{t.reviewTitle}</h2>
                  <dl className="mt-7 divide-y divide-bamboo-200 rounded-2xl border border-bamboo-200">
                    <SummaryRow label={t.tour} value={tour.title} />
                    <SummaryRow label={t.participants} value={`${adults} ${t.adults.toLowerCase()}, ${minors} ${t.minors.toLowerCase()}`} />
                    <SummaryRow label={t.requested} value={`${requestedDate} · ${requestedTime}`} />
                    <SummaryRow label={t.contact} value={`${fullName} · ${email}`} />
                  </dl>
                  <div className="mt-7 rounded-2xl bg-bamboo-50 p-5">
                    <h3 className="text-lg text-primary-900">{t.noticeTitle}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-800">{t.notice}</p>
                    <label className="mt-5 flex items-start gap-3 text-sm leading-relaxed text-gray-900">
                      <input type="checkbox" checked={acknowledged} onChange={(event) => setAcknowledged(event.target.checked)} className="mt-1 h-5 w-5 accent-primary-800" />
                      {t.acknowledge}
                    </label>
                  </div>
                </>
              ) : null}

              {formError ? <p role="alert" className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">{formError}</p> : null}
              {formError === t.errors.too_soon ? (
                <div className="mt-4 rounded-xl bg-bamboo-50 p-4 text-sm text-gray-800">
                  {whatsappBusinessNumber ? (
                    <a
                      href={`https://wa.me/${whatsappBusinessNumber}?text=${encodeURIComponent(`${tour.title} — ${requestedDate} ${requestedTime}`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-primary-800 underline"
                    >
                      {t.errors.contact_whatsapp}
                    </a>
                  ) : (
                    <>
                      <p>{t.errors.whatsapp_not_configured}</p>
                      <Link href={`/${locale}/contact?tour=${encodeURIComponent(tour.id)}`} className="mt-2 inline-block font-semibold text-primary-800 underline">
                        {t.errors.contact_team}
                      </Link>
                    </>
                  )}
                </div>
              ) : null}

              <div className="mt-8 flex items-center justify-between gap-4">
                {step > 0 ? (
                  <button type="button" onClick={() => setStep((current) => current - 1)} className="rounded-full border border-bamboo-300 px-6 py-3 text-sm text-gray-900">{t.back}</button>
                ) : <span />}
                <button type="submit" disabled={submitting || (previewOnly && step === 3) || (step === 1 && sameDayTooSoon)} className="rounded-full bg-primary-800 px-7 py-3 text-sm text-white disabled:opacity-60">
                  {submitting ? t.sending : step === 3 && !previewOnly ? t.pay(total) : step === 3 ? t.previewOnly : t.continue}
                </button>
              </div>
            </div>

            <aside className="min-w-0 border-t border-bamboo-200 bg-white lg:border-l lg:border-t-0" aria-label={t.summary}>
              <img src={tour.image} alt="" width={800} height={450} className="aspect-[16/9] w-full bg-bamboo-100 object-cover" />
              <div className="p-6 sm:p-8 lg:sticky lg:top-8">
                <p className="text-xs uppercase tracking-[0.2em] text-primary-900">{t.summary}</p>
                <h2 className="mt-2 text-2xl leading-snug text-gray-900">{tour.title}</h2>
                <p className="mt-1 text-base text-gray-700">{tour.duration}</p>
              {quote && quote.ok ? (
                <dl className="mt-6 space-y-3 text-sm">
                  <PriceRow label={`${adults} ${t.adults}`} value={formatMoney(quote.quote.adultSubtotalCents, currency, locale)} />
                  {minors > 0 ? <PriceRow label={`${minors} ${t.minors}`} value={formatMoney(quote.quote.minorSubtotalCents, currency, locale)} /> : null}
                  {quote.quote.supplementCents > 0 ? <PriceRow label={t.supplement} value={formatMoney(quote.quote.supplementCents, currency, locale)} /> : null}
                  <div className="flex items-center justify-between border-t border-bamboo-300 pt-4 text-lg text-primary-900"><dt>{t.total}</dt><dd>{total}</dd></div>
                </dl>
              ) : null}
              </div>
            </aside>
          </form>
        </div>
      </Container>
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-1 px-5 py-4 sm:grid-cols-[10rem_1fr]">
      <dt className="text-sm text-gray-600">{label}</dt>
      <dd className="text-gray-900">{value}</dd>
    </div>
  );
}

function PriceRow({ label, value }: { label: string; value: string }) {
  return <div className="flex justify-between gap-4"><dt className="text-gray-700">{label}</dt><dd className="text-gray-900">{value}</dd></div>;
}

function Unavailable({ locale, tour, title, body, cta }: { locale: Locale; tour: TourDetail; title: string; body: string; cta: string }) {
  return (
    <main className="relative isolate min-h-[72vh] overflow-hidden bg-bamboo-50">
      <BambooStalks className="pointer-events-none absolute -left-8 top-0 hidden h-[34rem] text-bamboo-200 lg:block" />
      <Container maxWidth="2xl" className="relative py-12 sm:py-16 lg:py-24">
        <div className="grid items-center gap-12 rounded-[2rem] border border-bamboo-200 bg-white p-6 shadow-[0_30px_70px_-42px_rgba(49,39,26,.5)] sm:p-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(22rem,.9fr)] lg:gap-8 lg:p-14">
          <section className="relative z-10">
            <p className="flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-primary-800 sm:text-sm">
              <span aria-hidden="true" className="h-px w-10 bg-primary-600" />
              {tour.badge}
            </p>
            <p className="mt-7 text-sm uppercase tracking-[0.18em] text-secondary-700">{tour.title}</p>
            <h1 className="mt-3 max-w-2xl text-balance text-4xl leading-[1.08] text-primary-900 sm:text-5xl lg:text-6xl">
              {title}
            </h1>
            <div className="mt-6 max-w-xl">
              <NodeRule />
            </div>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-700">{body}</p>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-gray-700">
              <span className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-primary-600" />
                {tour.duration}
              </span>
              {tour.price ? (
                <span className="border-l border-bamboo-300 pl-5 text-primary-900">{tour.price}</span>
              ) : null}
            </div>

            <div className="mt-9 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              <Link
                href={`${getFullPath("contact", locale)}?tour=${encodeURIComponent(tour.id)}`}
                className="group inline-flex min-h-14 items-center gap-5 rounded-full bg-primary-800 py-1.5 pl-7 pr-2 text-base text-white transition-colors hover:bg-primary-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-700"
              >
                <span className="text-inherit">{cta}</span>
                <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-primary-800 transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowIcon className="h-5 w-5 text-primary-800" />
                </span>
              </Link>
              <Link
                href={`/${locale}/${tour.slug}`}
                className="inline-flex min-h-11 items-center text-sm text-primary-800 underline decoration-bamboo-400 underline-offset-4 transition-colors hover:text-primary-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-700"
              >
                {bookingCopy(locale).backToTour}
              </Link>
            </div>
          </section>

          <div className="relative mx-auto flex aspect-square w-full max-w-[32rem] items-center justify-center text-primary-800" aria-hidden="true">
            <div className="absolute inset-[8%] rounded-full bg-bamboo-50" />
            <WheelRings className="absolute inset-[3%] h-[94%] w-[94%] text-bamboo-300" />
            <FrameLines className="relative z-10 w-[88%] text-primary-800" />
            <CaneSection className="absolute bottom-[6%] right-[3%] z-20 h-24 w-24 text-bamboo-500 sm:h-32 sm:w-32" />
            <div className="absolute bottom-[4%] left-[4%] rounded-full border border-bamboo-300 bg-white px-4 py-2 text-xs uppercase tracking-[0.17em] text-primary-900 shadow-sm sm:px-5 sm:py-3">
              Etika Bikes
            </div>
          </div>
        </div>
      </Container>
    </main>
  );
}
