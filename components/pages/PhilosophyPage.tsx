"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import {
  CaneSection,
  FrameLines,
  NodeDot,
  NodeRule,
  WheelRings,
} from "@/components/decor/BikeDecor";
import { PillarArt } from "@/components/philosophy/PillarArt";
import { Container } from "@/components/ui/Container";
import { WorkshopClosing, WorkshopLabel } from "@/components/workshop/WorkshopParts";
import { type Locale } from "@/i18n";
import {
  PARTNER_LOGOS,
  PHILOSOPHY_PILLARS,
  SDG_BADGES,
  philosophyCopy as copy,
  type PhilosophyPillar,
} from "@/lib/pages/philosophy";
import { asset } from "@/lib/site-assets";

// ─── How each principle is staged ─────────────────────────────────────────────
// Four settings (leaf, paper, white, forest) and a different frame for every drawing,
// so no two neighbouring principles look alike.

type Tone = "leaf" | "paper" | "white" | "forest";

const TONES: Record<
  Tone,
  {
    section: string;
    title: string;
    summary: string;
    body: string;
    toggle: string;
    rule: string;
    art: string;
    artFrame: string;
  }
> = {
  leaf: {
    section: "bg-primary-50",
    title: "text-primary-900",
    summary: "text-secondary-700",
    body: "text-gray-800",
    toggle: "border-primary-700 text-primary-800 group-hover:bg-primary-700 group-hover:text-white",
    rule: "var(--color-primary-300)",
    art: "text-primary-600",
    artFrame: "bg-primary-100",
  },
  paper: {
    section: "bg-bamboo-50",
    title: "text-primary-900",
    summary: "text-secondary-700",
    body: "text-gray-800",
    toggle: "border-primary-700 text-primary-800 group-hover:bg-primary-700 group-hover:text-white",
    rule: "var(--color-bamboo-300)",
    art: "text-primary-700",
    artFrame: "bg-bamboo-100",
  },
  white: {
    section: "bg-white",
    title: "text-secondary-900",
    summary: "text-secondary-600",
    body: "text-gray-800",
    toggle:
      "border-secondary-600 text-secondary-700 group-hover:bg-secondary-600 group-hover:text-white",
    rule: "var(--color-bamboo-300)",
    art: "text-secondary-700",
    artFrame: "bg-bamboo-100",
  },
  forest: {
    section: "bg-primary-800",
    title: "text-white",
    summary: "text-primary-100",
    body: "text-white",
    toggle: "border-primary-200 text-primary-100 group-hover:bg-white group-hover:text-primary-800",
    rule: "var(--color-primary-600)",
    art: "text-primary-100",
    artFrame: "bg-primary-700 ring-1 ring-primary-600",
  },
};

const PILLAR_LOOK: { tone: Tone; frame: string; flip: boolean }[] = [
  { tone: "leaf", frame: "rounded-full", flip: false },
  { tone: "white", frame: "rounded-[2.5rem] rounded-tl-[7rem]", flip: true },
  { tone: "forest", frame: "rounded-full", flip: false },
  { tone: "paper", frame: "rounded-t-full rounded-b-[2rem]", flip: true },
  { tone: "white", frame: "rounded-[2.5rem] rounded-br-[7rem]", flip: false },
  { tone: "forest", frame: "rounded-full", flip: true },
  { tone: "leaf", frame: "rounded-b-full rounded-t-[2rem]", flip: false },
];

function twoDigits(value: number): string {
  return String(value).padStart(2, "0");
}

// ─── One principle ────────────────────────────────────────────────────────────

