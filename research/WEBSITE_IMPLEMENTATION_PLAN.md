# Website Implementation Plan
## Client: Dachsanierung DEIKE & SOHN GmbH — „Meine Dämmung“
**Codebase Base:** `c:\Users\piyus\Desktop\luaz-project\bloch-boden` (Next.js 15.2.4, React 19, TypeScript, Tailwind CSS v4, Motion v12, GSAP 3.12, Three.js 0.187)  
**Plan Date:** 2026-12-01  

---

## 1. Proposed Pages & Bilingual Route Architecture

The site will use Next.js App Router dynamic locale routing (`src/app/[locale]/...`) with **German (`/de`) as the primary default language** and **English (`/en`) as the full secondary language**. The root route `/` will cleanly redirect to `/de`.

| Page | German Route (Primary) | English Route (Secondary) | Primary Role |
|---|---|---|---|
| **Startseite / Home** | `/de` | `/en` | Brand authority, service discovery, interactive 3D building cutaway, trust & conversion |
| **Einblasdämmung** | `/de/einblasdaemmung` | `/en/blow-in-insulation` | Method explanation, benefits, 1–2 day process, Denkmalschutz, suitability |
| **Dämmstoffe** | `/de/daemmstoffe` | `/en/insulation-materials` | Interactive material guide (Zellulose, Steinwolle, Glaswolle, EPS-Granulat, DeikeFLEXX-7) |
| **Leistungen (Hub)** | `/de/leistungen` | `/en/services` | Complete overview of all 6 core services + OKAL-Fertighäuser expertise |
| **Hohlmauer-Dämmung** | `/de/leistungen/hohlmauer-daemmung` | `/en/services/cavity-wall-insulation` | Kerndämmung for two-leaf masonry (endoscopy, WLG 0,033, FAQ) |
| **Hohldecken-Dämmung** | `/de/leistungen/hohldecken-daemmung` | `/en/services/hollow-ceiling-insulation` | Hollow ceiling / joist insulation (WLG 0,039, thermal + acoustic) |
| **Dachbodendämmung** | `/de/leistungen/dachbodendaemmung` | `/en/services/attic-floor-insulation` | Oberste Geschossdecke (vollbegehbar Stempel system & teilbegehbar Steg) |
| **Dachschrägen-Dämmung** | `/de/leistungen/dachschraegen-daemmung` | `/en/services/pitched-roof-insulation` | Retrofitting sloped roofs behind Heraklit/plasterboard with Hinterlüftung |
| **Kniestock-Dämmung** | `/de/leistungen/kniestock-daemmung` | `/en/services/knee-wall-insulation` | Insulating inaccessible knee-wall / Drempel cavities |
| **Dachpfannen-Verstrichsanierung** | `/de/leistungen/dachpfannen-verstrichsanierung` | `/en/services/roof-tile-joint-restoration` | Elastomeric `DeikeFLEXX-7` interior roof-tile joint restoration |
| **Über uns & Ausstellung** | `/de/ueber-uns` | `/en/about` | 2nd-gen family heritage, Stephan Deike, Mergelfeld 9a showroom, Wohlfühl-Versprechen |
| **Referenzen & Stimmen** | `/de/referenzen` | `/en/references` | ~100 km Hannover service region showcase + verified customer testimonials |
| **FAQ & Förderung** | `/de/faq` | `/en/faq` | Real homeowner questions, mold/ventilation facts, BEG/BAFA & § 35c EStG overview |
| **Angebotsanfrage** | `/de/angebot` | `/en/quote` | Guided multi-step enquiry wizard with optional photo upload |
| **Kontakt** | `/de/kontakt` | `/en/contact` | Direct phone/email, Mergelfeld 9a showroom details, quick contact form |
| **Impressum** | `/de/impressum` | `/en/imprint` | Verified legal notice (HRB 205117, AG Hildesheim, GF Stephan Deike) |
| **Datenschutz** | `/de/datenschutz` | `/en/privacy` | German DSGVO privacy policy |

