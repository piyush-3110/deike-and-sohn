import type { BilingualText } from "./i18n/config";

export interface InsulationMaterial {
  id: "zellulose" | "steinwolle" | "glaswolle" | "eps" | "deikeflexx";
  name: BilingualText;
  category: BilingualText;
  origin: BilingualText;
  fireBehavior: BilingualText;
  minCavity: BilingualText;
  summerHeatRating: BilingualText;
  summary: BilingualText;
  advantages: BilingualText[];
  applications: BilingualText[];
  filterTags: ("mauerwerk" | "dach" | "decke" | "verstrich")[];
}

export const MATERIALS: InsulationMaterial[] = [
  {
    id: "zellulose",
    name: { de: "Zellulose", en: "Cellulose Fiber" },
    category: { de: "Natürlicher Holzfaser-Dämmstoff", en: "Natural Recycled Wood-Fiber" },
    origin: {
      de: "Recyceltes, sortiertes Zeitungspapier (Grundstoff Holz) mit mineralischen Salzen",
      en: "Sorted recycled newsprint (wood base) treated with protective mineral salts",
    },
    fireBehavior: { de: "Normalentflammbar (mineralisch behandelt)", en: "Mineral-salt fire-retarded" },
    minCavity: { de: "Dach / Decke ab ca. 60 mm", en: "Roof / ceiling from ~60 mm" },
    summerHeatRating: { de: "Sehr hoch (starker Hitzeschutz)", en: "Very high (strong heat lag)" },
    summary: {
      de: "Natürlicher, diffusionsoffener Einblasdämmstoff mit hervorragendem Preis-Leistungs-Verhältnis, sehr gutem Schallschutz und spürbarer Kühlwirkung im Sommer.",
      en: "Natural, vapor-open blow-in insulation offering excellent value, strong acoustic damping, and noticeable summer heat protection.",
    },
    advantages: [
      { de: "Diffusionsoffene, fugenlose und winddichte Dämmschicht", en: "Vapor-open, seamless, wind-tight insulation layer" },
      { de: "Sehr guter sommerlicher Hitzeschutz & Schallschutz", en: "Excellent summer heat protection & acoustic damping" },
      { de: "Ungezieferfrei, schimmelresistent und verrottungssicher", en: "Resistant to vermin, mold, and rot" },
      { de: "Ressourcenschonend durch Papier-Recycling", en: "Resource-efficient recycled material" },
    ],
    applications: [
      { de: "Dachschräge", en: "Pitched roof slopes" },
      { de: "Hohldecke", en: "Hollow ceilings" },
      { de: "Dachboden", en: "Attic floor" },
      { de: "Flachdach & Innenwand", en: "Flat roof & interior walls" },
    ],
    filterTags: ["dach", "decke"],
  },
  {
    id: "steinwolle",
    name: { de: "Steinwolle (Mineralwolle)", en: "Stone Wool (Mineral Wool)" },
    category: { de: "Mineralischer Hochleistungs-Dämmstoff", en: "Non-Combustible Mineral Fiber" },
    origin: {
      de: "Künstlich hergestellte mineralische Gesteinsfasern",
      en: "Spun mineral rock fibers",
    },
    fireBehavior: { de: "Nicht brennbar (temperaturbeständig bis ca. 1000 °C)", en: "Non-combustible (resistant up to ~1000 °C)" },
    minCavity: { de: "Mauerwerk & Dach ab ca. 50–60 mm", en: "Masonry & roof from ~50–60 mm" },
    summerHeatRating: { de: "Sehr hoch (geringe Temperaturleitfähigkeit)", en: "Very high (slow heat transfer)" },
    summary: {
      de: "Nicht brennbar, wasserabweisend und vielseitig einsetzbar — von der Kerndämmung im zweischaligen Mauerwerk bis zu hohen Brandschutzanforderungen.",
      en: "Non-combustible, water-repellent, and versatile — from two-leaf masonry cavity walls to strict fire-safety applications.",
    },
    advantages: [
      { de: "Höchster Brandschutz (nicht brennbar, bis ca. 1000 °C)", en: "Top fire resistance (non-combustible, up to ~1000 °C)" },
      { de: "Wasserabweisend, setzungssicher und schimmelresistent", en: "Water-repellent, settlement-free, and mold-resistant" },
      { de: "Optimaler Schallschutz durch offenporige Struktur", en: "Strong acoustic absorption via open-pore structure" },
      { de: "Zugelassen für Dach und Kerndämmung im Mauerwerk", en: "Approved for roofs and masonry cavity walls" },
    ],
    applications: [
      { de: "Zweischaliges Mauerwerk", en: "Two-leaf masonry" },
      { de: "Dachschräge & Hohldecke", en: "Pitched roofs & hollow ceilings" },
      { de: "Dachboden & Innenwand", en: "Attic floor & interior walls" },
    ],
    filterTags: ["mauerwerk", "dach", "decke"],
  },
  {
    id: "glaswolle",
    name: { de: "Glaswolle (Mineralwolle)", en: "Glass Wool (Mineral Wool)" },
    category: { de: "Mineralischer Recycling-Dämmstoff", en: "Recycled-Glass Mineral Fiber" },
    origin: {
      de: "Quarzsand, Soda, Kalkstein sowie 60–70 % Altglas",
      en: "Quartz sand, soda, limestone, plus 60–70% recycled glass",
    },
    fireBehavior: { de: "Nicht brennbar", en: "Non-combustible" },
    minCavity: { de: "Mauerwerk & Dach ab ca. 40–50 mm", en: "Masonry & roof from ~40–50 mm" },
    summerHeatRating: { de: "Gut", en: "Good" },
    summary: {
      de: "Leichte, nicht brennbare und wasserabweisende Mineralfaser mit hohem Altglasanteil — bewährt für Mauerwerk, Dachschrägen, Hohldecken und Dachböden.",
      en: "Lightweight, non-combustible, water-repellent mineral fiber with high recycled-glass content — proven across walls, roofs, and ceilings.",
    },
    advantages: [
      { de: "Nicht brennbar und wasserabweisend", en: "Non-combustible and water-repellent" },
      { de: "60–70 % Altglasanteil in der Herstellung", en: "60–70% recycled glass content" },
      { de: "Verrottungssicher, ungeziefer- und schimmelresistent", en: "Resistant to rot, vermin, and mold" },
    ],
    applications: [
      { de: "Zweischaliges Mauerwerk", en: "Two-leaf masonry" },
      { de: "Dachschräge & Hohldecke", en: "Pitched roofs & hollow ceilings" },
      { de: "Dachboden & Flachdach", en: "Attic floor & flat roofs" },
    ],
    filterTags: ["mauerwerk", "dach", "decke"],
  },
  {
    id: "eps",
    name: { de: "EPS-Granulat (Graphit-Perlen)", en: "Graphite EPS Beads" },
    category: { de: "Spezial-Granulat für Kerndämmung", en: "Precision Cavity-Wall Granules" },
    origin: {
      de: "Graphitveredelte Polystyrol-Dämmperlen (ab WLG 0,033)",
      en: "Graphite-enhanced expanded polystyrene beads (from WLG 0.033)",
    },
    fireBehavior: { de: "Schwerentflammbar", en: "Flame-retardant" },
    minCavity: { de: "Bereits ab 30 mm Luftschicht nutzbar", en: "Usable in cavities from 30 mm" },
    summerHeatRating: { de: "Sehr gute Wärmedämmleistung (ab WLG 0,033)", en: "High thermal efficiency (from WLG 0.033)" },
    summary: {
      de: "Speziell für dünne, zweischalige Mauerwerke ab 30 mm Luftschicht entwickelt: fließt selbst in engste Spalten, ist wasserabweisend und besonders wirtschaftlich.",
      en: "Engineered specifically for narrow two-leaf masonry cavities from 30 mm: flows into tightest gaps, hydrophobic, and highly cost-effective.",
    },
    advantages: [
      { de: "Ideal für schmale Hohlmauern bereits ab 30 mm Spaltbreite", en: "Ideal for narrow masonry cavities starting at 30 mm" },
      { de: "Hervorragender Dämmwert (ab WLG 0,033)", en: "Strong thermal conductivity rating (from WLG 0.033)" },
      { de: "Wasserabweisend, fugenlos und setzungssicher", en: "Water-repellent, seamless, and settlement-free" },
      { de: "Sehr gutes Preis-Leistungs-Verhältnis", en: "Strong price-performance ratio" },
    ],
    applications: [
      { de: "Zweischaliges Mauerwerk / Hohlmauer", en: "Two-leaf masonry / cavity walls" },
      { de: "Dachboden, Fußboden & Kellerdecken", en: "Attic, floor & basement ceilings" },
    ],
    filterTags: ["mauerwerk", "decke"],
  },
  {
    id: "deikeflexx",
    name: { de: "DeikeFLEXX-7 (Dachpfannenverstrich)", en: "DeikeFLEXX-7 (Tile Joint Seal)" },
    category: { de: "Dauerelastische Fugen-Sanierung", en: "Permanently Elastic Joint Compound" },
    origin: {
      de: "Reiz- und giftstofffreie elastische Abdichtungsmasse im Hochdruckspritzverfahren",
      en: "Irritant- and toxin-free elastic compound applied via high-pressure spraying",
    },
    fireBehavior: { de: "Witterungsbeständig & wartungsfrei", en: "Weather-resistant & maintenance-free" },
    minCavity: { de: "Quer- & Längsfugen von Dachpfannen", en: "Transverse & longitudinal tile joints" },
    summerHeatRating: { de: "Wind- & Flugschneeschutz für Dachräume", en: "Wind & drifting-snow protection" },
    summary: {
      de: "Unsere dauerelastische Lösung für bröckelnde Mörtelfugen an Dachpfannen — schützt zuverlässig vor Wind, Flugschnee und Sturmschäden ohne Dachabdeckung.",
      en: "Our permanently elastic solution for crumbling roof-tile mortar joints — shielding against wind, drifting snow, and storms without removing tiles.",
    },
    advantages: [
      { de: "Dauerelastisch — reißt bei Dachstuhlbewegungen nicht aus", en: "Permanently elastic — flexes with timber movement" },
      { de: "Frei von Reiz- und Giftstoffen, wartungsfrei", en: "Free of irritants and toxins, maintenance-free" },
      { de: "Ohne bauliche Maßnahmen in der Regel in 1–2 Tagen ausgeführt", en: "Completed without structural work in typically 1–2 days" },
    ],
    applications: [
      { de: "Dachpfannen & Dachziegel (Innenseite)", en: "Clay & concrete roof tiles (interior)" },
    ],
    filterTags: ["verstrich", "dach"],
  },
];
