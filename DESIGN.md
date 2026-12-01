# DESIGN.md — DEIKE & SOHN GmbH („Meine Dämmung“)

## Visual Direction Comparison & Selection
Two distinct concepts were evaluated against German building-science and architectural positioning:
- **Concept A — Industrial Technical Manual (Rejected):** Cool concrete gray, stark black lines, high-density monospace tables. Technically credible, but feels cold and overly industrial for residential homeowners seeking *Wohlfühlklima*.
- **Concept B — North German Architectural Calm & Thermal Craft (Selected):** Warm lime-plaster off-white (`#F5F3EE`) paired with deep forest pine (`#132A22`), natural limestone (`#EAE6DC`), and tactile mineral accents (energy moss `#557840` & subtle clinker terracotta `#A34E2E` reserved strictly for structural highlights). Evokes German passive-house architecture, quiet mastery, and residential warmth.

## Color System
| Token | Hex | Role |
|---|---|---|
| `--color-pine` | `#132A22` | Primary dark architectural surface & display ink |
| `--color-pine-deep` | `#0C1C16` | Deep architectural cutaway canvas & footer ground |
| `--color-plaster` | `#F5F3EE` | Primary warm lime-plaster page ground |
| `--color-stone` | `#EAE6DC` | Secondary warm stone band surface |
| `--color-ink` | `#1A211E` | Body copy ink (high contrast ≥ 12:1 on plaster) |
| `--color-muted` | `#4F5D56` | Secondary caption/label ink (≥ 5.5:1 on plaster) |
| `--color-moss` | `#4E733B` | Primary energy-efficiency accent & interactive highlight |
| `--color-moss-dark` | `#3B592C` | Hover state for moss accent |
| `--color-clinker` | `#A34E2E` | Structural masonry highlight (used sparingly, e.g., 3D clinker layer & selection) |
| `--color-rule` | `#D7D2C6` | Hairline architectural divider |

## Typography
- **Display Serif:** `Fraunces` (optical size, weights 400–600) — warm, architectural German editorial presence.
- **UI & Body Sans:** `Plus Jakarta Sans` (weights 400–600) — crisp, modern, highly legible at 65–75ch measure.
- **Technical Measurements:** `JetBrains Mono` — used strictly for genuine building-physics specs (`WLG 0,033`, `18–24 mm`, `HRB 205117`), never as decorative costume.

## Craft Principles
- Headings speak for themselves — **no eyebrows/kickers above headings**.
- Asymmetric editorial grids, hairline architectural rules, full-bleed photography, and interactive 3D building cutaways instead of repetitive uniform icon-card grids.
- Custom themed browser surfaces: `::selection`, `caret-color`, custom scrollbar, `:focus-visible` ring, and `tabular-nums`.
- Full `prefers-reduced-motion` support and accessible contrast across all breakpoints (`360px`–`1920px`).