**Language Switching:** A centralized route-equivalence map (`src/lib/i18n/routes.ts`) ensures clicking DE ↔ EN switches to the **exact equivalent page** in the target language (e.g., `/de/leistungen/hohlmauer-daemmung` ↔ `/en/services/cavity-wall-insulation`), updates `<html lang>`, and outputs accurate `hreflang` (`de-DE`, `en`, `x-default`) and canonical URLs.

---

## 2. Content Requirements

- **Native German First, Idiomatic English Second:** Every route, navigation item, button, form label, validation error, 3D annotation, FAQ, and footer element fully localized.
- **Technical Accuracy & Restraint:** Every service page answers the 8 core homeowner questions (What it is, Who needs it, How it works, Building components, Materials used, Possible advantages, Suitability factors, Next step). No invented savings percentages, no universal suitability claims, no fabricated reviews or awards.
- **Verified Social Proof Only:** Only genuinely verified testimonials from `kundenmeinungen.html` (with authentic attribution, location, project type, and year) will be displayed until newer verified Google reviews are supplied by the client.

---

## 3. Visual Direction (Phase 2 Design Exploration Brief)

In Phase 2, we will run **Stitch MCP** (at least 2 distinct homepage visual concepts), **Watermelon UI MCP**, **Magic UI MCP** (selective use), and the **Impeccable** skill (`/impeccable init` → `audit` → `critique` → `polish`) to finalize the visual system.

### Initial Strategic Direction: *"German Building Science & Architectural Calm"*
- **Aesthetic Inspiration:** Contemporary German architecture monographs, passive-house technical journals, and tactile building materials (brick, mineral wool, cellulose, lime plaster, timber).
- **Proposed Palette Direction (to validate in Phase 2):**
  - **Primary Surface:** Warm Architectural Off-White / Kalkputz (`#F6F4EF`) & Natural Stone (`#ECE8DF`)
  - **Primary Dark / Structural:** Deep Forest Pine / Tannengrün (`#142921`) & Architectural Graphite (`#1D2220`)
  - **Accent (Energy / Precision):** Warm Mineral Ochre / Terracotta-Clay or Muted Energy Moss (`#8FA85E` / `#B5673B` — final selection via Stitch concept comparison)
  - **Hairline Borders:** Subtle architectural blueprint lines (`rgba(20, 41, 33, 0.12)`)
- **Typography Direction:** Authoritative editorial serif or architectural grotesk display paired with crisp technical sans-serif body + monospace technical specs (`WLG 0,033`, `18–22 mm`, `HRB 205117`) for genuine building-science credibility.
- **Strict Anti-Patterns:** No generic 3-column rounded SaaS cards, no purple/blue gradients, no glassmorphism overuse, no stock-photo clichés, no baked-in text images.

---

## 4. Component Architecture

