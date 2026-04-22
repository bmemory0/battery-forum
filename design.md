# Wanted Design System (WDS) — Reference

Source: Figma "Wanted Design System (Community)" by Wanted Lab (원티드랩), CC BY 4.0.
Token file: [`design system/colors_and_type.css`](design%20system/colors_and_type.css)
UI Kit: [`design system/ui_kits/wanted-web/`](design%20system/ui_kits/wanted-web/)

---

## Fonts

| Role | Family | Usage |
|------|--------|-------|
| Primary UI | `Pretendard` | All body, label, heading text. 9 weights (100–900), local OTF in `/fonts`. |
| Brand / Display | `Wanted Sans Variable` | Logo and large display moments only — never body. CDN loaded. |
| Mono | `SF Mono`, `JetBrains Mono` | Code/monospace contexts. |

CSS variable: `--font-sans`, `--font-brand`, `--font-mono`

Weights actually used: Regular 400, Medium 500, SemiBold 600, Bold 700.

---

## Color — Atomic Palette

### Primary
| Token | Hex | Use |
|-------|-----|-----|
| `--color-atomic-blue-50` | `#0066FF` | **Primary CTA, links, active states** |
| `--color-atomic-blue-45` | `#005EEB` | Hover |
| `--color-atomic-blue-40` | `#0054D1` | Pressed |
| `--color-atomic-blue-95` | `#EAF2FE` | Primary tinted background |

### Cool Neutral (workhorse UI neutral)
| Token | Hex |
|-------|-----|
| `--color-atomic-coolNeutral-99` | `#F7F7F8` |
| `--color-atomic-coolNeutral-98` | `#F4F4F5` |
| `--color-atomic-coolNeutral-96` | `#EAEBEC` |
| `--color-atomic-coolNeutral-94` | `#E1E2E4` |
| `--color-atomic-coolNeutral-70` | `#989BA2` |
| `--color-atomic-coolNeutral-50` | `#70737C` |
| `--color-atomic-coolNeutral-30` | `#46474C` |
| `--color-atomic-coolNeutral-25` | `#37383C` |
| `--color-atomic-coolNeutral-20` | `#292A2D` |
| `--color-atomic-coolNeutral-15` | `#1B1C1E` |
| `--color-atomic-coolNeutral-12` | `#171719` |

### Status
| Token | Hex | Role |
|-------|-----|------|
| `--color-atomic-green-50` | `#00BF40` | Positive / success |
| `--color-atomic-orange-50` | `#FF9200` | Cautionary / warning |
| `--color-atomic-red-55` | `#FF4242` | Negative / error |
| `--color-atomic-violet-50` | `#6541F2` | Accent (tooltips, promo badges) |

---

## Color — Semantic Tokens (Light Mode)

### Text / Label
| Token | Value | Use |
|-------|-------|-----|
| `--color-label-strong` | `rgba(23,23,25,1)` | Body primary text |
| `--color-label-normal` | `rgba(46,47,51,0.88)` | Default text |
| `--color-label-neutral` | `rgba(55,56,60,0.61)` | Meta / secondary |
| `--color-label-alternative` | `rgba(55,56,60,0.28)` | Placeholder, disabled |
| `--color-label-disable` | `rgba(55,56,60,0.16)` | Disabled state |

Text uses **alpha compositing over background** — not opaque gray values.

### Background
| Token | Value | Use |
|-------|-------|-----|
| `--color-background-normal` | `#FFFFFF` | Main surface |
| `--color-background-alternative` | `#F7F7F8` | Off-white page bg |
| `--color-background-elevated` | `#FFFFFF` | Cards, modals |
| `--color-background-neutral` | `rgba(112,115,124,0.05)` | Subtle tint |

### Line / Divider
| Token | Value |
|-------|-------|
| `--color-line-normal` | `rgba(112,115,124,0.22)` |
| `--color-line-neutral` | `rgba(112,115,124,0.16)` |
| `--color-line-alternative` | `rgba(112,115,124,0.08)` |
| `--color-line-solid-normal` | `#E1E2E4` (for form inputs) |

### Primary (semantic)
| Token | Value |
|-------|-------|
| `--color-primary-normal` | `#0066FF` |
| `--color-primary-strong` | `#005EEB` |
| `--color-primary-heavy` | `#0054D1` |
| `--color-primary-alt` | `#EAF2FE` |

