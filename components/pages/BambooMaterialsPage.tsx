import type { CSSProperties } from "react";
import { CaneSection, FrameLines, NodeRule, WheelRings } from "@/components/decor/BikeDecor";
import { Container } from "@/components/ui/Container";
import { IconRing } from "@/components/workshop/WorkshopParts";
import { type Locale } from "@/i18n";
import { bambooMaterialsCopy as copy } from "@/lib/pages/bamboo-materials";

type CopyKey = keyof typeof copy;

const ICONS = {
  strength: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.031 9-11.622 0-1.042-.133-2.052-.382-3.016z",
  light: "M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11",
  comfort: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z",
  impact: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  growth: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
  energy: "M13 10V3L4 14h7v7l9-11h-7z",
  unique: "M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z",
};

const EARTH: { n: string; title: CopyKey; text: CopyKey; icon: string; offset: string }[] = [
  { n: "04", title: "impactTitle", text: "impactText", icon: ICONS.impact, offset: "" },
  { n: "05", title: "growthTitle", text: "growthText", icon: ICONS.growth, offset: "lg:mt-20" },
  { n: "06", title: "energyTitle", text: "energyText", icon: ICONS.energy, offset: "lg:mt-40" },
];

const greenRule = { "--rule-color": "var(--color-primary-600)" } as CSSProperties;
const heading = "text-balance text-3xl leading-[1.1] text-primary-800 sm:text-4xl lg:text-5xl";
const numeral = "tour-numeral font-poiret block text-6xl lg:text-7xl";