```text
src/
├── app/
│   ├── page.tsx                          # Redirects "/" -> "/de"
│   ├── layout.tsx                        # Root font loading & globals
│   ├── globals.css                       # Tailwind v4 design tokens & architectural utilities
│   ├── robots.ts                         # Dynamic robots.txt
│   ├── sitemap.ts                        # Bilingual XML sitemap with alternates
│   ├── api/
│   │   ├── quote/route.ts                # Validated quote submission + optional photo handling + honeypot
│   │   └── contact/route.ts              # Validated quick contact submission + honeypot
│   └── [locale]/
│       ├── layout.tsx                    # Locale validation, <html lang>, Header, Footer, JSON-LD
│       ├── page.tsx                      # Homepage
│       ├── einblasdaemmung/page.tsx      # (and EN equivalent route mapping / rewrite or explicit pages)
│       ├── daemmstoffe/page.tsx
│       ├── leistungen/page.tsx
│       ├── leistungen/[slug]/page.tsx
│       ├── ueber-uns/page.tsx
│       ├── referenzen/page.tsx
│       ├── faq/page.tsx
│       ├── angebot/page.tsx
│       ├── kontakt/page.tsx
│       ├── impressum/page.tsx
│       └── datenschutz/page.tsx
├── components/
│   ├── layout/
│   │   ├── Header.tsx                    # Clean sticky architectural nav + Services dropdown + DE/EN switcher + Phone CTA
│   │   ├── MobileNav.tsx                 # Touch-friendly mobile drawer with language switch & click-to-call
│   │   ├── Footer.tsx                    # Verified NAP, structured links, honest regional service area (no 57-city spam)
│   │   └── Breadcrumbs.tsx               # Semantic + BreadcrumbList JSON-LD
│   ├── insulation3d/
│   │   ├── ExplodedInsulationSection.tsx # Dynamic ssr:false wrapper + static SVG/diagram fallback
│   │   └── ExplodedInsulationCanvas.tsx  # Three.js interactive dual-mode cutaway (Hohlmauer + Dachschräge)
│   ├── materials/
│   │   └── MaterialComparisonMatrix.tsx  # Interactive filterable comparison of Zellulose, Steinwolle, Glaswolle, EPS, DeikeFLEXX-7
│   ├── forms/
│   │   ├── QuoteWizard.tsx               # Multi-step Angebotsformular (all 6 services, building year, postcode, photo upload)
│   │   └── ContactForm.tsx               # Concise direct contact form
│   ├── motion/
│   │   ├── Reveal.tsx                    # Reduced-motion-safe Motion/GSAP reveal primitives
│   │   └── ArchitecturalClipReveal.tsx   # Masked hero & editorial image reveal
│   └── seo/
│       └── StructuredData.tsx            # LocalBusiness, Organization, Service, BreadcrumbList, FAQPage JSON-LD
└── lib/
    ├── business.ts                       # Single source of truth for verified DEIKE & SOHN GmbH data
    ├── services.ts                       # Bilingual structured data for all 6 services
    ├── materials.ts                      # Bilingual structured data for all 5 materials/systems
    ├── testimonials.ts                   # Verified testimonials from kundenmeinungen.html
    ├── faq.ts                            # Bilingual homeowner & funding FAQs
    └── i18n/
        ├── config.ts                     # Supported locales ('de' | 'en')
        └── routes.ts                     # Bidirectional route mapping for DE <-> EN & hreflang
```

---

## 5. Animation & Scroll Plan

- **Stack:** Reuse installed `motion` (v12) and `gsap` (v3.12 + ScrollTrigger). No extra scroll-hijacking libraries.
- **Hero Entrance:** Crisp typographic line reveal, `clip-path` architectural image unmask, subtle CTA stagger.
- **Scroll Choreography:** Section reveals with subtle vertical translation (16–24px, ease-out expo), staggered process timelines, interactive layer-highlight synced with the 3D viewer.
- **Micro-Interactions:** Architectural underline hover states, tactile button feedback, smooth material-tab switching, clear form step transitions and focus states.
- **Accessibility & Performance:** Respect `prefers-reduced-motion: reduce` globally (instant opacity fallback, disabled parallax); lighter motion on mobile viewports; GPU-composited `transform`/`opacity` only.

---

## 6. Signature 3D Interactive Experience Plan

### Interactive Exploded Building-Section Viewer (`ExplodedInsulationCanvas.tsx`)
Digitally brings DEIKE & SOHN's **Mergelfeld 9a showroom cross-section models** to life using the already-installed **Three.js** library (lazy-loaded with `next/dynamic({ ssr: false })` + clean interactive 2D architectural fallback if WebGL is unavailable).

- **Two Switchable Building Assemblies:**
  1. **Zweischaliges Mauerwerk (Kerndämmung):** Exterior Clinker Brick (`Vormauerschale`) → Mortar T-Joint Injection Points (`18–24 mm`) → **Blow-in Insulation Core (`DeikeTHERM` / EPS or Mineral Wool)** → Wall Ties (`Luftschichtanker`) → Load-Bearing Inner Masonry (`Hintermauerwerk`) → Interior Plaster (`Innenputz`).
  2. **Dachschräge & Dachpfannenverstrich:** Clay Roof Tiles (`Dachpfannen`) → **`DeikeFLEXX-7` Elastic Joint Seal** → Rafters & Ventilation Gap (`Sparren & Hinterlüftung`) → **Blow-in Insulation (`Zellulose / Mineralwolle`)** → Interior Cladding (`Heraklit / Gipskarton`).
