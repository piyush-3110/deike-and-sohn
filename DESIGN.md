# DESIGN.md — North German Slate, Kiln Clay & Zinc Architecture

## Creative Direction
Architectural, non-AI editorial web presence for **Dagal Dachdeckerei** (Bremen, since 1993), featuring an interactive Three.js 7-layer Exploded Roof View (`src/components/roof3d/ExplodedRoofView.tsx`).

## Color System
| Role | Token | Hex | Usage |
|---|---|---|---|
| Deep North German Slate | `--color-charcoal` | `#15181C` | Primary typography, high-contrast surfaces, dark 3D studio & footer |
| Slate Obsidian | `--color-charcoal-deep` | `#0D0F12` | 3D WebGL stage, deepest contrast |
| Warm Plaster Canvas | `--color-ivory` | `#F2F0EC` | Primary page canvas |
| Zinc Mist | `--color-ivory-warm` | `#E4E2DC` | Subtle section contrast, marquee band |
| Kiln-Fired Clay Tile | `--color-oak` | `#B84A2C` | Restrained architectural terracotta-clay accent, stars, 3D tile layer |
| Deep Kiln Clay | `--color-oak-dark` | `#93381F` | Hover contrast |
| Weather-Aged Zinc | `--color-sage` | `#69727B` | Secondary details, ridge metal, metadata |
| Pure White | `--color-white` | `#FFFFFF` | Forms, elevated editorial bands |
