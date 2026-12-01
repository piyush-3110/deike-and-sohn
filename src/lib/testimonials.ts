import type { BilingualText } from "./i18n/config";

export interface VerifiedTestimonial {
  id: string;
  author: string;
  location: string;
  year: string;
  projectType: BilingualText;
  quote: BilingualText;
  sourceNote: BilingualText;
}

/**
 * Strictly verified customer testimonials sourced directly from
 * https://www.xn--meine-dmmung-mcb.de/index.php/ueber-uns/kundenmeinungen.html
 * Dates and project attributions preserved verbatim.
 */
export const VERIFIED_TESTIMONIALS: VerifiedTestimonial[] = [
  {
    id: "esseling-burgdorf-2017",
    author: "M. Esseling",
    location: "Burgdorf",
    year: "2017",
    projectType: {
      de: "Dachschrägendämmung nachträglich mit Zellulose",
      en: "Retrofitted pitched-roof insulation with cellulose",
    },
    quote: {
      de: "Nach kompetenter Beratung folgte ein Besichtigungstermin zur Dachschrägendämmung. Nach ausführlicher und sehr freundlicher Beratung haben wir die Einblasdämmung zu einem fairen Preis in Auftrag gegeben. Die Arbeiten wurden pünktlich und zu unserer vollsten Zufriedenheit ausgeführt. Die Monteure waren sehr freundlich und arbeiteten sehr ordentlich und sauber.",
      en: "Following competent advice, an on-site inspection for our pitched-roof insulation took place. After thorough and friendly consultation, we commissioned the blow-in insulation at a fair price. The work was carried out punctually and to our complete satisfaction. The technicians were very friendly and worked cleanly and tidily.",
    },
    sourceNote: {
      de: "Verifizierte Kundenstimme (meine-dämmung.de, 2017)",
      en: "Verified customer feedback (meine-dämmung.de, 2017)",
    },
  },
  {
    id: "staschik-edemissen-2017",
    author: "S. Staschik",
    location: "Edemissen",
    year: "2017",
    projectType: {
      de: "Aufblasdämmung Geschossdecke (Zellulose) & Kerndämmung (Mineralwolle)",
      en: "Open-blown attic floor (cellulose) & cavity wall insulation (mineral wool)",
    },
    quote: {
      de: "Sehr nette, kompetente Beratung auf der Messe und vor Ort. Pünktliche, schnelle und sehr saubere Arbeit durch gut geschulte und freundliche Monteure. Es war eine gute Entscheidung!",
      en: "Very pleasant, knowledgeable consultation both at the trade fair and on site. Punctual, fast, and remarkably clean execution by well-trained, friendly technicians. It was a great decision!",
    },
    sourceNote: {
      de: "Verifizierte Kundenstimme (meine-dämmung.de, 2017)",
      en: "Verified customer feedback (meine-dämmung.de, 2017)",
    },
  },
  {
    id: "minkwitz-garbsen-2017",
    author: "K.-H. Minkwitz",
    location: "Garbsen",
    year: "2017 (Projekt von 2003)",
    projectType: {
      de: "Dachpfannen-Verstrichsanierung mit DeikeFLEXX",
      en: "Roof-tile joint restoration with DeikeFLEXX",
    },
    quote: {
      de: "Beim Besuch der Infa kam ich an Ihrem Infostand vorbei und erinnerte mich an unsere gute Zusammenarbeit bei der Abdichtung meines Reihenhausdaches. Es wurde 2003 von innen saniert und sieht bis heute noch so aus wie nach Abschluss der Arbeiten.",
      en: "Visiting your stand at the Infa trade fair reminded me of our great cooperation sealing my terraced-house roof. It was restored from the inside back in 2003 and still looks exactly the same as the day the work was finished.",
    },
    sourceNote: {
      de: "Verifizierte Kundenstimme (meine-dämmung.de, 2017)",
      en: "Verified customer feedback (meine-dämmung.de, 2017)",
    },
  },
];
