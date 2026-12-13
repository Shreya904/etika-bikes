import { asset } from "@/lib/site-assets";
import { Container } from "@/components/ui/Container";
import { HeroCarousel } from "@/components/sections/HeroCarousel";
import Link from "@/compat/link";
import Image from "@/compat/image";
import { type Locale } from "@/i18n";
import { getFullPath } from "@/lib/routes";
import { BambooToursShowcase } from "@/components/sections/BambooToursShowcase";
import { FrameLines, NodeDot, NodeRule, WheelRings } from "@/components/decor/BikeDecor";
import { ArrowIcon } from "@/components/tours/TourOrnaments";

type LocalizedCopy = {
  philosophy: {
    title: string;
    body1: string;
    body2: string;
    bullets: { label: string; text: string }[];
    imageAlt: string;
  };
  bamboo: {
    title: string;
    subtitle: string;
    items: { title: string; text: string }[];
    imageAlt: string;
  };
  craftsmanship: {
    title: string;
    body1: string;
    body2: string;
    imageAlt: string;
    stats: string[];
  };
  video: {
    title: string;
    subtitle: string;
    iframeTitle: string;
  };
  cta: {
    title: string;
    subtitle: string;
    workshop: string;
    custom: string;
    questionsPrefix: string;
    contact: string;
  };
};

