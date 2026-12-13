import Link from "@/compat/link";
import { Container } from "@/components/ui/Container";
import { type Locale } from "@/i18n";
import { getFullPath } from "@/lib/routes";

const TRIPADVISOR_URL =
  "https://www.tripadvisor.fr/Attraction_Review-g187497-d8004337-Reviews-Bamboo_Bike_Tours-Barcelona_Catalonia.html";

type SharedCtaCopy = {
  badge: string;
  title: string;
  body: string;
  contactCta: string;
  secondaryCta: string;
  tripAdvisorEyebrow: string;
  ratingValue: string;
  reviewCountLabel: string;
  tripAdvisorTitle: string;
  tripAdvisorBody: string;
  tripAdvisorCta: string;
};

const copy: Record<Locale, SharedCtaCopy> = {
  en: {
    badge: "Available all year round!",
    title: "Have a question or planning a custom ride?",
    body: "If you would like more information about our routes, private groups, e-bike options, or family discounts, please do not hesitate to contact us.",
    contactCta: "Contact us",
    secondaryCta: "Build your own bamboo bike",
    tripAdvisorEyebrow: "TripAdvisor · Barcelona",
    ratingValue: "5.0",
    reviewCountLabel: "Based on 344 reviews",
    tripAdvisorTitle: "Top-rated bamboo bike experience",
    tripAdvisorBody:
      "See why hundreds of travelers recommend exploring Barcelona on our handmade bamboo bicycles.",
    tripAdvisorCta: "Explore all 344 reviews",
  },
  es: {
    badge: "¡Disponible todo el año!",
    title: "¿Tienes dudas o planeas una ruta a medida?",
    body: "Si deseas más información sobre nuestras rutas, grupos privados, opciones de e-bike o descuentos familiares, no dudes en ponerte en contacto con nosotros.",
    contactCta: "Contáctanos",
    secondaryCta: "Construye tu bici de bambú",
    tripAdvisorEyebrow: "TripAdvisor · Barcelona",
    ratingValue: "5,0",
    reviewCountLabel: "Basado en 344 opiniones",
    tripAdvisorTitle: "Experiencia mejor valorada en bici de bambú",
    tripAdvisorBody:
      "Descubre por qué cientos de viajeros recomiendan recorrer Barcelona en nuestras bicicletas de bambú hechas a mano.",
    tripAdvisorCta: "Ver las 344 opiniones",
  },
  ca: {
    badge: "Disponible tot l'any!",
    title: "Tens dubtes o planeges una ruta a mida?",
    body: "Si vols més informació sobre les nostres rutes, grups privats, opcions d'e-bike o descomptes familiars, no dubtis a posar-te en contacte amb nosaltres.",
    contactCta: "Contacta'ns",
    secondaryCta: "Construeix la teva bici de bambú",
    tripAdvisorEyebrow: "TripAdvisor · Barcelona",
    ratingValue: "5,0",
    reviewCountLabel: "Basat en 344 opinions",
    tripAdvisorTitle: "Experiència més ben valorada en bici de bambú",
    tripAdvisorBody:
      "Descobreix per què centenars de viatgers recomanen recórrer Barcelona amb les nostres bicicletes de bambú fetes a mà.",
    tripAdvisorCta: "Veure les 344 opinions",
  },
};

export function ToursSharedCta({ locale }: { locale: Locale }) {
  const t = copy[locale] ?? copy.en;
  const contactHref = getFullPath("contact", locale);
  const workshopHref = getFullPath("selfBuildWorkshop", locale);

  return (
    <section className="bg-white py-16 lg:py-24">
      <Container maxWidth="2xl">
        <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-gray-200 shadow-lg lg:grid-cols-12">
          {/* Left Panel: Availability & Contact CTA */}
          <div className="flex flex-col justify-between bg-[#2f521e] p-8 text-white sm:p-10 lg:col-span-7 lg:p-12">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#9be074]"
                />
                {t.badge}
              </span>

              <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
                {t.title}
              </h2>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-gray-100 sm:text-lg">
                {t.body}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={contactHref}
                className="inline-flex items-center gap-2.5 rounded-xl bg-white px-7 py-3.5 text-base font-semibold text-[#2f521e] transition-all hover:bg-[#eef5e9] hover:shadow-md"
              >
                <span>{t.contactCta}</span>
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                    clipRule="evenodd"
                  />
                </svg>
              </Link>

              <Link
                href={workshopHref}
                className="inline-flex items-center rounded-xl border border-white/35 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
              >
                {t.secondaryCta}
              </Link>
            </div>
          </div>

          {/* Right Panel: TripAdvisor 5.0 / 344 Reviews Showcase */}
          <div className="flex flex-col justify-between bg-[#f6f3ec] p-8 sm:p-10 lg:col-span-5 lg:p-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#5a4e3c]">
                {t.tripAdvisorEyebrow}
              </p>

              {/* Prominent 5.0 Score + 5 Bubbles + 344 Reviews Block */}
              <div className="mt-4 flex items-center gap-4 rounded-2xl border border-[#e3dac8] bg-white p-4 shadow-xs">
                <div className="flex items-baseline gap-1 border-r border-gray-200 pr-4">
                  <span className="text-4xl font-bold tracking-tight text-gray-900">
                    {t.ratingValue}
                  </span>
                  <span className="text-sm font-semibold text-gray-500">
                    /5
                  </span>
                </div>

                <div>
                  <div
                    className="flex items-center gap-1"
                    aria-label="5 out of 5 stars on TripAdvisor"
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span
                        key={i}
                        className="h-3.5 w-3.5 rounded-full bg-[#00AA6C]"
                      />
                    ))}
                  </div>
                  <p className="mt-1.5 text-xs font-bold text-gray-800">
                    {t.reviewCountLabel}
                  </p>
                </div>
              </div>

              <h3 className="mt-6 text-2xl font-bold leading-snug text-gray-900">
                {t.tripAdvisorTitle}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-gray-700 sm:text-base">
                {t.tripAdvisorBody}
              </p>
            </div>

            {/* Signature TripAdvisor Interactive Action Bar */}
            <div className="mt-8">
              <a
                href={TRIPADVISOR_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-full items-center justify-between gap-4 rounded-2xl bg-[#002B11] p-2.5 pr-5 text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#003d18] hover:shadow-md"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#34E0A1] text-[#002B11] transition-transform duration-200 group-hover:scale-105">
                    <svg
                      className="h-6 w-6"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M12 5.2c-2.8 0-5.4.7-7.6 1.8L2 5.5l1.6 3.1C2.6 9.8 2 11.3 2 13a5.5 5.5 0 0010 3.2A5.5 5.5 0 0022 13c0-1.7-.6-3.2-1.6-4.4L22 5.5l-2.4 1.5C17.4 5.9 14.8 5.2 12 5.2zm-4.5 4.3a3.5 3.5 0 110 7 3.5 3.5 0 010-7zm9 0a3.5 3.5 0 110 7 3.5 3.5 0 010-7zm-9 1.8a1.7 1.7 0 100 3.4 1.7 1.7 0 000-3.4zm9 0a1.7 1.7 0 100 3.4 1.7 1.7 0 000-3.4z" />
                    </svg>
                  </span>
                  <div className="text-left">
                    <span className="block text-sm font-bold text-white">
                      {t.tripAdvisorCta}
                    </span>
                    <span className="block text-xs font-medium text-[#34E0A1]">
                      TripAdvisor · Bamboo Bike Tours
                    </span>
                  </div>
                </div>

                <svg
                  className="h-5 w-5 shrink-0 text-[#34E0A1] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
