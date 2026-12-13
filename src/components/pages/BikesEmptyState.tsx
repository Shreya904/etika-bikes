import Link from "@/compat/link";
import { Container } from "@/components/ui/Container";
import { type Locale } from "@/i18n";
import { getFullPath } from "@/lib/routes";

/** Shown in place of the catalogue when the CMS returns no bicycles. */
export function BikesEmptyState({ locale }: { locale: Locale }) {
  const text = {
    es: {
      eyebrow: "En preparación",
      heading: "Estamos cargando nuestras bicicletas",
      body: "Pronto encontrarás aquí nuestras creaciones de bambú. Mientras tanto, puedes explorar el resto del sitio o ponerte en contacto con nosotros.",
      cta: "Contáctanos",
    },
    en: {
      eyebrow: "Coming soon",
      heading: "We're loading our bicycles",
      body: "Our bamboo creations will appear here soon. In the meantime, feel free to explore the rest of the site or get in touch.",
      cta: "Contact us",
    },
    ca: {
      eyebrow: "En preparació",
      heading: "Estem carregant les nostres bicicletes",
      body: "Ben aviat trobaràs aquí les nostres creacions de bambú. Mentrestant, explora la resta del lloc o posa't en contacte amb nosaltres.",
      cta: "Contacta'ns",
    },
  }[locale];

  return (
    <section className="bg-bamboo-50/40 py-32">
      <Container maxWidth="md">
        <div className="mx-auto max-w-lg text-center">
          <span className="inline-block rounded-full border border-bamboo-300 bg-bamboo-100 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-bamboo-700">
            {text.eyebrow}
          </span>

          {/* Bamboo bicycle illustration */}
          <div className="mx-auto mt-10 w-full max-w-xs">
            <svg
              viewBox="0 0 320 220"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full"
              aria-hidden="true"
            >
              {/* Ground */}
              <line
                x1="20"
                y1="195"
                x2="300"
                y2="195"
                stroke="#d4c5a9"
                strokeWidth="2"
                strokeLinecap="round"
              />
              {/* Rear wheel */}
              <circle
                cx="95"
                cy="168"
                r="40"
                stroke="#153d24"
                strokeWidth="5"
              />
              <circle cx="95" cy="168" r="8" fill="#153d24" />
              {/* Front wheel */}
              <circle
                cx="225"
                cy="168"
                r="40"
                stroke="#153d24"
                strokeWidth="5"
              />
              <circle cx="225" cy="168" r="8" fill="#153d24" />
              {/* Frame bamboo tubes */}
              <line
                x1="135"
                y1="158"
                x2="195"
                y2="103"
                stroke="#6b8c42"
                strokeWidth="10"
                strokeLinecap="round"
              />
              <line
                x1="135"
                y1="158"
                x2="148"
                y2="98"
                stroke="#7a9e4e"
                strokeWidth="10"
                strokeLinecap="round"
              />
              <line
                x1="150"
                y1="98"
                x2="195"
                y2="103"
                stroke="#6b8c42"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <line
                x1="135"
                y1="158"
                x2="95"
                y2="166"
                stroke="#7a9e4e"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <line
                x1="148"
                y1="98"
                x2="95"
                y2="166"
                stroke="#6b8c42"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <line
                x1="195"
                y1="103"
                x2="225"
                y2="166"
                stroke="#7a9e4e"
                strokeWidth="8"
                strokeLinecap="round"
              />
              {/* Handlebar */}
              <line
                x1="197"
                y1="103"
                x2="197"
                y2="83"
                stroke="#153d24"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <line
                x1="180"
                y1="83"
                x2="214"
                y2="83"
                stroke="#153d24"
                strokeWidth="5"
                strokeLinecap="round"
              />
              {/* Saddle */}
              <line
                x1="148"
                y1="98"
                x2="148"
                y2="78"
                stroke="#153d24"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M136 78 Q148 72 160 78"
                stroke="#153d24"
                strokeWidth="5"
                strokeLinecap="round"
              />
              {/* Bamboo nodes */}
              <ellipse
                cx="162"
                cy="130"
                rx="6"
                ry="3"
                stroke="#5a7a36"
                strokeWidth="2"
              />
              <ellipse
                cx="178"
                cy="115"
                rx="6"
                ry="3"
                stroke="#5a7a36"
                strokeWidth="2"
              />
              <ellipse
                cx="141"
                cy="127"
                rx="5"
                ry="2.5"
                stroke="#5a7a36"
                strokeWidth="2"
              />
              {/* Spokes rear */}
              <line
                x1="95"
                y1="128"
                x2="95"
                y2="208"
                stroke="#153d24"
                strokeWidth="1.5"
                opacity="0.3"
              />
              <line
                x1="55"
                y1="168"
                x2="135"
                y2="168"
                stroke="#153d24"
                strokeWidth="1.5"
                opacity="0.3"
              />
              <line
                x1="67"
                y1="140"
                x2="123"
                y2="196"
                stroke="#153d24"
                strokeWidth="1.5"
                opacity="0.3"
              />
              <line
                x1="67"
                y1="196"
                x2="123"
                y2="140"
                stroke="#153d24"
                strokeWidth="1.5"
                opacity="0.3"
              />
              {/* Spokes front */}
              <line
                x1="225"
                y1="128"
                x2="225"
                y2="208"
                stroke="#153d24"
                strokeWidth="1.5"
                opacity="0.3"
              />
              <line
                x1="185"
                y1="168"
                x2="265"
                y2="168"
                stroke="#153d24"
                strokeWidth="1.5"
                opacity="0.3"
              />
              <line
                x1="197"
                y1="140"
                x2="253"
                y2="196"
                stroke="#153d24"
                strokeWidth="1.5"
                opacity="0.3"
              />
              <line
                x1="197"
                y1="196"
                x2="253"
                y2="140"
                stroke="#153d24"
                strokeWidth="1.5"
                opacity="0.3"
              />
              {/* Bamboo leaf decorations */}
              <path
                d="M55 38 Q70 18 85 33 Q75 53 55 38Z"
                fill="#6b8c42"
                opacity="0.6"
              />
              <path
                d="M50 43 Q35 23 65 28 Q60 48 50 43Z"
                fill="#7a9e4e"
                opacity="0.5"
              />
              <path
                d="M248 33 Q263 13 278 28 Q268 48 248 33Z"
                fill="#6b8c42"
                opacity="0.6"
              />
              <path
                d="M243 38 Q228 18 258 23 Q253 43 243 38Z"
                fill="#7a9e4e"
                opacity="0.5"
              />
            </svg>
          </div>

          <h2 className="mt-8 text-2xl font-bold text-primary-900">
            {text.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-gray-500">
            {text.body}
          </p>
          <Link
            href={getFullPath("contact", locale)}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary-700 px-8 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-primary-800"
          >
            {text.cta}
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>
        </div>
      </Container>
    </section>
  );
}
