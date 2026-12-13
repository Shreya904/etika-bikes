import type { CSSProperties } from "react";
import Image from "@/compat/image";
import { FrameLines, NodeRule } from "@/components/decor/BikeDecor";
import { Container } from "@/components/ui/Container";
import {
  IconRing,
  WorkshopClosing,
  WorkshopLabel,
  workshopBody,
  workshopHeading,
} from "@/components/workshop/WorkshopParts";
import { type Locale } from "@/i18n";
import { asset } from "@/lib/site-assets";
import { customBikesCopy as copy } from "@/lib/workshops/custom-bikes";

type CopyKey = keyof typeof copy;

const greenRule = { "--rule-color": "var(--color-primary-600)" } as CSSProperties;

const REASONS: { title: CopyKey; text: CopyKey; icon: string; offset: string }[] = [
  {
    title: "performanceTitle",
    text: "performanceText",
    icon: "M13 10V3L4 14h7v7l9-11h-7z",
    offset: "",
  },
  {
    title: "ergonomicsTitle",
    text: "ergonomicsText",
    icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
    offset: "lg:mt-12",
  },
  {
    title: "componentsTitle",
    text: "componentsText",
    icon: "M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a1 1 0 01-1-1V9a1 1 0 011-1h1a2 2 0 100-4H4a1 1 0 01-1-1V5a1 1 0 011-1h3a1 1 0 001-1V2a2 2 0 114 0z",
    offset: "lg:mt-24",
  },
];

const STATS: { value: string; label: CopyKey }[] = [
  { value: "100%", label: "statHandmade" },
  { value: "Local", label: "statBarcelona" },
  { value: "Eco", label: "statSustainable" },
];

const STEPS: { title: CopyKey; text: CopyKey }[] = [
  { title: "step1Title", text: "step1Text" },
  { title: "step2Title", text: "step2Text" },
  { title: "step3Title", text: "step3Text" },
  { title: "step4Title", text: "step4Text" },
  { title: "step5Title", text: "step5Text" },
];

