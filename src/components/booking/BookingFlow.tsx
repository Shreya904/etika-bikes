import { useMutation } from "@tanstack/react-query";
import { Link, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";

import type { Locale } from "@/i18n";
import { submitBookingRequest } from "@/lib/booking/booking.functions";
import { bookingCopy, formatPrice } from "@/lib/booking/copy";
import type { TourBookingInfo } from "@/lib/booking/types";
import type { TourDetail } from "@/lib/tours";

import { computeQuote } from "../../../payload-cms/src/booking/core/pricing";
import { fromCents } from "../../../payload-cms/src/booking/core/types";
import { parseBookingRequest, type FieldErrors } from "../../../payload-cms/src/booking/core/validation";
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

type AvailableInfo = Extract<TourBookingInfo, { available: true }>;
type ErrorKey = keyof FieldErrors;
/** Field problems by code: validation codes plus pricing codes such as "adult_required". */
type Problems = Partial<Record<ErrorKey, string>>;

const STEP_FIELDS: ErrorKey[][] = [
  ["adults", "minors"],
  ["requestedDate", "requestedTime"],
  ["fullName", "email", "phone", "notes"],
  ["acknowledged"],
];

const inputClass =
  "mt-2 block h-12 w-full min-w-0 rounded-full border border-bamboo-300 bg-white px-5 text-lg text-gray-900 placeholder:text-gray-500 focus:border-primary-700 focus:outline-2 focus:outline-offset-2 focus:outline-primary-700 aria-[invalid=true]:border-red-700";

const newKey = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`;

/**
 * The booking request form: participants, preferred date and time, contact details, review.
 * The price shown here is a preview; the CMS calculates the amount that is actually charged.
 */
export function BookingFlow({ locale, tour, info }: { locale: Locale; tour: TourDetail; info: AvailableInfo }) {
  const t = bookingCopy(locale);
  const navigate = useNavigate();
  const submit = useServerFn(submitBookingRequest);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const keyRef = useRef<{ key: string; fingerprint: string } | null>(null);

  const [step, setStep] = useState(0);
  const [values, setValues] = useState({
    adults: 2,
    minors: 0,
    requestedDate: "",
    requestedTime: "",
    fullName: "",
    email: "",
    phone: "",
    notes: "",
    acknowledged: false,
    honeypot: "",
  });
  const [errors, setErrors] = useState<Problems>({});
  const [formError, setFormError] = useState("");

  const set = <K extends keyof typeof values>(key: K, value: (typeof values)[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
    setFormError("");
    setErrors((current) => {
      if (!(key in current)) return current;
      const next = { ...current };
      delete next[key as ErrorKey];
      return next;
    });
  };

  const pricing = useMemo(
    () => ({
      adultPrice: info.pricing.adultPrice,
      minorPrice: info.pricing.minorPrice,
      soloSupplement: info.pricing.soloSupplement,
      currency: info.pricing.currency,
      minParticipants: info.pricing.min,
      maxParticipants: info.pricing.max,
    }),
    [info.pricing],
  );
  const quoted = computeQuote(pricing, values.adults, values.minors);
  const lines: PriceLines | null = quoted.ok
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

  const errorText = (key: ErrorKey): string => {
    const code = errors[key];
    if (!code) return "";
    return (t.errors as Record<string, string>)[code] ?? t.errors.invalid;
  };

  const payload = (idempotencyKey: string) => ({
    tourId: tour.id,
    adults: values.adults,
    minors: values.minors,
    requestedDate: values.requestedDate,
    requestedTime: values.requestedTime,
    fullName: values.fullName.trim(),
    email: values.email.trim(),
    phone: values.phone.trim(),
    notes: values.notes.trim(),
    locale,
    acknowledged: values.acknowledged,
    idempotencyKey,
  });

  /** Errors of the fields that belong to the steps up to and including `upTo`. */
  const validate = (upTo: number): { errors: Problems; firstStep: number } => {
    const parsed = parseBookingRequest(payload("validation-only-key"), info.today);
    const all: Problems = parsed.ok ? {} : { ...parsed.fieldErrors };
    if (!quoted.ok && !all.adults) all.adults = quoted.error;
    const found: Problems = {};
    let firstStep = -1;
    STEP_FIELDS.slice(0, upTo + 1).forEach((fields, index) => {
      for (const field of fields) {
        const code = all[field];
        if (code) {
          found[field] = code;
          if (firstStep < 0) firstStep = index;
        }
      }
    });
    return { errors: found, firstStep };
  };

  useEffect(() => {
    headingRef.current?.focus();
  }, [step]);

  const mutation = useMutation({
    mutationFn: async () => {
      // One key per distinct request: a double click repeats it, an edited request gets a new one.
      const fingerprint = JSON.stringify(payload(""));
      if (!keyRef.current || keyRef.current.fingerprint !== fingerprint) {
        keyRef.current = { key: newKey(), fingerprint };
      }
      return submit({ data: { ...payload(keyRef.current.key), honeypot: values.honeypot } });
    },
    onSuccess: (result) => {
      if (!result.ok) {
        if (result.fieldErrors) {
          setErrors(result.fieldErrors as Problems);
          const firstStep = STEP_FIELDS.findIndex((fields) => fields.some((field) => field in (result.fieldErrors ?? {})));
          if (firstStep >= 0) setStep(firstStep);
          setFormError(t.errors.fixFields);
          return;
        }
        const known = (t.errors as Record<string, string>)[result.error];
        setFormError(known ?? t.errors.generic);
        return;
      }
      if (result.checkoutUrl) {
        window.location.assign(result.checkoutUrl);
        return;
      }
      void navigate({
        to: result.paymentMode === "demo" ? "/$lang/booking/checkout/$reference" : "/$lang/booking/status/$reference",
        params: { lang: locale, reference: result.reference },
        search: { t: result.token },
      });
    },
    onError: () => setFormError(t.errors.generic),
  });

  const goNext = (event: FormEvent) => {
    event.preventDefault();
    setFormError("");
    const result = validate(step);
    setErrors(result.errors);
    if (result.firstStep >= 0) {
      if (result.firstStep !== step) setStep(result.firstStep);
      setFormError(t.errors.fixFields);
      return;
    }
    if (step < 3) {
      setStep(step + 1);
      return;
    }
    mutation.mutate();
  };

  const counter = (key: "adults" | "minors", label: string, min: number, hint?: string) => {
    const value = values[key];
    const atMax = values.adults + values.minors >= info.pricing.max;
    const round =
      "flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-bamboo-400 bg-white text-2xl leading-none text-gray-900 transition-colors hover:border-primary-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-800 disabled:cursor-not-allowed disabled:opacity-40";
    return (
      <div className="flex items-center justify-between gap-4 border-t border-bamboo-200 py-5 first:border-t-0">
        <div className="min-w-0">
          <p className="text-xl text-gray-900">{label}</p>
          {hint ? <p className="mt-1 text-sm text-gray-700">{hint}</p> : null}
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            className={round}
            aria-label={t.decrease(label)}
            disabled={value <= min}
            onClick={() => set(key, value - 1)}
          >
            −
          </button>
          <output className="w-8 text-center text-2xl text-gray-900" aria-live="polite" aria-label={label}>
            {value}
          </output>
          <button
            type="button"
            className={round}
            aria-label={t.increase(label)}
            disabled={atMax}
            onClick={() => set(key, value + 1)}
          >
            +
          </button>
        </div>
      </div>
    );
  };

  const field = (
    key: "fullName" | "email" | "phone" | "requestedDate" | "requestedTime",
    label: string,
    props: Record<string, string | number | undefined>,
  ) => {
    const message = errorText(key);
    const id = `booking-${key}`;
    return (
      <div className="min-w-0">
        <label htmlFor={id} className="text-sm uppercase tracking-[0.15em] text-primary-900">
          {label}
        </label>
        <input
          id={id}
          className={inputClass}
          value={values[key]}
          onChange={(event) => set(key, event.target.value)}
          aria-invalid={message ? true : undefined}
          aria-describedby={message ? `${id}-error` : undefined}
          required
          {...props}
        />
        {message ? (
          <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-red-800">
            {message}
          </p>
        ) : null}
      </div>
    );
  };

  const stepTitles = [t.participantsTitle, t.scheduleTitle, t.detailsTitle, t.reviewTitle];
  const editButton = (target: number) => (
    <button
      type="button"
      onClick={() => setStep(target)}
      className="ml-3 text-sm text-primary-800 underline underline-offset-4 hover:text-primary-900"
    >
      {t.edit}
    </button>
  );

  return (
    <BookingShell eyebrow={t.eyebrow} title={t.title} demo={info.paymentMode === "demo"} locale={locale}>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="min-w-0 lg:col-span-7">
          <ol className="mb-6 flex flex-wrap gap-x-6 gap-y-2" aria-label={t.stepOf(step + 1, 4)}>
            {t.steps.map((label, index) => (
              <li
                key={label}
                aria-current={index === step ? "step" : undefined}
                className={`flex items-center gap-2 text-sm ${index === step ? "" : "max-sm:hidden"}`}
              >
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-sm ${
                    index <= step ? "bg-primary-800 text-white" : "bg-bamboo-200 text-gray-800"
                  }`}
                >
                  {index + 1}
                </span>
                <span className={index === step ? "text-gray-900" : "text-gray-700"}>{label}</span>
              </li>
            ))}
            <li className="text-sm text-gray-700 sm:hidden">{t.stepOf(step + 1, 4)}</li>
          </ol>

          <Card>
            <form onSubmit={goNext} noValidate>
              <h2 ref={headingRef} tabIndex={-1} className="text-3xl text-gray-900 outline-none">
                {stepTitles[step]}
              </h2>

              {step === 0 ? (
                <div className="mt-6">
                  {counter("adults", t.adults, 1)}
                  {counter("minors", t.minors, 0, t.minorsHint)}
                  <p className="mt-2 text-sm text-gray-700">{t.groupLimit(info.pricing.max)}</p>
                  {errorText("adults") ? (
                    <p role="alert" className="mt-3 text-sm text-red-800">
                      {errorText("adults")}
                    </p>
                  ) : null}
                </div>
              ) : null}

              {step === 1 ? (
                <div className="mt-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {field("requestedDate", t.preferredDate, { type: "date", min: info.today })}
                    {field("requestedTime", t.preferredTime, { type: "time", step: 300 })}
                  </div>
                  <p className="mt-6 rounded-2xl bg-bamboo-100 p-4 text-base text-bamboo-900">{t.scheduleNote}</p>
                </div>
              ) : null}

              {step === 2 ? (
                <div className="mt-6 grid grid-cols-1 gap-6">
                  {field("fullName", t.fullName, { type: "text", autoComplete: "name", maxLength: 120 })}
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {field("email", t.email, { type: "email", autoComplete: "email", maxLength: 254, inputMode: "email" })}
                    {field("phone", t.phone, { type: "tel", autoComplete: "tel", maxLength: 30, inputMode: "tel" })}
                  </div>
                  <div className="min-w-0">
                    <label htmlFor="booking-notes" className="text-sm uppercase tracking-[0.15em] text-primary-900">
                      {t.notes}
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={3}
                      maxLength={1000}
                      className="mt-2 block w-full rounded-2xl border border-bamboo-300 bg-white p-4 text-lg text-gray-900 focus:border-primary-700 focus:outline-2 focus:outline-offset-2 focus:outline-primary-700"
                      value={values.notes}
                      onChange={(event) => set("notes", event.target.value)}
                    />
                  </div>
                  {/* Hidden from people; filled in only by automated form fillers. */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="booking-company">Company</label>
                    <input
                      id="booking-company"
                      tabIndex={-1}
                      autoComplete="off"
                      value={values.honeypot}
                      onChange={(event) => set("honeypot", event.target.value)}
                    />
                  </div>
                </div>
              ) : null}

              {step === 3 ? (
                <div className="mt-6">
                  <dl>
                    <Fact label={t.tour}>{tour.title}</Fact>
                    <Fact label={t.participants}>
                      {t.adults}: {values.adults} · {t.minors}: {values.minors}
                      {editButton(0)}
                    </Fact>
                    <Fact label={t.requested}>
                      {requestedText(values.requestedDate, values.requestedTime, locale)}
                      {editButton(1)}
                    </Fact>
                    <Fact label={t.contact}>
                      {values.fullName}
                      <br />
                      {values.email}
                      <br />
                      {values.phone}
                      {editButton(2)}
                    </Fact>
                  </dl>
                  {lines ? (
                    <div className="mt-2 border-t border-bamboo-200 pt-4 lg:hidden">
                      <PriceBreakdown lines={lines} locale={locale} t={t} />
                    </div>
                  ) : null}

                  <div className="mt-6 rounded-2xl border border-bamboo-400 bg-bamboo-100 p-5">
                    <h3 className="text-lg font-semibold text-bamboo-900">{t.noticeTitle}</h3>
                    <p className="mt-2 text-base text-bamboo-900">{t.notice}</p>
                    <label className="mt-4 flex cursor-pointer items-start gap-3">
                      <input
                        type="checkbox"
                        className="mt-1 h-5 w-5 shrink-0 accent-primary-800"
                        checked={values.acknowledged}
                        onChange={(event) => set("acknowledged", event.target.checked)}
                        aria-invalid={errors.acknowledged ? true : undefined}
                        aria-describedby={errors.acknowledged ? "booking-ack-error" : undefined}
                      />
                      <span className="text-base text-gray-900">{t.acknowledge}</span>
                    </label>
                    {errors.acknowledged ? (
                      <p id="booking-ack-error" role="alert" className="mt-2 text-sm text-red-800">
                        {errorText("acknowledged")}
                      </p>
                    ) : null}
                  </div>
                  {info.policyText ? (
                    <div className="mt-5">
                      <h3 className="text-xs uppercase tracking-[0.2em] text-primary-900">{t.policyTitle}</h3>
                      <p className="mt-2 whitespace-pre-line text-base text-gray-800">{info.policyText}</p>
                    </div>
                  ) : null}
                </div>
              ) : null}

              {formError ? (
                <p role="alert" className="mt-6 rounded-2xl bg-red-50 p-4 text-base text-red-900">
                  {formError}
                </p>
              ) : null}

              {step < 3 ? (
                <p className="mt-6 flex items-baseline justify-between gap-4 border-t border-bamboo-200 pt-4 lg:hidden">
                  <span className="text-xs uppercase tracking-[0.2em] text-primary-900">{t.total}</span>
                  <span className="text-2xl text-gray-900">{totalText}</span>
                </p>
              ) : null}

              <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
                {step > 0 ? (
                  <button type="button" className={quietButton} onClick={() => setStep(step - 1)} disabled={mutation.isPending}>
                    {t.back}
                  </button>
                ) : (
                  <Link to="/$lang/$slug" params={{ lang: locale, slug: tour.slug }} className={quietButton}>
                    {t.backToTour}
                  </Link>
                )}
                <button type="submit" className={primaryButton} disabled={mutation.isPending}>
                  {step < 3 ? t.continue : mutation.isPending ? t.sending : t.pay(totalText)}
                </button>
              </div>
            </form>
          </Card>
        </div>

        <aside className={`min-w-0 lg:col-span-5 ${step === 3 ? "max-lg:hidden" : ""}`} aria-label={t.summary}>
          <div className="overflow-hidden rounded-[2rem] rounded-br-[5rem] bg-white shadow-[0_30px_60px_-30px_rgba(49,39,26,0.35)] lg:sticky lg:top-24">
            <img
              src={tour.image}
              alt=""
              width={800}
              height={450}
              loading="lazy"
              className="aspect-[16/9] w-full bg-bamboo-100 object-cover max-lg:hidden"
            />
            <div className="p-6 sm:p-8">
              <p className="text-xs uppercase tracking-[0.2em] text-primary-900">{t.summary}</p>
              <p className="mt-2 text-2xl leading-snug text-gray-900">{tour.title}</p>
              <p className="mt-1 text-base text-gray-700">{tour.duration}</p>
              {values.requestedDate && values.requestedTime ? (
                <p className="mt-4 text-base text-gray-800">
                  <span className="block text-xs uppercase tracking-[0.2em] text-primary-900">{t.requested}</span>
                  <span className="text-gray-900">{requestedText(values.requestedDate, values.requestedTime, locale)}</span>
                </p>
              ) : null}
              <div className="mt-5 border-t border-bamboo-200 pt-4">
                {lines ? (
                  <PriceBreakdown lines={lines} locale={locale} t={t} />
                ) : (
                  <p className="text-base text-red-800">{errorText("adults") || t.errors.adult_required}</p>
                )}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </BookingShell>
  );
}