- **Required Controls:**
  - Drag to rotate / pinch-zoom (mobile-friendly touch handling with scroll-trap protection)
  - **Exploded ↔ Assembled** smooth animated toggle
  - Clickable layers (both on 3D mesh and synchronized side/bottom layer legend) displaying localized technical explanations
  - **Reset Camera** button
  - Explicit technical disclaimer noting that actual wall/roof structure and suitability must always be verified on site (e.g., via endoscopy).

---

## 7. SEO & Local Search Implementation

- Unique localized `<title>` and `<meta name="description">` via Next.js `generateMetadata` on every route.
- Exactly one `<h1>` per page; clean `H2`/`H3` semantic outline.
- `alternates.canonical` and `alternates.languages` (`de-DE`, `en`, `x-default`) on every page.
- Open Graph + Twitter metadata.
- JSON-LD Structured Data: `LocalBusiness` / `HomeAndConstructionBusiness` (verified NAP, geo-area Lehrte/Ahlten & Region Hannover), `Organization`, `Service` (on each service page), `BreadcrumbList`, and `FAQPage` (on FAQ and eligible service FAQs).
- Dynamic `sitemap.ts` covering all `/de/*` and `/en/*` URLs with `hreflang` alternates, plus `robots.ts`.

---

## 8. Technical Migration Plan (Cleaning the Existing Codebase)

Inspecting the repository revealed leftover files from **three** prior sites (`bloch-boden`, `dagal-dachdeckerei`, `klevis-shehu`):
1. **Remove all legacy site configs & brand assets:**
   - Delete `src/sites/bloch-boden/`, `src/sites/dagal-dachdeckerei/`, `src/sites/klevis-shehu/`.
   - Delete all legacy imagery in `public/images/` (`dagal/`, `klevis/`, `projects/`, `hero-oak-parquet.jpg`, `craft-oak-detail.jpg`).
   - Replace `src/app/icon.svg` with a custom geometric **DEIKE & SOHN / Meine Dämmung** brand mark.
   - Update `package.json` name, `DESIGN.md`, `PRODUCT.md`, `globals.css`, `layout.tsx`, and `localStorage` keys.
2. **Migrate Routing to `/[locale]/...`:**
   - Replace the client-only `localStorage` language toggle with real Next.js App Router `/de/...` and `/en/...` routes while keeping a lightweight `LocaleProvider` synced to the active route param.
   - Add root `src/app/page.tsx` redirecting to `/de`.
3. **Upgrade Backend Form APIs (`/api/quote` & `/api/contact`):**
   - Support `multipart/form-data` or validated JSON + base64/file metadata for optional building photo uploads (strict file-type & size validation: JPG/PNG/WebP/PDF, max size cap).
   - Server-side validation, honeypot spam protection, rate-limiting hygiene, and real SMTP/Resend delivery via environment variables (never hardcoded secrets; clear `deliveryConfigured` status without false claims).
4. **Final Legacy Sweep:** Run a repository-wide grep for `bloch`, `dagal`, `klevis`, `bremen`, `parkett`, `fliesen`, `woltmershausen` to guarantee zero leftover references.

---

## 9. Testing & Quality Assurance Plan

1. **Automated Type & Build Verification:** `npm run lint`, `npx tsc --noEmit`, `npm run build` with zero errors.
2. **Playwright Live Browser Verification (Desktop & Mobile):**
   - Breakpoints: `360px`, `390px`, `430px`, `768px`, `1024px`, `1440px`, `1920px`.
   - Verify zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`), zero broken images, zero console/page errors.
   - Test DE ↔ EN switching on homepage, service pages, FAQ, and mobile menu.
   - Test 3D exploded/assembled toggle, mode switching (Wall ↔ Roof), layer selection, and camera reset.
   - Test Quote & Contact form validation errors, loading state, and valid submission response.
   - Capture desktop & mobile screenshots for visual review.
3. **Impeccable Skill Pass:** Run `/impeccable audit`, `/impeccable critique`, and `/impeccable polish`, and resolve all identified design/UX/accessibility defects before completion.
