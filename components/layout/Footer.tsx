"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { type Locale } from "@/i18n";
import { getFullPath } from "@/lib/routes";
import { NodeRule, WheelRings } from "@/components/decor/BikeDecor";
import { BambooStalks } from "@/components/tours/TourOrnaments";

const linkClass =
  "group/link inline-flex min-h-9 items-center text-base text-white/85 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
const ruleColor = { "--rule-color": "var(--color-primary-600)" } as CSSProperties;

export function Footer() {
  const params = useParams();
  const locale = params.lang as Locale;

  const text = (translations: Record<Locale, string>) => translations[locale] ?? translations.en;

  const link = (route: Parameters<typeof getFullPath>[0], label: string) => (
    <Link href={getFullPath(route, locale)} className={linkClass}>
      <span
        aria-hidden="true"
        className="mr-0 h-px w-0 bg-bamboo-300 transition-all duration-300 group-hover/link:mr-3 group-hover/link:w-5"
      />
      {label}
    </Link>
  );

  return (
    <footer className="relative isolate overflow-hidden bg-primary-900">
      <WheelRings className="pointer-events-none absolute -bottom-56 -left-56 -z-10 h-[28rem] w-[28rem] text-primary-800 lg:-bottom-72 lg:-left-64 lg:h-[38rem] lg:w-[38rem]" />
      <BambooStalks className="pointer-events-none absolute -bottom-6 right-4 -z-10 h-72 text-primary-800 lg:right-16 lg:h-[26rem]" />

      <div className="mx-auto w-full max-w-[1600px] px-4 pb-12 pt-16 sm:px-6 lg:px-8 lg:pb-16 lg:pt-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-20">
          <p className="tour-reveal max-w-3xl text-2xl leading-snug text-white sm:text-3xl lg:col-span-7 lg:text-4xl lg:leading-[1.25]">
            {text({
              es: "Construye tu propia bicicleta de bambú. Talleres en Barcelona, kits DIY enviados a todo el mundo. Sostenible, único e inconfundiblemente tuyo.",
              en: "Build your own bamboo bicycle. Workshops in Barcelona, DIY kits shipped worldwide. Sustainable, unique, and unmistakably yours.",
              ca: "Construeix la teva pròpia bicicleta de bambú. Tallers a Barcelona, kits DIY enviats arreu del món. Sostenible, únic i inconfusiblement teu.",
            })}
          </p>

          <div className="tour-reveal lg:col-span-5 lg:justify-self-end">
            <a
              href="mailto:flo@bamboobiketour.com"
              className="inline-block border-b border-primary-500 pb-1 text-2xl text-white transition-colors hover:border-white sm:text-3xl"
            >
              flo@bamboobiketour.com
            </a>
            <div className="mt-5 flex items-center gap-3">
              <svg
                className="size-5 text-bamboo-300"
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-lg text-white">Barcelona, Spain</span>
            </div>
            <ul className="mt-8 flex gap-3">
              <li>
                <a
                  href="https://www.instagram.com/etikabikes/?hl=en"
                  rel="noreferrer"
                  target="_blank"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-primary-600 text-white transition-colors hover:border-white hover:bg-primary-800"
                >
                  <span className="sr-only">Instagram</span>
                  <svg className="size-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/profile.php?id=61550244862047"
                  rel="noreferrer"
                  target="_blank"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-primary-600 text-white transition-colors hover:border-white hover:bg-primary-800"
                >
                  <span className="sr-only">Facebook</span>
                  <svg className="size-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fillRule="evenodd"
                      d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.90 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.890h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                      clipRule="evenodd"
                    />
                  </svg>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div style={ruleColor}>
          <NodeRule className="mt-14 lg:mt-24" />
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-12 lg:mt-16 lg:grid-cols-4 lg:gap-x-12">
          <div>
            <h3 className="text-xs uppercase tracking-[0.24em] text-white">
              {text({ es: "CREACIONES", en: "OUR CREATIONS", ca: "CREACIONS" })}
            </h3>
            <ul className="mt-5 space-y-1">
              <li>{link("bicycles", text({ es: "Bicicletas", en: "Bicycles", ca: "Bicicletes" }))}</li>
              <li>{link("frames", text({ es: "Cuadros", en: "Frames", ca: "Quadres" }))}</li>
              <li>{link("selfBuildKits", text({ es: "Kits de Autoconstrucción", en: "Self-build Kits", ca: "Kits d'Autoconstrucció" }))}</li>
              <li>{link("accessories", text({ es: "Accesorios", en: "Accessories", ca: "Accessoris" }))}</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xs uppercase tracking-[0.24em] text-white">
              {text({ es: "TALLER", en: "WORKSHOP", ca: "TALLER" })}
            </h3>
            <ul className="mt-5 space-y-1">
              <li>{link("selfBuildWorkshop", text({ es: "Taller de Autoconstrucción", en: "Self-build Workshop", ca: "Taller d'Autoconstrucció" }))}</li>
              <li>{link("customBikes", text({ es: "Bicicletas a Medida", en: "Bespoke Bikes", ca: "Bicicletes a Mida" }))}</li>
              <li>{link("carbonRepair", text({ es: "Reparación de Carbono", en: "Carbon Repair", ca: "Reparació de Carboni" }))}</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xs uppercase tracking-[0.24em] text-white">
              {text({ es: "NOSOTROS", en: "ABOUT", ca: "NOSALTRES" })}
            </h3>
            <ul className="mt-5 space-y-1">
              <li>{link("bambooBikeTours", "Tours")}</li>
              <li>{link("ourStory", text({ es: "Nuestra Historia", en: "Our Story", ca: "La Nostra Història" }))}</li>
              <li>{link("philosophy", text({ es: "Filosofía y Valores", en: "Philosophy & Values", ca: "Filosofia i Valors" }))}</li>
              <li>{link("bambooMaterials", text({ es: "Bambú y Materiales", en: "Bamboo and Materials", ca: "Bambú i Materials" }))}</li>
              <li>{link("faq", "FAQ")}</li>
            </ul>
          </div>
          <div className="border-t border-primary-700 pt-6 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <ul className="space-y-1">
              <li>{link("collaborations", text({ es: "Colaboraciones", en: "Collaborations", ca: "Col·laboracions" }))}</li>
              <li>{link("blog", "Blog")}</li>
              <li>{link("contact", text({ es: "Contacto", en: "Contact", ca: "Contacte" }))}</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 lg:mt-24">
          <Link
            href={getFullPath("home", locale)}
            className="inline-block transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <Image
              src="/logos/etika-white.png"
              alt="Etika Bikes"
              width={1133}
              height={337}
              className="h-16 w-auto object-contain sm:h-24 lg:h-32"
            />
          </Link>
        </div>
      </div>
    </footer>
  );
}
