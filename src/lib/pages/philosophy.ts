import type { Locale } from "@/i18n";

// Client-provided wording, kept exactly as supplied. Do not edit the text.
type Text = Record<Locale, string>;

export const philosophyCopy = {
  eyebrow: {
    es: "Nuestros principios",
    en: "Our principles",
    ca: "Els nostres principis",
  },
  title: {
    es: "Nuestra Filosofía",
    en: "Our Philosophy",
    ca: "La Nostra Filosofia",
  },
  tagline: {
    es: "Bicicletas artesanales de bambú. Una forma de vida.",
    en: "Handmade bamboo bicycles. A way of life.",
    ca: "Bicicletes artesanals de bambú. Una forma de vida.",
  },
  manifestoEyebrow: {
    es: "Bicicletas sostenibles de bambú hechas a mano en Barcelona",
    en: "Sustainable bamboo bicycles handmade in Barcelona",
    ca: "Bicicletes sostenibles de bambú fetes a mà a Barcelona",
  },
  manifesto1: {
    es: "Etika Bikes no es casualidad. Lo elegimos porque refleja quiénes somos y cómo hacemos las cosas: con valores, con compromiso, con ética.",
    en: "Etika Bikes is no coincidence. We chose it because it reflects who we are and how we do things: with values, with commitment, with ethics.",
    ca: "Etika Bikes no és casualitat. L'hem triat perquè reflecteix qui som i com fem les coses: amb valors, amb compromís, amb ètica.",
  },
  manifesto2: {
    es: "Etika es, sobre todo, una forma de vida que intentamos aplicar cada día — en cómo diseñamos, producimos y nos relacionamos con las personas y el entorno.",
    en: "Etika is, above all, a way of life that we try to apply every day — in how we design, produce, and interact with people and the environment.",
    ca: "Etika és, sobretot, una forma de vida que intentem aplicar cada dia — en com dissenyem, produïm i ens relacionem amb les persones i l'entorn.",
  },
  manifesto3: {
    es: "Ofrecemos una solución real para la movilidad urbana sostenible: accesible, funcional y en armonía con el entorno. Queremos que nuestras bicicletas no solo sean bonitas y responsables, sino también útiles y transformadoras en la vida cotidiana.",
    en: "We offer a real solution for sustainable urban mobility: accessible, functional, and in harmony with the surroundings. We want our bicycles to be not only beautiful and responsible, but also useful and transformative in daily life.",
    ca: "Oferim una solució real per a la mobilitat urbana sostenible: accessible, funcional i en harmonia amb l'entorn. Volem que les nostres bicicletes no siguin només boniques i responsables, sinó també útils i transformadores en la vida quotidiana.",
  },
  manifestoQuote: {
    es: "Fabricamos cada bicicleta bajo pedido, sin stock ni producción en masa, porque creemos en un modelo más consciente, responsable y respetuoso con los recursos. Cada bicicleta artesanal de bambú que hacemos nace de la convicción profunda de que otra forma de crear, consumir y moverse es posible.",
    en: "We manufacture each bicycle on demand, with no stock or mass production, because we believe in a more conscious, responsible, and resource-respectful model. Every handcrafted bamboo bicycle we make is born from the deep conviction that another way of creating, consuming, and moving is possible.",
    ca: "Fabriquem cada bicicleta sota comanda, sense estoc ni producció en massa, perquè creiem en un model més conscient, responsable i respectuós amb els recursos. Cada bicicleta artesanal de bambú que fem neix de la convicció profunda que una altra manera de crear, consumir i moure's és possible.",
  },
  manifesto5: {
    es: "Además, nuestros valores están alineados con los Objetivos de Desarrollo Sostenible (ODS) definidos por la ONU. Con cada decisión, nos esforzamos por contribuir a un futuro más justo, más saludable y más sostenible para todas las personas y el planeta.",
    en: "Furthermore, our values are aligned with the Sustainable Development Goals (SDGs) defined by the UN. With every decision, we strive to contribute to a fairer, healthier, and more sustainable future for all people and the planet.",
    ca: "A més, els nostres valors estan alineats amb els Objectius de Desenvolupament Sostenible (ODS) definits per l'ONU. Amb cada decisió, ens esforcem per contribuir a un futur més just, més saludable i més sostenible per a totes les persones i el planeta.",
  },
  closingQuote: {
    es: "\u201cEtika es, ante todo, una forma de vida.\u201d",
    en: "\u201cEtika is, above all, a way of life.\u201d",
    ca: "\u201cEtika és, sobretot, una forma de vida.\u201d",
  },
  closingText: {
    es: "Aspiramos a ofrecer una solución real para la movilidad urbana sostenible: accesible, funcional y en armonía con el entorno.",
    en: "We aim to offer a real solution for sustainable urban mobility: accessible, functional and in harmony with the environment.",
    ca: "Aspirem a oferir una solució real per a la mobilitat urbana sostenible: accessible, funcional i en harmonia amb l'entorn.",
  },
} satisfies Record<string, Text>;

