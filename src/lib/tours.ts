import { asset } from "@/lib/site-assets";
import { locales, type Locale } from "@/i18n";

export type TourCategory = "all" | "city" | "street-art" | "culinary";
type TourId =
  | "yellow-tour-5h"
  | "red-tour-2h"
  | "blue-tour-3h"
  | "green-tour-4h"
  | "street-art-alt"
  | "street-art-urban-2"
  | "street-art-complete-3"
  | "full-barcelona-6h";

export type TourDetail = {
  id: string;
  slug: string;
  category: Exclude<TourCategory, "all">;
  badge: string;
  badgeDotClass: string;
  title: string;
  shortDescription: string;
  duration: string;
  price?: string;
  bookingUrl?: string;
  stops: string[];
  image: string;
  includes: string[];
  sitesIntro: string;
  keySites: { name: string; description: string }[];
  closingNarrative: string;
  pillars: { title: string; description: string }[];
  closingCta: string;
  /**
   * Set only for tours read from the CMS: false when the tour is paused, has no valid price,
   * or online booking is off in the CMS, so its button keeps the contact destination.
   */
  bookable?: boolean;
};

const sharedIncludesEn = [
  "Private tour",
  "Personal guide",
  "A bamboo bike",
  "A helmet (not required)",
  "Discounts for children and groups, please contact us",
  "E-bike option",
  "Available daily, all year round",
  "€20 supplement for a tour with only one person",
];

