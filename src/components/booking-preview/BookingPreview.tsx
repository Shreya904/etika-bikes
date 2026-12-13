import { Link } from "@tanstack/react-router";
import { format } from "date-fns";
import { ca as caLocale, enGB, es as esLocale } from "date-fns/locale";
import { CalendarIcon } from "lucide-react";
import { useEffect, useMemo, useReducer, useRef, useState, type FormEvent } from "react";

import { Calendar } from "@/components/ui/calendar";
import { Container } from "@/components/ui/Container";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import type { Locale } from "@/i18n";
import { bookingCopy, formatDay, formatPrice } from "@/lib/booking/copy";
import { previewCopy } from "@/lib/booking-preview/copy";
import {
  demoReference,
  initialPreviewState,
  previewReducer,
  previewTours,
  type PaymentOutcome,
  type PreviewStep,
  type PreviewValues,
} from "@/lib/booking-preview/mock";
import { cn } from "@/lib/utils";

import { computeQuote, participantLimits } from "../../../payload-cms/src/booking/core/pricing";
import { todayInBarcelona } from "../../../payload-cms/src/booking/core/schedule";
import { fromCents } from "../../../payload-cms/src/booking/core/types";
import {
  parseBookingRequest,
  type FieldErrors,
} from "../../../payload-cms/src/booking/core/validation";
import {
  Card,
  Fact,
  PriceBreakdown,
  primaryButton,
  quietButton,
  requestedText,
  type PriceLines,
} from "../booking/BookingParts";
import { DemoPanel, PreviewFrame } from "./PreviewFrame";
import { PreviewTourList } from "./PreviewTourList";

type ErrorKey = keyof FieldErrors;
type Problems = Partial<Record<ErrorKey, string>>;
type FormStep = "participants" | "schedule" | "details" | "summary";

const FORM_STEPS: FormStep[] = ["participants", "schedule", "details", "summary"];
const STEP_FIELDS: Record<FormStep, ErrorKey[]> = {
  participants: ["adults", "minors"],
  schedule: ["requestedDate", "requestedTime"],
  details: ["fullName", "email", "phone", "notes"],
  summary: ["acknowledged"],
};
const DATE_LOCALES = { en: enGB, es: esLocale, ca: caLocale };

const labelClass = "text-sm uppercase tracking-[0.15em] text-primary-900";
const inputClass =
  "mt-2 block h-12 w-full min-w-0 rounded-full border border-bamboo-300 bg-white px-5 text-lg text-gray-900 placeholder:text-gray-500 focus:border-primary-700 focus:outline-2 focus:outline-offset-2 focus:outline-primary-700 aria-[invalid=true]:border-red-700";
const roundButton =
  "flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-bamboo-400 bg-white text-2xl leading-none text-gray-900 transition-colors hover:border-primary-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-800 disabled:cursor-not-allowed disabled:opacity-40";

const clock = () => new Date().toLocaleTimeString("en-GB");

/**
 * The whole customer booking journey as a self-contained preview: every step, the simulated
 * payment and the confirmation run on local state in this browser tab only.
 */
