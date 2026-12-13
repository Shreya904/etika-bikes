import type { CSSProperties } from "react";
import Image from "@/compat/image";
import { Container } from "@/components/ui/Container";
import { WorkshopClosing, workshopBody, workshopHeading } from "@/components/workshop/WorkshopParts";
import { type Locale } from "@/i18n";
import { asset } from "@/lib/site-assets";
import { carbonRepairCopy as copy } from "@/lib/workshops/carbon-repair";

type CopyKey = keyof typeof copy;

const STEPS: CopyKey[] = ["step1", "step2", "step3", "step4", "step5"];
const greenRule = { "--rule-color": "var(--color-primary-600)" } as CSSProperties;
const corner = "pointer-events-none absolute h-9 w-9 border-bamboo-300";

export function CarbonRepairPage({ locale }: { locale: Locale }) {
  const t = (key: CopyKey) => copy[key][locale];

  return (
    <div className="overflow-x-clip bg-white">
      {/* Opening: a technical sheet, the photo held in an inspection frame */}
      <section className="blueprint-grid bg-primary-900">
        <Container maxWidth="2xl">
          <div className="grid gap-12 py-12 sm:py-16 lg:grid-cols-12 lg:items-center lg:gap-20 lg:py-20">
            <div className="lg:col-span-6">
              <div aria-hidden="true" className="measure-rule rise-in w-40" />
              <h1
                className="rise-in mt-8 text-balance text-4xl leading-[1.08] text-white sm:text-5xl xl:text-6xl"
                style={{ "--rise-delay": "90ms" } as CSSProperties}
              >
                {t("heroTitle")}
              </h1>
              <p
                className="rise-in mt-6 max-w-xl text-lg leading-relaxed text-white sm:text-xl"
                style={{ "--rise-delay": "180ms" } as CSSProperties}
              >
                {t("heroLead")}
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative mx-auto w-full max-w-lg p-4 sm:p-5">
                <span aria-hidden="true" className={`${corner} left-0 top-0 border-l-2 border-t-2`} />
                <span aria-hidden="true" className={`${corner} right-0 top-0 border-r-2 border-t-2`} />
                <span
                  aria-hidden="true"
                  className={`${corner} bottom-0 left-0 border-b-2 border-l-2`}
                />
                <span
                  aria-hidden="true"
                  className={`${corner} bottom-0 right-0 border-b-2 border-r-2`}
                />
                <div className="aspect-square overflow-hidden bg-primary-800">
                  <Image
                    src={asset("/assets/bike-illustration.jpeg")}
                    alt="Carbon frame repair workshop"
                    width={2000}
                    height={2000}
                    priority
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* The service: statement held on the left, the detail ruled like a spec sheet */}
      <section className="bg-white py-20 lg:py-28">
        <Container maxWidth="2xl">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-20">
            <div className="tour-reveal self-start lg:sticky lg:top-28 lg:col-span-5">
              <p className="text-xs uppercase leading-relaxed tracking-[0.25em] text-primary-800">
                {t("eyebrow")}
              </p>
              <h2 className="mt-6 text-balance text-3xl leading-[1.2] text-primary-800 sm:text-4xl lg:text-5xl">
                {t("mainTitle")}
              </h2>
              <div aria-hidden="true" style={greenRule} className="measure-rule mt-8 w-32" />
            </div>
            <div className="lg:col-span-7">
              {(["mainP1", "mainP2", "mainP3"] as const).map((key) => (
                <p
                  key={key}
                  className={`tour-reveal border-t border-gray-300 py-7 first:border-primary-700 ${workshopBody}`}
                >
                  {t(key)}
                </p>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 01 The process: five stages along a measured line */}
      <section className="bg-primary-50 py-20 lg:py-28">
        <Container maxWidth="2xl">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-20">
            <div className="tour-reveal lg:col-span-8">
              <p className="tour-numeral text-7xl lg:text-8xl">01</p>
              <h2 className={`mt-4 ${workshopHeading}`}>{t("processTitle")}</h2>
              <p className="mt-6 max-w-3xl text-xl leading-relaxed text-primary-800 sm:text-2xl">
                {t("processLead")}
              </p>
            </div>
            <div className="hidden justify-center lg:col-span-4 lg:flex">
              <div className="relative">
                <div className="h-56 w-56 rounded-full bg-primary-100" />
                <svg
                  className="absolute inset-0 m-auto h-32 w-32 text-primary-700"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 100 100"
                  aria-hidden="true"
                >
                  <path
                    d="M65 25 L75 15 L85 25 L75 35 Z"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path d="M75 25 L40 60" strokeWidth="4" strokeLinecap="round" />
                  <circle cx="35" cy="65" r="15" strokeWidth="3" />
                  <circle cx="35" cy="65" r="8" strokeWidth="2" opacity="0.5" />
                  <path d="M20 35 Q25 40 30 35 T40 35" strokeWidth="2" opacity="0.4" />
                  <path d="M55 70 Q60 75 65 70 T75 70" strokeWidth="2" opacity="0.4" />
                </svg>
                <div className="absolute -inset-4 rounded-full border-2 border-dashed border-primary-300" />
              </div>
            </div>
          </div>

          <p className="mt-14 text-lg text-primary-800 lg:mt-16">{t("processIncludes")}</p>
          <ul className="mt-6 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-5">
            {STEPS.map((key) => (
              <li key={key} className="tour-reveal relative border-t-2 border-primary-700 pb-8 pt-7">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 h-4 w-0.5 bg-primary-700"
                />
                <span className="block text-lg leading-relaxed text-gray-800">{t(key)}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 02 Repair as a sustainable choice */}
      <section className="bg-bamboo-50 py-20 lg:py-28">
        <Container maxWidth="2xl">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-20">
            <div className="flex justify-center lg:col-span-4">
              <div className="relative">
                <div className="h-48 w-48 rounded-[2rem] rounded-tl-[5rem] bg-primary-100 sm:h-64 sm:w-64" />
                <svg
                  className="absolute inset-0 m-auto h-28 w-28 text-primary-700 sm:h-36 sm:w-36"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 100 100"
                  aria-hidden="true"
                >
                  <path d="M50 20 A30 30 0 1 1 25 68" strokeWidth="4" strokeLinecap="round" />
                  <path
                    d="M25 68 L18 60 M25 68 L33 60"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M55 45 Q70 35 75 45 Q70 55 55 65 Q55 55 55 45"
                    fill="currentColor"
                    opacity="0.3"
                  />
                  <path d="M55 45 L55 65" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
            </div>
            <div className="tour-reveal lg:col-span-8">
              <p className="tour-numeral text-7xl lg:text-8xl">02</p>
              <h2 className={`mt-4 ${workshopHeading}`}>{t("sustainTitle")}</h2>
              <p className="mt-6 max-w-3xl text-xl leading-relaxed text-primary-800 sm:text-2xl">
                {t("sustainLead")}
              </p>
              <div className="mt-8 grid gap-6 border-t border-bamboo-300 pt-8 md:grid-cols-2 md:gap-12">
                <p className={workshopBody}>{t("sustainP1")}</p>
                <p className={workshopBody}>{t("sustainP2")}</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <WorkshopClosing title={t("closingTitle")} decor="blueprint">
        <p>{t("closingP1")}</p>
        <p>{t("closingP2")}</p>
        <p className="pt-3 text-2xl leading-snug sm:text-3xl">{t("closingP3")}</p>
      </WorkshopClosing>
    </div>
  );
}