const copy: Record<Locale, LocalizedCopy> = {
  en: {
    philosophy: {
      title: "Our Philosophy",
      body1:
        "The name Etika Bikes is no coincidence. We chose it because it reflects who we are and how we do things: with values, commitment and ethics.",
      body2:
        "Etika is, above all, a way of life that we apply every day - in how we design, produce and relate to people and to our environment. Every handmade bamboo bicycle we build is born from a deep conviction: another way of creating, consuming and moving is possible.",
      bullets: [
        {
          label: "Sustainability:",
          text: "Eco-friendly bamboo bicycles to care for the planet",
        },
        {
          label: "Innovation:",
          text: "Sustainable design with advanced technology",
        },
        {
          label: "Local production:",
          text: "Handmade bamboo bicycles made in Barcelona",
        },
      ],
      imageAlt: "Etika Bikes bamboo e-bike",
    },
    bamboo: {
      title: "Why Bamboo Bicycles?",
      subtitle: "Naturally strong. Incredibly sustainable.",
      items: [
        {
          title: "Strength comparable to steel",
          text: "Bamboo fibers can withstand loads of up to 40 kN/cm2, exceeding even steel. Our frames have been subjected to certified structural fatigue tests.",
        },
        {
          title: "Natural comfort",
          text: "Bamboo naturally absorbs vibrations from the ground, making irregularities less noticeable for smoother rides and greater comfort.",
        },
        {
          title: "Positive environmental impact",
          text: "Unlike steel or aluminum, bamboo grows without polluting extractive processes and can capture up to 35% more CO2 than other crops.",
        },
      ],
      imageAlt: "Sustainable bamboo forest and natural materials",
    },
    craftsmanship: {
      title: "Handmade in Barcelona",
      body1:
        "We manufacture our bicycles by hand in Barcelona, using bamboo grown in Catalonia and supporting a proximity-based economy rooted in the local territory and its people.",
      body2:
        "We combine traditional craftsmanship with advanced technologies such as 3D printing and parametric design to ensure precision, performance and durability in every bicycle.",
      imageAlt: "Barcelona workshop and local craftsmanship",
      stats: [
        "Energy savings vs. industrial materials",
        "Handcrafted in Barcelona",
        "More CO2 capture than other crops",
        "Each bicycle is unique",
      ],
    },
    video: {
      title: "Experience the Craft",
      subtitle:
        "Watch our artisans build handmade bamboo bicycles in Barcelona",
      iframeTitle: "Etika Bikes - Bamboo Bicycle Craftsmanship",
    },
    cta: {
      title: "Ready to Build Your Own?",
      subtitle:
        "Join our bamboo bicycle self-build workshop in Barcelona and create your own sustainable, handmade bicycle. No experience required.",
      workshop: "Join Our Workshop",
      custom: "Custom Made Bicycles",
      questionsPrefix: "Have questions?",
      contact: "Get in touch",
    },
  },
  es: {
    philosophy: {
      title: "Nuestra Filosofia",
      body1:
        "El nombre Etika Bikes no es casualidad. Lo elegimos porque refleja quienes somos y como hacemos las cosas: con valores, compromiso y etica.",
      body2:
        "Etika es, ante todo, una forma de vida que aplicamos cada dia: en como disenamos, producimos y nos relacionamos con las personas y con nuestro entorno. Cada bicicleta de bambu hecha a mano nace de una conviccion profunda: otra forma de crear, consumir y moverse es posible.",
      bullets: [
        {
          label: "Sostenibilidad:",
          text: "Bicicletas de bambu ecologicas para cuidar el planeta",
        },
        {
          label: "Innovacion:",
          text: "Diseno sostenible con tecnologia avanzada",
        },
        {
          label: "Produccion local:",
          text: "Bicicletas de bambu hechas a mano en Barcelona",
        },
      ],
      imageAlt: "E-bike de bambu de Etika Bikes",
    },
    bamboo: {
      title: "Por que bicicletas de bambu?",
      subtitle: "Naturalmente fuertes. Increiblemente sostenibles.",
      items: [
        {
          title: "Resistencia comparable al acero",
          text: "Las fibras de bambu pueden soportar cargas de hasta 40 kN/cm2, superando incluso al acero. Nuestros cuadros han sido sometidos a pruebas certificadas de fatiga estructural.",
        },
        {
          title: "Confort natural",
          text: "El bambu absorbe de forma natural las vibraciones del terreno, haciendo las irregularidades menos perceptibles para una conduccion mas suave y comoda.",
        },
        {
          title: "Impacto ambiental positivo",
          text: "A diferencia del acero o el aluminio, el bambu crece sin procesos extractivos contaminantes y puede capturar hasta un 35% mas de CO2 que otros cultivos.",
        },
      ],
      imageAlt: "Bosque de bambu sostenible y materiales naturales",
    },
    craftsmanship: {
      title: "Hechas a mano en Barcelona",
      body1:
        "Fabricamos nuestras bicicletas a mano en Barcelona, utilizando bambu cultivado en Cataluna y apoyando una economia de proximidad arraigada al territorio y a su gente.",
      body2:
        "Combinamos la artesania tradicional con tecnologias avanzadas como impresion 3D y diseno parametrico para garantizar precision, rendimiento y durabilidad en cada bicicleta.",
      imageAlt: "Taller de Barcelona y artesania local",
      stats: [
        "Ahorro energetico frente a materiales industriales",
        "Hecho a mano en Barcelona",
        "Mas captura de CO2 que otros cultivos",
        "Cada bicicleta es unica",
      ],
    },
    video: {
      title: "Vive la artesania",
      subtitle:
        "Mira como nuestros artesanos construyen bicicletas de bambu hechas a mano en Barcelona",
      iframeTitle: "Etika Bikes - Artesania de bicicletas de bambu",
    },
    cta: {
      title: "Listo para construir la tuya?",
      subtitle:
        "Unete a nuestro taller de autoconstruccion de bicicletas de bambu en Barcelona y crea tu propia bicicleta sostenible y artesanal. No se requiere experiencia.",
      workshop: "Unete a nuestro taller",
      custom: "Bicicletas a medida",
      questionsPrefix: "Tienes preguntas?",
      contact: "Ponte en contacto",
    },
  },
  ca: {
    philosophy: {
      title: "La nostra filosofia",
      body1:
        "El nom Etika Bikes no es casualitat. El vam triar perque reflecteix qui som i com fem les coses: amb valors, compromis i etica.",
      body2:
        "Etika es, sobretot, una manera de viure que apliquem cada dia: en com dissenyem, produim i ens relacionem amb les persones i amb el nostre entorn. Cada bicicleta de bambu feta a ma neix d'una conviccio profunda: una altra manera de crear, consumir i moure's es possible.",
      bullets: [
        {
          label: "Sostenibilitat:",
          text: "Bicicletes de bambu ecologiques per cuidar el planeta",
        },
        {
          label: "Innovacio:",
          text: "Disseny sostenible amb tecnologia avancada",
        },
        {
          label: "Produccio local:",
          text: "Bicicletes de bambu fetes a ma a Barcelona",
        },
      ],
      imageAlt: "E-bike de bambu d'Etika Bikes",
    },
    bamboo: {
      title: "Per que bicicletes de bambu?",
      subtitle: "Naturalment fortes. Increiblement sostenibles.",
      items: [
        {
          title: "Resistencia comparable a l'acer",
          text: "Les fibres de bambu poden suportar carregues de fins a 40 kN/cm2, superant fins i tot l'acer. Els nostres quadres han estat sotmesos a proves certificades de fatiga estructural.",
        },
        {
          title: "Confort natural",
          text: "El bambu absorbeix de manera natural les vibracions del terreny, fent les irregularitats menys perceptibles per a una conduccio mes suau i comoda.",
        },
        {
          title: "Impacte ambiental positiu",
          text: "A diferencia de l'acer o l'alumini, el bambu creix sense processos extractius contaminants i pot capturar fins a un 35% mes de CO2 que altres cultius.",
        },
      ],
      imageAlt: "Bosc de bambu sostenible i materials naturals",
    },
    craftsmanship: {
      title: "Fetes a ma a Barcelona",
      body1:
        "Fabriquem les nostres bicicletes a ma a Barcelona, utilitzant bambu cultivat a Catalunya i donant suport a una economia de proximitat arrelada al territori i a la seva gent.",
      body2:
        "Combinem l'artesania tradicional amb tecnologies avancades com la impressio 3D i el disseny parametric per garantir precisio, rendiment i durabilitat en cada bicicleta.",
      imageAlt: "Taller de Barcelona i artesania local",
      stats: [
        "Estalvi energetic respecte als materials industrials",
        "Fet a ma a Barcelona",
        "Mes captura de CO2 que altres cultius",
        "Cada bicicleta es unica",
      ],
    },
    video: {
      title: "Viu l'artesania",
      subtitle:
        "Mira com els nostres artesans construeixen bicicletes de bambu fetes a ma a Barcelona",
      iframeTitle: "Etika Bikes - Artesania de bicicletes de bambu",
    },
    cta: {
      title: "Preparat per construir la teva?",
      subtitle:
        "Uneix-te al nostre taller d'autoconstruccio de bicicletes de bambu a Barcelona i crea la teva propia bicicleta sostenible i artesanal. No cal experiencia.",
      workshop: "Uneix-te al nostre taller",
      custom: "Bicicletes a mida",
      questionsPrefix: "Tens preguntes?",
      contact: "Posa't en contacte",
    },
  },
};