### Status (semantic)
| Token | Value |
|-------|-------|
| `--color-status-positive` | `#00BF40` |
| `--color-status-cautionary` | `#FF9200` |
| `--color-status-negative` | `#FF4242` |
| `--color-accent-violet` | `#6541F2` |

### Dark Mode Overrides
Applied via `[data-theme="dark"]` or `prefers-color-scheme: dark`:
- `--color-background-normal` → `#17171A`
- `--color-background-alternative` → `#1B1C1E`
- `--color-background-elevated` → `#212225`
- `--color-label-strong` → `rgba(247,247,248,1)`
- `--color-label-normal` → `rgba(247,247,248,0.88)`

---

## Typography Scale (19 tiers)

| Class | Size / LH | Weight | Letter-spacing | CSS class |
|-------|-----------|--------|----------------|-----------|
| Display 1 | 56/72px | 700 | -0.032em | `.wds-display-1` |
| Display 2 | 40/52px | 700 | -0.028em | `.wds-display-2` |
| Display 3 | 36/48px | 700 | -0.027em | `.wds-display-3` |
| Title 1 | 32/44px | 700 | -0.025em | `.wds-title-1` |
| Title 2 | 28/38px | 700 | -0.024em | `.wds-title-2` |
| Title 3 | 24/32px | 700 | -0.023em | `.wds-title-3` |
| Heading 1 | 22/30px | 700 | -0.019em | `.wds-heading-1` |
| Heading 2 | 20/28px | 700 | -0.012em | `.wds-heading-2` |
| Headline 1 | 18/26px | 600 | -0.002em | `.wds-headline-1` |
| Headline 2 | 17/24px | 600 | 0em | `.wds-headline-2` |
| Body 1 | 16/24px | 500 | +0.006em | `.wds-body-1` |
| Body 1 Reading | 16/26px | 500 | +0.006em | `.wds-body-1r` |
| Body 2 | 15/22px | 500 | +0.010em | `.wds-body-2` |
| Body 2 Reading | 15/24px | 500 | +0.010em | `.wds-body-2r` |
| Label 1 | 14/20px | 600 | +0.015em | `.wds-label-1` |
| Label 2 | 13/18px | 600 | +0.019em | `.wds-label-2` |
| Caption 1 | 12/16px | 500 | +0.025em | `.wds-caption-1` |
| Caption 2 | 11/14px | 500 | +0.031em | `.wds-caption-2` |

**Body default**: Body 1 — 16px/24px, weight 500, +0.006em letter-spacing.
**Rule**: Negative letter-spacing for large sizes, positive for small.

---

## Spacing (4px base grid)

`2, 4, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 64, 96, 128px`

CSS variables: `--space-2` through `--space-128`

Common patterns:
- Card inner padding: 20–24px (list), 32–48px (feature)
- Mobile side padding: 16–20px
- Desktop card padding: 24–32px

---

## Border Radius

| Token | Value | Use |
|-------|-------|-----|
| `--radius-4` | 4px | Tiny chips |
| `--radius-8` | 8px | Inputs, small elements |
| `--radius-10` / `--radius-12` | 10–12px | Icon containers |
| `--radius-16` | 16px | List cards |
| `--radius-20` | 20px | |
| `--radius-24` | 24px | Feature cards, modals |
| `--radius-32` | 32px | Page-level hero containers |
| `--radius-full` | 9999px | Buttons (pill), chips, tags |

---

## Shadows

| Name | Value | Use |
|------|-------|-----|
| Normal | `0 0 1px rgba(23,23,23,.06), 0 1px 2px rgba(23,23,23,.07)` | Resting cards |
| Strong | `0 0 1px rgba(0,0,0,.12), 0 1px 8px rgba(0,0,0,.10)` | Dropdowns, popovers |
| Heavy | `0 0 1px rgba(0,0,0,.12), 0 4px 16px rgba(0,0,0,.12)` | Modals, sheets |

Pattern: **1px hairline + soft drop** — no large blurry shadows.

---

## Components

### Button

5 variants, 3 sizes. All buttons use `border-radius: 9999px` (pill shape).