/** UN Sustainable Development Goal badges, one image per language, keyed by goal number. */
export const SDG_BADGES: Record<number, Text> = {
  3: {
    es: "/SDG%20Spanish/ods3_es_salud-bienestar.png",
    en: "/SDG%20English/ods3_en_good-health.png",
    ca: "/SDG%20Catalan/ods3_ca_salut-benestar.png",
  },
  4: {
    es: "/SDG%20Spanish/ods4_es_educacion-calidad.png",
    en: "/SDG%20English/ods4_en_quality-education.png",
    ca: "/SDG%20Catalan/ods4_ca_educacio-qualitat.png",
  },
  8: {
    es: "/SDG%20Spanish/ods8_es_trabajo-decente.png",
    en: "/SDG%20English/ods8_en_decent-work.png",
    ca: "/SDG%20Catalan/ods8_ca_feina-digna.png",
  },
  9: {
    es: "/SDG%20Spanish/ods9_es_innovacion-industria.png",
    en: "/SDG%20English/ods9_en_industry-innovation.png",
    ca: "/SDG%20Catalan/ods9_ca_industria-innovacio.png",
  },
  11: {
    es: "/SDG%20Spanish/ods11_es_ciudades-sostenibles.png",
    en: "/SDG%20English/ods11_en_sustainable-cities.png",
    ca: "/SDG%20Catalan/ods11_ca_ciutats-sostenibles.png",
  },
  12: {
    es: "/SDG%20Spanish/ods12_es_consumo-responsable.png",
    en: "/SDG%20English/ods12_en_responsible-consumption.png",
    ca: "/SDG%20Catalan/ods12_ca_consum-responsable.png",
  },
  13: {
    es: "/SDG%20Spanish/ods13_es_accion-climatica.png",
    en: "/SDG%20English/ods13_en_climate-action.png",
    ca: "/SDG%20Catalan/ods13_ca_accio-climatica.png",
  },
  15: {
    es: "/SDG%20Spanish/ods15_es_ecosistemas-terrestres.png",
    en: "/SDG%20English/ods15_en_life-on-land.png",
    ca: "/SDG%20Catalan/ods15_ca_ecosistemes-terrestres.png",
  },
  17: {
    es: "/SDG%20Spanish/ods17_es_alianzas-objetivos.png",
    en: "/SDG%20English/ods17_en_partnerships-goal.png",
    ca: "/SDG%20Catalan/ods17_ca_aliances-objectius.png",
  },
};

export const PARTNER_LOGOS = [
  { src: "/logos/logo_pam-a-pam.png", alt: "Pam a Pam" },
  { src: "/logos/logo_biosphere.png", alt: "Biosphere" },
  { src: "/logos/logo_bcn-mes-sostenible.png", alt: "Barcelona + Sostenible" },
] as const;

export interface PhilosophyPillar {
  title: Text;
  summary: Text;
  /** Paragraphs shown before the partner logos (or all of them when there are none). */
  body: Text[];
  /** Paragraphs shown after the partner logos. */
  bodyAfterLogos?: Text[];
  partners?: boolean;
  bullets?: Text[];
  sdgs: number[];
}

