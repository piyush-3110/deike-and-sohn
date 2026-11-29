# DESIGN.md — Natural Oak — Architectural Craftsmanship

## Creative Direction
**"Natural Oak — Architectural Craftsmanship"**
An editorial, European interior-architecture digital presence for Bloch Bodenbeläge & Parkett. Calm authority, tactile warmth, generous architectural whitespace, and understated precision. Never generic SaaS, never AI-template cards.

## Color System
| Role | Token | Hex | Usage |
|---|---|---|---|
| Primary Charcoal | `--color-charcoal` | `#252823` | Primary typography, high-contrast surfaces, dark footer/sections |
| Warm Ivory | `--color-ivory` | `#F3F0E9` | Primary page canvas, spacious architectural backgrounds |
| Natural Oak | `--color-oak` | `#B18A5B` | Restrained craft accent, active states, hairlines, primary highlights |
| Muted Sage | `--color-sage` | `#8B9186` | Secondary details, subtle borders, metadata, captions |
| Pure White | `--color-white` | `#FFFFFF` | Elevated surfaces, input fields, crisp contrast panels |

## Typography
- **Display & Headings:** `Cormorant Garamond` (weights 400, 500, 600, italic) — editorial architectural serif with refined letter-spacing (`-0.02em` to `-0.03em`).
- **Body & UI:** `Manrope` (weights 300, 400, 500, 600) — clean European humanist sans-serif with `tabular-nums` for dimensions, phone numbers, and step indicators.
- **Hierarchy:**
  - `H1`: `clamp(2.75rem, 5.5vw, 5.25rem)`, line-height `1.04`
  - `H2`: `clamp(2rem, 3.6vw, 3.35rem)`, line-height `1.12`
  - `H3`: `clamp(1.35rem, 2vw, 1.85rem)`, line-height `1.22`
  - `Body`: `1rem`–`1.0625rem`, line-height `1.7`, measure `65ch`
  - **Ban:** No eyebrows/kickers above headings; headings carry their own weight.

## Motion Choreography
- **GSAP + ScrollTrigger:** Subtle architectural clip-path image reveals, gentle vertical parallax on editorial imagery, refined scroll-linked transitions.
- **Motion (`motion/react`):** Crisp navigation interactions, language toggle pill spring, staggered service rows, 8-step quote form transitions, lightbox gallery transitions.
- **Accessibility:** Full `prefers-reduced-motion` compliance; zero scroll hijacking; content always immediately accessible.