export function BambooMaterialsPage({ locale }: { locale: Locale }) {
  const t = (key: CopyKey) => copy[key][locale];

  return (
    <div className="overflow-x-clip bg-white">
      {/* Opening: the title beside a drawn study of bamboo nodes and fibres */}
      <section className="relative isolate overflow-hidden bg-bamboo-50">
        <CaneSection className="pointer-events-none absolute -left-36 -top-44 -z-10 hidden h-80 w-80 text-bamboo-200 sm:block lg:-left-40 lg:-top-52 lg:h-[26rem] lg:w-[26rem]" />
        <Container maxWidth="2xl">
          <div className="grid gap-12 pb-20 pt-14 sm:pt-20 lg:grid-cols-12 lg:items-center lg:gap-16 lg:pb-28 lg:pt-20">
            <div className="lg:col-span-6">
              <NodeRule className="rise-in w-40" />
              <h1
                className="rise-in mt-8 text-balance text-5xl leading-[1.04] text-primary-800 sm:text-6xl xl:text-7xl"
                style={{ "--rise-delay": "90ms" } as CSSProperties}
              >
                {t("heroTitle")}
              </h1>
              <p
                className="rise-in mt-8 max-w-xl text-2xl leading-snug text-bamboo-700 sm:text-3xl"
                style={{ "--rise-delay": "180ms" } as CSSProperties}
              >
                {t("heroLead")}
              </p>
            </div>

            <div
              className="rise-in relative mx-auto w-full max-w-sm sm:max-w-md lg:col-span-6 lg:mr-0 lg:max-w-xl"
              style={{ "--rise-delay": "240ms" } as CSSProperties}
            >
              <div
                aria-hidden="true"
                className="bamboo-cane absolute -left-6 bottom-24 top-1/3 hidden sm:block lg:-left-10"
              />
              <div aria-hidden="true" className="relative aspect-[4/5] overflow-hidden rounded-t-full border border-bamboo-300 bg-bamboo-100">
                <CaneSection className="absolute left-1/2 top-[12%] w-3/5 -translate-x-1/2 text-primary-700" />
                <div className="absolute bottom-[12%] left-[20%] top-[48%] bamboo-cane" style={greenRule} />
                <div className="absolute bottom-[8%] left-1/2 top-[42%] bamboo-cane" style={greenRule} />
                <div className="absolute bottom-[16%] right-[20%] top-[52%] bamboo-cane" style={greenRule} />
                <NodeRule className="absolute bottom-[7%] left-[12%] w-3/4" />
              </div>
              <CaneSection className="absolute -bottom-10 -left-4 h-28 w-28 rounded-full bg-bamboo-50 text-primary-700 sm:-left-12 sm:h-36 sm:w-36" />
            </div>
          </div>
        </Container>
      </section>

      {/* The material itself: strength set large, lightness offset beside it */}
      <section className="relative bg-white py-20 lg:py-32">
        <Container maxWidth="2xl">
          <div className="grid gap-16 lg:grid-cols-12 lg:gap-16">
            <article className="tour-reveal lg:col-span-7">
              <div className="flex items-end gap-6">
                <span aria-hidden="true" className={numeral}>
                  01
                </span>
                <IconRing>
                  <path d={ICONS.strength} />
                </IconRing>
              </div>
              <h2 className="mt-8 text-balance text-4xl leading-[1.06] text-primary-800 sm:text-5xl lg:text-6xl">
                {t("strengthTitle")}
              </h2>
              <div className="mt-8 flex gap-6 lg:gap-10">
                <div aria-hidden="true" className="bamboo-cane shrink-0" style={greenRule} />
                <p className="max-w-2xl text-xl leading-relaxed text-gray-800">
                  {t("strengthText")}
                </p>
              </div>
            </article>

            <article className="tour-reveal relative lg:col-span-5 lg:mt-56">
              <div className="relative isolate overflow-hidden rounded-[2.5rem] rounded-tl-none bg-bamboo-50 p-8 sm:p-12">
                <CaneSection className="pointer-events-none absolute -bottom-16 -right-16 -z-10 h-56 w-56 text-bamboo-200" />
                <div className="flex items-end gap-6">
                  <span aria-hidden="true" className={numeral}>
                    02
                  </span>
                  <IconRing>
                    <path d={ICONS.light} />
                  </IconRing>
                </div>
                <h2 className={`mt-8 ${heading}`}>{t("lightTitle")}</h2>
                <p className="mt-6 text-lg leading-relaxed text-gray-800">{t("lightText")}</p>
              </div>
            </article>
          </div>
        </Container>
      </section>

      {/* The ride: a green band with the frame drawn in line */}
      <section className="relative isolate overflow-hidden bg-primary-800 py-20 lg:py-28">
        <WheelRings className="wheel-spin pointer-events-none absolute -right-44 -top-52 -z-10 h-[30rem] w-[30rem] text-primary-700 lg:h-[38rem] lg:w-[38rem]" />
        <Container maxWidth="2xl">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-20">
            <div className="lg:col-span-5">
              <FrameLines className="w-56 text-primary-300 sm:w-72 lg:w-full lg:max-w-lg" />
            </div>
            <article className="tour-reveal lg:col-span-7">
              <div className="flex items-end gap-6">
                <span aria-hidden="true" className={`${numeral} text-primary-300`}>
                  03
                </span>
                <IconRing className="border-white text-white">
                  <path d={ICONS.comfort} />
                </IconRing>
              </div>
              <h2 className="mt-8 text-balance text-4xl leading-[1.06] text-white sm:text-5xl lg:text-6xl">
                {t("comfortTitle")}
              </h2>
              <p className="mt-8 max-w-2xl text-xl leading-relaxed text-white">
                {t("comfortText")}
              </p>
            </article>
          </div>
        </Container>
      </section>

      {/* The planet: three canes of different heights */}
      <section className="relative isolate overflow-hidden bg-bamboo-50 py-20 lg:py-32">
        <Container maxWidth="2xl">
          <div className="grid gap-14 lg:grid-cols-3 lg:gap-14">
            {EARTH.map((item) => (
              <article
                key={item.n}
                className={`tour-reveal relative border-l-2 border-bamboo-300 pl-8 lg:border-l-0 lg:pl-0 ${item.offset}`}
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[7px] top-0 h-3 w-3 rounded-full border-2 border-primary-600 bg-bamboo-50 lg:hidden"
                />
                <NodeRule className="mb-10 hidden lg:block" />
                <div className="flex items-end gap-6">
                  <span aria-hidden="true" className={numeral}>
                    {item.n}
                  </span>
                  <IconRing>
                    <path d={item.icon} />
                  </IconRing>
                </div>
                <h2 className={`mt-8 ${heading}`}>{t(item.title)}</h2>
                <p className="mt-6 text-lg leading-relaxed text-gray-800">{t(item.text)}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* One of a kind: bicycle construction linework beside the original words */}
      <section className="relative bg-white py-20 lg:py-32">
        <Container maxWidth="2xl">
          <div className="grid lg:grid-cols-12 lg:items-center">
            <div className="tour-reveal lg:col-span-8 lg:col-start-1 lg:row-start-1">
              <div aria-hidden="true" className="relative flex aspect-[4/3] items-center overflow-hidden rounded-[2.5rem] rounded-br-[8rem] bg-bamboo-50 px-8 sm:aspect-[5/3] sm:px-12 lg:rounded-br-[14rem] lg:pr-28">
                <FrameLines className="relative w-full text-primary-700" />
                <NodeRule className="absolute bottom-[16%] left-[10%] w-2/3" />
              </div>
            </div>
            <article className="tour-reveal relative z-10 mx-4 -mt-16 rounded-[2rem] bg-bamboo-100 p-8 sm:mx-10 sm:p-12 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:mx-0 lg:mt-0">
              <IconRing>
                <path d={ICONS.unique} />
              </IconRing>
              <h2 className={`mt-8 ${heading}`}>{t("uniqueTitle")}</h2>
              <p className="mt-6 text-xl leading-relaxed text-gray-800">{t("uniqueText")}</p>
            </article>
          </div>
        </Container>
      </section>
    </div>
  );
}