export function BookingPreview({
  locale,
  initialTourId,
}: {
  locale: Locale;
  initialTourId: string | null;
}) {
  const t = bookingCopy(locale);
  const p = previewCopy(locale);
  const tours = useMemo(() => previewTours(locale), [locale]);
  const [state, dispatch] = useReducer(
    previewReducer,
    tours.some((tour) => tour.id === initialTourId && tour.pricing) ? initialTourId : null,
    initialPreviewState,
  );
  const [errors, setErrors] = useState<Problems>({});
  const [formError, setFormError] = useState("");
  const [dateOpen, setDateOpen] = useState(false);
  const [today] = useState(() => todayInBarcelona());
  const headingRef = useRef<HTMLHeadingElement>(null);
  const timerRef = useRef<number | null>(null);
  const firstRender = useRef(true);

  const { step, values } = state;
  const tour = tours.find((item) => item.id === state.tourId) ?? null;

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    window.scrollTo({ top: 0 });
    headingRef.current?.focus({ preventScroll: true });
  }, [step]);
  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    },
    [],
  );

  const restart = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setErrors({});
    setFormError("");
    dispatch({ type: "reset" });
  };
  const goTo = (target: PreviewStep) => {
    setFormError("");
    dispatch({ type: "goTo", step: target, time: clock() });
  };

  const quoted = tour?.pricing ? computeQuote(tour.pricing, values.adults, values.minors) : null;
  const lines: PriceLines | null = quoted?.ok
    ? {
        adults: quoted.quote.adults,
        minors: quoted.quote.minors,
        adultUnit: fromCents(quoted.quote.adultUnitCents),
        minorUnit: fromCents(quoted.quote.minorUnitCents),
        adultSubtotal: fromCents(quoted.quote.adultSubtotalCents),
        minorSubtotal: fromCents(quoted.quote.minorSubtotalCents),
        supplement: fromCents(quoted.quote.supplementCents),
        total: fromCents(quoted.quote.totalCents),
        currency: quoted.quote.currency,
      }
    : null;
  const totalText = lines ? formatPrice(lines.total, lines.currency, locale) : "—";

  if (!tour || !tour.pricing || step === "tours") {
    return (
      <PreviewFrame locale={locale} onRestart={restart}>
        <PreviewTourList
          locale={locale}
          tours={tours}
          onBook={(tourId) => dispatch({ type: "selectTour", tourId, time: clock() })}
        />
        <DemoPanel state={state} total={totalText} />
      </PreviewFrame>
    );
  }

  const pricing = tour.pricing;
  const limits = participantLimits(pricing);
  const money = (value: number) => formatPrice(value, pricing.currency, locale);
  const participantCount = values.adults + values.minors;

  const set = (changed: Partial<PreviewValues>) => {
    dispatch({ type: "set", values: changed });
    setFormError("");
    setErrors((current) => {
      const next = { ...current };
      for (const key of Object.keys(changed)) delete next[key as ErrorKey];
      return next;
    });
  };
  const errorText = (key: ErrorKey): string => {
    const code = errors[key];
    return code ? ((t.errors as Record<string, string>)[code] ?? t.errors.invalid) : "";
  };

  /** Problems in the fields of every step up to and including `upTo`. */
  const validate = (upTo: FormStep): { found: Problems; firstStep: FormStep | null } => {
    const parsed = parseBookingRequest(
      { ...values, tourId: tour.id, locale, idempotencyKey: "booking-preview-only" },
      today,
    );
    const all: Problems = parsed.ok ? {} : { ...parsed.fieldErrors };
    if (quoted && !quoted.ok && !all.adults) all.adults = quoted.error;
    const found: Problems = {};
    let firstStep: FormStep | null = null;
    for (const name of FORM_STEPS.slice(0, FORM_STEPS.indexOf(upTo) + 1)) {
      for (const field of STEP_FIELDS[name]) {
        const code = all[field];
        if (code) {
          found[field] = code;
          firstStep ??= name;
        }
      }
    }
    return { found, firstStep };
  };

  const formIndex = FORM_STEPS.indexOf(step as FormStep);
  const submitStep = (event: FormEvent) => {
    event.preventDefault();
    if (formIndex < 0) return;
    const current = step as FormStep;
    const result = validate(current);
    setErrors(result.found);
    if (result.firstStep) {
      if (result.firstStep !== current)
        dispatch({ type: "goTo", step: result.firstStep, time: clock() });
      setFormError(t.errors.fixFields);
      return;
    }
    goTo(FORM_STEPS[formIndex + 1] ?? "payment");
  };

  const simulate = (outcome: PaymentOutcome) => {
    // Never reach the payment step with an invalid request, however the step was opened.
    if (validate("summary").firstStep || !lines) {
      goTo("summary");
      return;
    }
    dispatch({ type: "paymentStarted", time: clock() });
    timerRef.current = window.setTimeout(() => {
      dispatch({ type: "paymentFinished", outcome, reference: demoReference(), time: clock() });
    }, 900);
  };

  const counter = (
    key: "adults" | "minors",
    label: string,
    min: number,
    unit: number,
    hint?: string,
  ) => {
    const value = values[key];
    return (
      <div className="flex items-center justify-between gap-4 border-t border-bamboo-200 py-5 first:border-t-0">
        <div className="min-w-0">
          <p className="text-xl text-gray-900">{label}</p>
          <p className="mt-1 text-base text-gray-800">
            {money(unit)} {key === "adults" ? t.perAdult : t.perMinor}
          </p>
          {hint ? <p className="mt-1 text-sm text-gray-700">{hint}</p> : null}
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            className={roundButton}
            aria-label={t.decrease(label)}
            disabled={value <= min}
            onClick={() => set({ [key]: value - 1 })}
          >
            −
          </button>
          <output
            className="w-8 text-center text-2xl text-gray-900"
            aria-live="polite"
            aria-label={label}
          >
            {value}
          </output>
          <button
            type="button"
            className={roundButton}
            aria-label={t.increase(label)}
            disabled={participantCount >= limits.max}
            onClick={() => set({ [key]: value + 1 })}
          >
            +
          </button>
        </div>
      </div>
    );
  };

  const problem = (key: ErrorKey, id: string) => {
    const message = errorText(key);
    return message ? (
      <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-red-800">
        {message}
      </p>
    ) : null;
  };

  const field = (
    key: "fullName" | "email" | "phone" | "requestedTime",
    label: string,
    props: Record<string, string | number>,
  ) => {
    const id = `preview-${key}`;
    const invalid = Boolean(errors[key]);
    return (
      <div className="min-w-0">
        <label htmlFor={id} className={labelClass}>
          {label}
        </label>
        <input
          id={id}
          className={inputClass}
          value={values[key]}
          onChange={(event) => set({ [key]: event.target.value })}
          aria-invalid={invalid ? true : undefined}
          aria-describedby={invalid ? `${id}-error` : undefined}
          required
          {...props}
        />
        {problem(key, id)}
      </div>
    );
  };

  const selectedDate = values.requestedDate
    ? new Date(`${values.requestedDate}T00:00:00`)
    : undefined;
  const editButton = (target: FormStep) => (
    <button
      type="button"
      onClick={() => goTo(target)}
      className="ml-3 text-sm text-primary-800 underline underline-offset-4 hover:text-primary-900"
    >
      {t.edit}
    </button>
  );
  const requested =
    values.requestedDate && values.requestedTime
      ? requestedText(values.requestedDate, values.requestedTime, locale)
      : null;
  const stepNumber = step === "payment" ? 5 : formIndex + 1;

  const stepper = (
    <ol className="mb-6 flex flex-wrap gap-x-6 gap-y-2" aria-label={t.stepOf(stepNumber, 5)}>
      {p.steps.map((label, index) => (
        <li
          key={label}
          aria-current={index + 1 === stepNumber ? "step" : undefined}
          className={`flex items-center gap-2 text-sm ${index + 1 === stepNumber ? "" : "max-md:hidden"}`}
        >
          <span
            className={`flex h-7 w-7 items-center justify-center rounded-full text-sm ${
              index + 1 <= stepNumber ? "bg-primary-800 text-white" : "bg-bamboo-200 text-gray-800"
            }`}
          >
            {index + 1}
          </span>
          <span className={index + 1 === stepNumber ? "text-gray-900" : "text-gray-700"}>
            {label}
          </span>
        </li>
      ))}
      <li className="text-sm text-gray-700 md:hidden">{t.stepOf(stepNumber, 5)}</li>
    </ol>
  );

  const priceBlock = lines ? (
    <>
      <PriceBreakdown
        lines={lines}
        locale={locale}
        t={t}
        {...(state.booking ? { totalLabel: p.amountSimulated } : {})}
      />
      <p className="mt-3 flex items-baseline justify-between gap-4 text-base">
        <span className="text-gray-800">{p.totalParticipants}</span>
        <span className="text-gray-900" data-testid="participant-count">
          {participantCount}
        </span>
      </p>
    </>
  ) : (
    <p className="text-base text-red-800">{errorText("adults") || t.errors.adult_required}</p>
  );

  const aside = (
    <aside
      className={`min-w-0 lg:col-span-5 ${step === "summary" ? "max-lg:hidden" : ""}`}
      aria-label={t.summary}
    >
      <div className="overflow-hidden rounded-[2rem] rounded-br-[5rem] bg-white shadow-[0_30px_60px_-30px_rgba(49,39,26,0.35)] lg:sticky lg:top-8">
        <img
          src={tour.image}
          alt=""
          width={800}
          height={450}
          className="aspect-[16/9] w-full bg-bamboo-100 object-cover max-lg:hidden"
        />
        <div className="p-6 sm:p-8">
          <p className="text-xs uppercase tracking-[0.2em] text-primary-900">{t.summary}</p>
          <p className="mt-2 text-2xl leading-snug text-gray-900">{tour.title}</p>
          <p className="mt-1 text-base text-gray-700">{tour.duration}</p>
          {state.booking ? (
            <p className="mt-4 text-base">
              <span className="block text-xs uppercase tracking-[0.2em] text-primary-900">
                {t.status.reference}
              </span>
              <span
                className="text-2xl tracking-wide text-gray-900"
                data-testid="booking-reference"
              >
                {state.booking.reference}
              </span>
            </p>
          ) : null}
          {requested ? (
            <p className="mt-4 text-base">
              <span className="block text-xs uppercase tracking-[0.2em] text-primary-900">
                {t.requested}
              </span>
              <span className="text-gray-900">{requested}</span>
            </p>
          ) : null}
          <div className="mt-5 border-t border-bamboo-200 pt-4">{priceBlock}</div>
          {state.booking ? <p className="mt-4 text-sm text-gray-700">{p.simulatedNote}</p> : null}
        </div>
      </div>
    </aside>
  );

  const titles: Record<Exclude<PreviewStep, "tours">, string> = {
    participants: t.participantsTitle,
    schedule: t.scheduleTitle,
    details: t.detailsTitle,
    summary: p.summaryTitle,
    payment: t.demo.title,
    confirmation: p.thanksTitle,
  };
  const heading = (
    <h2 ref={headingRef} tabIndex={-1} className="text-3xl text-gray-900 outline-none">
      {titles[step]}
    </h2>
  );

  let main;
  if (step === "confirmation" && state.booking) {
    main = (
      <Card>
        {heading}
        <p className="mt-4 text-xl leading-relaxed text-gray-800" role="status">
          {p.thanksBody}
        </p>
        <p className="mt-6 flex flex-wrap items-center gap-3">
          <span className="text-xs uppercase tracking-[0.2em] text-primary-900">
            {p.statusLabel}
          </span>
          <span
            className="rounded-full bg-bamboo-100 px-4 py-1.5 text-base text-bamboo-900"
            data-testid="booking-status"
          >
            {p.pendingReview}
          </span>
        </p>
        <dl className="mt-6">
          <Fact label={t.tour}>{tour.title}</Fact>
          <Fact label={t.participants}>
            {t.adults}: {values.adults} · {t.minors}: {values.minors}
          </Fact>
          <Fact label={t.requested}>{requested}</Fact>
          <Fact label={t.contact}>
            {values.fullName}
            <br />
            {values.email}
            <br />
            {values.phone}
          </Fact>
        </dl>
        <div className="mt-2 border-t border-bamboo-200 pt-6">
          <h3 className="text-xs uppercase tracking-[0.2em] text-primary-900">
            {t.status.nextTitle}
          </h3>
          <ol className="mt-4 space-y-3">
            {t.status.next.map((item, index) => (
              <li key={item} className="flex gap-4 text-lg">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-800 text-sm text-white">
                  {index + 1}
                </span>
                <span className="text-gray-900">{item}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link
            to="/$lang/$slug"
            params={{ lang: locale, slug: tour.slug }}
            className={primaryButton}
          >
            {p.backToTour}
          </Link>
          <Link to="/$lang" params={{ lang: locale }} className={quietButton}>
            {p.backToSite}
          </Link>
          <button type="button" className={quietButton} onClick={restart}>
            {p.newBooking}
          </button>
        </div>
      </Card>
    );
  } else if (step === "payment") {
    const busy = state.payment === "processing";
    const stopped = state.payment === "failed" || state.payment === "cancelled";
    main = (
      <Card>
        {heading}
        <p className="mt-5 rounded-2xl border border-bamboo-400 bg-bamboo-100 p-4 text-base font-semibold text-bamboo-900">
          {t.demoBanner}
        </p>
        <p className="mt-4 text-lg text-gray-800">{t.demo.intro}</p>
        <p className="mt-6 flex items-baseline justify-between gap-4 border-y border-bamboo-200 py-4">
          <span className="text-xs uppercase tracking-[0.2em] text-primary-900">
            {t.demo.amount}
          </span>
          <span className="text-3xl text-gray-900">{totalText}</span>
        </p>
        <div aria-live="polite">
          {busy ? <p className="mt-6 text-lg text-gray-900">{p.processing}</p> : null}
          {stopped ? (
            <div role="alert" className="mt-6 rounded-2xl bg-red-50 p-5">
              <p className="text-lg font-semibold text-red-900">
                {state.payment === "failed" ? p.failedTitle : p.cancelledTitle}
              </p>
              <p className="mt-1 text-base text-red-900">
                {state.payment === "failed" ? p.failedBody : p.cancelledBody}
              </p>
              <button
                type="button"
                className={`${primaryButton} mt-4`}
                onClick={() => dispatch({ type: "paymentRetry", time: clock() })}
              >
                {p.retry}
              </button>
            </div>
          ) : null}
        </div>
        {!stopped ? (
          <div className="mt-8 flex flex-col gap-3">
            <button
              type="button"
              className={primaryButton}
              disabled={busy}
              onClick={() => simulate("paid")}
            >
              {busy ? t.demo.working : t.demo.paid}
            </button>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                className={`${quietButton} flex-1`}
                disabled={busy}
                onClick={() => simulate("failed")}
              >
                {t.demo.failed}
              </button>
              <button
                type="button"
                className={`${quietButton} flex-1`}
                disabled={busy}
                onClick={() => simulate("cancelled")}
              >
                {t.demo.cancelled}
              </button>
            </div>
          </div>
        ) : null}
        <button
          type="button"
          className="mt-6 text-base text-primary-800 underline underline-offset-4 hover:text-primary-900 disabled:opacity-50"
          disabled={busy}
          onClick={() => goTo("summary")}
        >
          {p.backToSummary}
        </button>
      </Card>
    );
  } else {
    main = (
      <Card>
        <form onSubmit={submitStep} noValidate>
          {heading}

          {step === "participants" ? (
            <div className="mt-6">
              {counter("adults", t.adults, 1, lines?.adultUnit ?? pricing.adultPrice)}
              {counter(
                "minors",
                t.minors,
                0,
                lines?.minorUnit ?? pricing.minorPrice ?? pricing.adultPrice,
                t.minorsHint,
              )}
              <p className="mt-2 text-sm text-gray-700">{t.groupLimit(limits.max)}</p>
              {problem("adults", "preview-adults")}
            </div>
          ) : null}

          {step === "schedule" ? (
            <div className="mt-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="min-w-0">
                  <label htmlFor="preview-requestedDate" className={labelClass}>
                    {t.preferredDate}
                  </label>
                  <Popover open={dateOpen} onOpenChange={setDateOpen}>
                    <PopoverTrigger asChild>
                      <button
                        type="button"
                        id="preview-requestedDate"
                        className={cn(
                          inputClass,
                          "flex items-center justify-between gap-3 text-left",
                          !values.requestedDate && "text-gray-600",
                        )}
                        aria-invalid={errors.requestedDate ? true : undefined}
                        aria-describedby={
                          errors.requestedDate ? "preview-requestedDate-error" : undefined
                        }
                      >
                        <span
                          className={cn(
                            "truncate",
                            values.requestedDate ? "text-gray-900" : "text-gray-600",
                          )}
                        >
                          {values.requestedDate
                            ? formatDay(values.requestedDate, locale)
                            : p.pickDate}
                        </span>
                        <CalendarIcon
                          className="h-5 w-5 shrink-0 text-primary-800"
                          aria-hidden="true"
                        />
                      </button>
                    </PopoverTrigger>
                    <PopoverContent
                      className="w-auto rounded-2xl border-bamboo-300 bg-white p-0"
                      align="start"
                    >
                      <Calendar
                        mode="single"
                        selected={selectedDate}
                        {...(selectedDate ? { defaultMonth: selectedDate } : {})}
                        onSelect={(date) => {
                          set({ requestedDate: date ? format(date, "yyyy-MM-dd") : "" });
                          if (date) setDateOpen(false);
                        }}
                        disabled={{ before: new Date(`${today}T00:00:00`) }}
                        locale={DATE_LOCALES[locale]}
                        className="pointer-events-auto p-3 font-sans [--cell-size:2.5rem]"
                      />
                    </PopoverContent>
                  </Popover>
                  {problem("requestedDate", "preview-requestedDate")}
                </div>
                {field("requestedTime", t.preferredTime, { type: "time", step: 300 })}
              </div>
              <p className="mt-6 rounded-2xl bg-bamboo-100 p-4 text-base text-bamboo-900">
                {p.scheduleNote}
              </p>
            </div>
          ) : null}

          {step === "details" ? (
            <div className="mt-6 grid grid-cols-1 gap-6">
              {field("fullName", t.fullName, {
                type: "text",
                autoComplete: "name",
                maxLength: 120,
              })}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {field("email", t.email, {
                  type: "email",
                  autoComplete: "email",
                  maxLength: 254,
                  inputMode: "email",
                })}
                {field("phone", t.phone, {
                  type: "tel",
                  autoComplete: "tel",
                  maxLength: 30,
                  inputMode: "tel",
                })}
              </div>
              <div className="min-w-0">
                <label htmlFor="preview-notes" className={labelClass}>
                  {t.notes}
                </label>
                <textarea
                  id="preview-notes"
                  rows={3}
                  maxLength={1000}
                  className="mt-2 block w-full rounded-2xl border border-bamboo-300 bg-white p-4 text-lg text-gray-900 focus:border-primary-700 focus:outline-2 focus:outline-offset-2 focus:outline-primary-700"
                  value={values.notes}
                  onChange={(event) => set({ notes: event.target.value })}
                />
              </div>
            </div>
          ) : null}

          {step === "summary" ? (
            <div className="mt-6">
              <dl>
                <Fact label={t.tour}>{tour.title}</Fact>
                <Fact label={t.participants}>
                  {t.adults}: {values.adults} · {t.minors}: {values.minors}
                  {editButton("participants")}
                </Fact>
                <Fact label={t.requested}>
                  {requested}
                  {editButton("schedule")}
                </Fact>
                <Fact label={t.contact}>
                  {values.fullName}
                  <br />
                  {values.email}
                  <br />
                  {values.phone}
                  {editButton("details")}
                </Fact>
                {values.notes.trim() ? <Fact label={p.notes}>{values.notes.trim()}</Fact> : null}
              </dl>
              <div className="mt-2 border-t border-bamboo-200 pt-4 lg:hidden">{priceBlock}</div>
              <div className="mt-6 rounded-2xl border border-bamboo-400 bg-bamboo-100 p-5">
                <p className="text-base text-bamboo-900">{p.summaryNote}</p>
                <label className="mt-4 flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    className="mt-1 h-5 w-5 shrink-0 accent-primary-800"
                    checked={values.acknowledged}
                    onChange={(event) => set({ acknowledged: event.target.checked })}
                    aria-invalid={errors.acknowledged ? true : undefined}
                    aria-describedby={errors.acknowledged ? "preview-ack-error" : undefined}
                  />
                  <span className="text-base text-gray-900">{t.acknowledge}</span>
                </label>
                {problem("acknowledged", "preview-ack")}
              </div>
            </div>
          ) : null}

          {formError ? (
            <p role="alert" className="mt-6 rounded-2xl bg-red-50 p-4 text-base text-red-900">
              {formError}
            </p>
          ) : null}

          {step !== "summary" ? (
            <p className="mt-6 flex items-baseline justify-between gap-4 border-t border-bamboo-200 pt-4 lg:hidden">
              <span className="text-xs uppercase tracking-[0.2em] text-primary-900">{t.total}</span>
              <span className="text-2xl text-gray-900">{totalText}</span>
            </p>
          ) : null}

          <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
            <button
              type="button"
              className={quietButton}
              onClick={() => goTo(formIndex > 0 ? (FORM_STEPS[formIndex - 1] ?? "tours") : "tours")}
            >
              {formIndex > 0 ? t.back : p.changeTour}
            </button>
            <button type="submit" className={primaryButton}>
              {step === "summary" ? t.pay(totalText) : t.continue}
            </button>
          </div>
        </form>
      </Card>
    );
  }

  return (
    <PreviewFrame locale={locale} onRestart={restart}>
      <Container maxWidth="lg" className="pb-16 pt-10 lg:pb-24 lg:pt-14">
        <p className="text-xs uppercase tracking-[0.2em] text-primary-900">{t.eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-4xl leading-[1.1] text-gray-900 sm:text-5xl">
          {tour.title}
        </h1>
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-7">
            {step !== "confirmation" ? stepper : null}
            {main}
          </div>
          {aside}
        </div>
      </Container>
      <DemoPanel state={state} total={totalText} />
    </PreviewFrame>
  );
}
