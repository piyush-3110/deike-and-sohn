import type { BilingualText } from "./i18n/config";

export const BUSINESS = {
  legalName: "Dachsanierung Deike & Sohn GmbH",
  shortName: "DEIKE & SOHN",
  brandName: "Meine Dämmung",
  systems: {
    blowIn: "DeikeTHERM",
    roofSeal: "DeikeFLEXX-7",
  },
  managingDirector: "Stephan Deike",
  generation: {
    de: "Familienbetrieb in zweiter Generation",
    en: "Second-generation family business",
  } satisfies BilingualText,
  experienceNote: {
    de: "Über 20 Jahre Erfahrung in der nachträglichen Einblasdämmung",
    en: "Over 20 years of experience in retrofitted blow-in insulation",
  } satisfies BilingualText,
  address: {
    street: "Mergelfeld 9a",
    postalCode: "31275",
    city: "Lehrte",
    district: "OT Ahlten",
    region: "Niedersachsen",
    country: "Deutschland",
    full: "Mergelfeld 9a, 31275 Lehrte OT Ahlten",
  },
  contact: {
    phoneDisplay: "05132 / 58 66 066",
    phoneHref: "tel:+4951325866066",
    faxDisplay: "05132 / 58 66 068",
    email: "info@meine-daemmung.de",
    emailHref: "mailto:info@meine-daemmung.de",
  },
  legal: {
    registerCourt: "Amtsgericht Hildesheim",
    registerNumber: "HRB 205117",
    taxNumberOnRecord: "25/271/04368",
  },
  websiteUrl: "https://www.xn--meine-dmmung-mcb.de",
  displayDomain: "www.meine-dämmung.de",
  serviceRadius: {
    de: "Rund 100 km um Hannover",
    en: "Approx. 100 km radius around Hanover",
  } satisfies BilingualText,
  serviceHubs: [
    "Lehrte & Ahlten",
    "Hannover",
    "Burgdorf",
    "Sehnde",
    "Garbsen",
    "Langenhagen",
    "Hildesheim",
    "Peine",
    "Celle",
    "Braunschweig",
    "Wolfenbüttel",
    "Hameln",
    "Stadthagen",
    "Gifhorn",
  ],
  showroomNote: {
    de: "Persönliche Beratung in unseren Ausstellungsräumen im Mergelfeld 9a (Lehrte / Ahlten) anhand originalgetreuer Dach- und Wandmodelle — nach telefonischer Terminvereinbarung.",
    en: "Personal consultations at our showroom at Mergelfeld 9a (Lehrte / Ahlten) with full-scale roof and wall cutaway models — by telephone appointment.",
  } satisfies BilingualText,
  prefabSpecialty: {
    de: "Spezialisiert auf Bestandsgebäude sowie Fertighäuser (z. B. OKAL)",
    en: "Specialized in existing residential buildings as well as prefabricated homes (e.g. OKAL)",
  } satisfies BilingualText,
} as const;
