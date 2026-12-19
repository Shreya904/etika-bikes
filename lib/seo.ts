import type { Metadata } from "next";
import { locales, type Locale } from "@/i18n";
import { routes } from "@/lib/routes";
import type { RouteKey } from "@/lib/slugResolver";

type LocalizedCopy = Record<Locale, { title: string; description: string }>;

const routeCopy: Record<RouteKey, LocalizedCopy> = {
  home: {
    es: { title: "Etika Bikes | Bicicletas artesanales de bambú desde Barcelona", description: "Descubre bicicletas de bambú hechas a mano en Barcelona, talleres para construir la tuya y tours sostenibles por la ciudad." },
    en: { title: "Etika Bikes | Handmade bamboo bicycles from Barcelona", description: "Discover handmade bamboo bicycles crafted in Barcelona, workshops to build your own, and sustainable bike tours around the city." },
    ca: { title: "Etika Bikes | Bicicletes artesanals de bambú des de Barcelona", description: "Descobreix bicicletes de bambú fetes a mà a Barcelona, tallers per construir la teva i tours sostenibles per la ciutat." },
  },
  creations: {
    es: { title: "Creaciones de bicicletas de bambú", description: "Explora las creaciones Etika Bikes: bicicletas de bambú artesanales diseñadas y fabricadas a medida en Barcelona." },
    en: { title: "Bamboo bicycle creations", description: "Explore Etika Bikes creations: handmade bamboo bicycles designed and custom-built in Barcelona." },
    ca: { title: "Creacions de bicicletes de bambú", description: "Explora les creacions d'Etika Bikes: bicicletes de bambú artesanals dissenyades i fetes a mida a Barcelona." },
  },
  bicycles: {
    es: { title: "Bicicletas artesanales de bambú", description: "Conoce nuestras bicicletas de bambú hechas a mano en Barcelona. Cada cuadro es único, sostenible y fabricado a medida." },
    en: { title: "Handmade bamboo bicycles", description: "Explore our handmade bamboo bicycles, crafted in Barcelona. Every frame is unique, sustainable, and made to order." },
    ca: { title: "Bicicletes artesanals de bambú", description: "Descobreix les nostres bicicletes de bambú fetes a mà a Barcelona. Cada quadre és únic, sostenible i fet a mida." },
  },
  ebikes: {
    es: { title: "Bicicletas eléctricas de bambú", description: "Descubre bicicletas eléctricas de bambú artesanales, hechas a medida en Barcelona para una movilidad cómoda y sostenible." },
    en: { title: "Bamboo electric bicycles", description: "Discover handmade bamboo electric bikes, custom-built in Barcelona for comfortable, sustainable mobility." },
    ca: { title: "Bicicletes elèctriques de bambú", description: "Descobreix bicicletes elèctriques de bambú artesanals, fetes a mida a Barcelona per a una mobilitat còmoda i sostenible." },
  },
  ebikeMtb: {
    es: { title: "Bicicleta eléctrica de montaña de bambú", description: "Descubre la bicicleta eléctrica de montaña Etika: cuadro artesanal de bambú, asistencia eléctrica y fabricación a medida en Barcelona." },
    en: { title: "Bamboo electric mountain bike", description: "Explore the Etika electric mountain bike, featuring a handmade bamboo frame, electric assistance, and custom building in Barcelona." },
    ca: { title: "Bicicleta elèctrica de muntanya de bambú", description: "Descobreix la bicicleta elèctrica de muntanya Etika, amb quadre artesanal de bambú i fabricació a mida a Barcelona." },
  },
  ebikeUrban: {
    es: { title: "Bicicleta eléctrica urbana de bambú", description: "Muévete por la ciudad con una bicicleta eléctrica urbana de bambú hecha a mano en Barcelona, cómoda, sostenible y personalizable." },
    en: { title: "Bamboo urban electric bike", description: "Ride the city on a handmade bamboo urban e-bike, crafted in Barcelona for comfortable, sustainable, customizable travel." },
    ca: { title: "Bicicleta elèctrica urbana de bambú", description: "Mou-te per la ciutat amb una bicicleta elèctrica urbana de bambú feta a mà a Barcelona, còmoda, sostenible i personalitzable." },
  },
  classic: {
    es: { title: "Bicicletas clásicas de bambú", description: "Conoce las bicicletas clásicas de bambú Etika Bikes, diseñadas para ofrecer comodidad, artesanía y movilidad sostenible." },
    en: { title: "Classic bamboo bicycles", description: "Discover Etika Bikes classic bamboo bicycles, designed for comfort, craftsmanship, and sustainable everyday riding." },
    ca: { title: "Bicicletes clàssiques de bambú", description: "Descobreix les bicicletes clàssiques de bambú Etika Bikes, pensades per oferir comoditat, artesania i mobilitat sostenible." },
  },
  pushBike: {
    es: { title: "Bicicleta de equilibrio de bambú para niños", description: "Una bicicleta infantil sin pedales, hecha a mano con bambú sostenible para ayudar a los más pequeños a aprender equilibrio." },
    en: { title: "Bamboo balance bike for children", description: "A handmade balance bike crafted from sustainable bamboo to help little riders learn balance and coordination." },
    ca: { title: "Bicicleta d'equilibri de bambú per a infants", description: "Una bicicleta sense pedals feta a mà amb bambú sostenible perquè els més petits aprenguin equilibri i coordinació." },
  },
  prototypes: {
    es: { title: "Prototipos de bicicletas de bambú", description: "Explora los prototipos Etika Bikes y nuestra investigación en bicicletas artesanales de bambú." },
    en: { title: "Bamboo bicycle prototypes", description: "Explore Etika Bikes prototypes and our ongoing exploration of handmade bamboo bicycle design." },
    ca: { title: "Prototips de bicicletes de bambú", description: "Explora els prototips d'Etika Bikes i la nostra recerca en el disseny de bicicletes artesanals de bambú." },
  },
  bmx: {
    es: { title: "BMX de bambú artesanal", description: "Descubre el prototipo BMX de bambú de Etika Bikes, que combina resistencia, ligereza y absorción de impactos." },
    en: { title: "Handmade bamboo BMX", description: "Discover the Etika Bikes bamboo BMX prototype, combining strength, lightness, and impact absorption." },
    ca: { title: "BMX artesanal de bambú", description: "Descobreix el prototip BMX de bambú d'Etika Bikes, que combina resistència, lleugeresa i absorció d'impactes." },
  },
  tricycle: {
    es: { title: "Triciclo artesanal de bambú", description: "Conoce el prototipo de triciclo de bambú Etika Bikes, creado con materiales naturales y diseño artesanal." },
    en: { title: "Handmade bamboo tricycle", description: "Discover the Etika Bikes bamboo tricycle prototype, made with natural materials and artisan design." },
    ca: { title: "Tricicle artesanal de bambú", description: "Descobreix el prototip de tricicle de bambú Etika Bikes, creat amb materials naturals i disseny artesanal." },
  },
  cargoBike: {
    es: { title: "Bicicleta de carga de bambú", description: "Descubre el proyecto de bicicleta de carga de bambú Etika Bikes y nuestra propuesta de movilidad urbana sostenible." },
    en: { title: "Bamboo cargo bicycle", description: "Discover the Etika Bikes bamboo cargo bicycle project and our approach to sustainable urban mobility." },
    ca: { title: "Bicicleta de càrrega de bambú", description: "Descobreix el projecte de bicicleta de càrrega de bambú Etika Bikes i la nostra proposta de mobilitat urbana sostenible." },
  },
  frames: {
    es: { title: "Cuadros artesanales para bicicletas de bambú", description: "Descubre cuadros de bicicleta de bambú hechos a mano en Barcelona, con opciones personalizadas y garantía de 7 años." },
    en: { title: "Handmade bamboo bicycle frames", description: "Explore handmade bamboo bicycle frames crafted in Barcelona, with custom options and a 7-year frame warranty." },
    ca: { title: "Quadres artesanals per a bicicletes de bambú", description: "Descobreix quadres de bicicleta de bambú fets a mà a Barcelona, amb opcions personalitzades i 7 anys de garantia." },
  },
  selfBuildKits: {
    es: { title: "Kit para construir una bicicleta de bambú", description: "Construye tu propia bicicleta de bambú con un kit de autoconstrucción Etika Bikes y descubre la artesanía del bambú." },
    en: { title: "Bamboo bicycle self-build kit", description: "Build your own bamboo bicycle with an Etika Bikes self-build kit and experience the craft of working with bamboo." },
    ca: { title: "Kit per construir una bicicleta de bambú", description: "Construeix la teva bicicleta de bambú amb un kit d'autoconstrucció Etika Bikes i descobreix l'artesania del bambú." },
  },
  accessories: {
    es: { title: "Accesorios para bicicletas de bambú", description: "Encuentra accesorios para completar y personalizar tu bicicleta de bambú artesanal Etika Bikes." },
    en: { title: "Bamboo bicycle accessories", description: "Find accessories to complete and customize your handmade Etika Bikes bamboo bicycle." },
    ca: { title: "Accessoris per a bicicletes de bambú", description: "Troba accessoris per completar i personalitzar la teva bicicleta artesanal de bambú Etika Bikes." },
  },
  workshop: {
    es: { title: "Taller de bicicletas artesanales en Barcelona", description: "Visita el taller Etika Bikes en Barcelona y descubre cómo fabricamos bicicletas de bambú a mano y a medida." },
    en: { title: "Handmade bicycle workshop in Barcelona", description: "Visit the Etika Bikes workshop in Barcelona and discover how we handcraft custom bamboo bicycles." },
    ca: { title: "Taller de bicicletes artesanals a Barcelona", description: "Visita el taller Etika Bikes a Barcelona i descobreix com fem bicicletes de bambú a mà i a mida." },
  },
  selfBuildWorkshop: {
    es: { title: "Taller para construir bicicletas de bambú en Barcelona", description: "Construye tu propia bicicleta artesanal de bambú en Barcelona con un taller práctico y la guía del equipo Etika Bikes." },
    en: { title: "Bamboo bicycle building workshop in Barcelona", description: "Build your own handmade bamboo bicycle in Barcelona with a practical workshop guided by the Etika Bikes team." },
    ca: { title: "Taller per construir bicicletes de bambú a Barcelona", description: "Construeix la teva bicicleta artesanal de bambú a Barcelona amb un taller pràctic guiat per l'equip Etika Bikes." },
  },
  customBikes: {
    es: { title: "Bicicletas de bambú hechas a medida", description: "Diseñamos y fabricamos bicicletas de bambú personalizadas en Barcelona, adaptadas a tu estilo, ergonomía y forma de pedalear." },
    en: { title: "Custom handmade bamboo bicycles", description: "We design and build custom bamboo bicycles in Barcelona, tailored to your style, fit, and way of riding." },
    ca: { title: "Bicicletes de bambú fetes a mida", description: "Dissenyem i fabriquem bicicletes de bambú personalitzades a Barcelona, adaptades al teu estil, ergonomia i manera de pedalar." },
  },
  carbonRepair: {
    es: { title: "Reparación de cuadros de carbono en Barcelona", description: "Reparamos cuadros de carbono en Barcelona con técnicas especializadas para ayudar a alargar la vida de tu bicicleta." },
    en: { title: "Carbon frame repair in Barcelona", description: "Get carbon bicycle frame repairs in Barcelona using specialist techniques to help extend the life of your bike." },
    ca: { title: "Reparació de quadres de carboni a Barcelona", description: "Reparem quadres de carboni a Barcelona amb tècniques especialitzades per ajudar a allargar la vida de la teva bicicleta." },
  },
  about: {
    es: { title: "Sobre Etika Bikes", description: "Conoce Etika Bikes, nuestro trabajo artesanal en Barcelona y el compromiso con bicicletas de bambú y movilidad sostenible." },
    en: { title: "About Etika Bikes", description: "Meet Etika Bikes, learn about our craft in Barcelona, and discover our commitment to bamboo bicycles and sustainable mobility." },
    ca: { title: "Sobre Etika Bikes", description: "Coneix Etika Bikes, la nostra feina artesanal a Barcelona i el compromís amb les bicicletes de bambú i la mobilitat sostenible." },
  },
  ourStory: {
    es: { title: "La historia de Etika Bikes", description: "Descubre la historia de Etika Bikes y cómo nació nuestro proyecto de bicicletas artesanales de bambú en Barcelona." },
    en: { title: "The story of Etika Bikes", description: "Discover the story behind Etika Bikes and how our handmade bamboo bicycle project began in Barcelona." },
    ca: { title: "La història d'Etika Bikes", description: "Descobreix la història d'Etika Bikes i com va néixer el nostre projecte de bicicletes artesanals de bambú a Barcelona." },
  },
  philosophy: {
    es: { title: "Filosofía y valores | Etika Bikes", description: "Descubre la filosofía de Etika Bikes: artesanía, sostenibilidad, innovación y movilidad responsable desde Barcelona." },
    en: { title: "Our philosophy and values | Etika Bikes", description: "Discover the Etika Bikes philosophy: craftsmanship, sustainability, innovation, and responsible mobility from Barcelona." },
    ca: { title: "Filosofia i valors | Etika Bikes", description: "Descobreix la filosofia d'Etika Bikes: artesania, sostenibilitat, innovació i mobilitat responsable des de Barcelona." },
  },
  bambooMaterials: {
    es: { title: "Bambú: materiales para bicicletas sostenibles", description: "Descubre por qué usamos bambú en nuestras bicicletas y cómo este material natural aporta comodidad y sostenibilidad." },
    en: { title: "Bamboo: materials for sustainable bicycles", description: "Learn why we use bamboo for our bicycles and how this natural material contributes to comfort and sustainability." },
    ca: { title: "Bambú: materials per a bicicletes sostenibles", description: "Descobreix per què fem servir bambú a les nostres bicicletes i com aquest material natural aporta comoditat i sostenibilitat." },
  },
  faq: {
    es: { title: "Preguntas frecuentes sobre bicicletas de bambú", description: "Resuelve tus dudas sobre bicicletas artesanales de bambú, resistencia, cuidados, fabricación y talleres Etika Bikes." },
    en: { title: "Bamboo bicycle frequently asked questions", description: "Find answers about handmade bamboo bicycles, strength, care, custom building, and Etika Bikes workshops." },
    ca: { title: "Preguntes freqüents sobre bicicletes de bambú", description: "Resol els teus dubtes sobre bicicletes artesanals de bambú, resistència, manteniment, fabricació i tallers Etika Bikes." },
  },
  collaborations: {
    es: { title: "Colaboraciones | Etika Bikes", description: "Conoce las colaboraciones de Etika Bikes en torno a la artesanía, el bambú, la movilidad sostenible y Barcelona." },
    en: { title: "Collaborations | Etika Bikes", description: "Explore Etika Bikes collaborations around craftsmanship, bamboo, sustainable mobility, and Barcelona." },
    ca: { title: "Col·laboracions | Etika Bikes", description: "Descobreix les col·laboracions d'Etika Bikes al voltant de l'artesania, el bambú, la mobilitat sostenible i Barcelona." },
  },
  blog: {
    es: { title: "Blog de Etika Bikes", description: "Noticias e historias sobre bicicletas de bambú, artesanía, talleres, sostenibilidad y rutas en Barcelona." },
    en: { title: "Etika Bikes blog", description: "News and stories about bamboo bicycles, craftsmanship, workshops, sustainability, and cycling in Barcelona." },
    ca: { title: "Blog d'Etika Bikes", description: "Notícies i històries sobre bicicletes de bambú, artesania, tallers, sostenibilitat i rutes a Barcelona." },
  },
  contact: {
    es: { title: "Contacto | Etika Bikes Barcelona", description: "Contacta con Etika Bikes para consultar bicicletas de bambú, talleres, reparaciones o tours en Barcelona." },
    en: { title: "Contact Etika Bikes in Barcelona", description: "Contact Etika Bikes about bamboo bicycles, workshops, repairs, or bike tours in Barcelona." },
    ca: { title: "Contacte | Etika Bikes Barcelona", description: "Contacta amb Etika Bikes per consultar bicicletes de bambú, tallers, reparacions o tours a Barcelona." },
  },
  bambooBikeTours: {
    es: { title: "Tours en bicicleta de bambú por Barcelona", description: "Explora Barcelona en tours guiados con bicicletas de bambú hechas a mano y descubre la ciudad de forma sostenible." },
    en: { title: "Barcelona bamboo bike tours", description: "Explore Barcelona on guided tours with handmade bamboo bicycles and discover the city sustainably." },
    ca: { title: "Tours amb bicicleta de bambú per Barcelona", description: "Explora Barcelona en tours guiats amb bicicletes de bambú fetes a mà i descobreix la ciutat de manera sostenible." },
  },
};

