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
  category: "bathroom" | "living" | "stone";
  categoryLabel: BilingualText;
  caption: BilingualText;
  isEditorialPreview: boolean;
}

export const BUSINESS = {
  id: "klevis-shehu",
  name: "Klevis Shehu Fliesenfachbetrieb",
  shortName: "Klevis Shehu",
  subtitle: {
    de: "Fliesenfachbetrieb",
    en: "Master Tile Contractor",
  },
  owner: "Klevis Shehu",
  street: "Swinemünder Str. 6a",
  postalCode: "28717",
  city: "Bremen",
  district: "Bremen-Burglesum (Burgdamm)",
  country: "Deutschland",
  countryEn: "Germany",
  // Verified from Google Business Profile (kgmid=/g/11c58bgbfk)
  phoneDisplay: "+49 176 64850008",
  phoneShort: "0176 / 64850008",
  phoneHref: "tel:+4917664850008",
  // Verified from public directories (Fliesenleger.net / 11880) — flagged for owner confirmation
  landlineDisplay: "+49 (0)4 21 / 84 79 56 32",
  landlineHref: "tel:+4942184795632",
  // Official business email not listed on Google Business Profile — requires owner confirmation
  email: null as string | null,
  websiteUrl: "https://klevis-shehu-fliesen.de",
  googleProfileUrl: "https://share.google/RMfGBDD1XjBU8djjq",
  googleMapsUrl: "https://maps.google.com/?cid=13541788170365514938",
  googleReviewsUrl:
    "https://www.google.com/search?q=Klevis+Shehu+Fliesenfachbetrieb+Bremen&ludocid=13541788170365514938#lrd=0x47b1283280512317:0xbbee1897ee3934ba,1",
  googleWriteReviewUrl:
    "https://www.google.com/search?q=Klevis+Shehu+Fliesenfachbetrieb+Bremen&ludocid=13541788170365514938#lrd=0x47b1283280512317:0xbbee1897ee3934ba,3",
  googleRating: "5,0",
  googleRatingNumeric: 5.0,
  googleReviewCount: 25,
  regionDe: "Bremen-Burglesum, Bremen-Nord und Umgebung",
  regionEn: "Bremen-Burglesum, North Bremen & surrounding areas",
  openingHours: {
    de: "Montag – Freitag: 08:00 – 17:00 Uhr · Sa & So: Geschlossen",
    en: "Monday – Friday: 08:00 – 17:00 · Sat & Sun: Closed",
    noteDe: "Öffnungszeiten gemäß öffentlichen Verzeichnissen — bitte telefonisch abstimmen.",
    noteEn: "Hours per public listings — please confirm appointments by phone.",
  },
  geo: {
    latitude: 53.1642,
    longitude: 8.6854,
  },
} as const;

