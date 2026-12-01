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
  category: "pitched" | "flat" | "interior";
  categoryLabel: BilingualText;
  caption: BilingualText;
  isEditorialPreview: boolean;
}

export const BUSINESS = {
  id: "dagal-dachdeckerei",
  name: "Dagal Dachdeckerei",
  shortName: "Dagal",
  subtitle: {
    de: "Dachdeckerei · Seit 1993",
    en: "Master Roofing · Since 1993",
  },
  owner: "Hidir Dagal",
  sinceYear: 1993,
  // Verified directly from Google Business Profile ("From Dagal Dachdeckerei")
  tagline: {
    de: "Langjährige Erfahrung seit 1993",
    en: "Long-standing craftsmanship since 1993",
  },
  // Verified from Google Business Profile (kgmid=/g/11s9c4c_dv)
  street: "Woltmershauser Str. 560",
  altDirectoryStreet: "Teterower Weg 7",
  postalCode: "28197",
  city: "Bremen",
  district: "Bremen (Woltmershausen / Rablinghausen)",
  country: "Deutschland",
  countryEn: "Germany",
  phoneDisplay: "+49 172 5140162",
  phoneShort: "0172 / 5140162",
  phoneHref: "tel:+491725140162",
  email: null as string | null,
  websiteUrl: "https://dagal-dachdeckerei.de",
  googleProfileUrl: "https://share.google/j2wmEm338odBe9P0G",
  googleMapsUrl: "https://maps.google.com/?cid=4859490346212047008",
  googleReviewsUrl:
    "https://www.google.com/search?q=Dagal+Dachdeckerei+Bremen&ludocid=4859490346212047008#lrd=0x47b1295481568517:0x437060b92368b8a0,1",
  googleWriteReviewUrl:
    "https://www.google.com/search?q=Dagal+Dachdeckerei+Bremen&ludocid=4859490346212047008#lrd=0x47b1295481568517:0x437060b92368b8a0,3",
  googleRating: "5,0",
  googleRatingNumeric: 5.0,
  googleReviewCount: 55,
  regionDe: "Bremen und Umgebung",
  regionEn: "Bremen and surrounding areas",
  openingHours: {
    de: "Öffnet ab 08:00 Uhr (genaue Geschäftszeiten nach Vereinbarung)",
    en: "Opens from 08:00 (exact daily hours by arrangement)",
    noteDe: "Gemäß Google-Unternehmensprofil ab 08:00 Uhr geöffnet — konkrete Wochenzeiten werden nach Inhaber-Freigabe ergänzt.",
    noteEn: "Per Google Business Profile, opens at 08:00 — exact weekly schedule to be confirmed with the owner.",
  },
  geo: {
    latitude: 53.0906,
    longitude: 8.7584,
  },
} as const;