const localeTags: Record<Locale, string> = {
  es: "es_ES",
  en: "en_GB",
  ca: "ca_ES",
};

function localizedPath(routeKey: RouteKey, locale: Locale): string {
  const path = routes[routeKey][locale];
  return `/${locale}${path === "/" ? "" : path}`;
}

export function createPageMetadata({
  locale,
  title,
  description,
  path,
  routeKey,
}: {
  locale: Locale;
  title: string;
  description: string;
  path: string;
  routeKey?: RouteKey;
}): Metadata {
  const languages = routeKey
    ? {
        ...Object.fromEntries(
          locales.map((language) => [language, localizedPath(routeKey, language)]),
        ),
        "x-default": localizedPath(routeKey, "es"),
      }
    : undefined;

  return {
    title,
    description,
    alternates: {
      canonical: path,
      ...(languages ? { languages } : {}),
    },
    openGraph: {
      title,
      description,
      type: "website",
      url: path,
      siteName: "Etika Bikes",
      locale: localeTags[locale],
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

export function getRouteMetadata(
  routeKey: RouteKey,
  locale: Locale,
  overrides?: { title?: string; description?: string },
): Metadata {
  const copy = routeCopy[routeKey][locale];
  const title =
    overrides?.title ??
    (routeKey === "home" ? copy.title : `${copy.title} | Etika Bikes`);

  return createPageMetadata({
    locale,
    title,
    description: overrides?.description ?? copy.description,
    path: localizedPath(routeKey, locale),
    routeKey,
  });
}

export function getLocaleMetadata(locale: Locale): Metadata {
  const copy = routeCopy.home[locale];
  return {
    title: copy.title,
    description: copy.description,
    openGraph: {
      title: copy.title,
      description: copy.description,
      type: "website",
      siteName: "Etika Bikes",
      locale: localeTags[locale],
    },
    twitter: {
      card: "summary",
      title: copy.title,
      description: copy.description,
    },
  };
}
