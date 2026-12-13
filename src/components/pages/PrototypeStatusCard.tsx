import { CaneSection, NodeDot } from "@/components/decor/BikeDecor";
import { Container } from "@/components/ui/Container";
import { WorkshopLabel } from "@/components/workshop/WorkshopParts";
import { type Locale } from "@/i18n";

interface PrototypeStatusCardProps {
  locale: Locale;
}

// Wording unchanged from the original card.
const COPY = {
  title: {
    es: "Prototipo en Desarrollo",
    en: "Prototype in Development",
    ca: "Prototip en Desenvolupament",
  },
  lead: {
    es: "Este modelo representa nuestra exploración de nuevas formas de movilidad sostenible. Estamos validando la resistencia estructural, la geometría y el comportamiento del cuadro de bambú bajo condiciones reales de uso.",
    en: "This model represents our exploration of new forms of sustainable mobility. We are validating structural strength, geometry and behaviour of the bamboo frame under real-world conditions.",
    ca: "Aquest model representa la nostra exploració de noves formes de mobilitat sostenible. Estem validant la resistència estructural, la geometria i el comportament del quadre de bambú en condicions reals d'ús.",
  },
  note: {
    es: "Publicaremos las especificaciones completas y la disponibilidad en cuanto completemos esta fase de desarrollo.",
    en: "We will publish full specifications and availability once we complete this development phase.",
    ca: "Publicarem les especificacions completes i la disponibilitat quan completem aquesta fase de desenvolupament.",
  },
  handcrafted: {
    es: "Diseño artesanal",
    en: "Handcrafted design",
    ca: "Disseny artesanal",
  },
  testing: {
    es: "En fase de pruebas",
    en: "In testing phase",
    ca: "En fase de proves",
  },
  bamboo: {
    es: "Bambú sostenible",
    en: "Sustainable bamboo",
    ca: "Bambú sostenible",
  },
} satisfies Record<string, Record<Locale, string>>;

/** The note every prototype page carries: drawn on workshop grid paper. */
export function PrototypeStatusCard({ locale }: PrototypeStatusCardProps) {
  return (
    <section className="blueprint-grid relative overflow-hidden bg-bamboo-50 py-16 lg:py-28">
      <CaneSection className="pointer-events-none absolute -bottom-28 -left-28 h-64 w-64 text-bamboo-200 lg:-bottom-40 lg:-left-40 lg:h-96 lg:w-96" />
      <Container maxWidth="2xl" className="relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="tour-reveal lg:col-span-5">
            <div aria-hidden="true" className="measure-rule mb-8 w-40" />
            <h2 className="text-balance text-4xl leading-[1.08] text-primary-900 sm:text-5xl">
              {COPY.title[locale]}
            </h2>
          </div>

          <div className="tour-reveal lg:col-span-7">
            <p className="text-xl leading-relaxed text-gray-900 sm:text-2xl">
              {COPY.lead[locale]}
            </p>
            <p className="mt-6 text-lg leading-relaxed text-gray-800">{COPY.note[locale]}</p>

            <ul className="mt-10 grid gap-x-8 border-t border-bamboo-300 sm:grid-cols-3">
              {[COPY.handcrafted, COPY.testing, COPY.bamboo].map((item) => (
                <li
                  key={item.en}
                  className="flex items-center gap-3 border-b border-bamboo-300 py-4 text-base text-primary-900 sm:border-b-0"
                >
                  <NodeDot />
                  {item[locale]}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