const toursEn: TourDetail[] = [
  {
    id: "yellow-tour-5h",
    slug: "taste-barcelona-5-hours-bike-tapas-tour",
    category: "culinary",
    badge: "Yellow Tour",
    badgeDotClass: "bg-amber-500",
    title: "Taste Barcelona in 5 Hours | Bike & Tapas Tour",
    shortDescription:
      "Yellow Tour. Enjoy local culture and cuisine by bike. 5-hour route with tapas and a drink. Perfect for active foodies.",
    duration: "5 hours",
    price: "€80",
    stops: [
      "Port Vell",
      "Barceloneta",
      "Eixample",
      "Sagrada Família",
      "Gràcia",
    ],
    image: asset("/assets/tours/5-hour.jpg"),
    includes: [
      "Private tour",
      "Personal guide",
      "A bamboo bike",
      "A drink and tapas (with our guide's recommendation, if desired) at a café or bar terrace",
      "A helmet (not required)",
      "Discounts for children and groups, please contact us",
      "E-bike option",
      "Available daily, all year round",
      "€20 supplement for a tour with only one person",
    ],
    sitesIntro:
      "Throughout the tour, you could expect to see some of the following highlights of Barcelona:",
    keySites: [
      {
        name: "Port Vell",
        description:
          "Begin your eco-friendly adventure at Barcelona's historic harbor with stunning marina views.",
      },
      {
        name: "Barceloneta Beach",
        description:
          "Ride along this vibrant beach, experiencing local coastal life.",
      },
      {
        name: "Olympic Port",
        description:
          "Visit this modern hub, created for the 1992 Olympics, blending sport, history, and urban energy.",
      },
      {
        name: "Arc de Triomf & Parc de la Ciutadella",
        description:
          "Two historical landmarks showcasing the city's transformation and architectural heritage.",
      },
      {
        name: "Casa Milà (La Pedrera) & Casa Batlló",
        description:
          "Marvel at Gaudí's revolutionary architectural masterpieces in the Eixample neighborhood, showcasing his iconic style.",
      },
      {
        name: "Former Monumental Bullring",
        description: "A cultural icon capturing historic Barcelona.",
      },
      {
        name: "Sagrada Família",
        description:
          "Discover Gaudí's architectural masterpiece, including unique insights into its construction.",
      },
      {
        name: "Gràcia",
        description:
          "Discover the bohemian charm of Gràcia, with its picturesque plazas, bustling local life, and relaxed atmosphere away from the usual crowds.",
      },
    ],
    closingNarrative:
      "Each stop on this 5-hour tour brings you closer to the heart of Barcelona, uncovering its layered history, architectural brilliance, and vibrant neighborhoods. This extended tour includes a special culinary pause, where you'll enjoy traditional tapas and a drink at a local terrace café, offering a taste of Barcelona's rich gastronomic heritage. Together, these experiences create an immersive journey, blending the city's heritage and flavors in a sustainable and eco-friendly way on our handmade bamboo bikes. Perfect for those seeking an in-depth, responsible exploration of Barcelona.",
    pillars: [
      {
        title: "Unique Culinary Experience",
        description:
          "This tour includes a traditional tapas tasting at a local terrace café, where you'll enjoy a refreshing drink and classic tapas. Experience Barcelona's flavors like a local, adding a tasty dimension to your cultural journey.",
      },
      {
        title: "Eco-Friendly Bamboo Bikes",
        description:
          "Our handmade bamboo bikes offer a smooth, comfortable ride and embody our commitment to sustainable tourism. By choosing this eco-friendly transport, you're helping to protect the environment while experiencing the city.",
      },
      {
        title: "Personalized Small-Group Experience",
        description:
          "With limited group sizes, this tour guarantees a personalized experience where you can interact with a knowledgeable local guide. Learn unique stories, visit hidden gems, and explore beyond the typical tourist paths.",
      },
    ],
    closingCta:
      "Book now to embark on the Yellow Tour, a 5-hour journey combining Barcelona's heritage, local gastronomy, and eco-responsibility—all on a bamboo bike!",
  },
  {
    id: "red-tour-2h",
    slug: "visit-barcelona-2-hours-center-coast",
    category: "city",
    badge: "Red Tour",
    badgeDotClass: "bg-red-500",
    title:
      "Discover Barcelona in 2 Hours | Historic Centre & Seaside Bike Tour",
    shortDescription:
      "Red Tour. A quick, immersive experience! Explore Barcelona's city center and coast on an eco-friendly bamboo bike with a local guide.",
    duration: "2 hours",
    price: "€35",
    stops: [
      "Drassanes",
      "El Raval",
      "La Boqueria",
      "Port Vell",
      "Barceloneta Beach",
      "Olympic Port",
      "Parc de la Ciutadella",
      "Arc de Triomf",
      "El Born",
      "Gothic Quarter",
    ],
    image: asset("/assets/tours/2-hour.jpg"),
    includes: [
      "Private tour with a local guide",
      "Handmade bamboo bike",
      "Discounts available for children",
      "Electric bike option",
    ],
    sitesIntro:
      "Explore some of Barcelona's most memorable city-centre and coastal highlights:",
    keySites: [
      {
        name: "El Raval & the Botero Cat",
        description:
          "Begin in vibrant El Raval, home to Fernando Botero's iconic Gato sculpture and a lively artistic spirit.",
      },
      {
        name: "La Boqueria & Port Vell",
        description:
          "Pass the colorful Boqueria Market before riding toward Barcelona's historic harbour and marina.",
      },
      {
        name: "Seaside viewpoint & Barceloneta Beach",
        description:
          "Take in panoramic coastline views and continue along the beach through a lively seaside neighborhood.",
      },
      {
        name: "Olympic Port",
        description: "See the maritime hub shaped by the 1992 Olympic Games.",
      },
      {
        name: "Parc de la Ciutadella & Arc de Triomf",
        description:
          "Ride through Barcelona's best-known green space and pass its lake and monumental arch.",
      },
      {
        name: "El Born & the Gothic Quarter",
        description:
          "Finish among medieval streets, historic architecture, and lively Plaça Reial.",
      },
    ],
    closingNarrative:
      "Each stop offers a different view of Barcelona's history and coastal beauty, making this a quick, immersive introduction to the city. Small private groups help respect local spaces and reduce our impact. We also work with community institutions on workshops with neighborhood children, encouraging environmental awareness and cultural appreciation.",
    pillars: [
      {
        title: "A unique bamboo bike adventure",
        description:
          "Discover Barcelona on a comfortable handmade bamboo bike with a local guide and a route tailored to your preferences.",
      },
      {
        title: "Personal and bespoke",
        description:
          "Enjoy a private guided ride shaped around the sites and pace that interest you.",
      },
      {
        title: "Responsible eco-tourism",
        description:
          "Explore with care for Barcelona's communities and environment while supporting local cultural and environmental initiatives.",
      },
    ],
    closingCta:
      "Book the Red Tour for a quick, immersive introduction to Barcelona's neighborhoods, streets, and monuments in just two hours.",
  },
  {
    id: "blue-tour-3h",
    slug: "discover-barcelona-3-hours-private-bike-tour",
    category: "city",
    badge: "Blue Tour",
    badgeDotClass: "bg-blue-500",
    title: "Discover Barcelona in 3 Hours | Private Bike Tour",
    shortDescription:
      "Blue Tour. Discover the essence of Barcelona! 3-hour guided private bike tour through Ciutat Vella and beyond.",
    duration: "3 hours",
    price: "€47",
    stops: [
      "Drassanes",
      "Ciutat Vella",
      "Port Vell",
      "Barceloneta Beach",
      "Olympic Port",
      "Parc de la Ciutadella",
      "Arc de Triomf",
      "Sagrada Família",
      "Gothic Quarter",
    ],
    image: asset("/assets/tours/3-hour.jpg"),
    includes: [
      "Private tour with a local guide",
      "Handmade bamboo bike",
      "Discounts available for children",
      "Electric bike option",
    ],
    sitesIntro:
      "Explore a blend of Barcelona's historic center, seafront, and Gaudí landmarks:",
    keySites: [
      {
        name: "Port Vell & Barceloneta Beach",
        description:
          "Begin at Barcelona's historic harbour, then ride along the lively beach and Mediterranean waterfront.",
      },
      {
        name: "Sagrada Família",
        description:
          "Discover Gaudí's architectural masterpiece and hear insights into its construction.",
      },
      {
        name: "Ciutat Vella & Plaça Reial",
        description:
          "Explore Barcelona's historic heart, including its lively and beautiful Plaça Reial.",
      },
      {
        name: "Olympic Port",
        description:
          "See a landmark of modern Barcelona created for the 1992 Olympic Games.",
      },
      {
        name: "Parc de la Ciutadella & Arc de Triomf",
        description:
          "Discover two historic landmarks that reflect the city's transformation and architectural heritage.",
      },
      {
        name: "Former Monumental Bullring",
        description:
          "See a cultural landmark capturing another chapter of Barcelona's history.",
      },
    ],
    closingNarrative:
      "Each stop reveals more of Barcelona's history, architecture, and vibrant neighborhoods. This private three-hour route pairs historic and cultural highlights with the seafront, for an immersive exploration at an easy pace.",
    pillars: [
      {
        title: "Eco-friendly bamboo bikes",
        description:
          "Enjoy a smooth, comfortable city ride on artisanally crafted bamboo bikes, made with a sustainable material.",
      },
      {
        title: "Responsible, personalized touring",
        description:
          "Small groups help limit our impact and respect local communities, while local guides share their passion for Barcelona.",
      },
      {
        title: "The essence of Barcelona",
        description:
          "Blend history, culture, Gaudí architecture, and distinctive seafront landscapes in one guided ride.",
      },
    ],
    closingCta:
      "Book the Blue Tour for an unforgettable blend of Barcelona's history, modernity, and sustainable tourism.",
  },
  {
    id: "green-tour-4h",
    slug: "explore-barcelona-4-hours-local-neighborhoods",
    category: "city",
    badge: "Green Tour",
    badgeDotClass: "bg-[#4d8233]",
    title: "Explore Barcelona in 4 Hours | Local Neighborhoods Bike Tour",
    shortDescription:
      "Green Tour. Follow in Gaudí's footsteps through Eixample, Sagrada Família, and authentic local neighborhoods.",
    duration: "4 hours",
    price: "€65",
    stops: [
      "Port Vell",
      "Barceloneta Beach",
      "Sagrada Família",
      "Casa Milà",
      "Casa Batlló",
      "Arc de Triomf",
      "Parc de la Ciutadella",
      "Gràcia",
      "Olympic Port",
    ],
    image: asset("/assets/tours/4-hour.jpg"),
    includes: [
      "Private tour with a personal guide",
      "Bamboo bike",
      "A drink of your choice on a terrace",
      "Helmet (optional)",
      "Discounts available for children and groups",
      "Electric bike option",
      "Available daily, year-round",
      "€20 supplement for a solo tour",
    ],
    sitesIntro:
      "Follow in Gaudí's footsteps and explore Barcelona's coast, landmarks, and local neighborhoods:",
    keySites: [
      {
        name: "Port Vell & Barceloneta Beach",
        description:
          "Start at Barcelona's historic harbour and ride along the lively coast.",
      },
      {
        name: "Sagrada Família",
        description:
          "Discover Gaudí's architectural masterpiece and learn about its construction.",
      },
      {
        name: "Casa Milà (La Pedrera) & Casa Batlló",
        description:
          "Marvel at Gaudí's revolutionary modernist works in the Eixample neighborhood.",
      },
      {
        name: "Arc de Triomf & Parc de la Ciutadella",
        description:
          "Explore two historic landmarks that reflect Barcelona's transformation and architectural heritage.",
      },
      {
        name: "Gràcia",
        description:
          "Discover picturesque plazas, lively local life, and a relaxed atmosphere away from the usual crowds.",
      },
      {
        name: "Olympic Port",
        description:
          "Visit this modern waterfront hub created for the 1992 Olympic Games.",
      },
    ],
    closingNarrative:
      "Each stop reveals another layer of Barcelona's history, architecture, and lively neighborhoods. From iconic landmarks to local corners, the four-hour ride finishes with a complimentary drink of your choice on a terrace—a refreshing way to experience the city sustainably.",
    pillars: [
      {
        title: "Eco-friendly bamboo bikes",
        description:
          "Handcrafted bamboo frames offer a comfortable ride and naturally absorb road vibrations.",
      },
      {
        title: "Responsible, personalized touring",
        description:
          "Small groups help respect the neighborhoods we visit, while local guides share their knowledge and passion for Barcelona.",
      },
      {
        title: "Gaudí and local life",
        description:
          "Combine Gaudí's most recognizable landmarks with the relaxed plazas and everyday life of Gràcia.",
      },
    ],
    closingCta:
      "Book the Green Tour for a sustainable journey through Barcelona's iconic sites, historic neighborhoods, and hidden treasures.",
  },
  {
    id: "street-art-alt",
    slug: "street-art-bike-tour-alternative-barcelona",
    category: "street-art",
    badge: "Street Art",
    badgeDotClass: "bg-primary-800",
    title: "Street Art by Bike | Alternative Barcelona Route",
    shortDescription:
      "Explore murals and graffiti with a local guide on a bamboo bike. A unique urban culture tour off the beaten path.",
    duration: "2 hours",
    price: "€35",
    stops: ["El Raval", "Poblenou", "Local street art"],
    image: asset("/assets/tours/StreetArt.jpg"),
    includes: ["Local guide", "Bamboo bike"],
    sitesIntro: "What you will discover on this alternative route:",
    keySites: [
      {
        name: "El Raval",
        description:
          "Explore vibrant shutter art, skate culture, and historic mural walls.",
      },
      {
        name: "Open-Air Galleries",
        description:
          "Visit legal graffiti walls and ever-changing collective art spaces.",
      },
    ],
    closingNarrative:
      "See a side of Barcelona most visitors miss—dynamic, creative, and constantly evolving.",
    pillars: [
      {
        title: "Curated Urban Art",
        description:
          "Learn the stories, techniques, and artists behind Barcelona's murals.",
      },
      {
        title: "Eco-Friendly Bamboo Bikes",
        description:
          "Glide quietly through narrow creative districts on handmade bamboo frames.",
      },
      {
        title: "Photo-Friendly Stops",
        description:
          "Plenty of time to capture iconic murals and hidden alleyways.",
      },
    ],
    closingCta:
      "Book this alternative street art route to see Barcelona's living urban canvas.",
  },
  {
    id: "street-art-urban-2",
    slug: "street-art-bike-tour-urban-culture-2",
    category: "street-art",
    badge: "Street Art · 2",
    badgeDotClass: "bg-primary-700",
    title: "Street Art Bike Tour | Urban Culture in Barcelona 2",
    shortDescription:
      "Street art by bicycle—route through Gòtic and Poblenou's industrial warehouses turned open-air mural galleries.",
    duration: "2 hours",
    price: "€35",
    stops: ["Gothic Quarter", "Poblenou"],
    image: asset("/assets/tours/StreetArt2.jpg"),
    includes: ["Local guide", "Bamboo bike"],
    sitesIntro: "Highlights along the Gòtic & Poblenou street art route:",
    keySites: [
      {
        name: "Gothic Quarter",
        description:
          "Discover playful paste-ups and hidden interventions tucked beside medieval stone.",
      },
      {
        name: "Poblenou",
        description:
          "Ride through former textile factories now covered in large-scale international murals.",
      },
    ],
    closingNarrative:
      "A vivid contrast between old-world Barcelona and its boldest contemporary creative district.",
    pillars: [
      {
        title: "Gòtic to Poblenou",
        description:
          "Two iconic neighborhoods linked by street art and urban transformation.",
      },
      {
        title: "Eco-Friendly Bamboo Bikes",
        description: "Sustainable design meets urban culture on every block.",
      },
      {
        title: "Insider Context",
        description:
          "Understand how Poblenou evolved into Barcelona's creative hub.",
      },
    ],
    closingCta:
      "Book Urban Culture 2 to ride through Gòtic and Poblenou on a handmade bamboo bike.",
  },
  {
    id: "street-art-complete-3",
    slug: "guided-street-art-tour-barcelona-3",
    category: "street-art",
    badge: "Street Art · Complete",
    badgeDotClass: "bg-emerald-700",
    title: "Guided Street Art Tour of Barcelona 3",
    shortDescription:
      "Complete street art circuit covering both Ciutat Vella and Poblenou over 5 immersive hours.",
    duration: "5 hours",
    price: "€80",
    stops: ["Gothic Quarter", "Poblenou", "El Raval", "Poble Sec"],
    image: asset("/assets/tours/StreetArt3.jpg"),
    includes: ["Local guide", "Bamboo bike", "Drinks and tapas"],
    sitesIntro: "What is covered on the complete 5-hour street art circuit:",
    keySites: [
      {
        name: "Ciutat Vella & Raval",
        description:
          "Trace the roots of Barcelona's underground art scene through historic streets.",
      },
      {
        name: "Poblenou Mural District",
        description:
          "Explore monumental murals, studios, and community art walls.",
      },
    ],
    closingNarrative:
      "The definitive deep dive for street art enthusiasts who want the full story of Barcelona's urban art movement.",
    pillars: [
      {
        title: "Complete 5-Hour Circuit",
        description:
          "No rushing—experience both the historic core and Poblenou in full.",
      },
      {
        title: "Eco-Friendly Bamboo Bikes",
        description:
          "Comfortable upright geometry built for longer city rides.",
      },
      {
        title: "Small-Group Depth",
        description:
          "Ask questions and explore hidden corners with a specialist guide.",
      },
    ],
    closingCta:
      "Book the Complete Street Art Tour for 5 hours of Barcelona's best murals and urban culture.",
  },
  {
    id: "full-barcelona-6h",
    slug: "full-barcelona-experience-6-hour-guided-tour-lunch",
    category: "culinary",
    badge: "Purple Tour",
    badgeDotClass: "bg-purple-700",
    title: "Barcelona in 1 Day | Essentials & Gastronomy Bike Tour",
    shortDescription:
      "Purple Tour. Discover Barcelona's essential landmarks, neighborhoods, and gastronomy in one full day by bamboo bike.",
    duration: "6 hours",
    price: "€100",
    stops: [
      "Ciutadella Park",
      "Arc de Triomf",
      "Port Vell",
      "Barceloneta",
      "Gothic Quarter",
      "Sagrada Família",
      "Gràcia",
      "Eixample",
      "Montjuïc",
    ],
    image: asset("/assets/tours/6-hour.jpg"),
    includes: [
      ...sharedIncludesEn.slice(0, 3),
      "A drink of your choice on a terrace",
      "A menu with a starter and main course, or a main course and dessert",
      ...sharedIncludesEn.slice(3),
    ],
    sitesIntro:
      "Explore Barcelona's essential landmarks, historic quarters, coast, and food:",
    keySites: [
      {
        name: "Ciutadella Park, Arc de Triomf & Port Vell",
        description:
          "Ride through historic landmarks and the city's old harbor.",
      },
      {
        name: "Barceloneta, Gothic Quarter & Plaça Reial",
        description:
          "Explore the seafront and historic streets around Barcelona's lively central square.",
      },
      {
        name: "Sagrada Família, Gràcia & Gaudí's Eixample",
        description:
          "Discover Gaudí's architecture, the village-like streets of Gràcia, and Casa Milà and Casa Batlló.",
      },
      {
        name: "MACBA, Plaça Catalunya, Plaça Espanya & Montjuïc",
        description:
          "See more of Barcelona's cultural landmarks and grand city viewpoints.",
      },
      {
        name: "A taste of local gastronomy",
        description:
          "Enjoy a typical local dish in a welcoming setting as part of the day.",
      },
    ],
    closingNarrative:
      "This six-hour private ride brings together Barcelona's essential sites, neighborhoods, coast, and gastronomy. Enjoy a terrace drink and a menu with a starter and main course or a main course and dessert, alongside a local guide and a sustainable bamboo bike.",
    pillars: [
      {
        title: "A full day of Barcelona",
        description:
          "Connect the city's landmarks, neighborhoods, coast, and viewpoints in one six-hour tour.",
      },
      {
        title: "Local food tasting",
        description:
          "Discover an essential part of Barcelona's culture with a typical dish in a welcoming place.",
      },
      {
        title: "Eco-Friendly Bamboo Bikes",
        description:
          "Natural vibration damping keeps a 6-hour ride effortless and enjoyable.",
      },
    ],
    closingCta:
      "Book the Purple Tour for one unforgettable day of Barcelona's essential sites, local culture, and gastronomy by bamboo bike.",
  },
];

