---
name: "Folio AI"
description: "An archival-paper, hairline-ruled editorial design system for a focused text-only AI research assistant."
---

## Overview

Folio AI is a mobile-first, text-only AI research and synthesis workspace built for analysts, researchers, and knowledge workers. Rather than mimicking a noisy chat feed or neon sci-fi dashboard, the interface adopts the clarity of an archival notebook and precision dossier: warm paper surfaces, crisp near-black ink, restrained deep forest accents for active focus and italic emphasis, and zero-radius hairline-divided panels. Every screen prioritizes scannable text hierarchy, deliberate whitespace, and tactile command controls.

## Colors

The palette pairs a warm archival paper ground with deep charcoal ink and a restrained forest-green primary accent reserved for active actions, focus states, and italic emphasis. Status colors remain strictly functional.

- **Primary (`#003629`) & Primary Container (`#1B4D3E`):** Deep forest ink used for primary send actions, active navigation markers, and italic emphasis.
- **Surfaces (`#FFF8F6` / `#FFFFFF` / `#FCF1ED`):** Warm paper tiers that separate the main reading canvas from the anchored composer and drawer without heavy shadows.
- **Outline & Hairlines (`#C0C9C3` / `#707974`):** Crisp 1px structural rules that define dossier grid panels, masthead bounds, and list separators.

```yaml
colors:
  primary: "#003629"
  on-primary: "#FFFFFF"
  primary-container: "#1B4D3E"
  on-primary-container: "#E1F6EB"
  secondary: "#50625B"
  on-secondary: "#FFFFFF"
  secondary-container: "#D0E4DA"
  on-secondary-container: "#0D1F19"
  background: "#FFF8F6"
  on-background: "#1F1B18"
  surface: "#FFF8F6"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#FCF1ED"
  surface-container: "#F7ECE7"
  surface-container-high: "#F1E6E2"
  on-surface: "#1F1B18"
  on-surface-variant: "#404945"
  outline: "#707974"
  outline-variant: "#C0C9C3"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  error-container: "#FFDAD6"
  on-error-container: "#93000A"
  success: "#1B4D3E"
  on-success: "#FFFFFF"
  warning: "#855149"
  on-warning: "#FFFFFF"
```

## Typography

Typography pairs **Instrument Serif** for editorial display titles and inline italic emphasis with **Lato** for readable body copy and UI controls, and **Source Code Pro** for slash commands, context tags, timestamps, and token counters.

```yaml
typography:
  display-lg:
    fontFamily: "Instrument Serif"
    fontSize: 40px
    fontWeight: 400
    lineHeight: 44px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Instrument Serif"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Instrument Serif"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Instrument Serif"
    fontSize: 22px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Lato"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Lato"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-md:
    fontFamily: "Lato"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Lato"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 18px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Lato"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Source Code Pro"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.4px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

The mobile layout uses a fluid single-column grid bounded by crisp 16px horizontal page margins and a strict 4px/8px spacing rhythm. Dossier grids collapse adjacent 1px borders so internal seams never double to 2px.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 24px
  section: 32px
  page-margin: 16px
```

## Elevation & Depth

Hierarchy is conveyed entirely through crisp 1px hairline borders (`outline-variant` and `outline`), subtle warm paper tonal shifts (`surface` to `surface-container-lowest`), and typographic scale. Drop shadows, glassmorphism, and backdrop blurs are omitted. Only the slide-over navigation drawer uses a subtle translucent scrim over the main canvas when open.

## Shapes

Panels, cards, and inputs use sharp zero-radius (`0px`) or minimal `2px` architectural corners to reinforce the editorial dossier aesthetic. Full rounding (`9999px`) is reserved exclusively for the singular repeating index-row micro-dot and compact status indicators.

```yaml
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 0px
  md: 2px
  lg: 4px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, purposeful, and understated. Interactive state changes (button presses, chip selections) respond within 100ms, while the navigation drawer enters smoothly with a decelerating curve.

```yaml
motion:
  state-change:
    duration: 100ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone:** Direct, analytical, and composed. Avoids hype, exclamation marks, or conversational filler.
- **Capitalisation:** Sentence case for headings, buttons, and prompts; uppercase monospace (`label-sm`) for section index headers and metadata tags.
- **Action Labels:** Verb-first and specific (`New thread`, `Synthesize memo`, `Insert /command`).
- **Numbers & Timestamps:** Tabular figures (`tabular-nums`) for all token counts, timestamps, and thread indices.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **List** → `@components/list.html` — `list-single`, `list-two-line`, `list-leading-icon`, `list-trailing-action`, `list-interactive`, `list-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