function Pillar({
  pillar,
  index,
  locale,
  open,
  onToggle,
}: {
  pillar: PhilosophyPillar;
  index: number;
  locale: Locale;
  open: boolean;
  onToggle: () => void;
}) {
  const look = PILLAR_LOOK[index] ?? { tone: "white" as const, frame: "rounded-full", flip: false };
  const tone = TONES[look.tone];
  const id = `principle-${index + 1}`;
  const panelId = `${id}-details`;
  const paragraph = `text-lg leading-relaxed ${tone.body}`;
  // Phones: number and drawing share the first row. Desktop: the drawing takes its own
  // column, on alternating sides.
  const textColumn = look.flip ? "lg:col-span-7 lg:col-start-6" : "lg:col-span-7 lg:col-start-1";
  const artColumn = look.flip ? "lg:col-span-4 lg:col-start-1" : "lg:col-span-4 lg:col-start-9";

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`relative scroll-mt-20 overflow-hidden py-16 lg:py-28 ${tone.section}`}
    >
      {index === 5 && (
        <WheelRings className="wheel-spin pointer-events-none absolute -bottom-52 -right-52 h-[34rem] w-[34rem] text-primary-700 lg:h-[46rem] lg:w-[46rem]" />
      )}
      {index === 6 && (
        <div aria-hidden="true" className="blueprint-grid pointer-events-none absolute inset-0" />
      )}

      <Container maxWidth="2xl" className="relative">
        <div className="grid grid-cols-[minmax(0,1fr)_6.5rem] items-end gap-x-6 sm:grid-cols-[minmax(0,1fr)_9rem] lg:grid-cols-12 lg:items-center lg:gap-x-16">
          <div
            className={`col-start-1 row-start-1 flex items-end gap-5 lg:self-end ${textColumn}`}
            style={{ "--rule-color": tone.rule } as CSSProperties}
          >
            <p
              aria-hidden="true"
              className="tour-numeral text-7xl sm:text-8xl lg:text-9xl"
            >
              {twoDigits(index + 1)}
            </p>
            <NodeRule className="mb-3 min-w-0 flex-1 lg:mb-5" />
          </div>

          <div
            aria-hidden="true"
            className={`tour-reveal relative col-start-2 row-start-1 aspect-square w-full lg:row-span-2 lg:row-start-1 ${artColumn} ${look.frame} ${tone.artFrame}`}
          >
            <PillarArt index={index} className={`absolute inset-0 m-auto h-3/5 w-3/5 ${tone.art}`} />
          </div>

          <div className={`col-span-2 row-start-2 mt-8 lg:mt-6 lg:self-start ${textColumn}`}>
            <h2 id={`${id}-title`} className="m-0">
              <button
                type="button"
                onClick={onToggle}
                aria-expanded={open}
                aria-controls={panelId}
                className="group grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-5 rounded-2xl text-left outline-offset-8 focus-visible:outline-2 focus-visible:outline-current"
              >
                <span
                  className={`text-balance text-4xl leading-[1.08] sm:text-5xl lg:text-6xl ${tone.title}`}
                >
                  {pillar.title[locale]}
                </span>
                <span
                  aria-hidden="true"
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${tone.toggle}`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    strokeLinecap="round"
                    className={`h-5 w-5 transition-transform duration-300 ${open ? "rotate-45" : ""}`}
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </button>
            </h2>
            <p className={`mt-6 max-w-3xl text-xl leading-relaxed sm:text-2xl ${tone.summary}`}>
              {pillar.summary[locale]}
            </p>

            <div
              id={panelId}
              role="region"
              aria-labelledby={`${id}-title`}
              aria-hidden={!open}
              className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out motion-reduce:transition-none ${
                open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="max-w-3xl space-y-5 pt-8">
                  {pillar.body.map((text) => (
                    <p key={text.en} className={paragraph}>
                      {text[locale]}
                    </p>
                  ))}

                  {pillar.partners && (
                    <ul className="flex flex-wrap items-center gap-4 py-2">
                      {PARTNER_LOGOS.map((logo) => (
                        <li
                          key={logo.src}
                          className="rounded-2xl border border-bamboo-200 bg-white p-3"
                        >
                          <Image
                            src={asset(logo.src)}
                            alt={logo.alt}
                            width={80}
                            height={60}
                            className="h-14 w-auto object-contain"
                          />
                        </li>
                      ))}
                    </ul>
                  )}

                  {pillar.bodyAfterLogos?.map((text) => (
                    <p key={text.en} className={paragraph}>
                      {text[locale]}
                    </p>
                  ))}

                  {pillar.bullets && (
                    <ul className="space-y-3">
                      {pillar.bullets.map((text) => (
                        <li key={text.en} className={`flex items-start gap-4 ${paragraph}`}>
                          <NodeDot className="mt-2.5" />
                          {text[locale]}
                        </li>
                      ))}
                    </ul>
                  )}

                  <ul className="flex flex-wrap items-end gap-3 pt-3">
                    {pillar.sdgs.map((goal) => {
                      const badge = SDG_BADGES[goal];
                      if (!badge) return null;
                      return (
                        <li key={goal}>
                          <Image
                            src={asset(badge[locale])}
                            alt={`SDG ${goal}`}
                            width={80}
                            height={80}
                            className="h-20 w-20 rounded-md object-contain"
                          />
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export function PhilosophyPage({ locale }: { locale: Locale }) {
  const [openPillar, setOpenPillar] = useState<number | null>(null);
  const t = (key: keyof typeof copy) => copy[key][locale];
  const body = "text-lg leading-relaxed text-gray-800";

  return (
    <div className="overflow-x-clip bg-white">
      {/* ── Opening: the title beside a bamboo frame drawn under an arch ── */}
      <section className="relative overflow-hidden bg-bamboo-50">
        <Container maxWidth="2xl">
          <div className="grid items-center gap-10 pb-14 pt-12 lg:grid-cols-12 lg:gap-16 lg:py-24">
            <div className="lg:col-span-7">
              <div className="rise-in">
                <WorkshopLabel>{t("eyebrow")}</WorkshopLabel>
              </div>
              <h1
                className="rise-in mt-7 text-balance text-6xl leading-[1.02] text-primary-900 sm:text-7xl xl:text-8xl"
                style={{ "--rise-delay": "90ms" } as CSSProperties}
              >
                {t("title")}
              </h1>
              <p
                className="rise-in mt-7 max-w-xl text-2xl leading-relaxed text-gray-900"
                style={{ "--rise-delay": "180ms" } as CSSProperties}
              >
                {t("tagline")}
              </p>
            </div>

            <div aria-hidden="true" className="rise-in relative lg:col-span-5">
              <div className="relative mx-auto h-44 overflow-hidden rounded-t-[6rem] rounded-b-[1.5rem] bg-primary-800 sm:h-56 lg:h-auto lg:aspect-[4/5] lg:max-h-[32rem] lg:max-w-md lg:rounded-t-full">
                <WheelRings className="wheel-spin absolute -right-24 -top-24 h-72 w-72 text-primary-700 lg:h-96 lg:w-96" />
                <FrameLines className="absolute inset-x-0 bottom-4 mx-auto w-56 text-bamboo-200 sm:w-64 lg:bottom-10 lg:w-4/5" />
              </div>
              <NodeRule className="mx-auto mt-4 lg:max-w-md" />
            </div>
          </div>
        </Container>
      </section>

      {/* ── Manifesto: a statement, then the reasoning in stepped columns ── */}
      <section className="relative bg-white py-16 lg:py-28">
        <Container maxWidth="2xl">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-6 lg:sticky lg:top-28 lg:block">
                <CaneSection className="h-16 w-16 shrink-0 text-bamboo-400 lg:h-24 lg:w-24" />
                <p className="max-w-xs text-sm uppercase leading-relaxed tracking-[0.22em] text-primary-800 lg:mt-8">
                  {t("manifestoEyebrow")}
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <p className="tour-reveal text-balance text-3xl leading-snug text-primary-900 sm:text-4xl xl:text-5xl xl:leading-[1.15]">
                {t("manifesto1")}
              </p>
              <NodeRule className="mt-10 w-40" />
              <div className="mt-10 grid gap-6 md:grid-cols-2 md:gap-12">
                <p className={`tour-reveal ${body}`}>{t("manifesto2")}</p>
                <p className={`tour-reveal md:mt-14 ${body}`}>{t("manifesto3")}</p>
              </div>

              <blockquote className="tour-reveal relative my-12 overflow-hidden rounded-[2rem] rounded-tr-[5rem] bg-bamboo-50 py-9 pl-10 pr-7 sm:py-12 sm:pl-16 sm:pr-12 lg:my-16">
                <span
                  aria-hidden="true"
                  className="bamboo-cane absolute bottom-8 left-5 top-8 sm:left-8"
                  style={{ "--rule-color": "var(--color-primary-600)" } as CSSProperties}
                />
                <p className="text-xl leading-relaxed text-primary-900 sm:text-2xl">
                  {t("manifestoQuote")}
                </p>
              </blockquote>

              <p className={`tour-reveal max-w-3xl ${body}`}>{t("manifesto5")}</p>
            </div>
          </div>
        </Container>
      </section>

      {/* ── The seven principles at a glance ── */}
      <nav aria-label={t("eyebrow")} className="bg-white pb-16 lg:pb-24">
        <Container maxWidth="2xl">
          <ol className="grid border-t border-bamboo-300 sm:grid-cols-2 lg:grid-cols-4 2xl:grid-cols-7">
            {PHILOSOPHY_PILLARS.map((pillar, index) => (
              <li key={pillar.title.en} className="border-b border-bamboo-300">
                <a
                  href={`#principle-${index + 1}`}
                  className="group flex h-full items-baseline gap-4 py-4 pr-4 outline-offset-4 focus-visible:outline-2 focus-visible:outline-primary-700 2xl:flex-col 2xl:gap-2 2xl:py-5"
                >
                  <span className="tour-numeral w-9 shrink-0 text-2xl transition-colors group-hover:text-primary-700">
                    {twoDigits(index + 1)}
                  </span>
                  <span className="text-lg leading-snug text-primary-900">
                    {pillar.title[locale]}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </Container>
      </nav>

      {/* ── 01–07 ── */}
      {PHILOSOPHY_PILLARS.map((pillar, index) => (
        <Pillar
          key={pillar.title.en}
          pillar={pillar}
          index={index}
          locale={locale}
          open={openPillar === index + 1}
          onToggle={() => setOpenPillar(openPillar === index + 1 ? null : index + 1)}
        />
      ))}

      {/* ── Closing statement, on bamboo paper above the footer ── */}
      <WorkshopClosing title={t("closingQuote")} decor="frame">
        <p className="text-xl leading-relaxed">{t("closingText")}</p>
      </WorkshopClosing>
    </div>
  );
}