type TourCopy = Omit<
  TourDetail,
  "id" | "slug" | "category" | "badgeDotClass" | "image" | "bookingUrl" | "bookable"
>;

const sharedIncludes: Record<Locale, string[]> = {
  en: sharedIncludesEn,
  es: [
    "Tour privado",
    "Guía personal",
    "Bicicleta de bambú",
    "Casco (opcional)",
    "Descuentos para niños y grupos; consúltanos",
    "Opción de bicicleta eléctrica",
    "Disponible todos los días del año",
    "Suplemento de 20 € para tours individuales",
  ],
  ca: [
    "Tour privat",
    "Guia personal",
    "Bicicleta de bambú",
    "Casc (opcional)",
    "Descomptes per a infants i grups; consulta'ns",
    "Opció de bicicleta elèctrica",
    "Disponible cada dia de l'any",
    "Suplement de 20 € per a tours individuals",
  ],
};

const translatedTours: Record<
  Exclude<Locale, "en">,
  Record<TourId, TourCopy> & Record<string, TourCopy>
> = {
  es: {
    "yellow-tour-5h": {
      badge: "Ruta Amarilla",
      title: "Descubre Barcelona en 5 horas | Tour en bici y tapas",
      shortDescription:
        "Ruta Amarilla. Disfruta de la cultura y la gastronomía local en bicicleta. Recorrido de 5 horas con tapas y una bebida, ideal para amantes de la buena comida.",
      duration: "5 horas",
      stops: [
        "Port Vell",
        "Barceloneta",
        "Puerto Olímpico",
        "Arc de Triomf",
        "Parc de la Ciutadella",
        "Eixample",
        "Sagrada Familia",
        "Gràcia",
      ],
      includes: [
        "Tour privado",
        "Guía personal",
        "Bicicleta de bambú",
        "Una bebida y tapas en una terraza, con recomendación del guía si lo deseas",
        "Casco (opcional)",
        "Descuentos para niños y grupos; consúltanos",
        "Opción de bicicleta eléctrica",
        "Disponible todos los días del año",
        "Suplemento de 20 € para tours individuales",
      ],
      sitesIntro:
        "Durante el recorrido podrás descubrir algunos de estos lugares destacados de Barcelona:",
      keySites: [
        {
          name: "Port Vell",
          description:
            "Comienza la ruta en el puerto histórico de Barcelona, con vistas a su animado puerto deportivo.",
        },
        {
          name: "Playa de la Barceloneta",
          description:
            "Recorre esta playa vibrante y descubre la vida local junto al mar.",
        },
        {
          name: "Puerto Olímpico",
          description:
            "Conoce este espacio creado para los Juegos Olímpicos de 1992, donde se unen deporte, historia y vida urbana.",
        },
        {
          name: "Arc de Triomf y Parc de la Ciutadella",
          description:
            "Dos lugares históricos que muestran la evolución y el patrimonio arquitectónico de la ciudad.",
        },
        {
          name: "Casa Milà (La Pedrera) y Casa Batlló",
          description:
            "Admira las obras maestras de Gaudí en el Eixample y su estilo inconfundible.",
        },
        {
          name: "Antigua plaza de toros Monumental",
          description: "Un icono cultural de la historia de Barcelona.",
        },
        {
          name: "Sagrada Familia",
          description:
            "Descubre la obra maestra de Gaudí y algunos detalles de su construcción.",
        },
        {
          name: "Gràcia",
          description:
            "Pasea por sus plazas pintorescas y disfruta de un ambiente local y relajado.",
        },
      ],
      closingNarrative:
        "Cada parada de estas cinco horas te acerca a la historia, la arquitectura y los barrios de Barcelona. El recorrido incluye una pausa gastronómica con tapas tradicionales y una bebida en una terraza local. Una manera sostenible de conocer la ciudad y sus sabores en nuestras bicicletas artesanales de bambú.",
      pillars: [
        {
          title: "Una experiencia gastronómica",
          description:
            "Disfruta de tapas tradicionales y una bebida en una terraza local, y descubre los sabores de Barcelona.",
        },
        {
          title: "Bicicletas de bambú sostenibles",
          description:
            "Nuestras bicicletas artesanales ofrecen una conducción cómoda y reflejan nuestro compromiso con un turismo responsable.",
        },
        {
          title: "Experiencia personal",
          description:
            "Un grupo reducido y un guía local te permiten descubrir historias y rincones fuera de las rutas habituales.",
        },
      ],
      closingCta:
        "Reserva la Ruta Amarilla: cinco horas para descubrir el patrimonio, la gastronomía local y la Barcelona sostenible en bicicleta de bambú.",
    },
    "red-tour-2h": {
      badge: "Ruta Roja",
      title:
        "Descubre Barcelona en 2 horas | Centro histórico y mar en bicicleta",
      shortDescription:
        "Ruta Roja. Una experiencia rápida e inmersiva para descubrir el centro de Barcelona y la costa en bicicleta de bambú con un guía local.",
      duration: "2 horas",
      price: "35 €",
      stops: [
        "Drassanes",
        "El Raval",
        "La Boqueria",
        "Port Vell",
        "Barceloneta",
        "Puerto Olímpico",
        "Parc de la Ciutadella",
        "Arc de Triomf",
        "El Born",
        "Barrio Gótico",
      ],
      includes: [
        "Tour privado con guía local",
        "Bicicleta artesanal de bambú",
        "Descuentos disponibles para niños",
        "Opción de bicicleta eléctrica",
      ],
      sitesIntro:
        "Descubre algunos de los lugares más destacados del centro y la costa de Barcelona:",
      keySites: [
        {
          name: "El Raval y el Gato de Botero",
          description:
            "Comienza en el vibrante barrio del Raval, donde se encuentra la icónica escultura Gato de Botero.",
        },
        {
          name: "La Boqueria y Port Vell",
          description:
            "Pasa junto al colorido mercado de la Boqueria y continúa hacia el puerto histórico y su puerto deportivo.",
        },
        {
          name: "Mirador marítimo y playa de la Barceloneta",
          description:
            "Disfruta de vistas panorámicas de la costa y recorre la animada playa y su barrio.",
        },
        {
          name: "Puerto Olímpico",
          description:
            "Descubre este centro marítimo creado para los Juegos Olímpicos de 1992.",
        },
        {
          name: "Parc de la Ciutadella y Arc de Triomf",
          description:
            "Pedalea por el espacio verde más conocido de Barcelona y pasa junto al lago y el icónico arco.",
        },
        {
          name: "El Born y el Barrio Gótico",
          description:
            "Termina entre calles medievales, arquitectura histórica y la animada Plaça Reial.",
        },
      ],
      closingNarrative:
        "Cada parada ofrece una mirada única a la historia y la costa de Barcelona. Los grupos privados y reducidos ayudan a respetar los espacios locales y reducir nuestro impacto. También colaboramos con entidades del barrio para organizar talleres infantiles que fomentan la conciencia medioambiental y el aprecio cultural.",
      pillars: [
        {
          title: "Una aventura única en bici de bambú",
          description:
            "Descubre Barcelona con una bicicleta artesanal cómoda y un guía local, en una ruta adaptada a tus preferencias.",
        },
        {
          title: "Experiencia a medida",
          description:
            "Disfruta de un recorrido privado que se adapta a los lugares y al ritmo que más te interesan.",
        },
        {
          title: "Ecoturismo responsable",
          description:
            "Explora respetando a las comunidades y el medio ambiente, y apoya iniciativas culturales y medioambientales locales.",
        },
      ],
      closingCta:
        "Reserva la Ruta Roja y descubre los barrios, las calles y los monumentos de Barcelona en una experiencia inmersiva de solo dos horas.",
    },
    "blue-tour-3h": {
      badge: "Ruta Azul",
      title: "Descubre Barcelona en 3 horas | Tour privado en bicicleta",
      shortDescription:
        "Ruta Azul. Descubre la esencia de Barcelona en nuestro tour privado más popular, entre monumentos emblemáticos y el paseo marítimo.",
      duration: "3 horas",
      price: "47 €",
      stops: [
        "Drassanes",
        "Ciutat Vella",
        "Port Vell",
        "Barceloneta",
        "Puerto Olímpico",
        "Parc de la Ciutadella",
        "Arc de Triomf",
        "Sagrada Familia",
        "Barrio Gótico",
      ],
      includes: [
        "Tour privado con guía local",
        "Bicicleta artesanal de bambú",
        "Descuentos disponibles para niños",
        "Opción de bicicleta eléctrica",
      ],
      sitesIntro:
        "Combina el centro histórico de Barcelona, el paseo marítimo y los monumentos de Gaudí:",
      keySites: [
        {
          name: "Port Vell y playa de la Barceloneta",
          description:
            "Comienza en el puerto histórico y recorre la animada playa junto al Mediterráneo.",
        },
        {
          name: "Sagrada Familia",
          description:
            "Descubre la obra maestra arquitectónica de Gaudí y conoce detalles de su construcción.",
        },
        {
          name: "Ciutat Vella y Plaça Reial",
          description:
            "Sumérgete en el corazón histórico de Barcelona y en su animada plaza.",
        },
        {
          name: "Puerto Olímpico",
          description:
            "Visita este símbolo de la Barcelona moderna, creado para los Juegos Olímpicos de 1992.",
        },
        {
          name: "Parc de la Ciutadella y Arc de Triomf",
          description:
            "Dos lugares históricos que muestran la transformación y el patrimonio arquitectónico de la ciudad.",
        },
        {
          name: "Antigua plaza de toros Monumental",
          description:
            "Descubre un icono cultural de la historia de Barcelona.",
        },
      ],
      closingNarrative:
        "Nuestro tour privado más equilibrado: permite conocer la historia y la arquitectura de Barcelona con un ritmo relajado y sin prisas.",
      pillars: [
        {
          title: "Un ritmo a tu medida",
          description:
            "Detente para hacer fotos, tomar un café o conocer mejor la arquitectura cuando quieras.",
        },
        {
          title: "Bicicletas de bambú sostenibles",
          description:
            "Fabricadas artesanalmente en Barcelona para disfrutar de una conducción cómoda.",
        },
        {
          title: "Historias locales",
          description:
            "Descubre detalles que van más allá de las guías con un guía local apasionado.",
        },
      ],
      closingCta:
        "Reserva la Ruta Azul y descubre Barcelona a tu propio ritmo.",
    },
    "green-tour-4h": {
      badge: "Ruta Verde",
      title: "Explora Barcelona en 4 horas | Sigue los pasos de Gaudí",
      shortDescription:
        "Ruta Verde. Sigue los pasos de Gaudí por el Eixample, la Sagrada Familia y barrios auténticos de Barcelona, con una bebida en una terraza.",
      duration: "4 horas",
      stops: [
        "Port Vell",
        "Barceloneta",
        "Sagrada Familia",
        "Casa Milà",
        "Casa Batlló",
        "Arc de Triomf",
        "Parc de la Ciutadella",
        "Gràcia",
        "Puerto Olímpico",
      ],
      includes: [
        "Tour privado",
        "Guía personal",
        "Bicicleta de bambú",
        "Una bebida a elegir en una terraza",
        "Casco opcional",
        "Descuentos para niños y grupos",
        "Opción de bicicleta eléctrica",
        "Disponible a diario, todo el año",
        "Suplemento de 20 € para tours individuales",
      ],
      sitesIntro:
        "Sigue los pasos de Gaudí y descubre la costa, los monumentos y los barrios de Barcelona:",
      keySites: [
        {
          name: "Port Vell y playa de la Barceloneta",
          description:
            "Comienza en el puerto histórico de Barcelona y recorre su animada costa.",
        },
        {
          name: "Sagrada Familia",
          description:
            "Descubre la obra maestra arquitectónica de Gaudí y algunos detalles de su construcción.",
        },
        {
          name: "Casa Milà (La Pedrera) y Casa Batlló",
          description:
            "Admira las obras modernistas de Gaudí en el barrio del Eixample.",
        },
        {
          name: "Arc de Triomf y Parc de la Ciutadella",
          description:
            "Dos lugares históricos que muestran la transformación y el patrimonio arquitectónico de la ciudad.",
        },
        {
          name: "Gràcia",
          description:
            "Descubre sus plazas pintorescas, la vida local y un ambiente relajado lejos de las multitudes.",
        },
        {
          name: "Puerto Olímpico",
          description:
            "Visita este centro marítimo moderno creado para los Juegos Olímpicos de 1992.",
        },
      ],
      closingNarrative:
        "Cada parada revela una nueva capa de la historia, la arquitectura y los barrios de Barcelona. Desde monumentos emblemáticos hasta rincones locales, la ruta de cuatro horas termina con una bebida a elegir en una terraza: una manera refrescante y sostenible de vivir la ciudad.",
      pillars: [
        {
          title: "Bicicletas de bambú ecológicas",
          description:
            "Los cuadros artesanales de bambú ofrecen una conducción cómoda y absorben las vibraciones del camino.",
        },
        {
          title: "Tour responsable y personalizado",
          description:
            "Los grupos reducidos ayudan a respetar los barrios que visitamos, mientras los guías locales comparten su pasión por Barcelona.",
        },
        {
          title: "Gaudí y la vida local",
          description:
            "Combina los monumentos más conocidos de Gaudí con las plazas relajadas y la vida cotidiana de Gràcia.",
        },
      ],
      closingCta:
        "Reserva la Ruta Verde para disfrutar de un recorrido sostenible por los lugares emblemáticos, los barrios históricos y los rincones de Barcelona.",
    },
    "street-art-alt": {
      badge: "Arte urbano",
      title: "Arte urbano en bicicleta | Ruta alternativa por Barcelona",
      shortDescription:
        "Descubre murales y grafitis con un guía local en bicicleta de bambú, en una ruta urbana diferente y fuera de los recorridos habituales.",
      duration: "2 horas",
      price: "35 €",
      stops: ["El Raval", "Poblenou", "Arte urbano local"],
      includes: ["Guía local", "Bicicleta de bambú"],
      sitesIntro:
        "Descubre nuestros tours de arte urbano, creados junto a la asociación local Street Art Barcelona:",
      keySites: [
        {
          name: "El Raval",
          description:
            "Descubre persianas decoradas, cultura skate y murales históricos.",
        },
        {
          name: "Galerías al aire libre",
          description:
            "Visita muros de grafiti y espacios artísticos colectivos que cambian constantemente.",
        },
      ],
      closingNarrative:
        "Descubre una Barcelona que muchos visitantes no llegan a conocer: dinámica, creativa y en constante evolución.",
      pillars: [
        {
          title: "Arte urbano seleccionado",
          description:
            "Conoce las historias, técnicas y artistas que hay detrás de los murales de Barcelona.",
        },
        {
          title: "Bicicletas de bambú sostenibles",
          description:
            "Recorre con tranquilidad los barrios creativos en cuadros artesanales de bambú.",
        },
        {
          title: "Paradas para fotografiar",
          description:
            "Tendrás tiempo para fotografiar murales y rincones escondidos.",
        },
      ],
      closingCta:
        "Reserva esta ruta alternativa de arte urbano y descubre el lienzo vivo de Barcelona.",
    },
    "street-art-urban-2": {
      badge: "Arte urbano · 2",
      title: "Arte urbano en bicicleta | Gòtic y Poblenou",
      shortDescription:
        "Descubre obras de artistas locales en barrios alternativos como el Gòtic y el Poblenou, con una bicicleta de bambú sostenible.",
      duration: "2 horas",
      price: "35 €",
      stops: ["Gòtic", "Poblenou"],
      includes: ["Guía local", "Bicicleta de bambú"],
      sitesIntro:
        "Descubre nuestros tours de arte urbano, creados junto a la asociación local Street Art Barcelona:",
      keySites: [
        {
          name: "Barrio Gótico",
          description:
            "Descubre carteles artísticos e intervenciones escondidas junto a las piedras medievales.",
        },
        {
          name: "Poblenou",
          description:
            "Recorre antiguas fábricas textiles cubiertas de grandes murales internacionales.",
        },
      ],
      closingNarrative:
        "Un contraste vibrante entre la Barcelona histórica y uno de sus barrios creativos más atrevidos.",
      pillars: [
        {
          title: "Del Gòtic al Poblenou",
          description:
            "Dos barrios emblemáticos unidos por el arte urbano y la transformación de la ciudad.",
        },
        {
          title: "Bicicletas de bambú sostenibles",
          description: "Diseño sostenible y cultura urbana en cada tramo.",
        },
        {
          title: "Contexto local",
          description:
            "Descubre cómo Poblenou se convirtió en un centro creativo de Barcelona.",
        },
      ],
      closingCta:
        "Reserva Cultura Urbana 2 y recorre el Gòtic y Poblenou en una bicicleta artesanal de bambú.",
    },
    "street-art-complete-3": {
      badge: "Arte urbano · Completo",
      title: "Tour guiado de arte urbano por Barcelona | Ruta completa",
      shortDescription:
        "Un recorrido completo de cinco horas por el arte urbano de Ciutat Vella, Poblenou, el Raval y Poble Sec, con bebidas y tapas.",
      duration: "5 horas",
      price: "80 €",
      stops: ["Barrio Gótico", "Poblenou", "El Raval", "Poble Sec"],
      includes: ["Guía local", "Bicicleta de bambú", "Bebidas y tapas"],
      sitesIntro:
        "Descubre el contraste entre la Barcelona antigua y el arte urbano contemporáneo:",
      keySites: [
        {
          name: "Ciutat Vella y Raval",
          description:
            "Sigue los orígenes de la escena artística alternativa por las calles históricas.",
        },
        {
          name: "Distrito de murales de Poblenou",
          description:
            "Descubre grandes murales, estudios y espacios de arte comunitario.",
        },
      ],
      closingNarrative:
        "La ruta ideal para quienes quieren profundizar en la historia del arte urbano de Barcelona.",
      pillars: [
        {
          title: "Circuito completo de cinco horas",
          description: "Recorre sin prisas el centro histórico y Poblenou.",
        },
        {
          title: "Bicicletas de bambú sostenibles",
          description:
            "Una geometría cómoda, pensada para rutas urbanas más largas.",
        },
        {
          title: "En grupo reducido",
          description:
            "Pregunta y explora rincones escondidos con un guía especializado.",
        },
      ],
      closingCta:
        "Reserva el tour completo y descubre durante cinco horas los murales y la cultura urbana de Barcelona.",
    },
    "full-barcelona-6h": {
      badge: "Ruta Morada",
      title: "Barcelona en 1 día | Tour de esenciales y gastronomía",
      shortDescription:
        "Una ruta privada de seis horas por los lugares esenciales, barrios, costa y gastronomía de Barcelona.",
      duration: "6 horas",
      price: "100 €",
      stops: [
        "Parc de la Ciutadella",
        "Arc de Triomf",
        "Port Vell",
        "Barceloneta",
        "Barrio Gótico",
        "Sagrada Familia",
        "Gràcia",
        "Eixample",
        "Montjuïc",
      ],
      includes: [
        "Tour privado",
        "Guía personal",
        "Bicicleta de bambú",
        "Una bebida a elegir en una terraza",
        "Menú con entrante y plato principal o plato principal y postre",
        "Casco opcional",
        "Descuentos para niños y grupos",
        "Opción de bicicleta eléctrica",
        "Disponible a diario, todo el año",
        "Suplemento de 20 € para tours individuales",
      ],
      sitesIntro:
        "Descubre los lugares esenciales, los barrios históricos, la costa y la gastronomía de Barcelona:",
      keySites: [
        {
          name: "Parc de la Ciutadella, Arc de Triomf y Port Vell",
          description:
            "Pedalea entre lugares históricos y el antiguo puerto de la ciudad.",
        },
        {
          name: "Barceloneta, Barrio Gótico y Plaça Reial",
          description:
            "Explora la costa y las calles históricas alrededor de una plaza llena de vida.",
        },
        {
          name: "Sagrada Familia, Gràcia y Eixample",
          description:
            "Descubre la arquitectura de Gaudí, el ambiente de Gràcia y la Casa Milà y Casa Batlló.",
        },
        {
          name: "MACBA, Plaça Catalunya, Plaça Espanya y Montjuïc",
          description:
            "Conoce otros lugares culturales y miradores emblemáticos de Barcelona.",
        },
        {
          name: "Degustación de gastronomía local",
          description:
            "Descubre una parte esencial de la cultura barcelonesa con un plato típico en un lugar acogedor.",
        },
      ],
      closingNarrative:
        "Esta ruta privada de seis horas reúne los lugares esenciales, los barrios, la costa y la gastronomía de Barcelona. Disfruta de una bebida en una terraza y de un menú con entrante y plato principal o plato principal y postre, junto a un guía local y en una bicicleta sostenible de bambú.",
      pillars: [
        {
          title: "Un día completo en Barcelona",
          description:
            "Conecta los monumentos, barrios, costa y miradores de la ciudad en un tour de seis horas.",
        },
        {
          title: "Degustación de gastronomía local",
          description:
            "Descubre una parte esencial de la cultura barcelonesa con un plato típico en un lugar acogedor.",
        },
        {
          title: "Bicicletas de bambú sostenibles",
          description:
            "La absorción natural de las vibraciones ayuda a disfrutar cómodamente de una ruta de seis horas.",
        },
      ],
      closingCta:
        "Reserva la Ruta Morada para vivir un día inolvidable de lugares esenciales, cultura local y gastronomía en bicicleta de bambú.",
    },
  },
  ca: {
    "yellow-tour-5h": {
      badge: "Ruta Groga",
      title: "Tasta Barcelona en 5 hores | Tour amb bici i tapes",
      shortDescription:
        "Ruta Groga. Gaudeix de la cultura i la gastronomia local amb bicicleta. Recorregut de cinc hores amb tapes i una beguda, ideal per als amants del bon menjar.",
      duration: "5 hores",
      stops: [
        "Port Vell",
        "Barceloneta",
        "Eixample",
        "Sagrada Família",
        "Gràcia",
      ],
      includes: [
        "Tour privat",
        "Guia personal",
        "Bicicleta de bambú",
        "Una beguda i tapes en una terrassa, amb recomanació del guia si ho vols",
        "Casc (opcional)",
        "Descomptes per a infants i grups; consulta'ns",
        "Opció de bicicleta elèctrica",
        "Disponible cada dia de l'any",
        "Suplement de 20 € per a tours individuals",
      ],
      sitesIntro:
        "Durant el recorregut podràs descobrir alguns d'aquests llocs destacats de Barcelona:",
      keySites: [
        {
          name: "Port Vell",
          description:
            "Comença la ruta al port històric de Barcelona, amb vistes al port esportiu.",
        },
        {
          name: "Platja de la Barceloneta",
          description:
            "Recorre aquesta platja vibrant i descobreix la vida local vora el mar.",
        },
        {
          name: "Port Olímpic",
          description:
            "Coneix aquest espai creat per als Jocs Olímpics del 1992, on es troben esport, història i vida urbana.",
        },
        {
          name: "Arc de Triomf i Parc de la Ciutadella",
          description:
            "Dos llocs històrics que mostren l'evolució i el patrimoni arquitectònic de la ciutat.",
        },
        {
          name: "Casa Milà (La Pedrera) i Casa Batlló",
          description:
            "Admira les obres mestres de Gaudí a l'Eixample i el seu estil inconfusible.",
        },
        {
          name: "Antiga plaça de toros Monumental",
          description: "Una icona cultural de la història de Barcelona.",
        },
        {
          name: "Sagrada Família",
          description:
            "Descobreix l'obra mestra de Gaudí i alguns detalls de la seva construcció.",
        },
        {
          name: "Gràcia",
          description:
            "Passeja per les seves places pintoresques i gaudeix d'un ambient local i tranquil.",
        },
      ],
      closingNarrative:
        "Cada parada d'aquestes cinc hores t'acosta a la història, l'arquitectura i els barris de Barcelona. El recorregut inclou una pausa gastronòmica amb tapes tradicionals i una beguda en una terrassa local. Una manera sostenible de conèixer la ciutat i els seus sabors amb les nostres bicicletes artesanals de bambú.",
      pillars: [
        {
          title: "Una experiència gastronòmica",
          description:
            "Gaudeix de tapes tradicionals i una beguda en una terrassa local, i descobreix els sabors de Barcelona.",
        },
        {
          title: "Bicicletes de bambú sostenibles",
          description:
            "Les nostres bicicletes artesanals ofereixen una conducció còmoda i reflecteixen el nostre compromís amb el turisme responsable.",
        },
        {
          title: "Experiència personal",
          description:
            "Un grup reduït i un guia local et permeten descobrir històries i racons fora de les rutes habituals.",
        },
      ],
      closingCta:
        "Reserva la Ruta Groga: cinc hores per descobrir el patrimoni, la gastronomia local i la Barcelona sostenible amb bicicleta de bambú.",
    },
    "red-tour-2h": {
      badge: "Ruta Vermella",
      title:
        "Descobreix Barcelona en 2 hores | Centre històric i mar amb bicicleta",
      shortDescription:
        "Ruta Vermella. Una experiència ràpida i immersiva per descobrir el centre de Barcelona i la costa amb una bicicleta de bambú i un guia local.",
      duration: "2 hores",
      price: "35 €",
      stops: [
        "Drassanes",
        "El Raval",
        "La Boqueria",
        "Port Vell",
        "Barceloneta",
        "Port Olímpic",
        "Parc de la Ciutadella",
        "Arc de Triomf",
        "El Born",
        "Barri Gòtic",
      ],
      includes: [
        "Tour privat amb guia local",
        "Bicicleta artesanal de bambú",
        "Descomptes disponibles per a infants",
        "Opció de bicicleta elèctrica",
      ],
      sitesIntro:
        "Descobreix alguns dels llocs més destacats del centre i la costa de Barcelona:",
      keySites: [
        {
          name: "El Raval i el Gat de Botero",
          description:
            "Comença al vibrant barri del Raval, on trobaràs l'icònica escultura del Gat de Botero.",
        },
        {
          name: "La Boqueria i Port Vell",
          description:
            "Passa pel colorit mercat de la Boqueria i continua cap al port històric i el seu port esportiu.",
        },
        {
          name: "Mirador marítim i platja de la Barceloneta",
          description:
            "Gaudeix de vistes panoràmiques de la costa i recorre la platja i el seu barri animat.",
        },
        {
          name: "Port Olímpic",
          description:
            "Descobreix aquest centre marítim creat per als Jocs Olímpics del 1992.",
        },
        {
          name: "Parc de la Ciutadella i Arc de Triomf",
          description:
            "Pedala pel principal espai verd de Barcelona i passa vora el llac i l'icònic arc.",
        },
        {
          name: "El Born i el Barri Gòtic",
          description:
            "Acaba entre carrers medievals, arquitectura històrica i la animada plaça Reial.",
        },
      ],
      closingNarrative:
        "Cada parada ofereix una mirada única a la història i la costa de Barcelona. Els grups privats i reduïts ajuden a respectar els espais locals i a reduir l'impacte. També col·laborem amb entitats del barri per organitzar tallers per a infants que fomenten la consciència ambiental i l'apreciació cultural.",
      pillars: [
        {
          title: "Una aventura única amb bicicleta de bambú",
          description:
            "Descobreix Barcelona amb una bicicleta artesanal còmoda i un guia local, en una ruta adaptada a les teves preferències.",
        },
        {
          title: "Experiència a mida",
          description:
            "Gaudeix d'un recorregut privat adaptat als llocs i al ritme que més t'interessen.",
        },
        {
          title: "Ecoturisme responsable",
          description:
            "Explora respectant les comunitats i el medi ambient, i dona suport a iniciatives culturals i ambientals locals.",
        },
      ],
      closingCta:
        "Reserva la Ruta Vermella i descobreix els barris, els carrers i els monuments de Barcelona en una experiència immersiva de només dues hores.",
    },
    "blue-tour-3h": {
      badge: "Ruta Blava",
      title: "Descobreix Barcelona en 3 hores | Tour privat amb bicicleta",
      shortDescription:
        "Ruta Blava. Descobreix l'essència de Barcelona en el nostre tour privat més popular, entre monuments emblemàtics i el passeig marítim.",
      duration: "3 hores",
      price: "47 €",
      stops: [
        "Drassanes",
        "Ciutat Vella",
        "Port Vell",
        "Barceloneta",
        "Port Olímpic",
        "Parc de la Ciutadella",
        "Arc de Triomf",
        "Sagrada Família",
        "Barri Gòtic",
      ],
      includes: [
        "Tour privat amb guia local",
        "Bicicleta artesanal de bambú",
        "Descomptes disponibles per a infants",
        "Opció de bicicleta elèctrica",
      ],
      sitesIntro:
        "Combina el centre històric de Barcelona, el passeig marítim i els monuments de Gaudí:",
      keySites: [
        {
          name: "Port Vell i platja de la Barceloneta",
          description:
            "Comença al port històric i recorre la platja animada vora la Mediterrània.",
        },
        {
          name: "Sagrada Família",
          description:
            "Descobreix l'obra mestra arquitectònica de Gaudí i coneix detalls de la seva construcció.",
        },
        {
          name: "Ciutat Vella i plaça Reial",
          description:
            "Submergeix-te en el cor històric de Barcelona i la seva plaça plena de vida.",
        },
        {
          name: "Port Olímpic",
          description:
            "Visita aquest símbol de la Barcelona moderna, creat per als Jocs Olímpics del 1992.",
        },
        {
          name: "Parc de la Ciutadella i Arc de Triomf",
          description:
            "Dos llocs històrics que mostren la transformació i el patrimoni arquitectònic de la ciutat.",
        },
        {
          name: "Antiga plaça de toros Monumental",
          description:
            "Descobreix una icona cultural de la història de Barcelona.",
        },
      ],
      closingNarrative:
        "El nostre tour privat més equilibrat: permet conèixer la història i l'arquitectura de Barcelona amb un ritme relaxat i sense presses.",
      pillars: [
        {
          title: "Un ritme a la teva mida",
          description:
            "Atura't per fer fotos, prendre un cafè o conèixer millor l'arquitectura quan vulguis.",
        },
        {
          title: "Bicicletes de bambú sostenibles",
          description:
            "Fetes artesanalment a Barcelona per gaudir d'una conducció còmoda.",
        },
        {
          title: "Històries locals",
          description:
            "Descobreix detalls que van més enllà de les guies amb un guia local apassionat.",
        },
      ],
      closingCta: "Reserva la Ruta Blava i descobreix Barcelona al teu ritme.",
    },
    "green-tour-4h": {
      badge: "Ruta Verda",
      title: "Explora Barcelona en 4 hores | Segueix les passes de Gaudí",
      shortDescription:
        "Ruta Verda. Segueix les passes de Gaudí per l'Eixample, la Sagrada Família i barris autèntics de Barcelona, amb una beguda en una terrassa.",
      duration: "4 hores",
      stops: [
        "Port Vell",
        "Barceloneta",
        "Sagrada Família",
        "Casa Milà",
        "Casa Batlló",
        "Arc de Triomf",
        "Parc de la Ciutadella",
        "Gràcia",
        "Port Olímpic",
      ],
      includes: [
        "Tour privat",
        "Guia personal",
        "Bicicleta de bambú",
        "Una beguda a triar en una terrassa",
        "Casc opcional",
        "Descomptes per a infants i grups",
        "Opció de bicicleta elèctrica",
        "Disponible cada dia, tot l'any",
        "Suplement de 20 € per a tours individuals",
      ],
      sitesIntro:
        "Segueix les passes de Gaudí i descobreix la costa, els monuments i els barris de Barcelona:",
      keySites: [
        {
          name: "Port Vell i platja de la Barceloneta",
          description:
            "Comença al port històric de Barcelona i recorre la seva costa animada.",
        },
        {
          name: "Sagrada Família",
          description:
            "Descobreix l'obra mestra arquitectònica de Gaudí i alguns detalls de la seva construcció.",
        },
        {
          name: "Casa Milà (La Pedrera) i Casa Batlló",
          description:
            "Admira les obres modernistes de Gaudí al barri de l'Eixample.",
        },
        {
          name: "Arc de Triomf i Parc de la Ciutadella",
          description:
            "Dos llocs històrics que mostren la transformació i el patrimoni arquitectònic de la ciutat.",
        },
        {
          name: "Gràcia",
          description:
            "Descobreix places pintoresques, vida local i un ambient relaxat lluny de les multituds.",
        },
        {
          name: "Port Olímpic",
          description:
            "Visita aquest centre marítim modern creat per als Jocs Olímpics del 1992.",
        },
      ],
      closingNarrative:
        "Cada parada revela una nova capa de la història, l'arquitectura i els barris de Barcelona. Des de monuments emblemàtics fins a racons locals, la ruta de quatre hores acaba amb una beguda a triar en una terrassa: una manera refrescant i sostenible de viure la ciutat.",
      pillars: [
        {
          title: "Bicicletes de bambú ecològiques",
          description:
            "Els quadres artesanals de bambú ofereixen una conducció còmoda i absorbeixen les vibracions del camí.",
        },
        {
          title: "Tour responsable i personalitzat",
          description:
            "Els grups reduïts ajuden a respectar els barris que visitem, mentre els guies locals comparteixen la seva passió per Barcelona.",
        },
        {
          title: "Gaudí i la vida local",
          description:
            "Combina els monuments més coneguts de Gaudí amb les places relaxades i la vida quotidiana de Gràcia.",
        },
      ],
      closingCta:
        "Reserva la Ruta Verda per gaudir d'un recorregut sostenible pels llocs emblemàtics, els barris històrics i els racons de Barcelona.",
    },
    "street-art-alt": {
      badge: "Art urbà",
      title: "Art urbà amb bicicleta | Ruta alternativa per Barcelona",
      shortDescription:
        "Descobreix murals i grafits amb un guia local en bicicleta de bambú, en una ruta urbana diferent i fora dels recorreguts habituals.",
      duration: "2 hores",
      price: "35 €",
      stops: ["El Raval", "Poblenou", "Art urbà local"],
      includes: ["Guia local", "Bicicleta de bambú"],
      sitesIntro:
        "Descobreix els nostres tours d'art urbà, creats amb l'associació local Street Art Barcelona:",
      keySites: [
        {
          name: "El Raval",
          description:
            "Descobreix persianes decorades, cultura skate i murals històrics.",
        },
        {
          name: "Galeries a l'aire lliure",
          description:
            "Visita murs de grafit i espais artístics col·lectius que canvien constantment.",
        },
      ],
      closingNarrative:
        "Descobreix una Barcelona que molts visitants no arriben a conèixer: dinàmica, creativa i en evolució constant.",
      pillars: [
        {
          title: "Art urbà seleccionat",
          description:
            "Coneix les històries, tècniques i artistes que hi ha darrere dels murals de Barcelona.",
        },
        {
          title: "Bicicletes de bambú sostenibles",
          description:
            "Recorre amb tranquil·litat els barris creatius amb quadres artesanals de bambú.",
        },
        {
          title: "Parades per fotografiar",
          description: "Tindràs temps per fotografiar murals i racons amagats.",
        },
      ],
      closingCta:
        "Reserva aquesta ruta alternativa d'art urbà i descobreix el llenç viu de Barcelona.",
    },
    "street-art-urban-2": {
      badge: "Art urbà · 2",
      title: "Art urbà amb bicicleta | Gòtic i Poblenou",
      shortDescription:
        "Descobreix obres d'artistes locals en barris alternatius com el Gòtic i el Poblenou, amb una bicicleta de bambú sostenible.",
      duration: "2 hores",
      price: "35 €",
      stops: ["Gòtic", "Poblenou"],
      includes: ["Guia local", "Bicicleta de bambú"],
      sitesIntro:
        "Descobreix els nostres tours d'art urbà, creats amb l'associació local Street Art Barcelona:",
      keySites: [
        {
          name: "Barri Gòtic",
          description:
            "Descobreix enganxines artístiques i intervencions amagades al costat de les pedres medievals.",
        },
        {
          name: "Poblenou",
          description:
            "Recorre antigues fàbriques tèxtils cobertes de grans murals internacionals.",
        },
      ],
      closingNarrative:
        "Un contrast vibrant entre la Barcelona històrica i un dels seus barris creatius més atrevits.",
      pillars: [
        {
          title: "Del Gòtic al Poblenou",
          description:
            "Dos barris emblemàtics units per l'art urbà i la transformació de la ciutat.",
        },
        {
          title: "Bicicletes de bambú sostenibles",
          description: "Disseny sostenible i cultura urbana a cada tram.",
        },
        {
          title: "Context local",
          description:
            "Descobreix com el Poblenou es va convertir en un centre creatiu de Barcelona.",
        },
      ],
      closingCta:
        "Reserva Cultura Urbana 2 i recorre el Gòtic i el Poblenou amb una bicicleta artesanal de bambú.",
    },
    "street-art-complete-3": {
      badge: "Art urbà · Complet",
      title: "Tour guiat d'art urbà per Barcelona | Ruta completa",
      shortDescription:
        "Un recorregut de cinc hores per l'art urbà del Barri Gòtic, Poblenou, el Raval i Poble Sec, amb begudes i tapes.",
      duration: "5 hores",
      price: "80 €",
      stops: ["Barri Gòtic", "Poblenou", "El Raval", "Poble Sec"],
      includes: ["Guia local", "Bicicleta de bambú", "Begudes i tapes"],
      sitesIntro:
        "Descobreix el contrast entre la Barcelona antiga i l'art urbà contemporani:",
      keySites: [
        {
          name: "Ciutat Vella i el Raval",
          description:
            "Segueix els orígens de l'escena artística alternativa pels carrers històrics.",
        },
        {
          name: "Districte de murals del Poblenou",
          description:
            "Descobreix grans murals, estudis i espais d'art comunitari.",
        },
      ],
      closingNarrative:
        "La ruta ideal per a qui vol aprofundir en la història de l'art urbà de Barcelona.",
      pillars: [
        {
          title: "Circuit complet de cinc hores",
          description:
            "Recorre sense presses el centre històric i el Poblenou.",
        },
        {
          title: "Bicicletes de bambú sostenibles",
          description:
            "Una geometria còmoda, pensada per a rutes urbanes més llargues.",
        },
        {
          title: "En grup reduït",
          description:
            "Pregunta i explora racons amagats amb un guia especialitzat.",
        },
      ],
      closingCta:
        "Reserva el tour complet i descobreix durant cinc hores els murals i la cultura urbana de Barcelona.",
    },
    "full-barcelona-6h": {
      badge: "Ruta Lila",
      title: "Barcelona en 1 dia | Tour d'essencials i gastronomia",
      shortDescription:
        "Una ruta privada de sis hores pels llocs essencials, els barris, la costa i la gastronomia de Barcelona.",
      duration: "6 hores",
      price: "100 €",
      stops: [
        "Parc de la Ciutadella",
        "Arc de Triomf",
        "Port Vell",
        "Barceloneta",
        "Barri Gòtic",
        "Sagrada Família",
        "Gràcia",
        "Eixample",
        "Montjuïc",
      ],
      includes: [
        "Tour privat",
        "Guia personal",
        "Bicicleta de bambú",
        "Una beguda a triar en una terrassa",
        "Menú amb entrant i plat principal o plat principal i postres",
        "Casc opcional",
        "Descomptes per a infants i grups",
        "Opció de bicicleta elèctrica",
        "Disponible cada dia, tot l'any",
        "Suplement de 20 € per a tours individuals",
      ],
      sitesIntro:
        "Descobreix els llocs essencials, els barris històrics, la costa i la gastronomia de Barcelona:",
      keySites: [
        {
          name: "Parc de la Ciutadella, Arc de Triomf i Port Vell",
          description:
            "Pedala entre llocs històrics i l'antic port de la ciutat.",
        },
        {
          name: "Barceloneta, Barri Gòtic i Plaça Reial",
          description:
            "Explora la costa i els carrers històrics al voltant d'una plaça plena de vida.",
        },
        {
          name: "Sagrada Família, Gràcia i Eixample",
          description:
            "Descobreix l'arquitectura de Gaudí, l'ambient de Gràcia i la Casa Milà i la Casa Batlló.",
        },
        {
          name: "MACBA, plaça de Catalunya, plaça d'Espanya i Montjuïc",
          description:
            "Coneix altres espais culturals i miradors emblemàtics de Barcelona.",
        },
        {
          name: "Tast de gastronomia local",
          description:
            "Descobreix una part essencial de la cultura barcelonina amb un plat típic en un lloc acollidor.",
        },
      ],
      closingNarrative:
        "Aquesta ruta privada de sis hores reuneix els llocs essencials, els barris, la costa i la gastronomia de Barcelona. Gaudeix d'una beguda en una terrassa i d'un menú amb entrant i plat principal o plat principal i postres, amb un guia local i una bicicleta sostenible de bambú.",
      pillars: [
        {
          title: "Un dia complet a Barcelona",
          description:
            "Connecta els monuments, els barris, la costa i els miradors de la ciutat en un tour de sis hores.",
        },
        {
          title: "Tast de gastronomia local",
          description:
            "Descobreix una part essencial de la cultura barcelonina amb un plat típic en un lloc acollidor.",
        },
        {
          title: "Bicicletes de bambú sostenibles",
          description:
            "L'absorció natural de les vibracions ajuda a gaudir còmodament d'una ruta de sis hores.",
        },
      ],
      closingCta:
        "Reserva la Ruta Lila per viure un dia inoblidable de llocs essencials, cultura local i gastronomia amb bicicleta de bambú.",
    },
  },
};

export function getTours(locale: Locale): TourDetail[] {
  if (locale === "en") return toursEn;
  return toursEn.map((tour) => ({
    ...tour,
    ...translatedTours[locale][tour.id],
  }));
}

export function getTourBySlug(
  slug: string,
  locale: Locale,
): TourDetail | undefined {
  return getTours(locale).find((tour) => tour.slug === slug);
}

export function getAllTourSlugParams(): { lang: Locale; slug: string }[] {
  const tours = getTours(locales[0]);
  return locales.flatMap((lang) =>
    tours.map((tour) => ({ lang, slug: tour.slug })),
  );
}