export const SERVICES: ServiceItem[] = [
  {
    slug: "dachdeckerei",
    name: { de: "Dachdeckerei & Neueindeckung", en: "Pitched Roofing & Re-Roofing" },
    shortDescription: {
      de: "Fachgerechte Steildacheindeckung, Dachsanierung und langlebige Ziegeleindeckungen für Wohn- und Geschäftsgebäude in Bremen.",
      en: "Expert pitched roof installations, full roof renewals, and durable clay or slate tiling for residential and commercial buildings in Bremen.",
    },
    seoTitle: {
      de: "Dachdeckerei & Neueindeckung Bremen | Dagal Dachdeckerei",
      en: "Roofing & Re-Roofing Bremen | Dagal Dachdeckerei",
    },
    seoDescription: {
      de: "Dagal Dachdeckerei in Bremen — langjährige Erfahrung seit 1993. Steildach, Neueindeckung und Dachsanierung mit 5,0 Sternen bei 55 Google-Bewertungen.",
      en: "Dagal Dachdeckerei in Bremen — trusted craftsmanship since 1993. Pitched roofs and renewals rated 5.0 stars across 55 Google reviews.",
    },
    overview: {
      de: "Das Steildach prägt die Architektur eines Hauses und schützt seine Bausubstanz über Jahrzehnte gegen norddeutschen Wind und Schlagregen. Ob Neueindeckung im Neubau oder umfassende Dachsanierung im Bestand — wir verbinden traditionelle Dachdeckertechnik mit sauberen Anschlüssen an First, Grat, Gauben und Kaminen.",
      en: "A pitched roof defines a building's silhouette while protecting its structure for decades against North German wind and driving rain. Whether re-roofing an existing home or covering a new build, we combine proven roofing craft with watertight detailing at ridges, valleys, dormers, and chimneys.",
    },
    craftDetails: {
      de: "Von der Prüfung der Dachsparren über Unterspannbahn, Konter- und Traglattung bis zur sturmsicheren Befestigung der Dachziegel achten wir auf einen normgerechten, hinterlüfteten Dachaufbau.",
      en: "From inspecting rafters through breathable membranes, counter battens, and tile battens to storm-secured tile fixing, we build every layer for lasting ventilation and weather tightness.",
    },
    suitableFor: {
      de: ["Einfamilien- & Mehrfamilienhäuser", "Altbausanierung in Bremen", "Neubauten & Gaubeneindeckungen", "Gewerbe- & Bestandsgebäude"],
      en: ["Single & multi-family homes", "Historic renovations in Bremen", "New builds & dormer roofs", "Commercial properties"],
    },
    benefits: {
      de: [
        "Langjährige Erfahrung im Dachdeckerhandwerk seit 1993",
        "Sturmsichere Ausführung abgestimmt auf das Bremer Küstenklima",
        "Saubere Anschlüsse an Dachrinnen, Kamine und Gauben",
        "5,0 Sterne aus 55 Google-Bewertungen in Bremen",
      ],
      en: [
        "Long-standing roofing experience since 1993",
        "Storm-resilient fixing suited to Bremen's coastal climate",
        "Clean flashing details at gutters, chimneys, and dormers",
        "Rated 5.0 stars across 55 Google reviews in Bremen",
      ],
    },
    faqs: [
      {
        question: {
          de: "Wann lohnt sich eine komplette Neueindeckung gegenüber einer Reparatur?",
          en: "When does a full re-roofing make more sense than a localized repair?",
        },
        answer: {
          de: "Wenn Unterspannbahn, Lattung oder Dämmung gealtert sind oder großflächige Schäden auftreten, ist eine nachhaltige Sanierung meist wirtschaftlicher. Bei einer Vor-Ort-Besichtigung geben wir Ihnen eine ehrliche Einschätzung.",
          en: "When the underlayment membrane, battens, or insulation have aged or damage is widespread, a comprehensive renewal is typically more economical. We provide an honest assessment on site.",
        },
      },
    ],
    image: "/images/dagal/hero-roof-architecture.jpg",
    imageAlt: {
      de: "Architektonisches Steildach mit anthrazitfarbenen Ziegeln und Titanzink-Gauben",
      en: "Architectural pitched roof with deep anthracite tiles and titanium-zinc dormers",
    },
  },
  {
    slug: "dachreparatur",
    name: { de: "Dachreparatur & Sturmschäden", en: "Roof Repairs & Storm Damage" },
    shortDescription: {
      de: "Schnelle, verlässliche Behebung von Undichtigkeiten, Sturm- und Ziegelschäden sowie gezielte Dachwartung.",
      en: "Prompt, dependable resolution of leaks, storm damage, broken tiles, and preventative roof maintenance.",
    },
    seoTitle: {
      de: "Dachreparatur & Sturmschaden Bremen | Dagal Dachdeckerei",
      en: "Roof Repair & Storm Damage Bremen | Dagal Dachdeckerei",
    },
    seoDescription: {
      de: "Schnelle Dachreparatur in Bremen: Behebung von Sturmschäden, undichten Stellen und losen Dachziegeln durch Dagal Dachdeckerei.",
      en: "Fast, reliable roof repairs in Bremen: storm damage, leak detection, and tile replacement by Dagal Dachdeckerei.",
    },
    overview: {
      de: "Bei einem Sturmschaden oder einer undichten Stelle zählt schnelle, fachmännische Hilfe, um Folgeschäden an Dämmung und Innenräumen zu verhindern. Wir lokalisieren die Ursache präzise, sichern betroffene Bereiche und setzen Ihr Dach dauerhaft instand.",
      en: "When a storm strikes or a leak appears, prompt specialist action protects insulation and interior ceilings from secondary water damage. We locate the source accurately, secure exposed areas, and restore full weather protection.",
    },
    craftDetails: {
      de: "Ob einzelne verrutschte Dachziegel, beschädigte First- oder Kehlbleche, defekte Anschlüsse am Schornstein oder verstopfte Dachrinnen — wir führen Reparaturen sauber und nachhaltig aus.",
      en: "Whether displaced tiles, damaged ridge or valley flashings, leaking chimney aprons, or compromised gutters — we execute clean, lasting repairs.",
    },
    suitableFor: {
      de: ["Akute Sturm- & Unwetterschäden", "Undichte Dachanschlüsse & Kamine", "Beschädigte Ziegel & Firste", "Regelmäßige Dachinspektion"],
      en: ["Acute storm & weather damage", "Leaking flashings & chimneys", "Cracked tiles & ridge caps", "Preventative roof checks"],
    },
    benefits: {
      de: [
        "Zügige Reaktionszeit und direkte telefonische Erreichbarkeit",
        "Gründliche Ursachenprüfung statt oberflächlicher Notlösungen",
        "Transparente Einschätzung vor Arbeitsbeginn",
        "Hohe Sauberkeit und Zuverlässigkeit auf der Baustelle",
      ],
      en: [
        "Prompt response and direct telephone contact",
        "Root-cause diagnostics instead of short-lived patches",
        "Transparent assessment before work begins",
        "Clean, dependable jobsite conduct",
      ],
    },
    faqs: [
      {
        question: {
          de: "Wie erreiche ich Dagal Dachdeckerei bei einem akuten Dachschaden am schnellsten?",
          en: "What is the fastest way to reach Dagal Dachdeckerei for an urgent roof leak?",
        },
        answer: {
          de: "Rufen Sie direkt unter +49 172 5140162 an oder senden Sie Fotos des Schadens über unser Anfrageformular.",
          en: "Call +49 172 5140162 directly or send photos of the damage through our quotation form.",
        },
      },
    ],
    image: "/images/dagal/craft-clay-tiles.jpg",
    imageAlt: {
      de: "Detailaufnahme von Tonziegeln und präziser Titanzink-Kehlverwahrung",
      en: "Close-up detail of kiln-fired clay roof tiles and precision titanium-zinc valley flashing",
    },
  },
  {
    slug: "flachdach",
    name: { de: "Flachdach & Abdichtung", en: "Flat Roofs & Waterproofing" },
    shortDescription: {
      de: "Dauerhaft dichte Flachdachsysteme, Attika-Abschlüsse und fachgerechte Entwässerung für Anbauten, Garagen und Gewerbe.",
      en: "Long-lasting flat roof waterproofing, parapet copings, and drainage systems for extensions, garages, and commercial buildings.",
    },
    seoTitle: {
      de: "Flachdach & Abdichtung Bremen | Dagal Dachdeckerei",
      en: "Flat Roof & Waterproofing Bremen | Dagal Dachdeckerei",
    },
    seoDescription: {
      de: "Flachdachsanierung, Abdichtung und Blechabschlüsse in Bremen durch Dagal Dachdeckerei — Erfahrung seit 1993.",
      en: "Flat roof renovation, waterproofing membranes, and metal parapet detailing in Bremen by Dagal Dachdeckerei.",
    },
    overview: {
      de: "Flachdächer stellen besondere Anforderungen an Abdichtung, Gefälle und Randabschlüsse. Wir planen und sanieren Flachdachflächen mit Fokus auf langlebige Nahtverbindungen, sichere Entwässerung und saubere Metallverwahrungen.",
      en: "Flat roofs place demanding requirements on membranes, drainage slopes, and edge terminations. We build and refurbish flat roofs with disciplined seam welding, reliable drainage, and crisp metal parapet copings.",
    },
    craftDetails: {
      de: "Von der Prüfung bestehender Schichten über Gefälledämmung und mehrlagige Abdichtung bis zur Attika-Abdeckung in Zink oder Aluminium sorgen wir für dauerhaften Schutz gegen stehende Nässe.",
      en: "From inspecting existing build-ups through tapered insulation and multi-layer membranes to zinc or aluminium parapet copings, we protect flat structures against standing water.",
    },
    suitableFor: {
      de: ["Wohnhaus-Anbauten & Bungalows", "Garagen & Carports", "Gewerbe- und Hallendächer"],
      en: ["Home extensions & bungalows", "Garages & carports", "Commercial flat roofs"],
    },
    benefits: {
      de: [
        "Zuverlässiger Schutz vor stehendem Wasser und Frostschäden",
        "Saubere Wandanschlüsse, Lichtkuppeln und Attika-Bleche",
        "Fachgerechte Prüfung der Dachentwässerung",
        "Erfahrung aus über drei Jahrzehnten Praxis seit 1993",
      ],
      en: [
        "Dependable protection against ponding water and freeze-thaw cycles",
        "Crisp wall flashings, skylights, and parapet copings",
        "Thorough roof drainage inspection",
        "Over three decades of hands-on roofing practice since 1993",
      ],
    },
    faqs: [
      {
        question: {
          de: "Sanieren Sie auch ältere Garagen- oder Anbau-Flachdächer?",
          en: "Do you also refurbish older garage and extension flat roofs?",
        },
        answer: {
          de: "Ja. Wir prüfen den Zustand der bestehenden Abdichtung und Dämmung vor Ort und schlagen eine wirtschaftliche, dauerhaft dichte Lösung vor.",
          en: "Yes. We assess the existing waterproofing and insulation on site and propose a durable, cost-effective renewal.",
        },
      },
    ],
    image: "/images/dagal/flat-roof-zinc.jpg",
    imageAlt: {
      de: "Modernes Flachdach mit präziser Titanzink-Attika und Kiesschüttung",
      en: "Contemporary flat roof with precision titanium-zinc parapet coping and clean gravel ballast",
    },
  },
  {
    slug: "dachdaemmung",
    name: { de: "Dachdämmung & Energieeffizienz", en: "Roof Insulation & Energy Efficiency" },
    shortDescription: {
      de: "Wärmeschutz nach aktuellem Stand der Technik — für spürbar niedrigere Heizkosten und angenehmes Raumklima.",
      en: "Modern thermal roof insulation — noticeably lowering heating demand while keeping attic spaces comfortable year-round.",
    },
    seoTitle: {
      de: "Dachdämmung Bremen | Dagal Dachdeckerei",
      en: "Roof Insulation Bremen | Dagal Dachdeckerei",
    },
    seoDescription: {
      de: "Fachgerechte Dachdämmung, Zwischensparrendämmung und Unterspannbahnen in Bremen durch Dagal Dachdeckerei.",
      en: "Professional roof insulation, between-rafter thermal upgrades, and breathable membranes in Bremen.",
    },
    overview: {
      de: "Ein ungedämmtes oder veraltetes Dach verliert im Winter erhebliche Heizwärme und heizt sich im Sommer stark auf. Mit einem bauphysikalisch sauber abgestimmten Dämmaufbau aus Dampfbremse, Dämmstoff und diffusionsoffener Unterspannbahn steigern Sie Wohnkomfort und Energieeffizienz nachhaltig.",
      en: "An uninsulated or ageing roof loses significant heat in winter and overheats in summer. With a building-physics-sound assembly of vapour control, insulation, and breathable underlayment membrane, you improve both comfort and energy efficiency.",
    },
    craftDetails: {
      de: "Entscheidend für dauerhaften Feuchteschutz ist die lückenlose Verlegung ohne Wärmebrücken sowie die luftdichte Ausführung aller Anschlüsse.",
      en: "Continuous installation without thermal bridges and airtight perimeter sealing are essential for lasting moisture protection.",
    },
    suitableFor: {
      de: ["Energetische Dachsanierung", "Dachgeschossausbau im Bestand", "Kombination mit Neueindeckung"],
      en: ["Energy-efficient roof upgrades", "Attic conversions", "Combined with full re-roofing"],
    },
    benefits: {
      de: [
        "Reduzierter Wärmeverlust im Winter und besserer Hitzeschutz im Sommer",
        "Bauphysikalisch sicherer Schichtaufbau gegen Tauwasser",
        "Ideal kombinierbar mit Dachsanierung und Trockenbau",
        "Persönliche Beratung direkt am Objekt in Bremen",
      ],
      en: [
        "Reduced winter heat loss and improved summer heat protection",
        "Moisture-safe layered construction against condensation",
        "Combines seamlessly with re-roofing and drywall finishes",
        "Personal on-site consultation in Bremen",
      ],
    },
    faqs: [
      {
        question: {
          de: "Wie ist ein moderner gedämmter Steildachaufbau geschichtet?",
          en: "How is a modern insulated pitched roof layered?",
        },
        answer: {
          de: "Auf unserer Startseite können Sie sich die 7 typischen Schichten — von Dachziegel und Lattung über Unterspannbahn und Dämmung bis zur Innenbekleidung — interaktiv in 3D ansehen.",
          en: "On our homepage you can explore all 7 typical layers interactively in 3D — from clay roof tiles and battens through membrane and insulation to the interior ceiling.",
        },
      },
    ],
    image: "/images/dagal/timber-roof-truss.jpg",
    imageAlt: {
      de: "Gedämmter Dachstuhl mit sauberem Innenausbau und Dachflächenfenstern",
      en: "Insulated timber roof structure with crisp drywall finish and architectural skylights",
    },
  },
  {
    slug: "trockenbau",
    name: { de: "Trockenbau & Dachausbau", en: "Drywall & Attic Conversions" },
    shortDescription: {
      de: "Sauberer Innen- und Dachgeschossausbau sowie Einbau genormter Baufertigteile aus einer Hand.",
      en: "Clean drywall, attic living conversions, and installation of standardized building components from one hand.",
    },
    seoTitle: {
      de: "Trockenbau & Dachausbau Bremen | Dagal Dachdeckerei",
      en: "Drywall & Attic Conversions Bremen | Dagal Dachdeckerei",
    },
    seoDescription: {
      de: "Trockenbau, Dachgeschossausbau und Einbau genormter Baufertigteile in Bremen durch Dagal Dachdeckerei.",
      en: "Drywall, attic conversions, and standardized building component installation in Bremen.",
    },
    overview: {
      de: "Neben den äußeren Dacharbeiten begleiten wir den hochwertigen Innenausbau unter dem Dach: Trockenbauwände, Dachschrägenbekleidungen, abgehängte Decken sowie den fachgerechten Einbau genormter Baufertigteile.",
      en: "Alongside exterior roofing, we deliver clean interior construction beneath the roofline: drywall partitions, sloped ceiling linings, suspended ceilings, and standardized building components.",
    },
    craftDetails: {
      de: "Durch die Verbindung von Dachaufbau, Dämmung und Trockenbau greifen Luftdichtheitsebene, Unterkonstruktion und verspachtelte Oberflächen nahtlos ineinander.",
      en: "Combining roof construction, insulation, and drywall ensures airtightness layers, framing, and smooth plastered surfaces align without trade friction.",
    },
    suitableFor: {
      de: ["Dachgeschossausbau zu Wohnraum", "Trennwände & Deckenbekleidungen", "Einbau genormter Baufertigteile"],
      en: ["Attic living conversions", "Interior partitions & ceilings", "Standardized building components"],
    },
    benefits: {
      de: [
        "Dach, Dämmung und Innenausbau koordiniert aus einer Hand",
        "Saubere Spachtel- und Anschlussqualität",
        "Präziser Einbau genormter Baufertigteile",
        "Verlässliche Umsetzung für Privat- und Gewerbekunden",
      ],
      en: [
        "Roof, insulation, and drywall coordinated from one partner",
        "Clean jointing and crisp architectural edges",
        "Accurate fitting of standardized building components",
        "Reliable execution for private and commercial clients",
      ],
    },
    faqs: [
      {
        question: {
          de: "Kann der Trockenbau direkt im Anschluss an die Dachdämmung erfolgen?",
          en: "Can drywall follow directly after roof insulation?",
        },
        answer: {
          de: "Ja — genau darin liegt der Vorteil eines Betriebs, der beide Gewerke sauber aufeinander abstimmt.",
          en: "Yes — coordinating both trades under one roof avoids scheduling gaps and ensures airtight detailing.",
        },
      },
    ],
    image: "/images/dagal/timber-roof-truss.jpg",
    imageAlt: {
      de: "Heller Dachgeschossausbau mit Trockenbau-Decken und Holzbalken",
      en: "Sunlit attic conversion with crisp drywall slopes and exposed spruce timber rafters",
    },
  },
  {
    slug: "pflaster-zaunarbeiten",
    name: { de: "Pflaster- & Zaunarbeiten", en: "Paving & Fencing Works" },
    shortDescription: {
      de: "Saubere Außenanlagen, Einfahrten, Wege und fachgerechte Zaunmontage rund um Ihr Grundstück in Bremen.",
      en: "Clean exterior paving, driveways, walkways, and precision fence installations around your property in Bremen.",
    },
    seoTitle: {
      de: "Pflaster- & Zaunarbeiten Bremen | Dagal Dachdeckerei",
      en: "Paving & Fencing Bremen | Dagal Dachdeckerei",
    },
    seoDescription: {
      de: "Pflasterarbeiten und Zaunbau rund ums Haus in Bremen-Rablinghausen und Umgebung durch Hidir Dagal.",
      en: "Exterior paving and fence installation around residential properties in Bremen.",
    },
    overview: {
      de: "Über das Dach hinaus unterstützen wir Eigentümer in Bremen bei ausgewählten Außenarbeiten rund um das Gebäude — von sauber verlegten Pflasterflächen und Wegen bis zur stabilen Errichtung von Zaunanlagen.",
      en: "Beyond the roofline, we support property owners in Bremen with selected exterior works — from level paved driveways and garden paths to sturdy, aligned fencing.",
    },
    craftDetails: {
      de: "Ein tragfähiger, frostsicherer Unterbau, korrektes Oberflächengefälle für die Entwässerung und exakt ausgerichtete Randsteine und Zaunpfosten sorgen für dauerhafte Stabilität.",
      en: "A compacted frost-safe base, accurate drainage falls, and plumb kerbs and fence posts ensure long-term stability.",
    },
    suitableFor: {
      de: ["Hauseingänge & Gartenwege", "Terrassen- & Hofflächen", "Grundstückseinfriedungen & Zäune"],
      en: ["Entrances & garden paths", "Patios & courtyard paving", "Property boundaries & fencing"],
    },
    benefits: {
      de: [
        "Tragfähiger Unterbau und sauberes Oberflächengefälle",
        "Stabile, geradlinige Zaunmontage",
        "Rundum-Betreuung für Gebäude und Außenbereich",
        "Direkter regionaler Ansprechpartner in Bremen",
      ],
      en: [
        "Solid compacted base and reliable surface drainage",
        "Sturdy, accurately aligned fence installation",
        "Coordinated care for both building and grounds",
        "Direct local contact in Bremen",
      ],
    },
    faqs: [
      {
        question: {
          de: "Übernehmen Sie auch kleinere Pflaster- oder Zaunprojekte im Privatgarten?",
          en: "Do you also handle smaller residential paving or fencing projects?",
        },
        answer: {
          de: "Gerne — sprechen Sie uns einfach an oder beschreiben Sie Ihr Vorhaben kurz im Angebotsformular.",
          en: "Gladly — simply call us or share a short outline in our quotation form.",
        },
      },
    ],
    image: "/images/dagal/hero-roof-architecture.jpg",
    imageAlt: {
      de: "Architektonisches Wohnhaus mit gepflegtem Außenbereich und Steildach",
      en: "Architectural residence with clean exterior grounds and pitched roofline",
    },
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "north-german-pitched",
    src: "/images/dagal/hero-roof-architecture.jpg",
    title: { de: "Steildach & Titanzink-Gauben", en: "Pitched Roof & Titanium-Zinc Dormers" },
    category: "pitched",
    categoryLabel: { de: "Steildach", en: "Pitched Roof" },
    caption: {
      de: "Architektonisches Gestaltungsbeispiel für anthrazitfarbene Eindeckung und Zinkdetails (Originalfotos von Dagal Dachdeckerei folgen nach Inhaber-Freigabe).",
      en: "Architectural preview for anthracite roof tiling and zinc dormers (owner-supplied project photos to be added upon approval).",
    },
    isEditorialPreview: true,
  },
  {
    id: "clay-tile-valley",
    src: "/images/dagal/craft-clay-tiles.jpg",
    title: { de: "Tonziegel & Kehlverwahrung", en: "Kiln Clay Tiles & Zinc Valley" },
    category: "pitched",
    categoryLabel: { de: "Steildach & Detail", en: "Pitched Roof" },
    caption: {
      de: "Detailstudie zur Verbindung von gebrannten Tonziegeln und präzisen Metallanschlüssen.",
      en: "Architectural detail study showing kiln-fired clay tiles meeting crisp titanium-zinc flashing.",
    },
    isEditorialPreview: true,
  },
  {
    id: "modern-flat-roof",
    src: "/images/dagal/flat-roof-zinc.jpg",
    title: { de: "Flachdach & Attika-Abschluss", en: "Flat Roof & Parapet Coping" },
    category: "flat",
    categoryLabel: { de: "Flachdach", en: "Flat Roof" },
    caption: {
      de: "Gestaltungsbeispiel für abgedichtete Flachdachflächen mit umlaufender Metall-Attika.",
      en: "Design study for waterproofed flat roofs with continuous metal parapet coping.",
    },
    isEditorialPreview: true,
  },
  {
    id: "attic-timber-drywall",
    src: "/images/dagal/timber-roof-truss.jpg",
    title: { de: "Dachausbau, Dämmung & Trockenbau", en: "Attic Conversion, Insulation & Drywall" },
    category: "interior",
    categoryLabel: { de: "Ausbau & Dämmung", en: "Attic & Drywall" },
    caption: {
      de: "Gestaltungsbeispiel für lichtdurchflutete Dachgeschosse mit gedämmtem Sparrenaufbau und Trockenbau.",
      en: "Design study for sunlit attic spaces combining insulated rafters and crisp drywall.",
    },
    isEditorialPreview: true,
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
