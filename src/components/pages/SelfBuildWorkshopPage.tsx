import type { CSSProperties } from "react";
import Image from "@/compat/image";
import { FrameLines, NodeRule } from "@/components/decor/BikeDecor";
import { Container } from "@/components/ui/Container";
import {
  IconRing,
  WorkshopClosing,
  workshopBody,
  workshopHeading,
} from "@/components/workshop/WorkshopParts";
import { type Locale } from "@/i18n";
import { asset } from "@/lib/site-assets";
import { selfBuildCopy as copy } from "@/lib/workshops/self-build";

type CopyKey = keyof typeof copy;

const greenRule = { "--rule-color": "var(--color-primary-600)" } as CSSProperties;

const FEATURES: { title: CopyKey; text: CopyKey; icon: string }[] = [
  {
    title: "materialsTitle",
    text: "materialsText",
    icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253",
  },
  {
    title: "groupTitle",
    text: "groupText",
    icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
  },
];

const INCLUDES: CopyKey[] = ["include1", "include2", "include3", "include4"];

const REASONS: { text: CopyKey; icon: string }[] = [
  {
    text: "why1",
    icon: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  {
    text: "why2",
    icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
  },
  {
    text: "why3",
    icon: "M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  },
];

export function SelfBuildWorkshopPage({ locale }: { locale: Locale }) {
  const t = (key: CopyKey) => copy[key][locale];

  return (
    <div className="overflow-x-clip bg-white">
      {/* Opening: bamboo paper, the workshop photo over a dashed construction outline */}
      <section className="bg-bamboo-100">
        <Container maxWidth="2xl">
          <div className="grid gap-12 py-12 sm:py-16 lg:grid-cols-12 lg:items-center lg:gap-16 lg:py-24">
            <div className="lg:col-span-5">
              <div style={greenRule}>
                <NodeRule className="rise-in w-28" />
              </div>
              <h1
                className="rise-in mt-8 text-balance text-4xl leading-[1.08] text-primary-900 sm:text-5xl xl:text-6xl"
                style={{ "--rise-delay": "90ms" } as CSSProperties}
              >
                {t("heroTitle")}
              </h1>
              <p
                className="rise-in mt-6 max-w-xl text-lg leading-relaxed text-gray-900 sm:text-xl"
                style={{ "--rise-delay": "180ms" } as CSSProperties}
              >
                {t("heroLead")}
              </p>
            </div>

            <div className="relative lg:col-span-7">
              <div
                aria-hidden="true"
                className="absolute inset-0 -translate-x-3 translate-y-3 rounded-[2rem] rounded-tr-[5rem] border-2 border-dashed border-bamboo-400 lg:-translate-x-5 lg:translate-y-5 lg:rounded-tr-[10rem]"
              />
              <div className="relative aspect-16/9 overflow-hidden rounded-[2rem] rounded-tr-[5rem] bg-bamboo-200 lg:rounded-tr-[10rem]">
                <Image
                  src={asset("/assets/Workshop1.jpeg")}
                  alt="Bamboo bicycle workshop"
                  width={1600}
                  height={900}
                  priority
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Build your own: the frame drawing fills the space under the heading */}
      <section className="relative overflow-hidden bg-white py-20 lg:py-28">
        <FrameLines className="pointer-events-none absolute -left-20 bottom-8 hidden w-[32rem] text-bamboo-100 lg:block" />
        <Container maxWidth="2xl" className="relative">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-20">
            <h2 className={`tour-reveal lg:col-span-5 ${workshopHeading}`}>{t("buildTitle")}</h2>
            <div className="tour-reveal lg:col-span-7">
              <p className="text-xl leading-relaxed text-gray-900 sm:text-2xl">{t("buildP1")}</p>
              <NodeRule className="my-9" />
              <p className={workshopBody}>{t("buildP2")}</p>
              <p className={`mt-5 ${workshopBody}`}>{t("buildP3")}</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Learning by doing: words on the left, two material notes stepping down the right */}
      <section className="bg-primary-50 py-20 lg:py-28">
        <Container maxWidth="2xl">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-20">
            <div className="tour-reveal lg:col-span-7">
              <h2 className={workshopHeading}>{t("learnTitle")}</h2>
              <div className="mt-8 space-y-5">
                <p className={workshopBody}>{t("learnP1")}</p>
                <p className={workshopBody}>{t("learnP2")}</p>
                <p className={workshopBody}>{t("learnP3")}</p>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-5">
              {FEATURES.map((feature, index) => (
                <div
                  key={feature.title}
                  className={`tour-reveal rounded-[1.5rem] rounded-tl-[3.5rem] border border-bamboo-200 bg-white p-7 sm:p-8 ${
                    index === 1 ? "sm:ml-12" : "sm:mr-12"
                  }`}
                >
                  <IconRing>
                    <path d={feature.icon} />
                  </IconRing>
                  <h3 className="mt-5 text-2xl leading-snug text-primary-800">
                    {t(feature.title)}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-gray-800">{t(feature.text)}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* The place: photograph with the address note tucked over its corner */}
      <section className="bg-white py-20 lg:py-28">
        <Container maxWidth="2xl">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-20">
            <div className="lg:col-span-7">
              <div className="mask-reveal aspect-16/9 overflow-hidden rounded-[2rem] rounded-bl-[5rem] bg-bamboo-100 lg:rounded-bl-[10rem]">
                <Image
                  src={asset("/assets/Workshop2.jpeg")}
                  alt="Bamboo bicycle workshop in Barcelona"
                  width={1600}
                  height={900}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="relative -mt-10 ml-auto mr-3 w-[88%] max-w-sm rounded-[1.5rem] rounded-tl-[3rem] bg-white p-6 shadow-[0_24px_50px_-28px_rgba(49,39,26,0.5)] sm:-mt-14 sm:mr-8 sm:p-7">
                <h3 className="text-2xl leading-snug text-primary-800">{t("placeTitle")}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-800">{t("placeText")}</p>
              </div>
            </div>

            <div className="tour-reveal lg:col-span-5">
              <h2 className={workshopHeading}>{t("craftTitle")}</h2>
              <div className="mt-8 space-y-5">
                <p className={workshopBody}>{t("craftP1")}</p>
                <p className={workshopBody}>{t("craftP2")}</p>
                <p className={workshopBody}>{t("craftP3")}</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* What is included: the wide outdoor photo, then a ruled checklist */}
      <section className="bg-bamboo-50 py-20 lg:py-28">
        <Container maxWidth="2xl">
          <div className="mask-reveal aspect-16/9 overflow-hidden rounded-[2rem] rounded-br-[5rem] bg-bamboo-100 sm:aspect-[3/1] lg:aspect-[3.6/1] lg:rounded-br-[10rem]">
            <Image
              src={asset("/assets/Workshop_outdoor.png")}
              alt="Workshop tools and materials"
              width={1982}
              height={545}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-20">
            <h2 className={`tour-reveal lg:col-span-4 ${workshopHeading}`}>{t("includesTitle")}</h2>
            <ul className="grid sm:grid-cols-2 sm:gap-x-12 lg:col-span-8">
              {INCLUDES.map((key) => (
                <li
                  key={key}
                  className="tour-reveal grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 border-t border-bamboo-300 py-6"
                >
                  <IconRing className="h-9 w-9 border-primary-700 p-2 text-primary-800">
                    <path d="M5 13l4 4L19 7" />
                  </IconRing>
                  <p className={workshopBody}>{t(key)}</p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Why build your own: earth tone, close-up photo beside three reasons */}
      <section className="bg-secondary-800 py-20 lg:py-28">
        <Container maxWidth="2xl">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-20">
            <div className="lg:order-2 lg:col-span-6">
              <div className="mask-reveal aspect-[5/3] overflow-hidden rounded-[2rem] rounded-tl-[5rem] bg-secondary-700 lg:rounded-tl-[10rem]">
                <Image
                  src={asset("/assets/closeups.jpg")}
                  alt="Person working on bamboo bicycle"
                  width={1800}
                  height={1074}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:order-1 lg:col-span-6">
              <h2 className="tour-reveal text-balance text-4xl leading-[1.08] text-white sm:text-5xl lg:text-6xl">
                {t("whyTitle")}
              </h2>
              <ul className="mt-10">
                {REASONS.map((reason) => (
                  <li
                    key={reason.text}
                    className="tour-reveal grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5 border-t border-secondary-600 py-6 last:border-b"
                  >
                    <IconRing className="border-bamboo-300 text-bamboo-100">
                      <path d={reason.icon} />
                    </IconRing>
                    <p className="text-lg leading-relaxed text-white">{t(reason.text)}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <WorkshopClosing title={t("editionsTitle")} decor="frame">
        <p>{t("editionsP1")}</p>
        <p>{t("editionsP2")}</p>
        <p className="pt-3 text-2xl leading-snug sm:text-3xl">{t("editionsQuestion")}</p>
        <p>{t("editionsContact")}</p>
        <div className="flex flex-col gap-4 pt-4 sm:flex-row sm:flex-wrap">
          <a
            href="tel:+34672778731"
            className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-primary-800 px-7 py-3 text-lg text-white transition-colors hover:bg-primary-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-800"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            +34 672 778 731
          </a>
          <a
            href="mailto:flo@bamboobiketour.com"
            className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-primary-800 px-7 py-3 text-lg text-primary-900 transition-colors hover:bg-bamboo-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-800"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            flo@bamboobiketour.com
          </a>
        </div>
      </WorkshopClosing>
    </div>
  );
}