export const SERVICES: ServiceItem[] = [
  {
    slug: "fliesenarbeiten",
    name: { de: "Fliesenarbeiten", en: "Wall & Floor Tiling" },
    shortDescription: {
      de: "Präzise Verlegung von Wand- und Bodenfliesen, Großformatfliesen und Mosaiken für private und gewerbliche Räume in Bremen.",
      en: "Precision installation of wall and floor tiles, large-format porcelain slabs, and mosaics for residential and commercial spaces in Bremen.",
    },
    seoTitle: {
      de: "Fliesenarbeiten Bremen | Klevis Shehu Fliesenfachbetrieb",
      en: "Tile Installation Bremen | Klevis Shehu Fliesenfachbetrieb",
    },
    seoDescription: {
      de: "Fachgerechte Fliesen-, Platten- und Mosaikarbeiten in Bremen-Burglesum und Umgebung. 5,0 Sterne bei 25 Google-Bewertungen.",
      en: "Expert tile, slab, and mosaic installation in Bremen-Burglesum and surrounding areas. Rated 5.0 stars across 25 Google reviews.",
    },
    overview: {
      de: "Ob klassische Keramik, großformatiges Feinsteinzeug oder feines Mosaik: Ein ruhiges Fugenbild, exakte Schnittkanten und ein perfekt vorbereiteter Untergrund entscheiden über die Wirkung eines Raumes. Wir planen jede Verlegung maßgenau auf Ihre Architektur.",
      en: "Whether classic ceramic, large-format porcelain stoneware, or fine mosaic: calm joint symmetry, crisp cuts, and an accurately levelled substrate define how a room feels. We plan every layout precisely to your architecture.",
    },
    craftDetails: {
      de: "Besonderes Augenmerk legen wir auf das Fugenraster, saubere Gehrungsschnitte (Jolly-Kanten) oder abgestimmte Abschlussprofile sowie spannungsfreie Verlegung — von der ersten Beratung bis zur Endreinigung der Fläche.",
      en: "We pay close attention to joint geometry, clean mitred edges or matched architectural trims, and stress-free bonding — from initial planning right through to final handover.",
    },
    suitableFor: {
      de: ["Badezimmer & Gäste-WCs", "Küchen & Fliesenspiegel", "Wohnbereiche, Flure & Treppen", "Gewerbe- & Praxisräume"],
      en: ["Bathrooms & guest WCs", "Kitchens & backsplashes", "Living rooms, hallways & stairs", "Commercial & practice interiors"],
    },
    benefits: {
      de: [
        "Präzises, ruhiges Fugenbild auch bei Großformatfliesen",
        "Saubere Gehrungen, Anschlüsse und Eckausbildungen",
        "Fachgerechte Untergrundprüfung vor Verlegebeginn",
        "Persönliche Betreuung direkt durch Klevis Shehu",
      ],
      en: [
        "Crisp, balanced joint alignment even with large-format slabs",
        "Clean mitred corners, thresholds, and architectural edges",
        "Thorough subfloor inspection before installation begins",
        "Personal supervision directly by Klevis Shehu",
      ],
    },
    faqs: [
      {
        question: {
          de: "Verlegen Sie auch Großformatfliesen (z. B. 60×120 cm oder größer)?",
          en: "Do you install large-format tiles (e.g. 60×120 cm and larger)?",
        },
        answer: {
          de: "Ja. Gerade bei Großformatfliesen sind ein perfekt ausgeglichener Untergrund, das richtige Kleberbett (Buttering-Floating) und professionelle Nivelliersysteme entscheidend — das gehört zu unserem täglichen Handwerk.",
          en: "Yes. Large-format tiles require an accurately levelled substrate, full-contact adhesive bedding, and precision levelling systems — all part of our daily craft.",
        },
      },
      {
        question: {
          de: "In welchen Stadtteilen von Bremen sind Sie tätig?",
          en: "Which areas of Bremen do you serve?",
        },
        answer: {
          de: "Unser Betrieb sitzt in Bremen-Burglesum (28717). Wir betreuen Kunden in ganz Bremen-Nord, im Bremer Stadtgebiet und nach Absprache im nahen Umland.",
          en: "We are based in Bremen-Burglesum (28717) and serve clients across North Bremen, the wider Bremen area, and surrounding neighbourhoods by arrangement.",
        },
      },
    ],
    image: "/images/klevis/hero-tile-architecture.jpg",
    imageAlt: {
      de: "Architektonische Großformatfliesen in warmem Travertin- und Basaltton",
      en: "Architectural large-format tiles in warm travertine and basalt slate tones",
    },
  },
  {
    slug: "badsanierung",
    name: { de: "Badsanierung & Feuchträume", en: "Bathroom Tiling & Wet Rooms" },
    shortDescription: {
      de: "Normgerechte Abdichtung, bodengleiche Duschen und langlebige Fliesenkonzepte für moderne Bäder.",
      en: "Standards-compliant waterproofing, walk-in showers, and lasting tile craftsmanship for contemporary bathrooms.",
    },
    seoTitle: {
      de: "Badsanierung & Badfliesen Bremen | Klevis Shehu Fliesenfachbetrieb",
      en: "Bathroom Tiling & Renovation Bremen | Klevis Shehu",
    },
    seoDescription: {
      de: "Badsanierung, bodengleiche Duschen und fachgerechte Abdichtung vom Fliesenfachbetrieb in Bremen. Persönliche Beratung & saubere Ausführung.",
      en: "Bathroom tiling, walk-in showers, and reliable waterproofing by your tile specialist in Bremen.",
    },
    overview: {
      de: "Das Badezimmer verlangt höchste technische Präzision hinter den Fliesen: normgerechte Verbundabdichtung, exaktes Gefälle in bodengleichen Duschen und dauerhaft dichte Anschlüsse an Abläufe, Nischen und Armaturen.",
      en: "Bathrooms demand uncompromising technical precision behind the tile: standards-compliant waterproofing membranes, exact falls in walk-in showers, and watertight seals around drains, niches, and fixtures.",
    },
    craftDetails: {
      de: "Wir begleiten Teilmodernisierungen ebenso wie komplette Badsanierungen — mit ruhigen, pflegeleichten Großformatflächen, integrierten Duschnischen und exakt abgestimmten Silikonfugen.",
      en: "We execute both focused updates and full bathroom renovations — featuring calm, low-maintenance large-format surfaces, recessed shower niches, and precisely matched silicone joints.",
    },
    suitableFor: {
      de: ["Komplette Badsanierungen", "Bodengleiche Walk-in-Duschen", "Gäste-WCs & Hauswirtschaftsräume", "Barrierearme Badmodernisierung"],
      en: ["Complete bathroom renovations", "Walk-in level-access showers", "Guest WCs & utility rooms", "Accessible bathroom upgrades"],
    },
    benefits: {
      de: [
        "Fachgerechte Abdichtung im gesamten Feuchtraumbereich",
        "Exaktes Gefälle für schwellenlose Duschen & Linienentwässerung",
        "Präzise ausgeschnittene Nischen, Vorwände und Ablagen",
        "Saubere Baustellenführung im bewohnten Umfeld",
      ],
      en: [
        "Properly sealed waterproofing throughout wet zones",
        "Exact floor falls for level-access showers & linear drains",
        "Precision-tiled recessed niches and architectural ledges",
        "Clean, considerate jobsite management in lived-in homes",
      ],
    },
    faqs: [
      {
        question: {
          de: "Bauen Sie auch bodengleiche Duschen mit Linienablauf?",
          en: "Do you build walk-in showers with linear drains?",
        },
        answer: {
          de: "Ja. Wir erstellen das notwendige Gefälle, dichten die Duschzone fachgerecht ab und verlegen Fliesen oder Mosaik exakt auf den Linienablauf.",
          en: "Yes. We construct the exact slope, waterproof the wet zone thoroughly, and align tiles or mosaic cleanly to the linear drain.",
        },
      },
    ],
    image: "/images/klevis/shower-mosaic.jpg",
    imageAlt: {
      de: "Bodengleiche Dusche mit großformatigen Natursteinfliesen und Mosaikboden",
      en: "Walk-in rain shower with honed travertine slabs and fine stone mosaic floor",
    },
  },
  {
    slug: "natursteinarbeiten",
    name: { de: "Natursteinarbeiten", en: "Natural Stone Works" },
    shortDescription: {
      de: "Fachgerechte Verlegung von Travertin, Marmor, Granit und Schiefer — abgestimmt auf Material und Nutzung.",
      en: "Specialist installation of travertine, marble, granite, and slate — matched to stone chemistry and daily wear.",
    },
    seoTitle: {
      de: "Natursteinarbeiten Bremen | Klevis Shehu Fliesenfachbetrieb",
      en: "Natural Stone Installation Bremen | Klevis Shehu",
    },
    seoDescription: {
      de: "Verlegung von Naturstein, Marmor, Granit und Travertin in Bremen. Verfärbungsfreie Verlegung mit Natursteinkleber vom Fachbetrieb.",
      en: "Natural stone, marble, granite, and travertine installation in Bremen using stain-free natural stone adhesives.",
    },
    overview: {
      de: "Naturstein ist ein lebendiges Unikat mit eigener Struktur, Farbgebung und Empfindlichkeit. Damit Marmor, Travertin oder Granit dauerhaft makellos bleiben, verwenden wir ausschließlich geeignete, verfärbungsfreie Natursteinkleber und abgestimmte Fugenmörtel.",
      en: "Natural stone is a one-of-a-kind architectural material with distinct veining and porosity. To keep marble, travertine, or granite pristine for decades, we use strictly non-staining natural stone adhesives and compatible grouts.",
    },
    craftDetails: {
      de: "Vor der Verlegung legen wir Platten auf Wunsch nach Maserung und Farbspiel aus, achten auf sorgfältige Kantenbearbeitung und beraten zur passenden Imprägnierung und Pflege.",
      en: "Before setting, we carefully arrange slabs for harmonious veining and colour balance, refine exposed edges, and advise on suitable sealing and ongoing care.",
    },
    suitableFor: {
      de: ["Bäder & Wellnessbereiche in Naturstein", "Eingangsbereiche, Flure & Treppenstufen", "Wohnräume & Fensterbänke"],
      en: ["Natural stone bathrooms & spas", "Entrances, hallways & stone staircases", "Living rooms & window sills"],
    },
    benefits: {
      de: [
        "Verfärbungsfreie Verlegung mit speziellen Natursteinsystemen",
        "Harmonische Sortierung nach Maserung und Farbton",
        "Maßgenaue Verarbeitung an Stufen, Ecken und Übergängen",
        "Langlebige, wertbeständige Raumwirkung",
      ],
      en: [
        "Non-staining installation using dedicated stone adhesive systems",
        "Thoughtful layout sorting by veining and mineral tone",
        "Exact cutting at stairs, corners, and room thresholds",
        "Timeless architectural value and durability",
      ],
    },
    faqs: [
      {
        question: {
          de: "Warum benötigt Naturstein eine andere Verlegetechnik als Keramikfliesen?",
          en: "Why does natural stone require different installation techniques than ceramic tile?",
        },
        answer: {
          de: "Viele Natursteine sind offenporig oder feuchtigkeitsempfindlich. Schnell abbindende, kristallin wasserbindende Natursteinkleber verhindern dauerhaft Durchfeuchtungen und Verfärbungen.",
          en: "Many natural stones are porous or moisture-sensitive. Fast-setting natural stone adhesives prevent staining, cupping, and efflorescence.",
        },
      },
    ],
    image: "/images/klevis/craft-stone-detail.jpg",
    imageAlt: {
      de: "Detailaufnahme präzise verlegter Naturstein- und Travertinfliesen",
      en: "Architectural detail of precision-laid natural travertine and basalt stone tiles",
    },
  },
  {
    slug: "bodenarbeiten",
    name: { de: "Bodenarbeiten", en: "Floor Tile & Surface Works" },
    shortDescription: {
      de: "Strapazierfähige Fliesen- und Feinsteinzeugböden für Wohnräume, Küchen, Flure und gewerbliche Flächen.",
      en: "Hard-wearing porcelain and ceramic floor installations for living spaces, kitchens, hallways, and commercial rooms.",
    },
    seoTitle: {
      de: "Bodenarbeiten & Bodenfliesen Bremen | Klevis Shehu Fliesenfachbetrieb",
      en: "Floor Tiling Bremen | Klevis Shehu Fliesenfachbetrieb",
    },
    seoDescription: {
      de: "Bodenarbeiten und Verlegung hochwertiger Bodenfliesen in Bremen. Pflegeleicht, robust und ideal für Wohnbereiche, Küchen und Flure.",
      en: "Professional floor tiling in Bremen. Easy-care, resilient porcelain surfaces for living areas, kitchens, and hallways.",
    },
    overview: {
      de: "Moderne Bodenfliesen und Feinsteinzeug verbinden außergewöhnliche Robustheit mit ruhiger architektonischer Ästhetik — von Naturstein- und Betonoptik bis zu warmen Holzdekoren. Sie sind unempfindlich gegen Feuchtigkeit, Kratzer und hohe tägliche Beanspruchung.",
      en: "Contemporary porcelain floor tiles combine exceptional wear resistance with calm architectural aesthetics — from honed stone and concrete looks to warm natural tones. They resist moisture, scratches, and daily foot traffic effortlessly.",
    },
    craftDetails: {
      de: "Wir achten auf exakte Höhenübergänge zu angrenzenden Räumen, normgerechte Bewegungsfugen sowie eine vollflächige, hohlraumfreie Verklebung für maximale Belastbarkeit.",
      en: "We ensure flush height transitions to adjoining rooms, properly placed movement joints, and full-contact void-free bonding for lasting structural strength.",
    },
    suitableFor: {
      de: ["Offene Wohn- und Essbereiche", "Küchen & stark genutzte Flure", "Eingangsbereiche & Gewerbeflächen"],
      en: ["Open-plan living & dining areas", "Kitchens & high-traffic hallways", "Entrances & commercial interiors"],
    },
    benefits: {
      de: [
        "Extrem widerstandsfähig, kratzfest und pflegeleicht",
        "Saubere, stolperfreie Übergänge zu angrenzenden Böden",
        "Hohlraumfreie Verlegung für hohe Punkt- und Flächenlasten",
        "Optimal kombinierbar mit Fußbodenheizung",
      ],
      en: [
        "Exceptionally durable, scratch-resistant, and easy to clean",
        "Smooth, level transitions to adjacent floor surfaces",
        "Void-free adhesive bedding for high load capacity",
        "Ideal thermal conductivity with underfloor heating",
      ],
    },
    faqs: [
      {
        question: {
          de: "Entfernen Sie auch alte Bodenbeläge vor der Neuverlegung?",
          en: "Do you also remove old flooring before laying new tiles?",
        },
        answer: {
          de: "Ja, nach Bestandsaufnahme vor Ort übernehmen wir den fachgerechten Rückbau alter Beläge sowie die Untergrundvorbereitung.",
          en: "Yes — following an on-site assessment we handle removal of existing coverings and complete subfloor preparation.",
        },
      },
    ],
    image: "/images/klevis/living-porcelain-floor.jpg",
    imageAlt: {
      de: "Großformatige matte Basalt-Bodenfliesen in einem modernen Wohn- und Küchenbereich",
      en: "Large-format matte basalt porcelain floor tiles in a modern kitchen and hallway",
    },
  },
  {
    slug: "estricharbeiten",
    name: { de: "Estricharbeiten", en: "Screed & Subfloor Preparation" },
    shortDescription: {
      de: "Tragfähige, exakt nivellierte Estriche und Spachtelungen als sichere Grundlage für Fliesen und Naturstein.",
      en: "Level, structurally sound screed and levelling compounds as the dependable base for tile and natural stone.",
    },
    seoTitle: {
      de: "Estricharbeiten Bremen | Klevis Shehu Fliesenfachbetrieb",
      en: "Screed & Subfloor Works Bremen | Klevis Shehu",
    },
    seoDescription: {
      de: "Estricharbeiten und Untergrundvorbereitung in Bremen-Burglesum und Umgebung — perfekt abgestimmt auf Fliesen- und Natursteinarbeiten.",
      en: "Screed works and subfloor preparation in Bremen — engineered specifically for tile and natural stone installations.",
    },
    overview: {
      de: "Ein dauerhaft rissfreier Fliesen- oder Natursteinbelag beginnt mit einem ebenen, tragfähigen Untergrund. Wir führen Estricharbeiten, Gefälleestriche im Nassbereich und Ausgleichsspachtelungen präzise und abgestimmt auf Ihren Wunschbelag aus.",
      en: "A permanently crack-free tile or stone floor begins with a level, structurally sound substrate. We execute screed installations, sloped wet-room screeds, and self-levelling compounds tailored to your finish material.",
    },
    craftDetails: {
      de: "Da Untergrundvorbereitung und Fliesenverlegung aus einer Hand erfolgen, stimmen Ebenheitstoleranzen, Aufbauhöhen und Restfeuchte exakt — ohne Abstimmungsverluste zwischen Gewerken.",
      en: "Because subfloor prep and tiling come from a single specialist, flatness tolerances, build heights, and moisture readiness match seamlessly without trade-to-trade delays.",
    },
    suitableFor: {
      de: ["Altbausanierung mit unebenen Böden", "Gefälleestriche in Duschen & Bädern", "Neubau & Umbau"],
      en: ["Renovations with uneven substrates", "Sloped screeds in showers & bathrooms", "New builds & remodels"],
    },
    benefits: {
      de: [
        "Perfekte Ebenheit als Basis für Großformatfliesen",
        "Exakte Aufbauhöhen abgestimmt auf Türen & Anschlüsse",
        "Untergrund und Oberbelag aus einer Hand",
        "Vermeidung von Spannungsrissen durch fachgerechte Entkopplung",
      ],
      en: [
        "Accurate flatness essential for large-format tiles",
        "Exact build heights aligned with doorways and thresholds",
        "Single-source responsibility for subfloor and tile",
        "Reduced risk of stress cracking through proper uncoupling",
      ],
    },
    faqs: [
      {
        question: {
          de: "Warum ist ein ebener Estrich besonders bei modernen Großformatfliesen wichtig?",
          en: "Why is a flat screed especially critical for modern large-format tiles?",
        },
        answer: {
          de: "Großformatige Platten dulden kaum Unebenheiten im Untergrund. Eine sorgfältige Nivellierung verhindert Überzähne und sorgt für ein dauerhaft ruhiges Flächenbild.",
          en: "Large slabs have minimal tolerance for substrate undulations. Careful levelling prevents lippage and ensures a calm, flush surface.",
        },
      },
    ],
    image: "/images/klevis/craft-stone-detail.jpg",
    imageAlt: {
      de: "Präziser Bodenaufbau und sauberer Wandabschluss bei Naturstein- und Fliesenarbeiten",
      en: "Precision floor build-up and clean wall junction in stone and tile installation",
    },
  },
  {
    slug: "fugenarbeiten",
    name: { de: "Fugenarbeiten", en: "Precision Grouting & Sealing" },
    shortDescription: {
      de: "Saubere Zement-, Epoxid- und elastische Silikonfugen sowie fachgerechte Fugenerneuerung im Bestand.",
      en: "Clean cementitious, epoxy, and elastic silicone grouting as well as expert joint renewal.",
    },
    seoTitle: {
      de: "Fugenarbeiten & Silikonfugen Bremen | Klevis Shehu Fliesenfachbetrieb",
      en: "Grouting & Joint Sealing Bremen | Klevis Shehu",
    },
    seoDescription: {
      de: "Fachgerechte Fugenarbeiten, Silikonfugen und Fugensanierung in Bremen. Saubere Optik und zuverlässiger Feuchtigkeitsschutz.",
      en: "Professional grouting, silicone sealing, and joint refurbishment in Bremen for clean aesthetics and moisture protection.",
    },
    overview: {
      de: "Fugen prägen sowohl das Erscheinungsbild als auch den technischen Schutz jeder Fliesenfläche. Wir führen Verfugungen farbgenau, gleichmäßig und feuchtigkeitsresistent aus — inklusive elastischer Silikon- und Wartungsfugen in Bad und Küche.",
      en: "Joints shape both the visual calm and the technical waterproofing of every tiled surface. We execute colour-matched, uniform, moisture-resistant grouting — including elastic silicone maintenance joints in bathrooms and kitchens.",
    },
    craftDetails: {
      de: "Auch bei älteren Bädern lohnt sich häufig eine fachgerechte Fugenerneuerung: Wir entfernen rissige oder verfärbte Silikonfugen sauber, reinigen die Flanken und ziehen langlebige neue Dichtfugen.",
      en: "In older bathrooms, professional joint renewal can restore both hygiene and protection: we remove cracked or discoloured silicone cleanly, prep the joint edges, and apply durable new seals.",
    },
    suitableFor: {
      de: ["Neuverfugung bei Fliesen- & Natursteinprojekten", "Erneuerung alter Silikonfugen in Dusche & Bad", "Dehnungs- & Anschlussfugen"],
      en: ["Fresh grouting for tile & natural stone projects", "Renewal of ageing silicone joints in showers & baths", "Expansion & perimeter movement joints"],
    },
    benefits: {
      de: [
        "Gleichmäßige, farblich abgestimmte Fugenbilder",
        "Zuverlässiger Schutz vor eindringender Feuchtigkeit",
        "Geeignete Silikone auch für empfindlichen Naturstein",
        "Saubere, scharf abgezogene Kanten",
      ],
      en: [
        "Uniform, colour-coordinated joint lines",
        "Dependable protection against water ingress",
        "Non-staining neutral silicones suited for natural stone",
        "Crisp, clean joint tooling",
      ],
    },
    faqs: [
      {
        question: {
          de: "Erneuern Sie auch einzelne beschädigte Silikonfugen im Bad?",
          en: "Do you also renew worn silicone joints in existing bathrooms?",
        },
        answer: {
          de: "Sprechen Sie uns gerne telefonisch oder über das Anfrageformular an — wir prüfen den Umfang und geben Ihnen eine ehrliche Einschätzung.",
          en: "Feel free to call or send us a message with photos — we will review the scope and give you an honest assessment.",
        },
      },
    ],
    image: "/images/klevis/shower-mosaic.jpg",
    imageAlt: {
      de: "Feines Fugenbild an Natursteinfliesen und Mosaik im Nassbereich",
      en: "Fine hairline grouting on natural stone slabs and mosaic in a wet room",
    },
  },
  {
    slug: "fussbodenheizung",
    name: { de: "Fußbodenheizung & Fliesen", en: "Underfloor Heating & Tile" },
    shortDescription: {
      de: "Fachgerechte Verlegung von Fliesen und Naturstein auf Fußbodenheizungen — für maximale Wärmeleitfähigkeit.",
      en: "Specialist tile and natural stone installation over underfloor heating — for optimal radiant warmth.",
    },
    seoTitle: {
      de: "Fliesen auf Fußbodenheizung Bremen | Klevis Shehu Fliesenfachbetrieb",
      en: "Tile Over Underfloor Heating Bremen | Klevis Shehu",
    },
    seoDescription: {
      de: "Fliesen und Naturstein fachgerecht auf Fußbodenheizung verlegen in Bremen. Flexkleber, Entkopplung und sichere Wärmeverteilung.",
      en: "Expert tile and natural stone installation over underfloor heating in Bremen with flexible adhesives and uncoupling systems.",
    },
    overview: {
      de: "Keramische Fliesen und Naturstein sind die idealen Partner für eine Fußbodenheizung: Sie leiten Wärme effizient in den Raum, speichern sie angenehm und bleiben formstabil. Wir achten auf das passende Aufheizprotokoll, flexible Klebstoffsysteme und fachgerechte Entkopplung.",
      en: "Ceramic tiles and natural stone are the ideal partners for underfloor heating: they conduct radiant warmth efficiently, retain gentle heat, and remain dimensionally stable. We observe heating-up protocols, flexible adhesive specs, and proper uncoupling.",
    },
    craftDetails: {
      de: "Thermische Bewegungen im Heizestrich müssen sicher aufgenommen werden. Durch verformungsfähige Flexkleber, Entkopplungsmatten und korrekt platzierte Dehnungsfugen beugen wir Spannungen und Rissen dauerhaft vor.",
      en: "Thermal expansion in heated screeds must be absorbed reliably. Using deformable flexible adhesives, uncoupling membranes, and accurately positioned expansion joints, we prevent stress and cracking over the long term.",
    },
    suitableFor: {
      de: ["Wohnbereiche & offene Küchen mit Fußbodenheizung", "Badezimmer mit behaglicher Bodenwärme", "Energetische Sanierung & Neubau"],
      en: ["Living areas & open kitchens with radiant heating", "Warm, comfortable bathroom floors", "Energy-efficient renovations & new builds"],
    },
    benefits: {
      de: [
        "Hervorragende Wärmeleitfähigkeit durch Keramik & Naturstein",
        "Verformungsfähige Klebe- und Entkopplungssysteme",
        "Fachgerechte Berücksichtigung von Dehnungsfugen",
        "Langlebige, rissfreie Ausführung im Heizbetrieb",
      ],
      en: [
        "Superior thermal conductivity with ceramic & stone",
        "Flexible adhesive and uncoupling membrane systems",
        "Proper expansion joint layout across heated zones",
        "Crack-free longevity across seasonal heating cycles",
      ],
    },
    faqs: [
      {
        question: {
          de: "Worauf muss vor der Verlegung auf einer neuen Fußbodenheizung geachtet werden?",
          en: "What must be checked before tiling over a new underfloor heating system?",
        },
        answer: {
          de: "Der Heizestrich muss fachgerecht aufgeheizt und die zulässige Restfeuchte erreicht sein. Wir prüfen die Belegreife vor Beginn der Fliesenarbeiten.",
          en: "The heated screed must complete its commissioning heat-up cycle and reach safe residual moisture levels. We verify readiness before tiling begins.",
        },
      },
    ],
    image: "/images/klevis/living-porcelain-floor.jpg",
    imageAlt: {
      de: "Wohnraum mit großformatigen Feinsteinzeugfliesen auf Fußbodenheizung",
      en: "Living space with large-format porcelain tiles over radiant underfloor heating",
    },
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "travertine-bath",
    src: "/images/klevis/hero-tile-architecture.jpg",
    title: { de: "Badarchitektur in Travertin & Basalt", en: "Travertine & Basalt Bath Architecture" },
    category: "bathroom",
    categoryLabel: { de: "Bad & Feuchtraum", en: "Bathroom" },
    caption: {
      de: "Gestaltungsbeispiel für Großformatfliesen, bodengleiche Dusche und präzises Fugenbild (Referenzfotos des Inhabers folgen nach Freigabe).",
      en: "Architectural style reference for large-format tiles, walk-in shower, and hairline grouting (owner project photos to be added upon approval).",
    },
    isEditorialPreview: true,
  },
  {
    id: "walkin-mosaic",
    src: "/images/klevis/shower-mosaic.jpg",
    title: { de: "Bodengleiche Dusche & Naturstein-Mosaik", en: "Walk-In Shower & Stone Mosaic" },
    category: "bathroom",
    categoryLabel: { de: "Bad & Feuchtraum", en: "Bathroom" },
    caption: {
      de: "Gestaltungsbeispiel für schwellenlose Duschbereiche mit Linienablauf und Natursteinmosaik.",
      en: "Design preview for level-access wet rooms with linear drain and natural stone mosaic.",
    },
    isEditorialPreview: true,
  },
  {
    id: "stone-mitre-detail",
    src: "/images/klevis/craft-stone-detail.jpg",
    title: { de: "Naturstein & präzise Kantenführung", en: "Natural Stone & Precision Edges" },
    category: "stone",
    categoryLabel: { de: "Naturstein & Detail", en: "Natural Stone" },
    caption: {
      de: "Gestaltungsbeispiel für maßgenaue Zuschnitte, ruhige Fugen und mineralische Oberflächen.",
      en: "Design preview illustrating exact cuts, calm joint lines, and mineral stone textures.",
    },
    isEditorialPreview: true,
  },
  {
    id: "living-porcelain",
    src: "/images/klevis/living-porcelain-floor.jpg",
    title: { de: "Wohnraum & Küche in Feinsteinzeug", en: "Living & Kitchen Porcelain Floor" },
    category: "living",
    categoryLabel: { de: "Wohnen & Boden", en: "Living & Floor" },
    caption: {
      de: "Gestaltungsbeispiel für pflegeleichte Großformat-Bodenfliesen in Wohn- und Küchenbereichen.",
      en: "Design preview for resilient large-format porcelain floors in living and kitchen interiors.",
    },
    isEditorialPreview: true,
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
