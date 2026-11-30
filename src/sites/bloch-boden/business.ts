export type Locale = "de" | "en";

export interface BilingualText {
  de: string;
  en: string;
}

export interface ServiceFAQ {
  question: BilingualText;
  answer: BilingualText;
}

export interface ServiceItem {
  slug: string;
  name: BilingualText;
  shortDescription: BilingualText;
  seoTitle: BilingualText;
  seoDescription: BilingualText;
  overview: BilingualText;
  craftDetails: BilingualText;
  suitableFor: { de: string[]; en: string[] };
  benefits: { de: string[]; en: string[] };
  faqs: ServiceFAQ[];
  image: string;
  imageAlt: BilingualText;
}

export interface GalleryItem {
  id: string;
  src: string;
  title: BilingualText;
  category: "commercial" | "residential" | "wetroom";
  categoryLabel: BilingualText;
  verifiedReference: boolean;
  caption: BilingualText;
  aspect: "landscape" | "portrait" | "wide";
}

export const BUSINESS = {
  name: "Bloch Bodenbeläge & Parkett",
  owner: "Frank Bloch",
  street: "Arster Heerstr. 42",
  postalCode: "28279",
  city: "Bremen",
  country: "Deutschland",
  countryEn: "Germany",
  phoneDisplay: "+49 (0)4 21 / 87 18 95 03",
  phoneShort: "0421 / 87 18 95 03",
  phoneHref: "tel:+4942187189503",
  email: "office@frank-bloch.de",
  emailHref: "mailto:office@frank-bloch.de",
  websiteUrl: "https://www.bloch-boden.de",
  vatId: "DE249609606",
  businessId: "DE249609606",
  experienceYears: 35,
  regionDe: "Bremen und umzu",
  regionEn: "Bremen and surrounding areas",
  geo: {
    latitude: 53.0308,
    longitude: 8.8364,
  },
} as const;