| Variant | Background | Text | Hover bg |
|---------|-----------|------|---------|
| `primary` | `#0066FF` | `#fff` | `#005EEB` |
| `secondary` | `#F4F4F5` | `#171719` | `#EAEBEC` |
| `ghost` | transparent | `#171719` | `#F7F7F8` |
| `danger` | `#FF4242` | `#fff` | `#E52222` |
| `outline` | transparent | `#0066FF` | `#EAF2FE` |

| Size | Height | Padding | Font size |
|------|--------|---------|-----------|
| `sm` | 28px | 6px 12px | 12px |
| `md` | 40px | 10px 18px | 14px |
| `lg` | 52px | 14px 24px | 16px |

Disabled: bg `#F4F4F5`, text `rgba(55,56,60,.16)`.

### Input

- Height: 40px, border-radius: 8px
- Border: `1px solid rgba(112,115,124,.22)` → focus `#0066FF`
- Focus ring: `box-shadow: 0 0 0 3px rgba(0,102,255,.12)`
- Error border: `#FF4242`
- Font: 15px/22px, weight 500

### Badge / Chip

Pill-shaped (`border-radius: 9999px`), font 12px weight 600.

| Tone | Background | Text |
|------|-----------|------|
| `primary` | `#EAF2FE` | `#0054D1` |
| `positive` | `#D9FFE6` | `#006E25` |
| `negative` | `#FEECEC` | `#B20C0C` |
| `cautionary` | `#FEF4E6` | `#9C5800` |
| `violet` | `#F0ECFE` | `#6541F2` |
| `neutral` | `#F4F4F5` | `#46474C` |

### Card (Job Card pattern)

- Background: `#fff`
- Border: `1px solid rgba(112,115,124,.16)`
- Border-radius: 16px (list), 24px (feature)
- Hover: `translateY(-2px)` + shadow heavy
- No colored left-border accents

### TopNav

- Sticky, `backdrop-filter: blur(20px)`, bg `rgba(255,255,255,.92)`
- Bottom border: `1px solid rgba(112,115,124,.16)`
- Max-width: 1280px, padding: 14px 24px

### Section Header

- **4px solid black bar** above title (signature WDS motif)
- Title: Title 2 style (28px, weight 700)
- Subtitle: Body 2 style (15px, weight 500, neutral color)

### Filter Bar (chips)

- Pill buttons with border, no fill when inactive
- Active: `border: 1px solid #0066FF`, bg `#EAF2FE`, text `#0054D1`
- Inactive: `border: 1px solid rgba(112,115,124,.22)`, text `#171719`

---

## Interaction States

| State | Behavior |
|-------|---------|
| Hover | +1 step darker (primary: `#005EEB`) |
| Pressed | +2 steps darker (`#0054D1`), `scale(0.98)` on mobile |
| Focus | `2px outline` in `--color-primary-normal`, offset 2px |
| Disabled | Surface `#F4F4F5`, text `rgba(55,56,60,.16)` |

---

## Animation

- Duration: 120–180ms crossfades, 150ms transitions
- Easing: `cubic-bezier(0.22, 1, 0.36, 1)` (ease-out-quart)
- No bounces, no spring overshoots
- Press scale: `0.98`

---

## Icons

- Style: Monoline, rounded joins, 24×24 viewbox
- Stroke: 1.8px (normal), 2.4px (emphasized)
- CDN substitute: Lucide (https://lucide.dev) — same visual weight as WDS proprietary set
- Never use emoji or icon fonts — SVG only

Available icon names in kit: `search`, `bell`, `user`, `heart`, `bookmark`, `chevronDown`, `chevronRight`, `mapPin`, `briefcase`, `sliders`, `x`, `check`, `globe`

---

## Layout

- Base grid: 4px
- Desktop breakpoints: xs 360, sm 600, md 905, lg 1240, xl 1440
- Content max-width: 1280px
- Side padding: 16–20px (mobile), 24–32px (desktop cards), 64–128px (marketing)

---

## Design Principles

- **White surfaces only** — no textures, no noise, no illustration backgrounds in product UI
- **No gradients** in core UI (exception: image protection overlays)
- **4px solid black bars** under section titles — signature horizontal rule motif
- **Blur + translucency** only on nav/modals: `backdrop-filter: blur(20px)`, ~80% opacity
- **No colored left-border card accents**
- Borders and shadows do the heavy lifting, not color fills
- Voice: earnest, plainspoken, direct. No hype. Korean-first with English parallel.