export function CustomBikesPage({ locale }: { locale: Locale }) {
  const t = (key: CopyKey) => copy[key][locale];

  return (
    <div className="overflow-x-clip bg-white">
      {/* Opening: the bicycle fills the screen, the title sits on a card over its edge */}
      <section className="bg-white pb-6 lg:pb-10">
        <div className="h-[46svh] max-h-[26rem] min-h-72 overflow-hidden rounded-br-[4rem] bg-bamboo-100 lg:h-[66svh] lg:max-h-[42rem] lg:rounded-br-[10rem]">
          <Image
            src={asset("/assets/BMX.jpg")}
            srcSet={`${asset("/assets/BMX-1000.webp")} 1000w, ${asset("/assets/BMX.jpg")} 2000w`}
            sizes="100vw"
            alt="Custom bamboo bicycle design"
            width={2000}
            height={1126}
            priority
            className="h-full w-full object-cover"
          />
        </div>
        <Container maxWidth="2xl">
          <div className="relative -mt-16 max-w-3xl rounded-[2rem] rounded-tr-[4rem] bg-white p-7 shadow-[0_30px_60px_-34px_rgba(49,39,26,0.55)] sm:p-10 lg:-mt-36 lg:rounded-tr-[7rem] lg:p-14">
            <div style={greenRule}>
              <NodeRule className="rise-in w-28" />
            </div>
            <h1
              className="rise-in mt-7 text-balance text-4xl leading-[1.08] text-primary-900 sm:text-5xl xl:text-6xl"
              style={{ "--rise-delay": "90ms" } as CSSProperties}
            >
              {t("heroTitle")}
            </h1>
            <p
              className="rise-in mt-6 text-lg leading-relaxed text-gray-900 sm:text-xl"
              style={{ "--rise-delay": "180ms" } as CSSProperties}
            >
              {t("heroLead")}
            </p>
          </div>
        </Container>
      </section>

      {/* Handmade design: one wide heading, the story in two stepped columns */}
      <section className="relative overflow-hidden bg-white py-20 lg:py-28">
        <FrameLines className="pointer-events-none absolute -right-16 top-6 hidden w-[22rem] text-bamboo-100 xl:block" />
        <Container maxWidth="2xl" className="relative">
          <h2 className={`tour-reveal max-w-4xl ${workshopHeading}`}>{t("designTitle")}</h2>
          <NodeRule className="mt-10" />
          <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:gap-20">
            <div className="tour-reveal space-y-6">
              <p className="text-xl leading-relaxed text-gray-900 sm:text-2xl">{t("designP1")}</p>
              <p className={workshopBody}>{t("designP2")}</p>
            </div>
            <div className="tour-reveal space-y-6 lg:mt-20">
              <p className={workshopBody}>{t("designP3")}</p>
              <p className={workshopBody}>{t("designP4")}</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Why custom: three reasons, each a step lower than the last */}
      <section className="bg-primary-50 py-20 lg:py-28">
        <Container maxWidth="2xl">
          <h2 className={`tour-reveal max-w-4xl ${workshopHeading}`}>{t("whyTitle")}</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3 lg:gap-10">
            {REASONS.map((reason) => (
              <div
                key={reason.title}
                className={`tour-reveal rounded-[1.5rem] rounded-tl-[4rem] border border-bamboo-200 bg-white p-8 lg:p-10 ${reason.offset}`}
              >
                <IconRing className="h-14 w-14 border-primary-700 p-3 text-primary-800">
                  <path d={reason.icon} />
                </IconRing>
                <h3 className="mt-6 text-2xl leading-snug text-primary-800">{t(reason.title)}</h3>
                <p className="mt-3 text-base leading-relaxed text-gray-800">{t(reason.text)}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* The workshop: photo with its place note, figures set out below the words */}
      <section className="bg-white py-20 lg:py-28">
        <Container maxWidth="2xl">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-20">
            <div className="relative lg:col-span-6">
              <div
                aria-hidden="true"
                className="absolute inset-0 -translate-x-3 translate-y-3 rounded-[2rem] rounded-br-[5rem] bg-bamboo-200 lg:-translate-x-5 lg:translate-y-5 lg:rounded-br-[10rem]"
              />
              <div className="mask-reveal relative aspect-4/3 overflow-hidden rounded-[2rem] rounded-br-[5rem] bg-bamboo-100 lg:rounded-br-[10rem]">
                <Image
                  src={asset("/assets/Handmade.png")}
                  alt="Bamboo bicycle workshop craftsmanship"
                  width={1280}
                  height={960}
                  className="h-full w-full object-cover"
                />
                <p className="absolute bottom-4 left-4 rounded-full bg-white px-5 py-2 text-sm text-primary-900 sm:bottom-6 sm:left-6">
                  {t("location")}
                </p>
              </div>
            </div>

            <div className="tour-reveal lg:col-span-6">
              <WorkshopLabel>{t("workshopBadge")}</WorkshopLabel>
              <h2 className={`mt-6 ${workshopHeading}`}>{t("craftTitle")}</h2>
              <div className="mt-8 space-y-5">
                <p className={workshopBody}>{t("craftP1")}</p>
                <p className={workshopBody}>{t("craftP2")}</p>
              </div>
              <dl className="mt-10 grid grid-cols-3 border-t border-bamboo-300">
                {STATS.map((stat, index) => (
                  <div
                    key={stat.value}
                    className={`flex flex-col-reverse justify-end py-6 ${
                      index > 0 ? "border-l border-bamboo-200 pl-4 sm:pl-6" : "pr-4"
                    }`}
                  >
                    <dt className="mt-2 text-sm text-gray-700">{t(stat.label)}</dt>
                    <dd className="text-3xl leading-none text-primary-800 sm:text-5xl">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Container>
      </section>

      {/* The process: the parts photo stays in view while the five steps run down a cane */}
      <section className="bg-bamboo-50 py-20 lg:py-28">
        <Container maxWidth="2xl">
          <div className="tour-reveal">
            <WorkshopLabel>{t("stepsBadge")}</WorkshopLabel>
            <h2 className={`mt-6 max-w-4xl ${workshopHeading}`}>{t("processTitle")}</h2>
          </div>

          <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-20">
            <div className="self-start lg:sticky lg:top-28 lg:col-span-6">
              <div className="mask-reveal aspect-4/3 overflow-hidden rounded-[2rem] rounded-tl-[5rem] bg-bamboo-100 lg:rounded-tl-[10rem]">
                <Image
                  src={asset("/assets/partsinwork.png")}
                  alt="Custom bicycle manufacturing process"
                  width={1600}
                  height={1200}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <ol className="relative lg:col-span-6">
              <span
                aria-hidden="true"
                className="absolute bottom-6 left-[1.4rem] top-6 w-[3px] rounded-full bg-bamboo-300"
              />
              {STEPS.map((step, index) => (
                <li
                  key={step.title}
                  className="tour-reveal relative grid grid-cols-[3rem_minmax(0,1fr)] gap-5 pb-10 last:pb-0 sm:gap-7"
                >
                  <span
                    aria-hidden="true"
                    className="relative flex h-12 w-12 items-center justify-center rounded-full border-2 border-primary-700 bg-bamboo-50 text-lg text-primary-800"
                  >
                    {index + 1}
                  </span>
                  <div className="pt-1.5">
                    <h3 className="text-2xl leading-snug text-primary-800">{t(step.title)}</h3>
                    <p className={`mt-2 ${workshopBody}`}>{t(step.text)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <WorkshopClosing title={t("closingTitle")} decor="wheel">
        <p>{t("closingP1")}</p>
        <p>{t("closingP2")}</p>
        <p className="pt-3 text-2xl leading-snug sm:text-3xl">{t("closingP3")}</p>
        <p>{t("closingContact")}</p>
      </WorkshopClosing>
    </div>
  );
}