export const SERVICES: ServiceItem[] = [
  {
    slug: "parkett",
    name: { de: "Parkett", en: "Parquet Flooring" },
    shortDescription: {
      de: "Fachgerechte Verlegung langlebiger Echtholz-Parkettböden für Wohn- und Geschäftsräume in Bremen.",
      en: "Expert installation of durable real-wood parquet floors for residential and commercial interiors in Bremen.",
    },
    seoTitle: {
      de: "Parkett verlegen Bremen | Bloch Bodenbeläge & Parkett",
      en: "Parquet Installation Bremen | Bloch Bodenbeläge & Parkett",
    },
    seoDescription: {
      de: "Professionelle Parkettverlegung in Bremen mit über 35 Jahren Erfahrung. Persönliche Beratung vor Ort durch Frank Bloch.",
      en: "Professional parquet installation in Bremen backed by over 35 years of flooring expertise. Personal consultation by Frank Bloch.",
    },
    overview: {
      de: "Parkett verbindet natürliche Ästhetik mit außergewöhnlicher Langlebigkeit. Ob klassisches Stabparkett, Fischgrätmuster oder ruhige Schiffsboden-Optik — wir prüfen Ihren Untergrund sorgfältig, beraten Sie persönlich zur passenden Holzart und Verlegeart und setzen Ihr Projekt präzise um.",
      en: "Parquet unites natural warmth with lasting architectural durability. Whether classic strip parquet, herringbone patterns, or calm plank layouts — we inspect your subfloor thoroughly, advise you personally on suitable wood species and installation methods, and execute every detail with precision.",
    },
    craftDetails: {
      de: "Ein hochwertiger Parkettboden beginnt unter der Oberfläche: Wir achten auf fachgerechte Untergrundvorbereitung, Restfeuchteprüfung, saubere Anschlüsse an Wände und Übergänge sowie eine langlebige Oberflächenbehandlung, die zur Nutzung Ihrer Räume passt.",
      en: "A lasting parquet floor starts beneath the surface: we focus on proper subfloor preparation, moisture verification, clean wall and threshold transitions, and a finish matched to how your rooms are used every day.",
    },
    suitableFor: {
      de: ["Wohn- und Essbereiche", "Schlafzimmer & Arbeitszimmer", "Repräsentative Büros & Praxen", "Altbausanierung & Neubau"],
      en: ["Living & dining spaces", "Bedrooms & studies", "Representative offices & practices", "Historic renovations & new builds"],
    },
    benefits: {
      de: [
        "Natürliches Raumklima durch echtes Holz",
        "Persönliche Beratung zur passenden Verlegeart vor Ort",
        "Über 35 Jahre handwerkliche Erfahrung im Bodenlegerhandwerk",
        "Präzise Übergänge, Sockelleisten und Detailabschlüsse",
      ],
      en: [
        "Natural indoor climate through genuine wood",
        "Personal on-site consultation on installation patterns",
        "Over 35 years of hands-on flooring craftsmanship",
        "Precise transitions, baseboards, and architectural edge detailing",
      ],
    },
    faqs: [
      {
        question: {
          de: "Ist Parkett für Fußbodenheizung geeignet?",
          en: "Is parquet suitable for underfloor heating?",
        },
        answer: {
          de: "Viele Parkettarten lassen sich hervorragend auf einer Warmwasser-Fußbodenheizung verlegen, insbesondere bei vollflächiger Verklebung. Im persönlichen Beratungsgespräch prüfen wir die Eignung für Ihren konkreten Untergrund.",
          en: "Many parquet constructions pair very well with hydronic underfloor heating, particularly when fully bonded. During our personal consultation we assess suitability for your specific subfloor.",
        },
      },
      {
        question: {
          de: "Wie läuft die Beratung zur Parkettauswahl ab?",
          en: "How does the parquet consultation work?",
        },
        answer: {
          de: "Wir besprechen Ihre Räume, Lichtverhältnisse und Beanspruchung direkt mit Ihnen — auf Wunsch im kostenlosen Erstgespräch vor Ort in Bremen und umzu.",
          en: "We discuss your rooms, lighting, and daily wear directly with you — including an optional complimentary initial consultation on site in Bremen and surrounding areas.",
        },
      },
    ],
    image: "/images/hero-oak-parquet.jpg",
    imageAlt: {
      de: "Warmes Eichen-Fischgrätparkett in einem lichtdurchfluteten Wohnraum",
      en: "Warm natural oak herringbone parquet in a sunlit residential interior",
    },
  },
  {
    slug: "dielenboeden",
    name: { de: "Dielenböden", en: "Plank & Board Flooring" },
    shortDescription: {
      de: "Großzügige Dielenböden mit ruhiger Raumwirkung — sorgfältig verlegt für charaktervolle Interieurs.",
      en: "Generous plank flooring with calm architectural presence — meticulously laid for timeless interiors.",
    },
    seoTitle: {
      de: "Dielenböden verlegen Bremen | Bloch Bodenbeläge & Parkett",
      en: "Plank Flooring Bremen | Bloch Bodenbeläge & Parkett",
    },
    seoDescription: {
      de: "Fachgerechte Verlegung von Dielenböden in Bremen und umzu. Persönliche Beratung und über 35 Jahre Erfahrung von Bloch Bodenbeläge & Parkett.",
      en: "Professional plank flooring installation in Bremen. Personal advice and over 35 years of expertise from Bloch Bodenbeläge & Parkett.",
    },
    overview: {
      de: "Dielenböden verleihen Räumen Großzügigkeit, Ruhe und eine unverwechselbare architektonische Präsenz. Ob im Bremer Altbau oder im modernen Neubau: Wir verlegen Dielen fachgerecht mit Blick auf Fugenbild, Raumproportionen und dauerhafte Maßhaltigkeit.",
      en: "Plank floors bring generosity, calm, and unmistakable architectural presence to any room. Whether in a classic Bremen townhouse or a contemporary home, we install planks with close attention to joint alignment, room proportions, and long-term dimensional stability.",
    },
    craftDetails: {
      de: "Bei großformatigen Dielen sind ein ebener Untergrund und die richtige Akklimatisierung des Holzes entscheidend. Wir planen die Verlegerichtung passend zum Lichteinfall und achten auf saubere Details an Türen, Übergängen und Heizkörperrohren.",
      en: "With wide and long planks, a level subfloor and proper timber acclimatisation are essential. We align board direction with natural daylight and execute crisp detailing around doorways, thresholds, and fixtures.",
    },
    suitableFor: {
      de: ["Bremer Altbauten & Stadthäuser", "Offene Wohn- und Küchenbereiche", "Ateliers & ruhige Büroräume"],
      en: ["Classic Bremen townhouses", "Open-plan living & kitchen spaces", "Studios & calm office interiors"],
    },
    benefits: {
      de: [
        "Ruhige, großzügige Raumwirkung durch lange Dielenformate",
        "Sorgfältige Planung der Verlegerichtung nach Lichteinfall",
        "Fachgerechte Untergrundprüfung vor Verlegebeginn",
        "Langlebige Ausführung durch erfahrenes Handwerk",
      ],
      en: [
        "Calm, expansive visual rhythm through generous board formats",
        "Thoughtful alignment with architectural daylight",
        "Thorough subfloor inspection before installation begins",
        "Long-lasting execution by seasoned flooring craftsmen",
      ],
    },
    faqs: [
      {
        question: {
          de: "Worin unterscheidet sich ein Dielenboden von klassischem Parkett?",
          en: "How does plank flooring differ from classic parquet?",
        },
        answer: {
          de: "Dielen zeichnen sich durch deutlich größere Längen und Breiten pro Element aus, was eine besonders ruhige und großzügige Flächenwirkung erzeugt.",
          en: "Planks feature significantly longer and wider individual boards, creating a calmer, more expansive visual sweep across the room.",
        },
      },
    ],
    image: "/images/craft-oak-detail.jpg",
    imageAlt: {
      de: "Detailaufnahme eines hochwertig verlegten Eichen-Dielenbodens",
      en: "Close-up detail of expertly laid natural oak plank flooring",
    },
  },
  {
    slug: "laminat",
    name: { de: "Laminat", en: "Laminate Flooring" },
    shortDescription: {
      de: "Pflegeleichte, strapazierfähige Laminatböden in vielfältigen Dekoren — sauber und termingerecht verlegt.",
      en: "Easy-care, resilient laminate floors in versatile finishes — installed cleanly and reliably.",
    },
    seoTitle: {
      de: "Laminat verlegen Bremen | Bloch Bodenbeläge & Parkett",
      en: "Laminate Installation Bremen | Bloch Bodenbeläge & Parkett",
    },
    seoDescription: {
      de: "Laminat fachgerecht verlegen lassen in Bremen. Saubere Arbeit, passende Trittschalldämmung und faire Beratung von Bloch Bodenbeläge & Parkett.",
      en: "Professional laminate installation in Bremen. Clean workmanship, acoustic underlayment, and honest advice from Bloch Bodenbeläge & Parkett.",
    },
    overview: {
      de: "Moderner Laminatboden überzeugt durch hohe Alltagstauglichkeit, Pflegeleichtigkeit und eine breite Auswahl an authentischen Holz- und Steindekoren. Wir sorgen für die richtige Trittschalldämmung, exakte Dehnungsfugen und einen makellosen Abschluss mit Sockelleisten.",
      en: "Modern laminate flooring offers dependable everyday resilience, effortless care, and authentic wood or stone decors. We ensure proper acoustic underlayment, exact expansion gaps, and crisp baseboard finishing.",
    },
    craftDetails: {
      de: "Entscheidend für Laufkomfort und Langlebigkeit von Laminat sind die Untergrundebenheit, die abgestimmte Dämmunterlage sowie präzise Zuschnitte an Türzargen und Übergängen.",
      en: "Walking comfort and longevity depend on subfloor flatness, the right acoustic underlayment, and precise cuts around door frames and room transitions.",
    },
    suitableFor: {
      de: ["Wohn- und Kinderzimmer", "Mietwohnungen & Renovierungen", "Homeoffice & leicht beanspruchte Büros"],
      en: ["Living rooms & children's rooms", "Rental apartments & renovations", "Home offices & light commercial rooms"],
    },
    benefits: {
      de: [
        "Widerstandsfähige und pflegeleichte Oberfläche",
        "Abgestimmte Trittschalldämmung für angenehme Raumakustik",
        "Saubere, zügige Verlegung mit exakten Abschlüssen",
        "Wirtschaftliche Lösung für private und gewerbliche Räume",
      ],
      en: [
        "Hard-wearing, low-maintenance surface",
        "Matched acoustic underlayment for quieter rooms",
        "Clean, efficient installation with exact edge work",
        "Cost-effective solution for residential and light commercial projects",
      ],
    },
    faqs: [
      {
        question: {
          de: "Übernehmen Sie auch die Untergrundvorbereitung und Sockelleisten?",
          en: "Do you also handle subfloor preparation and baseboards?",
        },
        answer: {
          de: "Ja. Wir prüfen den Untergrund, verlegen die passende Trittschalldämmung und montieren die dazugehörigen Sockelleisten und Übergangsprofile fachgerecht.",
          en: "Yes. We inspect the subfloor, lay the appropriate acoustic underlayment, and fit matching baseboards and transition profiles cleanly.",
        },
      },
    ],
    image: "/images/projects/referenz-wohnen-1.jpg",
    imageAlt: {
      de: "Referenzprojekt Wohnraum Bodenverlegung in Bremen",
      en: "Residential flooring installation reference in Bremen",
    },
  },
  {
    slug: "teppichboden",
    name: { de: "Teppichbodenverlegung", en: "Carpet Flooring" },
    shortDescription: {
      de: "Komfortable und akustisch wirksame Teppichböden für Wohnräume, Büros und stark frequentierte Objekte.",
      en: "Comfortable, acoustically calming carpet installations for homes, offices, and high-traffic commercial spaces.",
    },
    seoTitle: {
      de: "Teppichboden verlegen Bremen | Bloch Bodenbeläge & Parkett",
      en: "Carpet Installation Bremen | Bloch Bodenbeläge & Parkett",
    },
    seoDescription: {
      de: "Teppichbodenverlegung in Bremen für Privat- und Gewerbekunden. Fachgerechte Verlegung mit über 35 Jahren Erfahrung.",
      en: "Carpet flooring installation in Bremen for residential and commercial clients. Backed by over 35 years of craftsmanship.",
    },
    overview: {
      de: "Teppichboden schafft spürbare Wärme, reduziert Tritt- und Raumschall und bietet hohen Gehkomfort — sowohl im privaten Schlaf- und Wohnbereich als auch in Büros, Hotels oder Objektflächen. Wir verlegen Bahnenware und Teppichfliesen faltenfrei und langlebig.",
      en: "Carpet delivers immediate warmth, reduces footstep and ambient noise, and enhances comfort — equally suited to private bedrooms and living rooms or offices and commercial interiors. We install broadloom and carpet tiles smoothly and durably.",
    },
    craftDetails: {
      de: "Von der Entfernung alter Beläge über das Spachteln des Untergrunds bis zum präzisen Nahtschnitt und der sauberen Kettel- oder Sockelleistenlösung übernehmen wir die komplette Verlegung.",
      en: "From removing old coverings and skimming the subfloor to invisible seam cutting and clean skirting finishes, we manage the full installation.",
    },
    suitableFor: {
      de: ["Schlafzimmer & gemütliche Wohnräume", "Büros & Konferenzräume", "Gewerbliche Objektflächen"],
      en: ["Bedrooms & warm living spaces", "Offices & conference rooms", "Commercial interiors"],
    },
    benefits: {
      de: [
        "Spürbare Verbesserung der Raumakustik und Trittschalldämmung",
        "Angenehmes, fußwarmes Laufgefühl",
        "Faltenfreie, vollflächige Verlegung auch auf großen Flächen",
        "Geeignet für private und gewerbliche Nutzung",
      ],
      en: [
        "Noticeable acoustic absorption and footstep sound reduction",
        "Warm, comfortable underfoot feel",
        "Smooth, wrinkle-free installation across small and large areas",
        "Suitable for residential and commercial demands",
      ],
    },
    faqs: [
      {
        question: {
          de: "Verlegen Sie sowohl Bahnenware als auch Teppichfliesen?",
          en: "Do you install both broadloom carpet and carpet tiles?",
        },
        answer: {
          de: "Ja, je nach Raumgröße, Nutzung und gewünschter Flexibilität beraten wir Sie zu Bahnenware oder modularen Teppichfliesen und verlegen beides fachgerecht.",
          en: "Yes — depending on room size, wear, and flexibility needs, we advise on broadloom or modular carpet tiles and install both cleanly.",
        },
      },
    ],
    image: "/images/projects/flughafen-bremen-1.jpg",
    imageAlt: {
      de: "Referenzprojekt Flughafen Bremen — fachgerechte Bodenverlegung im Objektbereich",
      en: "Bremen Airport reference project — commercial flooring installation",
    },
  },
  {
    slug: "linoleum",
    name: { de: "Linoleumböden", en: "Linoleum Flooring" },
    shortDescription: {
      de: "Strapazierfähige, natürliche Linoleumböden für Praxen, öffentliche Einrichtungen, Büros und Wohnräume.",
      en: "Resilient, natural linoleum floors for medical practices, public spaces, offices, and contemporary homes.",
    },
    seoTitle: {
      de: "Linoleum verlegen Bremen | Bloch Bodenbeläge & Parkett",
      en: "Linoleum Flooring Bremen | Bloch Bodenbeläge & Parkett",
    },
    seoDescription: {
      de: "Linoleumböden fachgerecht verlegen lassen in Bremen. Ideal für Praxen, Gewerbe und Wohnräume. Über 35 Jahre Erfahrung.",
      en: "Professional linoleum flooring installation in Bremen. Ideal for practices, commercial spaces, and homes. Over 35 years of expertise.",
    },
    overview: {
      de: "Linoleum zählt zu den bewährtesten elastischen Bodenbelägen: robust, hygienisch und aus überwiegend natürlichen Rohstoffen gefertigt. Durch unsere langjährige Erfahrung im Objekt- und Privatbereich verlegen wir Linoleum präzise, spannungsfrei und mit sauber verschweißten Nähten.",
      en: "Linoleum is one of the most proven resilient floor coverings: durable, hygienic, and crafted largely from natural raw materials. Drawing on decades of commercial and residential experience, we install linoleum cleanly with neatly welded seams.",
    },
    craftDetails: {
      de: "Linoleum verlangt einen besonders glatten, fachgerecht gespachtelten Untergrund sowie handwerkliche Routine beim Zuschneiden und Verschweißen der Bahnen — genau hier zahlt sich jahrzehntelange Praxis aus.",
      en: "Linoleum demands a thoroughly levelled subfloor and experienced hands for cutting and seam welding — precisely where decades of craft matter most.",
    },
    suitableFor: {
      de: ["Arztpraxen & Gesundheitseinrichtungen", "Büros, Kitas & öffentliche Gebäude", "Moderne Küchen & Wohnräume"],
      en: ["Medical practices & clinics", "Offices & public buildings", "Contemporary kitchens & living spaces"],
    },
    benefits: {
      de: [
        "Extrem langlebig und belastbar im täglichen Einsatz",
        "Hygienisch und leicht zu reinigen",
        "Saubere Nahtverarbeitung für ein geschlossenes Flächenbild",
        "Bewährt im anspruchsvollen Objekt- und Praxisbereich",
      ],
      en: [
        "Exceptionally durable under daily foot traffic",
        "Hygienic and straightforward to clean",
        "Clean seam welding for a continuous architectural surface",
        "Proven across demanding commercial and clinical spaces",
      ],
    },
    faqs: [
      {
        question: {
          de: "Warum eignet sich Linoleum besonders für Arztpraxen und Objekte?",
          en: "Why is linoleum especially well-suited to medical practices and commercial interiors?",
        },
        answer: {
          de: "Linoleum ist sehr widerstandsfähig gegen Abnutzung, hygienisch zu pflegen und lässt sich fugenarm bzw. sauber verschweißt verlegen.",
          en: "Linoleum resists heavy wear, cleans hygienically, and can be installed with tightly welded seams.",
        },
      },
    ],
    image: "/images/projects/arztpraxis-1.jpg",
    imageAlt: {
      de: "Referenzprojekt Arztpraxis — sauber verlegter Objektboden in Bremen",
      en: "Medical practice reference project — commercial flooring in Bremen",
    },
  },
  {
    slug: "pvc-belaege",
    name: { de: "PVC-Beläge", en: "PVC & Vinyl Flooring" },
    shortDescription: {
      de: "Widerstandsfähige, feuchtigkeitsunempfindliche PVC- und Designbeläge für Küche, Bad, Wohn- und Objektflächen.",
      en: "Hard-wearing, moisture-resistant PVC and design flooring for kitchens, bathrooms, homes, and commercial rooms.",
    },
    seoTitle: {
      de: "PVC Boden verlegen Bremen | Bloch Bodenbeläge & Parkett",
      en: "PVC & Vinyl Flooring Bremen | Bloch Bodenbeläge & Parkett",
    },
    seoDescription: {
      de: "PVC-Beläge fachgerecht verlegen in Bremen für Privat & Gewerbe. Feuchtigkeitsbeständig, pflegeleicht und langlebig.",
      en: "Professional PVC flooring installation in Bremen for residential and commercial spaces. Moisture-resistant, easy-care, and durable.",
    },
    overview: {
      de: "PVC-Beläge bieten hohe Strapazierfähigkeit, geringe Aufbauhöhe und zuverlässige Unempfindlichkeit gegenüber Feuchtigkeit. Sie eignen sich sowohl für stark beanspruchte gewerbliche Flächen als auch für Küchen, Flure oder Badezimmer.",
      en: "PVC coverings combine high wear resistance, low installation height, and dependable moisture resilience. They perform equally well in heavily trafficked commercial areas and in kitchens, hallways, or bathrooms.",
    },
    craftDetails: {
      de: "Wir bereiten den Untergrund fachgerecht vor, verkleben Bahnen oder Planken sauber und achten auf dichte, präzise Abschlüsse in Feucht- und Übergangsbereichen.",
      en: "We prepare the subfloor thoroughly, bond sheets or planks cleanly, and ensure tight, accurate seals in wet and transitional areas.",
    },
    suitableFor: {
      de: ["Badezimmer & Küchen", "Flure & Eingangsbereiche", "Gewerbe-, Laden- und Praxisflächen"],
      en: ["Bathrooms & kitchens", "Hallways & entrances", "Retail, office, and practice interiors"],
    },
    benefits: {
      de: [
        "Feuchtigkeitsunempfindlich und leicht zu reinigen",
        "Geringe Aufbauhöhe — ideal für Renovierungen",
        "Hohe Belastbarkeit im privaten und gewerblichen Einsatz",
        "Präzise Verlegung auch in verwinkelten Räumen",
      ],
      en: [
        "Moisture-resistant and effortless to maintain",
        "Low build height — ideal for renovations",
        "High durability for residential and commercial settings",
        "Precise installation even in complex room layouts",
      ],
    },
    faqs: [
      {
        question: {
          de: "Kann PVC-Belag auch im Badezimmer verlegt werden?",
          en: "Can PVC flooring be installed in bathrooms?",
        },
        answer: {
          de: "Ja, bei entsprechender Materialwahl, fachgerechter Verklebung und sauberer Abdichtung der Randbereiche eignet sich PVC sehr gut für Badezimmer.",
          en: "Yes — with appropriate material selection, proper bonding, and clean perimeter sealing, PVC works very well in bathrooms.",
        },
      },
    ],
    image: "/images/projects/badezimmer-1.jpg",
    imageAlt: {
      de: "Referenzprojekt Badezimmer — fachgerecht verlegter Bodenbelag",
      en: "Bathroom reference project — precision flooring installation",
    },
  },
  {
    slug: "gummibelaege",
    name: { de: "Gummibeläge", en: "Rubber Flooring" },
    shortDescription: {
      de: "Extrem belastbare, rutschhemmende Elastomer- und Gummibeläge für stark frequentierte gewerbliche Bereiche.",
      en: "Ultra-resilient, slip-resistant rubber flooring for heavily trafficked commercial and functional spaces.",
    },
    seoTitle: {
      de: "Gummibeläge verlegen Bremen | Bloch Bodenbeläge & Parkett",
      en: "Rubber Flooring Bremen | Bloch Bodenbeläge & Parkett",
    },
    seoDescription: {
      de: "Fachgerechte Verlegung von Gummibelägen in Bremen für Gewerbe, Objekt und Industrie. Über 35 Jahre Erfahrung.",
      en: "Professional rubber flooring installation in Bremen for commercial and institutional spaces. Over 35 years of experience.",
    },
    overview: {
      de: "Wenn maximale Belastbarkeit, Trittschalldämpfung und Rutschsicherheit gefragt sind, sind Gummibeläge (Kautschukböden) die richtige Wahl. Wir verlegen Gummibeläge in Bahnen oder Fliesen für stark beanspruchte Objekt-, Verkehrs- und Funktionsflächen.",
      en: "Where maximum wear resistance, footstep cushioning, and slip resistance are essential, rubber flooring is the dependable choice. We install sheet and tile rubber systems for demanding commercial, transit, and functional areas.",
    },
    craftDetails: {
      de: "Gummibeläge erfordern eine präzise Untergrundnivellierung, geeignete Klebstoffsysteme und exakte Zuschnitte — fachgerecht ausgeführt für dauerhafte Haftung auch unter hoher Punkt- und Rollbelastung.",
      en: "Rubber flooring requires accurate subfloor levelling, matched adhesive systems, and exact cutting — executed for lasting adhesion under heavy foot and rolling loads.",
    },
    suitableFor: {
      de: ["Stark frequentierte Objekt- und Verkehrsflächen", "Werkstätten, Trainings- & Funktionsräume", "Treppen & Eingangszonen"],
      en: ["High-traffic commercial & transit zones", "Workshops, studios & utility spaces", "Staircases & entry zones"],
    },
    benefits: {
      de: [
        "Äußerst abriebfest und langlebig",
        "Angenehme Trittdämpfung und hohe Rutschhemmung",
        "Unempfindlich gegenüber hoher täglicher Beanspruchung",
        "Fachgerechte Objektverlegung in Bremen und umzu",
      ],
      en: [
        "Highly abrasion-resistant and long-lasting",
        "Comfortable cushioning and dependable slip resistance",
        "Built for intense daily commercial use",
        "Expert commercial installation in Bremen and surrounding areas",
      ],
    },
    faqs: [
      {
        question: {
          de: "Wo kommen Gummibeläge typischerweise zum Einsatz?",
          en: "Where is rubber flooring typically used?",
        },
        answer: {
          de: "Vor allem in stark frequentierten gewerblichen und öffentlichen Bereichen, Fluren, Eingangszonen sowie Funktions- und Trainingsräumen.",
          en: "Primarily in high-traffic commercial and public spaces, corridors, entry areas, and functional or fitness rooms.",
        },
      },
    ],
    image: "/images/projects/flughafen-bremen-2.jpg",
    imageAlt: {
      de: "Referenzprojekt Flughafen Bremen — strapazierfähiger Objektboden",
      en: "Bremen Airport reference project — heavy-duty commercial flooring",
    },
  },
  {
    slug: "estricharbeiten",
    name: { de: "Estricharbeiten", en: "Screed & Subfloor Works" },
    shortDescription: {
      de: "Herstellung ebener, tragfähiger Estrichböden als verlässliches Fundament für jeden Oberbelag.",
      en: "Precision screed and subfloor construction as the dependable foundation for every finished floor.",
    },
    seoTitle: {
      de: "Estricharbeiten Bremen | Bloch Bodenbeläge & Parkett",
      en: "Screed Works Bremen | Bloch Bodenbeläge & Parkett",
    },
    seoDescription: {
      de: "Herstellung von Estrichböden und Untergrundvorbereitung in Bremen. Alles aus einer Hand von Bloch Bodenbeläge & Parkett.",
      en: "Screed construction and subfloor preparation in Bremen. Single-source craftsmanship from Bloch Bodenbeläge & Parkett.",
    },
    overview: {
      de: "Jeder langlebige Bodenbelag ist nur so gut wie sein Untergrund. Wir stellen Estrichböden fachgerecht her und bereiten Untergründe so vor, dass Parkett, Dielen, Linoleum oder textile Beläge dauerhaft eben, ruhig und sicher liegen.",
      en: "Every lasting floor is only as reliable as the substrate beneath it. We construct screed floors and prepare subfloors so parquet, planks, linoleum, or textiles rest level, quiet, and secure for decades.",
    },
    craftDetails: {
      de: "Weil Estricharbeiten und Oberbelagsverlegung bei uns aus einer Hand erfolgen, stimmen Aufbauhöhe, Ebenheitstoleranzen und Trocknungszeiten exakt auf den geplanten Wunschbelag ab.",
      en: "Because screed construction and finish flooring come from one hand, build heights, flatness tolerances, and drying times are aligned directly to your chosen floor.",
    },
    suitableFor: {
      de: ["Neubau & Umbau", "Altbausanierung mit unebenen Untergründen", "Gewerbe- und Wohnobjekte"],
      en: ["New builds & remodels", "Renovations with uneven substrates", "Commercial and residential properties"],
    },
    benefits: {
      de: [
        "Untergrund und Bodenbelag perfekt aufeinander abgestimmt",
        "Keine Schnittstellenprobleme zwischen Gewerken",
        "Fachgerechte Ebenheit als Basis für hochwertige Beläge",
        "Über 35 Jahre Erfahrung im gesamten Bodenaufbau",
      ],
      en: [
        "Subfloor and finish flooring coordinated seamlessly",
        "No handover friction between separate trades",
        "Accurate flatness as the foundation for premium surfaces",
        "Over 35 years of experience across the entire floor build-up",
      ],
    },
    faqs: [
      {
        question: {
          de: "Warum lohnt es sich, Estrich und Bodenbelag aus einer Hand zu beauftragen?",
          en: "Why is it advantageous to commission screed and flooring from one company?",
        },
        answer: {
          de: "Aufbauhöhen, Übergänge und Untergrundanforderungen werden direkt auf den späteren Bodenbelag abgestimmt — das spart Zeit und vermeidet kostspielige Nacharbeiten.",
          en: "Build heights, transitions, and substrate specs are tailored directly to the final flooring — saving time and preventing costly rework.",
        },
      },
    ],
    image: "/images/projects/referenz-detail-1.jpg",
    imageAlt: {
      de: "Handwerkliche Boden- und Untergrundarbeit in Bremen",
      en: "Precision subfloor and flooring craftsmanship in Bremen",
    },
  },
  {
    slug: "sonnenschutzanlagen",
    name: { de: "Sonnenschutzanlagen", en: "Sun Protection Systems" },
    shortDescription: {
      de: "Fachgerechte Errichtung von Sonnenschutzanlagen — für angenehmes Raumklima und Schutz Ihrer Bodenbeläge.",
      en: "Professional installation of sun protection systems — supporting indoor comfort and protecting wood floors from UV.",
    },
    seoTitle: {
      de: "Sonnenschutzanlagen Bremen | Bloch Bodenbeläge & Parkett",
      en: "Sun Protection Systems Bremen | Bloch Bodenbeläge & Parkett",
    },
    seoDescription: {
      de: "Errichtung von Sonnenschutzanlagen in Bremen für Wohn- und Geschäftsräume. Persönliche Beratung durch Bloch Bodenbeläge & Parkett.",
      en: "Installation of sun protection systems in Bremen for residential and commercial spaces. Personal advice from Bloch Bodenbeläge & Parkett.",
    },
    overview: {
      de: "Neben Bodenbelägen errichten wir fachgerecht Sonnenschutzanlagen für private Wohnräume und gewerbliche Objekte. Ein durchdachter Sonnenschutz reguliert Licht und Wärme im Raum und schützt zugleich hochwertige Holz- und Bodenbeläge vor starker Sonneneinstrahlung.",
      en: "Alongside flooring, we professionally install sun protection systems for private homes and commercial properties. Thoughtful shading regulates daylight and indoor heat while helping protect fine wood and interior floors from harsh UV exposure.",
    },
    craftDetails: {
      de: "Wir beraten Sie vor Ort zu den räumlichen Gegebenheiten, nehmen exakt Maß und montieren Ihre Sonnenschutzanlage sauber und funktionssicher.",
      en: "We assess your architectural setting on site, take exact measurements, and mount your shading system cleanly and reliably.",
    },
    suitableFor: {
      de: ["Wohnräume mit großen Fensterflächen", "Büros & Bildschirmarbeitsplätze", "Praxen & Gewerberäume"],
      en: ["Living areas with large glazing", "Offices & workstation rooms", "Practices & commercial spaces"],
    },
    benefits: {
      de: [
        "Angenehme Licht- und Wärmeregulierung im Innenraum",
        "Schutz empfindlicher Parkett- und Bodenflächen vor starker UV-Strahlung",
        "Exaktes Aufmaß und saubere Montage vor Ort",
        "Boden und Sonnenschutz stimmig aus einer Hand",
      ],
      en: [
        "Comfortable indoor light and heat control",
        "Helps shield fine parquet and floors from intense UV rays",
        "Exact on-site measuring and clean installation",
        "Flooring and shading coordinated from one trusted partner",
      ],
    },
    faqs: [
      {
        question: {
          de: "Kann die Beratung für Bodenbelag und Sonnenschutz kombiniert werden?",
          en: "Can consultations for flooring and sun protection be combined?",
        },
        answer: {
          de: "Sehr gerne. Im gemeinsamen Vor-Ort-Termin stimmen wir Bodenmaterial, Lichteinfall und Sonnenschutz harmonisch aufeinander ab.",
          en: "Gladly. During a single on-site visit we can coordinate flooring materials, daylight orientation, and shading together.",
        },
      },
    ],
    image: "/images/projects/referenz-wohnen-2.jpg",
    imageAlt: {
      de: "Heller Innenraum mit abgestimmtem Boden und Lichtschutz",
      en: "Bright architectural interior with coordinated flooring and light control",
    },
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "flughafen-bremen-1",
    src: "/images/projects/flughafen-bremen-1.jpg",
    title: { de: "Flughafen Bremen", en: "Bremen Airport" },
    category: "commercial",
    categoryLabel: { de: "Objekt & Gewerbe", en: "Commercial" },
    verifiedReference: true,
    caption: {
      de: "Dokumentierte Referenzarbeit am Flughafen Bremen — Objektverlegung für stark frequentierte Flächen.",
      en: "Documented reference project at Bremen Airport — commercial installation for high-traffic zones.",
    },
    aspect: "wide",
  },
  {
    id: "arztpraxis-1",
    src: "/images/projects/arztpraxis-1.jpg",
    title: { de: "Arztpraxis — Objektbereich", en: "Medical Practice — Commercial" },
    category: "commercial",
    categoryLabel: { de: "Objekt & Gewerbe", en: "Commercial" },
    verifiedReference: true,
    caption: {
      de: "Originalreferenz aus dem Praxisbereich — pflegeleichte, ruhige Bodenfläche.",
      en: "Original reference from a medical practice — calm, hygienic commercial flooring.",
    },
    aspect: "landscape",
  },
  {
    id: "flughafen-bremen-2",
    src: "/images/projects/flughafen-bremen-2.jpg",
    title: { de: "Flughafen Bremen — Detailansicht", en: "Bremen Airport — Detail View" },
    category: "commercial",
    categoryLabel: { de: "Objekt & Gewerbe", en: "Commercial" },
    verifiedReference: true,
    caption: {
      de: "Präzise Übergänge und langlebige Objektqualität am Flughafen Bremen.",
      en: "Clean transitions and durable commercial quality at Bremen Airport.",
    },
    aspect: "landscape",
  },
  {
    id: "badezimmer-1",
    src: "/images/projects/badezimmer-1.jpg",
    title: { de: "Badezimmer", en: "Bathroom" },
    category: "wetroom",
    categoryLabel: { de: "Bad & Feuchtraum", en: "Bathroom" },
    verifiedReference: true,
    caption: {
      de: "Dokumentierte Referenzarbeit im Badezimmer — saubere Verarbeitung bis in die Randbereiche.",
      en: "Documented bathroom reference project — precise execution right to the edges.",
    },
    aspect: "landscape",
  },
  {
    id: "flughafen-bremen-3",
    src: "/images/projects/flughafen-bremen-3.jpg",
    title: { de: "Flughafen Bremen — Flächenansicht", en: "Bremen Airport — Wide Area" },
    category: "commercial",
    categoryLabel: { de: "Objekt & Gewerbe", en: "Commercial" },
    verifiedReference: true,
    caption: {
      de: "Großflächige Bodenverlegung im laufenden Objektkontext am Flughafen Bremen.",
      en: "Large-scale commercial floor installation at Bremen Airport.",
    },
    aspect: "landscape",
  },
  {
    id: "referenz-wohnen-1",
    src: "/images/projects/referenz-wohnen-1.jpg",
    title: { de: "Wohnraum-Referenz", en: "Residential Reference" },
    category: "residential",
    categoryLabel: { de: "Privat & Wohnen", en: "Residential" },
    verifiedReference: true,
    caption: {
      de: "Originalaufnahme einer abgeschlossenen Bodenverlegung von Bloch Bodenbeläge & Parkett.",
      en: "Original photograph of a completed flooring installation by Bloch Bodenbeläge & Parkett.",
    },
    aspect: "portrait",
  },
  {
    id: "referenz-wohnen-2",
    src: "/images/projects/referenz-wohnen-2.jpg",
    title: { de: "Innenraum-Referenz", en: "Interior Reference" },
    category: "residential",
    categoryLabel: { de: "Privat & Wohnen", en: "Residential" },
    verifiedReference: true,
    caption: {
      de: "Originalaufnahme aus dem Referenzarchiv von Bloch Bodenbeläge & Parkett.",
      en: "Original photograph from the Bloch Bodenbeläge & Parkett reference archive.",
    },
    aspect: "landscape",
  },
  {
    id: "referenz-detail-1",
    src: "/images/projects/referenz-detail-1.jpg",
    title: { de: "Handwerksdetail", en: "Craftsmanship Detail" },
    category: "residential",
    categoryLabel: { de: "Privat & Wohnen", en: "Residential" },
    verifiedReference: true,
    caption: {
      de: "Originalaufnahme der Verlegequalität aus dem Archiv von Frank Bloch.",
      en: "Original detail photograph from Frank Bloch's project archive.",
    },
    aspect: "landscape",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