/** The seven principles, in the order the client lists them. */
export const PHILOSOPHY_PILLARS: PhilosophyPillar[] = [
  {
    title: {
      es: "Sostenibilidad",
      en: "Sustainability",
      ca: "Sostenibilitat",
    },
    summary: {
      es: "Reducimos la huella ecológica utilizando materiales biodegradables, promoviendo cultivos no extractivos y respetando los ciclos naturales.",
      en: "We reduce the ecological footprint by using biodegradable materials, promoting non-extractive crops, and respecting natural cycles.",
      ca: "Reduïm la petjada ecològica utilitzant materials biodegradables, promovent cultius no extractius i respectant els cicles naturals.",
    },
    body: [
      {
        es: "Desde el cultivo del bambú hasta el montaje final de cada bicicleta, cada decisión que tomamos tiene como objetivo reducir nuestra huella ambiental sin comprometer la calidad ni el diseño.",
        en: "From the cultivation of bamboo to the final assembly of each bicycle, every decision we make aims to reduce our environmental footprint without compromising on quality or design.",
        ca: "Des del cultiu del bambú fins al muntatge final de cada bicicleta, cada decisió que prenem té com a objectiu reduir la nostra petjada ambiental sense comprometre la qualitat ni el disseny.",
      },
      {
        es: "Elegimos el bambú porque es un material que respeta el planeta desde el principio: crece rápido, es muy resistente y absorbe grandes cantidades de CO₂. A diferencia del aluminio o el acero, su cultivo no depende de procesos extractivos contaminantes y genera un impacto positivo en el medio ambiente. Al final de su vida útil, también se biodegrada de forma natural, reduciendo su huella como residuo. Montar una bicicleta de bambú hecha a mano en Barcelona es también una forma de cuidar los ecosistemas.",
        en: "We choose bamboo because it is a material that respects the planet from the start: it grows quickly, is highly resistant, and absorbs large amounts of CO₂. Unlike aluminum or steel, its cultivation does not rely on polluting extractive processes and generates a positive impact on the environment. At the end of its useful life, it also biodegrades naturally, reducing its footprint as waste. Riding a bamboo bicycle handmade in Barcelona is also a way of caring for ecosystems.",
        ca: "Triem el bambú perquè és un material que respecta el planeta des del principi: creix ràpidament, és molt resistent i absorbeix grans quantitats de CO₂. A diferència de l'alumini o l'acer, el seu cultiu no depèn de processos extractius contaminants i genera un impacte positiu en el medi ambient. Al final de la seva vida útil, també es biodegrada de manera natural, reduint la seva petjada com a residu. Pedalar en una bicicleta de bambú feta a mà a Barcelona és també una manera de cuidar els ecosistemes.",
      },
    ],
    sdgs: [12, 13, 15],
  },
  {
    title: {
      es: "Plantación y Producción Local",
      en: "Plantation and Local Production",
      ca: "Plantació i Producció Local",
    },
    summary: {
      es: "Con nuestra plantación en Lleida y la producción en Barcelona, apoyamos una economía de proximidad arraigada en el territorio que genera empleo local con criterios éticos y sostenibles.",
      en: "With our plantation in Lleida and production in Barcelona, we support a proximity economy rooted in the territory that generates local employment with ethical and sustainable criteria.",
      ca: "Amb la nostra plantació a Lleida i la producció a Barcelona, recolzem una economia de proximitat arrelada al territori que genera ocupació local amb criteris ètics i sostenibles.",
    },
    body: [
      {
        es: "Todo lo que hacemos, lo hacemos nosotros. Nuestros productos son 100% artesanales en Barcelona, utilizando materiales de producción local como el bambú Phyllostachys aurea y Phyllostachys nigra cultivado en Cataluña. Colaboramos con viveros en Gavà y mantenemos una plantación en Lleida, apostando por una economía de proximidad arraigada en la tierra y su gente.",
        en: "Everything we do, we do in-house. Our products are 100% handmade in Barcelona, using locally sourced materials such as Phyllostachys aurea and Phyllostachys nigra bamboo grown in Catalonia. We collaborate with nurseries in Gavà and maintain a plantation in Lleida, betting on a proximity-based economy rooted in the land and its people.",
        ca: "Tot el que fem, ho fem nosaltres. Els nostres productes són 100% artesanals a Barcelona, utilitzant materials d'origen local com el bambú Phyllostachys aurea i Phyllostachys nigra cultivat a Catalunya. Col·laborem amb vivers a Gavà i mantenim una plantació a Lleida, apostant per una economia de proximitat arrelada a la terra i la seva gent.",
      },
    ],
    sdgs: [8, 11, 12],
  },
  {
    title: {
      es: "Innovación",
      en: "Innovation",
      ca: "Innovació",
    },
    summary: {
      es: "Combinamos técnicas artesanales y tecnología avanzada para producir de forma más eficiente, sostenible y con menor impacto.",
      en: "We combine artisanal techniques and advanced technology to produce more efficiently, sustainably, and with lower impact.",
      ca: "Combinem tècniques artesanals i tecnologia avançada per produir de manera més eficient, sostenible i amb menor impacte.",
    },
    body: [
      {
        es: "Combinamos la tradición artesanal y la tecnología avanzada. Nuestro proceso de fabricación incorpora técnicas como la impresión 3D y el diseño paramétrico para garantizar precisión, rendimiento y estilo en cada pieza. Las influencias del savoir-faire francés y catalán se mezclan con el carácter creativo de la cultura urbana de Barcelona.",
        en: "We combine artisanal tradition and advanced technology. Our manufacturing process incorporates techniques such as 3D printing and parametric design to ensure precision, performance, and style in every piece. Influences from French and Catalan savoir-faire blend with the creative character of Barcelona's urban culture.",
        ca: "Combinem la tradició artesanal i la tecnologia avançada. El nostre procés de fabricació incorpora tècniques com la impressió 3D i el disseny paramètric per garantir precisió, rendiment i estil en cada peça. Les influències del savoir-faire francès i català es barregen amb el caràcter creatiu de la cultura urbana de Barcelona.",
      },
    ],
    sdgs: [9, 12],
  },
  {
    title: {
      es: "Consumo Responsable",
      en: "Responsible Consumption",
      ca: "Consum Responsable",
    },
    summary: {
      es: "Creamos productos duraderos, reparables y personalizables que fomentan un consumo consciente y respetuoso.",
      en: "We create durable, repairable, and customizable products that encourage conscious and respectful consumption.",
      ca: "Creem productes duradors, reparables i personalitzables que fomenten un consum conscient i respectuós.",
    },
    body: [
      {
        es: "Etika Bikes nació como respuesta a un modelo económico insostenible. Creamos alternativas sostenibles: bicicletas de bambú duraderas, reparables y personalizables. Cada bici es una invitación a reflexionar sobre cómo consumimos y a elegir productos que respetan tanto a las personas como al medio ambiente.",
        en: "Etika Bikes was born as a response to an unsustainable economic model. We create sustainable alternatives: bamboo bicycles that are durable, repairable, and customizable. Each bike is an invitation to reflect on how we consume and to choose products that respect both people and the environment.",
        ca: "Etika Bikes va néixer com a resposta a un model econòmic insostenible. Creem alternatives sostenibles: bicicletes de bambú duradores, reparables i personalitzables. Cada bici és una invitació a reflexionar sobre com consumim i a escollir productes que respecten tant a les persones com al medi ambient.",
      },
    ],
    sdgs: [12, 13],
  },
  {
    title: {
      es: "Consciencia Ambiental Colectiva",
      en: "Collective Environmental Awareness",
      ca: "Consciència Ambiental Col·lectiva",
    },
    summary: {
      es: "Nuestros talleres refuerzan la educación ambiental, el empoderamiento ciudadano y la creación de redes con proyectos y comunidades afines.",
      en: "Our workshops reinforce environmental education, citizen empowerment, and networking with like-minded projects and communities.",
      ca: "Els nostres tallers reforcen l'educació ambiental, l'empoderament ciutadà i la creació de xarxes amb projectes i comunitats afins.",
    },
    body: [
      {
        es: "Creemos que el cambio es colectivo. Por eso somos parte de la red Barcelona + Sostenible, el mapa de economía solidaria Pam a Pam y el sistema de certificación Biosphere —redes que promueven una economía local basada en valores.",
        en: "We believe that change is collective. That's why we are part of the Barcelona + Sostenible network, the Pam a Pam solidarity economy map, and the Biosphere certification system—networks that promote a local and values-driven economy.",
        ca: "Creiem que el canvi és col·lectiu. Per això som part de la xarxa Barcelona + Sostenible, el mapa d'economia solidària Pam a Pam i el sistema de certificació Biosphere —xarxes que promouen una economia local basada en valors.",
      },
    ],
    partners: true,
    bodyAfterLogos: [
      {
        es: "Nuestros talleres de autoconstrucción no solo promueven la sostenibilidad, sino que también fortalecen el empoderamiento ciudadano, la educación ambiental práctica y las conexiones entre personas. Con cada bicicleta, contribuimos a la solidaridad verde entre barrios y comunidades. No solo construimos bicis: impulsamos un movimiento hacia un futuro más justo y sostenible.",
        en: "Our self-building workshops not only promote sustainability, but also strengthen citizen empowerment, hands-on environmental education, and connections between people. With every bicycle, we contribute to green solidarity between neighborhoods and communities. We don't just build bikes: we drive a movement toward a more just and sustainable future.",
        ca: "Els nostres tallers d'autoconstrucció no només promouen la sostenibilitat, sinó que també enforteixen l'empoderament ciutadà, l'educació ambiental pràctica i les connexions entre persones. Amb cada bicicleta, contribuïm a la solidaritat verda entre barris i comunitats. No només construïm bicis: impulsem un moviment cap a un futur més just i sostenible.",
      },
    ],
    sdgs: [4, 11, 17],
  },
  {
    title: {
      es: "Pasión por las Bicicletas",
      en: "Passion for Bikes",
      ca: "Passió per les Bicicletes",
    },
    summary: {
      es: "Promovemos una movilidad activa, saludable y libre de emisiones. Cada pedalada es un acto de compromiso con uno mismo y con el planeta.",
      en: "We promote active, healthy, and emission-free mobility. Every pedal stroke is an act of commitment to oneself and to the planet.",
      ca: "Promovem una mobilitat activa, saludable i lliure d'emissions. Cada pedalada és un acte de compromís amb un mateix i amb el planeta.",
    },
    body: [
      {
        es: "Soñamos con bicis, pensamos en bicis y vivimos sobre dos ruedas. Queremos compartir esta pasión contigo y animarte a pedalear siempre que puedas. Porque cada kilómetro recorrido en una bici Etika es una declaración de intenciones, una forma de vida.",
        en: "We dream of bikes, think about bikes, and live on two wheels. We want to share this passion with you and encourage you to ride whenever you can. Because every kilometer traveled on an Etika bike is a statement of intent, a way of life.",
        ca: "Somiem amb bicis, pensem en bicis i vivim sobre dues rodes. Volem compartir aquesta passió amb tu i animar-te a pedalar sempre que puguis. Perquè cada quilòmetre recorregut en una bici Etika és una declaració d'intencions, una forma de vida.",
      },
    ],
    sdgs: [3, 11, 13],
  },
  {
    title: {
      es: "Movilidad Urbana Sostenible",
      en: "Sustainable Urban Mobility",
      ca: "Mobilitat Urbana Sostenible",
    },
    summary: {
      es: "Promovemos una movilidad urbana más limpia, accesible y conectada. Cada bicicleta Etika ayuda a construir ciudades más humanas y habitables.",
      en: "We promote cleaner, more accessible, and more connected urban mobility. Each Etika bicycle helps build more human and livable cities.",
      ca: "Promovem una mobilitat urbana més neta, accessible i connectada. Cada bicicleta Etika ajuda a construir ciutats més humanes i habitables.",
    },
    body: [
      {
        es: "Queremos que nuestras bicicletas sean más que objetos especiales: son una solución concreta para la movilidad ecológica cotidiana. Cada bici Etika es también una herramienta de transformación urbana.",
        en: "We want our bicycles to be more than just special objects—they are a concrete solution for daily ecological mobility. Each Etika bike is also a tool for urban transformation.",
        ca: "Volem que les nostres bicicletes siguin més que objectes especials: són una solució concreta per a la mobilitat ecològica quotidiana. Cada bici Etika és també una eina de transformació urbana.",
      },
    ],
    bullets: [
      {
        es: "Ofrecemos bicicletas funcionales, duraderas y prácticas para entornos urbanos.",
        en: "We offer functional, durable, and practical bicycles for urban environments.",
        ca: "Oferim bicicletes funcionals, duradores i pràctiques per a entorns urbans.",
      },
      {
        es: "Contribuimos a una ciudad más humana, habitable y conectada.",
        en: "We contribute to a more human, livable, and connected city.",
        ca: "Contribuïm a una ciutat més humana, habitable i connectada.",
      },
    ],
    sdgs: [11, 13],
  },
];
