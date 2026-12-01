import type { BilingualText } from "./i18n/config";
import type { RouteKey } from "./i18n/routes";

export interface ServiceFaqItem {
  question: BilingualText;
  answer: BilingualText;
}

export interface InsulationService {
  id: string;
  routeKey: RouteKey;
  slugDe: string;
  slugEn: string;
  title: BilingualText;
  shortTitle: BilingualText;
  wlgSpec: string;
  typicalDuration: BilingualText;
  summary: BilingualText;
  heroImage: string;
  heroImageAlt: BilingualText;
  materialsUsed: string[];
  whatItIs: BilingualText;
  whoNeedsIt: BilingualText;
  howItWorks: BilingualText[];
  buildingComponents: BilingualText[];
  potentialBenefits: BilingualText[];
  suitabilityFactors: BilingualText[];
  beforeYouInquire: BilingualText;
  faqs: ServiceFaqItem[];
  seoTitle: BilingualText;
  seoDescription: BilingualText;
}

export const SERVICES: InsulationService[] = [
  {
    id: "hohlmauer",
    routeKey: "service:hohlmauer",
    slugDe: "hohlmauer-daemmung",
    slugEn: "cavity-wall-insulation",
    title: {
      de: "Hohlmauer- & Kerndämmung",
      en: "Cavity Wall Insulation (Kerndämmung)",
    },
    shortTitle: {
      de: "Hohlmauer-Dämmung",
      en: "Cavity Wall",
    },
    wlgSpec: "ab WLG 0,033",
    typicalDuration: { de: "i. d. R. 1–2 Tage", en: "Typically 1–2 days" },
    summary: {
      de: "Nachträgliche Einblasdämmung für zweischaliges Mauerwerk — ohne Gerüst, ohne Fassadenänderung und ideal für Klinkerhäuser.",
      en: "Retrofitted blow-in insulation for two-leaf masonry walls — no scaffolding, no facade alteration, ideal for clinker brick homes.",
    },
    heroImage: "/images/deike/kerndaemmung-masonry.jpg",
    heroImageAlt: {
      de: "Norddeutsches zweischaliges Klinkermauerwerk mit sauberen Mauerfugen",
      en: "Northern German two-leaf clinker brick masonry with clean mortar joints",
    },
    materialsUsed: ["eps", "steinwolle", "glaswolle"],
    whatItIs: {
      de: "Viele Häuser in Niedersachsen wurden mit einem zweischaligen Mauerwerk errichtet: Zwischen der äußeren Klinker- oder Verblendschale und dem tragenden Innenmauerwerk befindet sich eine ungedämmte Luftschicht. Durch ständige Luftzirkulation (Konvektion) geht dort dauerhaft Heizwärme verloren. Bei der Kerndämmung wird dieser Hohlraum lückenlos und setzungssicher mit hydrophobiertem Dämmstoff ausgeblasen.",
      en: "Many homes in Lower Saxony were built with two-leaf masonry: an uninsulated air gap sits between the outer clinker facade and the load-bearing inner wall. Continuous air convection inside this cavity causes ongoing heat loss. Cavity wall insulation fills this void seamlessly and without settling using water-repellent blow-in material.",
    },
    whoNeedsIt: {
      de: "Eigentümer von Ein-, Zweifamilien- und Mehrfamilienhäusern mit zweischaligem Mauerwerk (häufig Baujahre ca. 1920 bis Anfang der 1980er Jahre), die ihre Klinkerfassade erhalten und kalte Außenwände vermeiden möchten — auch bei denkmalgeschützten Gebäuden.",
      en: "Owners of detached, semi-detached, or multi-family homes with two-leaf masonry (commonly built between ~1920 and the early 1980s) who want to preserve their brick facade and eliminate cold interior walls — including listed buildings.",
    },
    howItWorks: [
      {
        de: "Endoskopische Vorab-Prüfung: Über ein kleines Prüfloch untersuchen wir die Luftschicht mit dem Endoskop auf Breite, Trockenheit und mögliche Mörtelbrücken.",
        en: "Endoscopic pre-inspection: Through a small test opening, we inspect cavity depth, dryness, and potential mortar debris with an endoscope.",
      },
      {
        de: "Präzise Fugenbohrungen: In die Kreuzungsfugen (Mauerfugen) werden Bohrlöcher mit 18–24 mm Durchmesser gesetzt — die Ziegel selbst bleiben unversehrt.",
        en: "Precision mortar-joint drilling: 18–24 mm holes are drilled exclusively into mortar joints — leaving the bricks themselves untouched.",
      },
      {
        de: "Hohlraumfüllendes Einblasen: Mit unserer mobilen Einblasmaschine wird das gewählte Granulat oder die Mineralwolle fugenlos und setzungssicher eingebracht.",
        en: "Seamless blow-in filling: Our mobile blowing machine fills the cavity uniformly and settlement-free with the chosen granules or mineral wool.",
      },
      {
        de: "Farblich angepasster Verschluss: Alle Bohrlöcher werden abschließend fachgerecht und unauffällig wieder vermörtelt.",
        en: "Color-matched re-pointing: All mortar holes are sealed cleanly so the facade retains its original appearance.",
      },
    ],
    buildingComponents: [
      { de: "Zweischaliges Klinkermauerwerk", en: "Two-leaf clinker brick masonry" },
      { de: "Verputztes zweischaliges Außenmauerwerk", en: "Rendered two-leaf exterior masonry" },
      { de: "Denkmalgeschützte Bestandsfassaden", en: "Heritage / listed masonry facades" },
    ],
    potentialBenefits: [
      {
        de: "Kein Gerüst und keine Veränderung der Fassadenoptik",
        en: "No scaffolding and zero visual change to the brick facade",
      },
      {
        de: "Sauberer Einbau von außen — meist innerhalb von 1 bis 2 Tagen",
        en: "Clean exterior installation — typically completed within 1–2 days",
      },
      {
        de: "Spürbar höhere Oberflächentemperatur der Innenwände und verbesserter sommerlicher Hitzeschutz",
        en: "Noticeably warmer interior wall surfaces and improved summer heat protection",
      },
      {
        de: "Unterbindung der Luftkonvektion im Hohlraum und Schutz vor Kondensat- und Schimmelbildung (bei richtigem Lüften)",
        en: "Eliminates cavity air convection and helps prevent condensation and mold (with proper ventilation)",
      },
    ],
    suitabilityFactors: [
      {
        de: "Vorhandensein einer durchgehenden Luftschicht (ab ca. 30 mm bei graphitveredeltem EPS-Granulat)",
        en: "Presence of a continuous cavity (from approx. 30 mm for graphite EPS beads)",
      },
      {
        de: "Intakte, schlagregendichte Außenschale ohne größere Risse oder ausgewaschene Fugen",
        en: "Intact, driving-rain-resistant outer brick leaf free of major cracks or eroded mortar",
      },
      {
        de: "Trockener Hohlraum ohne starke Verschmutzungen oder Bauschutt",
        en: "Dry cavity without heavy rubble or mortar obstructions",
      },
    ],
    beforeYouInquire: {
      de: "Ob Ihr Mauerwerk zweischalig ist und welcher Dämmstoff bauphysikalisch passt, klären wir zuverlässig beim kostenlosen Vor-Ort-Termin inklusive endoskopischer Prüfung.",
      en: "Whether your wall is truly two-leaf and which material fits its building physics is reliably verified during our free on-site inspection including endoscopy.",
    },
    faqs: [
      {
        question: {
          de: "Sieht man nach der Kerndämmung noch die Bohrlöcher in der Klinkerfassade?",
          en: "Are the drill holes still visible on the clinker facade afterwards?",
        },
        answer: {
          de: "Die 18–24 mm kleinen Öffnungen werden ausschließlich in den Mauerfugen gesetzt und nach dem Einblasen farblich passend wieder verschlossen. Die Klinkersteine bleiben vollständig unbeschädigt.",
          en: "The 18–24 mm openings are placed solely in the mortar joints and re-pointed to match the existing mortar. The bricks remain completely untouched.",
        },
      },
      {
        question: {
          de: "Kann durch Kerndämmung Feuchtigkeit oder Schimmel entstehen?",
          en: "Can cavity wall insulation cause moisture or mold?",
        },
        answer: {
          de: "Bei intakter Außenschale und wasserabweisendem Dämmstoff (wie EPS-Granulat oder hydrophobierte Mineralwolle) steigt die Oberflächentemperatur der Innenwand. Dadurch sinkt das Risiko von Tauwasser und Schimmelbildung an der Innenseite — richtiges Lüften bleibt weiterhin wichtig.",
          en: "With an intact outer facade and hydrophobic insulation (EPS beads or water-repellent mineral wool), inner wall surface temperatures rise, lowering condensation and mold risk alongside proper ventilation.",
        },
      },
    ],
    seoTitle: {
      de: "Hohlmauer- & Kerndämmung Hannover & Lehrte | DEIKE & SOHN",
      en: "Cavity Wall Insulation (Kerndämmung) Hanover & Lehrte | DEIKE & SOHN",
    },
    seoDescription: {
      de: "Nachträgliche Hohlmauerdämmung / Kerndämmung ab WLG 0,033 mit Endoskopie-Prüfung. Schnell, sauber & ohne Gerüst im Raum Hannover & Lehrte.",
      en: "Retrofitted cavity wall insulation from WLG 0.033 with endoscopic inspection. Fast, clean, and scaffold-free in Hanover & Lehrte.",
    },
  },
  {
    id: "hohldecken",
    routeKey: "service:hohldecken",
    slugDe: "hohldecken-daemmung",
    slugEn: "hollow-ceiling-insulation",
    title: {
      de: "Hohldecken-Dämmung",
      en: "Hollow Ceiling Insulation",
    },
    shortTitle: {
      de: "Hohldecken-Dämmung",
      en: "Hollow Ceilings",
    },
    wlgSpec: "ab WLG 0,039",
    typicalDuration: { de: "i. d. R. 1 Tag", en: "Typically 1 day" },
    summary: {
      de: "Lückenlose Einblasdämmung für Holzbalken- und Kehlbalkendecken zwischen Wohnraum und Dachboden — für spürbar besseren Wärme- und Schallschutz.",
      en: "Seamless blow-in insulation for timber-joist ceilings between living spaces and attic — noticeably improving thermal and acoustic comfort.",
    },
    heroImage: "/images/deike/attic-timber-insulation.jpg",
    heroImageAlt: {
      de: "Fachgerechte Einblasdämmung in einer Holzbalken-Hohldecke im Dachbereich",
      en: "Professional blow-in insulation inside a timber-joist hollow ceiling",
    },
    materialsUsed: ["zellulose", "steinwolle", "glaswolle"],
    whatItIs: {
      de: "Zwischen ausgebautem Dachgeschoss und Spitzboden befinden sich in vielen Altbauten ungedämmte Hohlräume in der Kehlbalkenlage: oben Fußbodendielen oder Rauspund, darunter eine Heraklit- oder Gipskartonplatte als Zimmerdecke. Über diese leeren Gefache entweicht Heizwärme ungebremst nach oben.",
      en: "Between the upper living floor and attic in many older homes sit empty joist cavities: wooden floorboards above and Heraklit or drywall ceiling panels below. Heating energy escapes rapidly upward through these uninsulated voids.",
    },
    whoNeedsIt: {
      de: "Hausbesitzer mit Holzbalkendecken, die ohne Herausreißen des gesamten Dachbodenbelags eine durchgehende Wärmedämmung und verbesserten Schallschutz erreichen möchten.",
      en: "Homeowners with timber-joist ceilings who want continuous thermal insulation and better acoustic damping without tearing up the entire attic floor.",
    },
    howItWorks: [
      {
        de: "Bestandsaufnahme der Deckenkonstruktion, Gefachhöhen, Leitungen und Deckenschalen.",
        en: "Inspection of ceiling construction, joist depth, wiring/spots, and ceiling cladding.",
      },
      {
        de: "Herstellung gezielter Einblasöffnungen (60–100 mm) oder partielles Öffnen einzelner Dielenbretter.",
        en: "Creation of targeted 60–100 mm blowing ports or lifting individual floorboards.",
      },
      {
        de: "Hohlraumfüllendes und setzungssicheres Ausblasen aller Gefache per Schlauchsystem mit Zellulose oder Mineralwolle.",
        en: "Complete, settlement-free blowing of every joist bay via hose with cellulose or mineral wool.",
      },
      {
        de: "Sauberes Verschließen der Öffnungen — der Dachboden bleibt sofort wieder nutzbar.",
        en: "Clean sealing of access points — leaving the attic immediately usable again.",
      },
    ],
    buildingComponents: [
      { de: "Kehlbalkenlagen unter Rauspund / Dielen", en: "Collar-beam ceilings beneath floorboards" },
      { de: "Holzbalkendecken zwischen Geschossen", en: "Inter-story timber-joist ceilings" },
      { de: "Decken über unbeheizten Bereichen", en: "Ceilings above or below unheated zones" },
    ],
    potentialBenefits: [
      {
        de: "Fugenlose Dämmung selbst um Rohre, Balken und unregelmäßige Sparrenabstände",
        en: "Gap-free insulation even around pipes, joists, and irregular bay widths",
      },
      {
        de: "Gleichzeitige Verbesserung von Wärmedämmung, sommerlichem Hitzeschutz und Schallschutz",
        en: "Simultaneous improvement in winter heat retention, summer cooling, and sound damping",
      },
      {
        de: "Kein Abriss der vorhandenen Wohnraumdecke und minimale Staubentwicklung",
        en: "No demolition of living-room ceilings below and minimal disruption",
      },
    ],
    suitabilityFactors: [
      {
        de: "Ausreichende Tragfähigkeit und Dichtigkeit der unteren Deckenschale (Heraklit, Putz, Rigips)",
        en: "Sufficient stability and tightness of the lower ceiling lining (Heraklit, plaster, drywall)",
      },
      {
        de: "Prüfung von Einbauleuchten (Halogen/LED-Spots) und vorhandenen Dampfbremsen",
        en: "Verification of recessed ceiling lights and existing vapor-control layers",
      },
      {
        de: "Zugänglichkeit der Gefache von oben oder seitlich",
        en: "Accessibility of joist bays from above or the side",
      },
    ],
    beforeYouInquire: {
      de: "Hilfreich für den Vor-Ort-Termin ist zu wissen, ob auf dem Dachboden genagelte Dielen, verschraubte Platten oder ein fester Estrich liegen und ob in der Zimmerdecke darunter Einbaustrahler verbaut sind.",
      en: "Helpful details before our visit include whether the attic has nailed floorboards or screwed panels, and whether recessed lights are installed in the ceiling below.",
    },
    faqs: [
      {
        question: {
          de: "Müssen alle Dielen auf dem Dachboden entfernt werden?",
          en: "Do all attic floorboards need to be removed?",
        },
        answer: {
          de: "Nein. In der Regel genügen gezielte Einblasöffnungen oder das vorübergehende Lösen einzelner Bretter, um die Gefache per Einblasschlauch lückenlos zu füllen.",
          en: "No. Targeted blowing ports or lifting individual boards are typically sufficient to fill every cavity seamlessly via hose.",
        },
      },
    ],
    seoTitle: {
      de: "Hohldecken-Dämmung im Einblasverfahren | DEIKE & SOHN",
      en: "Hollow Ceiling Blow-In Insulation | DEIKE & SOHN",
    },
    seoDescription: {
      de: "Nachträgliche Hohldeckendämmung ab WLG 0,039 zwischen Dachgeschoss und Dachboden. Mehr Wärme- und Schallschutz ohne Abriss im Raum Hannover.",
      en: "Retrofitted hollow ceiling insulation from WLG 0.039 between attic and living floors. Better thermal and sound insulation without demolition.",
    },
  },
  {
    id: "dachboden",
    routeKey: "service:dachboden",
    slugDe: "dachbodendaemmung",
    slugEn: "attic-floor-insulation",
    title: {
      de: "Dachbodendämmung (begehbar & teilbegehbar)",
      en: "Attic Floor Insulation (Walkable & Semi-Walkable)",
    },
    shortTitle: {
      de: "Dachbodendämmung",
      en: "Attic Floor",
    },
    wlgSpec: "ab WLG 0,039",
    typicalDuration: { de: "i. d. R. 1–2 Tage", en: "Typically 1–2 days" },
    summary: {
      de: "Nachträgliche Dämmung der obersten Geschossdecke mit dem DeikeTHERM System — wahlweise vollbegehbar auf Stempelkonstruktion oder offen aufgeblasen mit Laufsteg.",
      en: "Retrofitted top-floor ceiling insulation with DeikeTHERM — either fully walkable on a raised post floor or open-blown with a walkway.",
    },
    heroImage: "/images/deike/attic-timber-insulation.jpg",
    heroImageAlt: {
      de: "Begehbare Dachbodendämmung mit neuer glatter Holzplatten-Fläche über Einblasdämmung",
      en: "Walkable attic floor insulation with smooth timber decking above blow-in insulation",
    },
    materialsUsed: ["zellulose", "steinwolle", "glaswolle", "eps"],
    whatItIs: {
      de: "Wenn kein ausreichender Hohlraum in der obersten Geschossdecke vorhanden ist (z. B. bei Betondecken oder flachen Balkenlagen), bietet die nachträgliche Dachbodendämmung zwei bewährte Lösungen: vollbegehbar mit neuem, glattem Plattenboden oder teilbegehbar als offene Aufblasdämmung mit Laufsteg.",
      en: "When the top-floor ceiling lacks an internal cavity (e.g. concrete slabs or shallow joists), attic-floor insulation offers two proven options: fully walkable with a new raised panel floor, or semi-walkable open-blown insulation with a raised catwalk.",
    },
    whoNeedsIt: {
      de: "Eigentümer unbeheizter Spitzböden, die den Wärmeverlust nach oben wirksam reduzieren, gesetzliche Vorgaben für oberste Geschossdecken (GEG) erfüllen und gleichzeitig Stauraum erhalten möchten.",
      en: "Owners of unheated attics looking to curb upward heat loss, meet German GEG top-floor insulation standards, and retain practical storage space.",
    },
    howItWorks: [
      {
        de: "Variante 1 — Vollbegehbar: Aufbau einer stabilen Unterkonstruktion aus Holzstempeln und verleimten, verschraubten Platten; der Zwischenraum wird mit dem DeikeTHERM System lückenlos ausgeblasen.",
        en: "Option 1 — Fully walkable: A sturdy raised post-and-panel subfloor is built first; the space beneath is blown full with DeikeTHERM.",
      },
      {
        de: "Variante 2 — Teilbegehbar (Aufblasdämmung): Aufbau eines begehbaren Stegs zu Schornstein, Dachfenster oder Lagerplattform; die übrige Fläche wird in frei wählbarer Dämmstärke offen aufgeblasen.",
        en: "Option 2 — Semi-walkable (open-blown): A raised catwalk is built to the chimney, skylight, or storage deck; the remaining floor is openly blown to the chosen thickness.",
      },
      {
        de: "Saubere Materialzuführung von außen: Der Dämmstoff wird über Schläuche direkt durch eine Dachluke oder ein Dachfenster eingebracht — kein Schmutz im Treppenhaus.",
        en: "Clean exterior hose routing: Insulation is piped directly through a roof hatch or skylight — zero mess carried through living quarters.",
      },
    ],
    buildingComponents: [
      { de: "Oberste Geschossdecke (Beton oder Holz)", en: "Top-floor ceiling (concrete or timber)" },
      { de: "Unbeheizte Spitzböden & Lagerböden", en: "Unheated attics & storage lofts" },
      { de: "Wartungsstege zu Schornstein & Dachfenster", en: "Service walkways to chimney & roof windows" },
    ],
    potentialBenefits: [
      {
        de: "Dachboden bleibt als sauberer, ebener Stauraum voll oder teilweise nutzbar",
        en: "Attic remains fully or partially usable as clean, level storage space",
      },
      {
        de: "Individuell wählbare Dämmstärke — ideal auch für hohe energetische Anforderungen",
        en: "Customizable insulation depth — well suited for ambitious thermal targets",
      },
      {
        de: "Schnelle Umsetzung ohne Baustelle in den Wohnräumen",
        en: "Rapid completion with no construction mess inside living rooms",
      },
    ],
    suitabilityFactors: [
      {
        de: "Dichte Dacheindeckung ohne Flugschnee oder Feuchteeintritt (ggf. vorherige Dachpfannen-Verstrichsanierung)",
        en: "Weather-tight roof free of drifting snow or leaks (combine with DeikeFLEXX-7 joint seal if needed)",
      },
      {
        de: "Ausreichende Stehhöhe und Tragfähigkeit der Geschossdecke",
        en: "Adequate headroom and structural load capacity of the ceiling slab",
      },
      {
        de: "Bauphysikalische Prüfung von Luftdichtheit und Dampfdiffusion",
        en: "Building-physics check of airtightness and vapor diffusion",
      },
    ],
    beforeYouInquire: {
      de: "Überlegen Sie vorab, wie viel Fläche Ihres Dachbodens künftig begehbar bleiben soll. Vor Beginn der Arbeiten sollte der Dachboden freigeräumt sein.",
      en: "Consider in advance how much of your attic should remain walkable. Before installation begins, the attic floor should be cleared.",
    },
    faqs: [
      {
        question: {
          de: "Vollbegehbar oder teilbegehbar — was ist sinnvoller?",
          en: "Fully walkable or semi-walkable — which makes more sense?",
        },
        answer: {
          de: "Wenn Sie den gesamten Dachboden als Lagerfläche nutzen möchten, empfiehlt sich die vollbegehbare Stempelkonstruktion. Benötigen Sie nur Zugang zu Schornstein, Antenne oder einer kleineren Abstellfläche, ist die offene Aufblasdämmung mit Laufsteg besonders wirtschaftlich.",
          en: "If you need the entire attic for storage, the fully walkable post-and-panel floor is ideal. If you only need access to a chimney, hatch, or compact storage zone, open-blown insulation with a catwalk is especially cost-effective.",
        },
      },
    ],
    seoTitle: {
      de: "Dachbodendämmung begehbar & teilbegehbar | DEIKE & SOHN",
      en: "Walkable & Semi-Walkable Attic Floor Insulation | DEIKE & SOHN",
    },
    seoDescription: {
      de: "Oberste Geschossdecke nachträglich dämmen (ab WLG 0,039): vollbegehbare Konstruktion oder Aufblasdämmung mit Laufsteg von Deike & Sohn.",
      en: "Retrofit top-floor ceiling insulation (from WLG 0.039): fully walkable raised decking or open-blown insulation with walkway by Deike & Sohn.",
    },
  },
  {
    id: "dachschraegen",
    routeKey: "service:dachschraegen",
    slugDe: "dachschraegen-daemmung",
    slugEn: "pitched-roof-insulation",
    title: {
      de: "Dachschrägen-Dämmung",
      en: "Pitched Roof Slope Insulation",
    },
    shortTitle: {
      de: "Dachschrägen-Dämmung",
      en: "Pitched Roof Slopes",
    },
    wlgSpec: "ab WLG 0,039",
    typicalDuration: { de: "i. d. R. 1–2 Tage", en: "Typically 1–2 days" },
    summary: {
      de: "Nachträgliche Einblasdämmung ausgebauter Dachschrägen ohne Abriss der Innenverkleidung — gegen unerträgliche Sommerhitze und zugige Winterkälte.",
      en: "Retrofitted blow-in insulation for finished roof slopes without demolishing interior walls — combating summer heat and winter drafts.",
    },
    heroImage: "/images/deike/pitched-roof-living.jpg",
    heroImageAlt: {
      de: "Wohnliches ausgebautes Dachgeschoss mit gedämmten Dachschrägen",
      en: "Comfortable renovated attic room with insulated pitched roof slopes",
    },
    materialsUsed: ["zellulose", "steinwolle", "glaswolle"],
    whatItIs: {
      de: "In älteren ausgebauten Dachgeschossen liegt hinter der tapezierten Heraklitplatte oder verputzten Innenverkleidung oft ein ungedämmter Hohlraum zwischen den Sparren. Herkömmliche Dämmmatten scheitern hier an herausragenden Nägeln, rissigem Holz und Unebenheiten. Lose Einblasdämmstoffe füllen diese schwer zugänglichen Gefache präzise aus.",
      en: "In older converted attics, an uninsulated void often sits behind Heraklit or plastered ceiling panels between the rafters. Conventional insulation rolls fail here due to protruding nails and rough timber. Loose blow-in insulation fills these irregular cavities completely.",
    },
    whoNeedsIt: {
      de: "Hausbesitzer mit bereits ausgebautem Dachgeschoss, in dem es im Sommer drückend heiß und im Winter kalt und zugig ist — ohne das gesamte Obergeschoss entkernen zu wollen.",
      en: "Homeowners with finished attic bedrooms that become unbearably hot in summer and cold/drafty in winter — without wanting to gut the interior.",
    },
    howItWorks: [
      {
        de: "Prüfung der Sparrengefache vom Spitzboden aus auf Zugänglichkeit, Dachhaut und Feuchteschutz.",
        en: "Inspection of rafter bays from the attic for access, roof membrane condition, and moisture safety.",
      },
      {
        de: "Wo bauphysikalisch erforderlich, wird vom Dachboden aus zuerst eine definierte Hinterlüftung zwischen den Sparren eingebaut.",
        en: "Where required by building physics, a defined ventilation gap is installed between the rafters from the attic.",
      },
      {
        de: "Lose Dämmflocken (z. B. Zellulose oder Mineralwolle) werden per Schlauch lückenlos und setzungssicher in jedes Gefach eingeblasen.",
        en: "Loose flakes (e.g. cellulose or mineral wool) are blown via hose seamlessly and settlement-free into each bay.",
      },
    ],
    buildingComponents: [
      { de: "Ausgebaute Dachschrägen im Altbau", en: "Finished pitched roof slopes in older homes" },
      { de: "Sparrengefache hinter Heraklit / Putz / Rigips", en: "Rafter bays behind Heraklit, plaster, or drywall" },
      { de: "Fertighaus-Dachkonstruktionen (z. B. OKAL)", en: "Prefabricated home roof assemblies (e.g. OKAL)" },
    ],
    potentialBenefits: [
      {
        de: "Kein Aufreißen von Tapeten, Putz oder Trockenbau im bewohnten Dachgeschoss",
        en: "No tearing open drywall or plaster inside occupied attic rooms",
      },
      {
        de: "Deutlich besserer sommerlicher Hitzeschutz (insbesondere mit Zellulose oder Steinwolle)",
        en: "Markedly better summer heat protection (especially with cellulose or stone wool)",
      },
      {
        de: "Lückenlose Anpassung an unebene Sparren, Nägel und Leitungen",
        en: "Gap-free fit around uneven rafters, nails, and conduits",
      },
    ],
    suitabilityFactors: [
      {
        de: "Regensichere Dacheindeckung und intakte bzw. herstellbare Hinterlüftung / Unterspannbahn",
        en: "Rain-tight roof tiles and intact or installable ventilation / underlayment",
      },
      {
        de: "Zugang vom Spitzboden oder über definierte Einblasöffnungen",
        en: "Access from the upper attic or defined blowing ports",
      },
      {
        de: "Prüfung der inneren Luftdichtheit und vorhandenen Schichten",
        en: "Assessment of interior airtightness and existing layers",
      },
    ],
    beforeYouInquire: {
      de: "Bei der kostenlosen Besichtigung prüfen wir den genauen Dachaufbau vom Spitzboden aus und klären, ob eine Kombination mit Kniestock- und Hohldeckendämmung sinnvoll ist.",
      en: "During our free visit, we inspect the exact roof buildup from the attic and clarify whether combining knee-wall and ceiling insulation makes sense.",
    },
    faqs: [
      {
        question: {
          de: "Welcher Dämmstoff schützt im Dachgeschoss am besten vor Sommerhitze?",
          en: "Which insulation material protects attic rooms best against summer heat?",
        },
        answer: {
          de: "Zellulose und Steinwolle besitzen eine hohe Wärmespeicherfähigkeit bzw. geringe Temperaturleitfähigkeit. Dadurch gelangt sommerliche Sonnenwärme stark zeitverzögert nach innen — abends lässt sich angenehm querlüften.",
          en: "Cellulose and stone wool offer strong thermal mass and slow heat transfer, significantly delaying daytime solar heat so rooms can be cooled naturally by evening ventilation.",
        },
      },
    ],
    seoTitle: {
      de: "Dachschrägen-Dämmung nachträglich ohne Abriss | DEIKE & SOHN",
      en: "Retrofitted Pitched Roof Insulation Without Demolition | DEIKE & SOHN",
    },
    seoDescription: {
      de: "Nachträgliche Dachschrägendämmung im Einblasverfahren (ab WLG 0,039) mit Hinterlüftung. Angenehmes Raumklima im Sommer und Winter.",
      en: "Retrofitted blow-in pitched roof slope insulation (from WLG 0.039) with ventilation. Comfortable indoor climate in summer and winter.",
    },
  },
  {
    id: "kniestock",
    routeKey: "service:kniestock",
    slugDe: "kniestock-daemmung",
    slugEn: "knee-wall-insulation",
    title: {
      de: "Kniestock-Dämmung",
      en: "Knee Wall (Kniestock) Insulation",
    },
    shortTitle: {
      de: "Kniestock-Dämmung",
      en: "Knee Wall",
    },
    wlgSpec: "ab WLG 0,039",
    typicalDuration: { de: "i. d. R. 1 Tag", en: "Typically 1 day" },
    summary: {
      de: "Fugenlose Hohlraumdämmung für schwer oder nicht zugängliche Kniestock- und Drempelbereiche — schließt versteckte Wärmebrücken im Dachgeschoss.",
      en: "Seamless cavity insulation for hard-to-reach knee-wall (Drempel) voids — closing hidden thermal bridges in pitched-roof homes.",
    },
    heroImage: "/images/deike/pitched-roof-living.jpg",
    heroImageAlt: {
      de: "Übergang von Dachschräge und Kniestock in einem gepflegten Dachgeschoss",
      en: "Junction of pitched roof slope and knee wall in a well-kept attic room",
    },
    materialsUsed: ["zellulose", "steinwolle", "glaswolle"],
    whatItIs: {
      de: "Hinter der senkrechten Abseitenwand (Kniestock / Drempel) im ausgebauten Dachgeschoss verbergen sich oft ungedämmte, dreieckige Hohlräume ohne Wartungsklappe. Kalte Außenluft zieht hier bis unter den Fußboden und sorgt für kalte Wandecken und Zugluft.",
      en: "Behind the low vertical knee wall (Kniestock / Drempel) in 1.5-story homes often sit uninsulated triangular voids with no access hatch. Cold air penetrates underneath floors, causing chilly wall corners and drafts.",
    },
    whoNeedsIt: {
      de: "Eigentümer von 1,5-geschossigen Einfamilien- oder Reihenhäusern mit kalten Fußbodenrändern im Obergeschoss oder fehlender Dämmung hinter der Drempelwand.",
      en: "Owners of 1.5-story detached or terraced houses experiencing cold floor edges upstairs or uninsulated cavities behind knee walls.",
    },
    howItWorks: [
      {
        de: "Bestimmung der Kniestock-Geometrie und Prüfung auf Rohrleitungen oder Elektrokabel.",
        en: "Assessment of knee-wall geometry and inspection for pipes or electrical wiring.",
      },
      {
        de: "Herstellung gleichmäßig verteilter, kleiner Einblasöffnungen zum Kniestock-Hohlraum.",
        en: "Creation of evenly spaced compact blowing openings into the knee-wall cavity.",
      },
      {
        de: "Formstabiles, setzungssicheres Ausblasen per Schlauchsystem für eine durchgehende Dämmschicht zu Wand und Decke.",
        en: "Form-stable, settlement-free hose blowing to form a continuous thermal layer connecting wall and ceiling.",
      },
    ],
    buildingComponents: [
      { de: "Nicht zugängliche Kniestock- / Drempelhohlräume", en: "Inaccessible knee-wall / eaves cavities" },
      { de: "Anschlussbereiche zwischen Dachschräge und Geschossdecke", en: "Junctions between roof slope and floor slab" },
    ],
    potentialBenefits: [
      {
        de: "Erreicht Hohlräume, in die klassische Dämmmatten nicht eingebracht werden können",
        en: "Reaches voids inaccessible to conventional roll or board insulation",
      },
      {
        de: "Schließt kritische Wärmebrücken am Übergang zwischen Außenwand und Dach",
        en: "Closes critical thermal bridges at the wall-to-roof junction",
      },
      {
        de: "Ideal kombinierbar mit Dachschrägen- und Hohldeckendämmung",
        en: "Combines seamlessly with pitched-roof and hollow-ceiling insulation",
      },
    ],
    suitabilityFactors: [
      {
        de: "Geschlossene Begrenzung des Hohlraums, damit der Dämmstoff exakt im Zielbereich bleibt",
        en: "Contained cavity boundaries so insulation stays strictly in the intended zone",
      },
      {
        de: "Trockener Zustand ohne Wassereintritt über Traufe oder Dachrinne",
        en: "Dry condition free of water ingress at the eaves",
      },
    ],
    beforeYouInquire: {
      de: "Beim Vor-Ort-Termin prüfen wir gemeinsam, ob bereits Revisionsklappen vorhanden sind und wie sich der Kniestock sauber mit der übrigen Dachdämmung verbinden lässt.",
      en: "During our on-site visit we check whether inspection hatches exist and how the knee wall connects cleanly to the rest of your roof insulation.",
    },
    faqs: [
      {
        question: {
          de: "Muss die Kniestockwand im Wohnraum aufgerissen werden?",
          en: "Does the interior knee wall have to be torn down?",
        },
        answer: {
          de: "Nein. Es werden lediglich kleine, gezielte Öffnungen für den Einblasschlauch genutzt und im Anschluss wieder sauber verschlossen.",
          en: "No. Only small, targeted openings are needed for the blowing hose and are neatly closed afterwards.",
        },
      },
    ],
    seoTitle: {
      de: "Kniestock-Dämmung im Einblasverfahren | DEIKE & SOHN",
      en: "Knee Wall (Kniestock) Blow-In Insulation | DEIKE & SOHN",
    },
    seoDescription: {
      de: "Nachträgliche Kniestock- und Drempeldämmung (ab WLG 0,039) ohne Abriss. Lückenlose Hohlraumdämmung für mehr Wohnkomfort.",
      en: "Retrofitted knee-wall / eaves insulation (from WLG 0.039) without demolition. Seamless cavity filling for lasting comfort.",
    },
  },
  {
    id: "verstrich",
    routeKey: "service:verstrich",
    slugDe: "dachpfannen-verstrichsanierung",
    slugEn: "roof-tile-joint-restoration",
    title: {
      de: "Dachpfannen-Verstrichsanierung (DeikeFLEXX-7)",
      en: "Roof-Tile Joint Restoration (DeikeFLEXX-7)",
    },
    shortTitle: {
      de: "Verstrichsanierung",
      en: "Roof-Tile Joint Seal",
    },
    wlgSpec: "DeikeFLEXX-7",
    typicalDuration: { de: "i. d. R. 1–2 Tage", en: "Typically 1–2 days" },
    summary: {
      de: "Dauerelastische Sanierung bröckelnder Mörtelfugen an Pfannendächern von innen — schützt vor Wind, Flugschnee und Sturmschäden ohne Neueindeckung.",
      en: "Permanently elastic interior restoration of crumbling roof-tile mortar joints — protecting against wind, drifting snow, and storm damage without re-roofing.",
    },
    heroImage: "/images/deike/roof-tiles-detail.jpg",
    heroImageAlt: {
      de: "Innenseite eines Pfannendachs mit sauber sanierter dauerelastischer Fugenabdichtung",
      en: "Interior underside of a clay-tile roof with cleanly restored elastic joint sealing",
    },
    materialsUsed: ["deikeflexx"],
    whatItIs: {
      de: "Bei älteren Pfannendächern ohne oder mit defekter Unterspannbahn wurden die Ziegel früher von innen mit Kalkmörtel verstrichen. Durch Dachstuhlbewegungen und Alterung bröckelt dieser Mörtel heraus. Mit dem dauerelastischen System DeikeFLEXX-7 sanieren wir Quer- und Längsfugen der Dachziegel direkt von innen im Hochdruckspritzverfahren.",
      en: "On older pitched clay-tile roofs lacking an intact underlayment, tiles were traditionally pointed from inside with lime mortar. Over decades, roof movement causes this rigid mortar to crumble. Our permanently elastic DeikeFLEXX-7 system restores transverse and longitudinal joints from inside via high-pressure spraying.",
    },
    whoNeedsIt: {
      de: "Hausbesitzer mit nicht ausgebautem Spitzboden, bei denen alter Mörtel auf den Dachboden bröckelt, Wind oder Flugschnee eindringen oder die eine saubere, winddichte Voraussetzung für eine Dachbodendämmung schaffen wollen.",
      en: "Homeowners with unbuilt attics experiencing crumbling mortar dust, drafts, or drifting snow — or preparing a clean, wind-tight attic before floor insulation.",
    },
    howItWorks: [
      {
        de: "Vor-Ort-Prüfung von Dachziegeln, Lattung und bestehendem Mörtelverstrich.",
        en: "On-site check of roof tiles, battens, and existing mortar joints.",
      },
      {
        de: "Fachgerechte Vorbereitung der Fugenbereiche im nicht ausgebauten Dachraum.",
        en: "Careful preparation of the joint zones inside the unbuilt attic.",
      },
      {
        de: "Auftrag des dauerelastischen, reiz- und giftstofffreien DeikeFLEXX-7 im Hochdruckspritzverfahren entlang der Quer- und Längsfugen.",
        en: "High-pressure spray application of irritant- and toxin-free DeikeFLEXX-7 along transverse and longitudinal tile joints.",
      },
    ],
    buildingComponents: [
      { de: "Pfannendächer / Dachziegel ohne Unterspannbahn", en: "Clay/concrete tile roofs without underlayment" },
      { de: "Nicht ausgebaute Dachböden & Spitzböden", en: "Unbuilt attics and lofts" },
    ],
    potentialBenefits: [
      {
        de: "Dauerelastisch, witterungsbeständig und wartungsfrei — reißt nicht wie starrer Mörtel",
        en: "Permanently elastic, weather-resistant, and maintenance-free — unlike rigid mortar",
      },
      {
        de: "Frei von Reiz- und Giftstoffen, ohne bauliche Maßnahmen oder Abdecken des Daches",
        en: "Free of irritants and toxins, with no structural alterations or tile removal",
      },
      {
        de: "Schafft sauberen, trockenen Nutzraum unter dem Dach — meist in 1–2 Tagen erledigt",
        en: "Creates clean, dry usable attic space — typically finished in 1–2 days",
      },
    ],
    suitabilityFactors: [
      {
        de: "Tragfähige Dachlattung und grundsätzlich intakte Dachziegel (ersetzt keine komplette Dachsanierung bei statischen Schäden)",
        en: "Structurally sound battens and intact tiles (not a substitute for full re-roofing when tiles/structure are severely damaged)",
      },
      {
        de: "Zugänglicher, nicht ausgebauter Dachraum",
        en: "Accessible, unbuilt interior roof space",
      },
    ],
    beforeYouInquire: {
      de: "Wenn Sie zusätzlich eine Dachbodendämmung planen, ist die Verstrichsanierung häufig der ideale erste Schritt, damit die neue Dämmung dauerhaft vor Flugschnee und Zugluft geschützt bleibt.",
      en: "If you also plan to insulate your attic floor, joint restoration is often the ideal first step to keep new insulation permanently protected from wind and drifting snow.",
    },
    faqs: [
      {
        question: {
          de: "Wie haltbar ist eine Verstrichsanierung mit DeikeFLEXX-7?",
          en: "How durable is roof-tile joint restoration with DeikeFLEXX-7?",
        },
        answer: {
          de: "Da DeikeFLEXX-7 dauerelastisch bleibt, macht es natürliche Bewegungen des Dachstuhls mit, ohne herauszubröckeln. Kunden berichten selbst über ein Jahrzehnt nach der Ausführung von unverändert intakten Fugen.",
          en: "Because DeikeFLEXX-7 stays permanently elastic, it flexes with natural timber movement without crumbling. Verified customers report intact seals more than a decade after application.",
        },
      },
    ],
    seoTitle: {
      de: "Dachpfannen-Verstrichsanierung DeikeFLEXX-7 | DEIKE & SOHN",
      en: "Roof-Tile Mortar Joint Restoration (DeikeFLEXX-7) | DEIKE & SOHN",
    },
    seoDescription: {
      de: "Bröckelnden Dachpfannenverstrich dauerelastisch von innen sanieren mit DeikeFLEXX-7. Ohne Neueindeckung in 1–2 Tagen im Raum Hannover & Lehrte.",
      en: "Restore crumbling roof-tile mortar joints permanently from inside with DeikeFLEXX-7. No re-roofing, typically completed in 1–2 days.",
    },
  },
];

export function getServiceById(id: string): InsulationService | undefined {
  return SERVICES.find((s) => s.id === id);
}