const STAT_VALUES = ["90%", "100%", "35%", "Infinity"];

export function HomePage({ locale }: { locale: Locale }) {
  const t = copy[locale] ?? copy.en;

  return (
    <div className="overflow-x-clip bg-white">
      <HeroCarousel />
      <BambooToursShowcase locale={locale} />

      {/* Philosophy: photograph with a wheel behind it, words beside */}
      <section className="relative bg-white py-24 lg:py-36">
        <Container maxWidth="2xl">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center lg:gap-20">
            <div className="tour-reveal lg:order-2 lg:col-span-5">
              <h2 className="text-5xl leading-[1.05] text-primary-800 lg:text-6xl">
                {t.philosophy.title}
              </h2>
              <p className="mt-8 text-lg leading-relaxed text-gray-800">{t.philosophy.body1}</p>
              <p className="mt-4 text-lg leading-relaxed text-gray-800">{t.philosophy.body2}</p>
              <ul className="mt-10 border-t border-bamboo-300">
                {t.philosophy.bullets.map((bullet) => (
                  <li
                    key={bullet.label}
                    className="grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-4 border-b border-bamboo-300 py-4"
                  >
                    <NodeDot />
                    <p className="text-base text-gray-800">
                      <span className="text-primary-800">{bullet.label}</span> {bullet.text}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative lg:order-1 lg:col-span-7">
              <WheelRings className="wheel-spin pointer-events-none absolute -bottom-14 -left-14 hidden h-64 w-64 text-bamboo-300 sm:block lg:-bottom-20 lg:-left-20 lg:h-80 lg:w-80" />
              <div className="mask-reveal relative aspect-4/3 overflow-hidden rounded-[2rem] rounded-tr-[6rem] bg-bamboo-100 lg:rounded-tr-[12rem]">
                <Image
                  src={asset("/assets/E-bike.jpg")}
                  alt={t.philosophy.imageAlt}
                  width={800}
                  height={600}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Why bamboo: the forest runs to the edge, the reasons sit on a layer above it */}
      <section className="relative isolate overflow-hidden bg-primary-50">
        <div className="relative h-72 overflow-hidden sm:h-[26rem] lg:absolute lg:inset-y-0 lg:left-0 lg:h-auto lg:w-[56%] lg:rounded-r-[12rem]">
          <Image
            src={asset("/assets/Bamboo forest.jpg")}
            alt={t.bamboo.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 56vw"
            className="tour-parallax object-cover"
          />
        </div>

        <Container maxWidth="2xl" className="relative">
          <div className="-mt-20 pb-20 lg:ml-auto lg:mt-0 lg:w-[54%] lg:py-28">
            <div className="tour-reveal rounded-[2rem] rounded-tl-[4rem] bg-white p-7 shadow-[0_30px_60px_-30px_rgba(49,39,26,0.35)] sm:p-12 lg:rounded-tl-[6rem] lg:p-14">
              <h2 className="text-4xl leading-[1.08] text-primary-800 sm:text-5xl">
                {t.bamboo.title}
              </h2>
              <p className="mt-5 text-xl text-primary-700">{t.bamboo.subtitle}</p>

              <ol className="relative mt-10">
                <span
                  aria-hidden="true"
                  className="absolute bottom-4 left-[1.15rem] top-4 w-[3px] rounded-full bg-bamboo-300"
                />
                {t.bamboo.items.map((item, index) => (
                  <li
                    key={item.title}
                    className="relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-5 pb-8 last:pb-0"
                  >
                    <span className="relative flex h-10 w-10 items-center justify-center rounded-full border-2 border-primary-700 bg-white text-sm text-primary-800">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-xl leading-snug text-primary-800">{item.title}</h3>
                      <p className="mt-2 text-base leading-relaxed text-gray-800">{item.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </section>

      {/* Craftsmanship: a frame drawing behind, figures laid out like a spec sheet */}
      <section className="relative overflow-hidden bg-white py-24 lg:py-36">
        <FrameLines className="pointer-events-none absolute -left-24 top-16 hidden w-[38rem] text-bamboo-100 lg:block" />
        <Container maxWidth="2xl" className="relative">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center lg:gap-20">
            <div className="tour-reveal lg:col-span-5">
              <h2 className="text-5xl leading-[1.05] text-primary-800 lg:text-6xl">
                {t.craftsmanship.title}
              </h2>
              <p className="mt-8 text-lg leading-relaxed text-gray-800">{t.craftsmanship.body1}</p>
              <p className="mt-4 text-lg leading-relaxed text-gray-800">{t.craftsmanship.body2}</p>
            </div>

            <div className="relative lg:col-span-7">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] rounded-bl-[6rem] bg-bamboo-200 lg:translate-x-6 lg:translate-y-6 lg:rounded-bl-[12rem]"
              />
              <div className="mask-reveal relative aspect-4/3 overflow-hidden rounded-[2rem] rounded-bl-[6rem] bg-bamboo-100 lg:rounded-bl-[12rem]">
                <Image
                  src={asset("/assets/Handmade.png")}
                  alt={t.craftsmanship.imageAlt}
                  width={800}
                  height={600}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          <NodeRule className="mt-20 lg:mt-28" />
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {STAT_VALUES.map((value, index) => (
              <div
                key={value}
                className={`tour-reveal flex flex-col-reverse justify-end px-1 py-8 sm:px-6 lg:py-10 ${
                  index % 2 === 1 ? "border-l border-bamboo-200 pl-5" : ""
                } ${index === 2 ? "lg:border-l lg:border-bamboo-200" : ""} ${
                  index > 1 ? "border-t border-bamboo-200 lg:border-t-0" : ""
                }`}
              >
                <dt className="mt-3 max-w-[14rem] text-sm leading-relaxed text-gray-700">
                  {t.craftsmanship.stats[index]}
                </dt>
                <dd className="text-5xl leading-none text-primary-800 sm:text-6xl xl:text-7xl">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Film: words and screen side by side, a wheel turning behind the words */}
      <section className="relative isolate overflow-hidden bg-secondary-800 py-16 lg:py-24">
        <WheelRings className="wheel-spin pointer-events-none absolute -bottom-40 -left-40 -z-10 h-[26rem] w-[26rem] text-secondary-600 lg:-bottom-56 lg:-left-48 lg:h-[36rem] lg:w-[36rem]" />
        <Container maxWidth="2xl">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="tour-reveal lg:col-span-4">
              <h2 className="text-balance text-4xl leading-[1.08] text-white sm:text-5xl xl:text-6xl">
                {t.video.title}
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-white sm:text-xl">
                {t.video.subtitle}
              </p>
            </div>
            <div className="tour-reveal aspect-video w-full overflow-hidden rounded-[1.5rem] rounded-tl-[4rem] bg-black shadow-2xl lg:col-span-8 lg:rounded-[2rem] lg:rounded-tl-[6rem]">
              <iframe
                src="https://www.youtube.com/embed/9R1uogyvcH8?autoplay=0&mute=0&controls=1&showinfo=0&rel=0"
                title={t.video.iframeTitle}
                frameBorder="0"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Invitation: large type on bamboo paper; the bicycle stands whole on a cane ground
          line, so the section ends cleanly before the footer begins */}
      <section className="bg-bamboo-100 pt-20 lg:pt-28">
        <Container maxWidth="2xl">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-20">
            <h2 className="tour-reveal text-5xl leading-[1.04] text-primary-900 sm:text-6xl lg:col-span-7 lg:text-7xl xl:text-8xl">
              {t.cta.title}
            </h2>
            <div className="tour-reveal lg:col-span-5">
              <p className="text-xl leading-relaxed text-gray-900">{t.cta.subtitle}</p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                <Link
                  href={getFullPath("selfBuildWorkshop", locale)}
                  className="group/cta inline-flex items-center justify-between gap-5 rounded-full bg-primary-800 py-2.5 pl-8 pr-2.5 text-lg transition-colors hover:bg-primary-900"
                >
                  <span className="text-white">{t.cta.workshop}</span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white transition-transform duration-300 group-hover/cta:translate-x-1">
                    <ArrowIcon className="h-5 w-5 text-primary-800" />
                  </span>
                </Link>
                <Link
                  href={getFullPath("customBikes", locale)}
                  className="inline-flex items-center justify-center rounded-full border border-primary-800 bg-bamboo-50 px-8 py-4 text-lg text-primary-900 transition-colors hover:bg-white"
                >
                  {t.cta.custom}
                </Link>
              </div>
              <p className="mt-8 text-base text-gray-800">
                {t.cta.questionsPrefix}{" "}
                <Link
                  href={getFullPath("contact", locale)}
                  className="text-primary-800 underline underline-offset-4 hover:text-primary-900"
                >
                  {t.cta.contact}
                </Link>
              </p>
            </div>
          </div>

          <div className="mt-14 lg:mt-10">
            <FrameLines className="-mb-1 ml-auto w-48 text-bamboo-400 sm:w-60 lg:-mb-1.5 lg:w-72" />
            <NodeRule />
          </div>
        </Container>
        <div aria-hidden="true" className="h-10 lg:h-14" />
      </section>
    </div>
  );
}
