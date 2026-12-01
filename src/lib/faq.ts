import type { BilingualText } from "./i18n/config";

export interface FaqEntry {
  id: string;
  category: "technik" | "ablauf" | "foerderung";
  question: BilingualText;
  answer: BilingualText;
}

export const FAQ_ENTRIES: FaqEntry[] = [
  {
    id: "suitability",
    category: "technik",
    question: {
      de: "Woran erkenne ich, ob mein Haus für eine Einblasdämmung geeignet ist?",
      en: "How do I know if my house is suitable for blow-in insulation?",
    },
    answer: {
      de: "Nicht jedes Gebäude und jedes Bauteil ist automatisch für jedes Dämmverfahren geeignet. Bei zweischaligem Mauerwerk prüfen wir die Luftschicht kostenlos vor Ort mit einem Endoskop auf Breite, Trockenheit und Zustand. Bei Dachschrägen, Hohldecken oder Kniestöcken beurteilen wir den genauen Aufbau direkt am Objekt.",
      en: "Not every building or structural component suits every insulation method. For two-leaf masonry, we inspect the air cavity free of charge on site with an endoscope to verify width, dryness, and condition. For pitched roofs, hollow ceilings, or knee walls, we assess the exact assembly directly on site.",
    },
  },
  {
    id: "mold",
    category: "technik",
    question: {
      de: "Entsteht durch eine Einblasdämmung Schimmel oder Feuchtigkeit?",
      en: "Does blow-in insulation cause mold or moisture issues?",
    },
    answer: {
      de: "Im Gegenteil: Eine fachgerecht geplante und lückenlos eingeblasene Dämmung erhöht die Oberflächentemperatur der Innenwände, wodurch Tauwasserbildung reduziert wird. Voraussetzung sind ein bauphysikalisch passender Dämmstoff, eine intakte Gebäudehülle sowie regelmäßiges Stoß- und Querlüften (4–5 Minuten morgens und abends statt dauerhaft gekippter Fenster).",
      en: "Quite the opposite: properly planned, gap-free insulation raises interior wall surface temperatures, reducing condensation risk. Prerequisites are selecting the right material for the structure, an intact exterior shell, and regular shock/cross ventilation (4–5 minutes morning and evening rather than tilted windows).",
    },
  },
  {
    id: "duration-mess",
    category: "ablauf",
    question: {
      de: "Wie lange dauert der Einbau und entsteht Schmutz im Haus?",
      en: "How long does installation take, and will it create mess indoors?",
    },
    answer: {
      de: "Die meisten Einblasdämmungen und Verstrichsanierungen an einem üblichen Einfamilienhaus sind innerhalb von 1 bis 2 Tagen abgeschlossen. Da das Material über Schläuche direkt von außen oder über Dachluken eingebracht wird, entstehen keine tagelange Baustelle, kein Gerüst und kein Schmutz in den Wohnräumen.",
      en: "Most blow-in insulation and tile-joint restoration projects on a typical detached house take 1 to 2 days. Because materials are routed via hoses from outside or through roof hatches, there is no multi-week scaffolding and no dust in your living spaces.",
    },
  },
  {
    id: "attic-storage",
    category: "technik",
    question: {
      de: "Kann ich meinen Dachboden nach der Dämmung noch als Stauraum nutzen?",
      en: "Can I still use my attic for storage after insulation?",
    },
    answer: {
      de: "Ja. Bei unserer vollbegehbaren Dachbodendämmung bauen wir eine neue, glatte Fußbodenfläche auf Stempeln auf und blasen den Zwischenraum aus. Alternativ lässt sich bei der offenen Aufblasdämmung ein begehbarer Laufsteg zu Schornstein, Dachfenster oder einer Lagerplattform errichten.",
      en: "Yes. With our fully walkable attic system, we build a smooth new raised panel floor on timber posts and blow insulation underneath. Alternatively, open-blown insulation can be paired with a raised walkway to the chimney, roof window, or storage deck.",
    },
  },
  {
    id: "prefab-okal",
    category: "technik",
    question: {
      de: "Dämmen Sie auch ältere Fertighäuser, zum Beispiel von OKAL?",
      en: "Do you also insulate older prefabricated houses, such as OKAL homes?",
    },
    answer: {
      de: "Ja, wir verfügen über besondere Erfahrung mit der nachträglichen Dämmung von Fertighäusern (wie z. B. OKAL). Beim Vor-Ort-Termin prüfen wir den spezifischen Wand- und Dachaufbau Ihres Hauses im Detail.",
      en: "Yes, we have dedicated experience retrofitting prefabricated houses (such as OKAL homes). During our on-site appointment, we inspect the exact wall and roof construction of your property in detail.",
    },
  },
  {
    id: "materials-choice",
    category: "technik",
    question: {
      de: "Welcher Dämmstoff ist der richtige — Zellulose, Mineralwolle oder EPS?",
      en: "Which material is right — cellulose, mineral wool, or EPS beads?",
    },
    answer: {
      de: "Da wir materialneutral arbeiten, wählen wir den Dämmstoff immer passend zum Bauteil: Für schmale zweischalige Hohlmauern (ab 30 mm) eignet sich graphitveredeltes EPS-Granulat; bei höheren Brandschutzanforderungen oder breiteren Luftschichten kommen Stein- oder Glaswolle zum Einsatz; im Dach- und Deckenbereich punktet besonders Zellulose mit starkem sommerlichem Hitzeschutz.",
      en: "Because we work material-neutrally, we match the insulation to each component: graphite EPS beads excel in narrow masonry cavities (from 30 mm); stone or glass wool suits fire-safety needs and masonry/roof voids; cellulose is prized in roofs and ceilings for strong summer heat protection.",
    },
  },
  {
    id: "funding-beg",
    category: "foerderung",
    question: {
      de: "Gibt es staatliche Förderungen (BAFA / BEG oder Steuerbonus § 35c EStG)?",
      en: "Are government grants or tax incentives (BAFA / BEG or § 35c EStG) available?",
    },
    answer: {
      de: "Energetische Einzelmaßnahmen an der Gebäudehülle (wie eine fachgerechte Einblasdämmung durch einen Fachbetrieb) können grundsätzlich über die Bundesförderung für effiziente Gebäude (BAFA / BEG EM, vor Maßnahmenbeginn mit Energieeffizienz-Experten) oder alternativ über die steuerliche Förderung nach § 35c EStG für selbstgenutztes Wohneigentum gefördert werden. Da Förderrichtlinien, U-Wert-Anforderungen und lokale Programme (z. B. Region Hannover) sich ändern können, empfehlen wir stets eine individuelle Abstimmung mit einem zertifizierten Energieberater bzw. Steuerberater vor Auftragsvergabe.",
      en: "Energetic building-envelope upgrades performed by a specialist contractor may qualify for Germany's BEG EM grant via BAFA (applied for prior to contracting with an energy efficiency expert) or alternatively the § 35c EStG tax deduction for owner-occupied homes. Because eligibility rules, U-value thresholds, and regional programs can change, we always recommend verifying your individual case with a certified energy advisor or tax consultant before commissioning.",
    },
  },
  {
    id: "cost-visit",
    category: "ablauf",
    question: {
      de: "Ist der Vor-Ort-Termin mit Angebot wirklich kostenlos und unverbindlich?",
      en: "Are the on-site consultation and quote truly free and non-binding?",
    },
    answer: {
      de: "Ja. Firmeninhaber Stephan Deike besucht Sie in unserem Einsatzgebiet (rund 100 km um Hannover) kostenlos und unverbindlich vor Ort, prüft Ihr Gebäude und erstellt daraufhin ein transparentes, individuelles Angebot.",
      en: "Yes. Managing Director Stephan Deike visits your property within our service area (approx. 100 km around Hanover) free of charge and without obligation, inspects the structure, and prepares a tailored, transparent quote.",
    },
  },
];
