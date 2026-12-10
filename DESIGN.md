---
name: NaiSell Hub
colors:
  surface: "#f5f6ef"
  surface-dim: "#d7dbd7"
  surface-bright: "#ffffff"
  surface-container-lowest: "#ffffff"
  surface-container-low: "#f0f2eb"
  surface-container: "#eaebe4"
  surface-container-high: "#e2e4dc"
  surface-container-highest: "#daddd4"
  on-surface: "#151817"
  on-surface-variant: "#4a4f48"
  inverse-surface: "#2d312f"
  inverse-on-surface: "#eef2ed"
  outline: "#5f655c"
  outline-variant: "#c3c7be"
  primary: "#146b35"
  on-primary: "#ffffff"
  primary-container: "#a8ef16"
  on-primary-container: "#0a2e16"
  secondary: "#4a6b28"
  on-secondary: "#ffffff"
  secondary-container: "#c7f36a"
  on-secondary-container: "#1c2e0a"
  tertiary: "#5b5f58"
  on-tertiary: "#ffffff"
  error: "#8f1d1d"
  on-error: "#ffffff"
  error-container: "#fad9d6"
  on-error-container: "#5a0b0b"
  background: "#f5f6ef"
  on-background: "#151817"
  surface-variant: "#e0e3df"
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 52px
    fontWeight: "600"
    lineHeight: 58px
    letterSpacing: -0.01em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: "600"
    lineHeight: 38px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: "600"
    lineHeight: 40px
  title-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: "600"
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: "400"
    lineHeight: 30px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: "400"
    lineHeight: 26px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: "400"
    lineHeight: 22px
  label:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: "500"
    lineHeight: 20px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  lg: 0.5rem
  xl: 0.75rem
  2xl: 1rem
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 32px
  3xl: 48px
  4xl: 64px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
---

## Brand & Style

NaiSell is a browser for second-hand goods, not a deal site. The interface should read calm, exact, and a little warm: generous whitespace, one accent, and nothing that competes with the products.

The system is flat. Hierarchy comes from type scale, tonal surface steps, and 1px borders. Cards do not lift, scale, or glow on hover; they change border or background color.

## Colors

One neutral ramp, one accent, three semantic colors.

- **Forest green** (`primary`, `#146b35`) is the single accent: primary buttons, active nav, prices, links.
- **Lime** (`primary-container`, `#a8ef16`) is a highlight fill only, never text on light surfaces. Dark mode swaps roles: lime becomes `primary` with dark text.
- **Warm off-white** (`surface`, `#f5f6ef`) is the page canvas; white is reserved for raised cards.
- **Charcoal** (`on-surface`, `#151817`) is body and heading text; `on-surface-variant` is secondary copy; `outline` is meta text and must still pass 4.5:1 on `surface`.
- **Error** is red only for destructive actions and validation.

Dark mode is a full token swap defined in `globals.css`, not a filter.

## Typography

Two families, three roles.

- **Playfair Display** for display and section headings only, weights 500–600.
- **Inter** for everything else: body, labels, buttons, table data.
- Sizes step down through `display` → `headline` → `title` → `body` → `label`. No weight above 600.
- Sentence case everywhere. No uppercase labels, no letter-spacing tricks, no gradient text.
- Numbers that update (prices, stats, table cells) use `tabular-nums`.

## Layout & Spacing

4px base unit. Section padding is `64px` desktop / `48px` mobile; component padding is `16px` or `24px`.

Content is capped at `1600px` for marketing sections and `1280px`/`1152px` for app pages, with `16px` mobile margins. Grids are 1 → 2 → 3 → 4 columns as width allows; nothing below a `44px` tap target.

## Elevation & Depth

Depth is tonal, not shadowed.

- Page: `surface`
- Raised card: `surface-container-lowest` with a `1px` `outline-variant` border
- Inset area or input: `surface-container-low`
- Overlays (modals, dropdowns): `surface-container-lowest` with a single neutral border and a soft black scrim behind

No colored shadows, no glow, no backdrop blur on navigation.

## Shapes

- Controls (buttons, inputs, selects): `8px`.
- Cards, panels, image frames: `16px`.
- Avatars and status dots only may be fully round.

Photography sits inside the standard `16px` frame with `object-cover`; no rotation, zoom, or parallax on hover.

## Components

### Buttons

- **Primary:** forest green fill, white text, `8px` radius, `transition-colors` to `primary/90` on hover.
- **Secondary:** transparent fill with a `1px` `outline` border, text `on-surface`.
- **Destructive:** `error` fill or `error` text on a neutral fill.
- Never scale buttons on press or hover.

### Cards

Flat surfaces with a hairline border. Hover changes the border to `primary/30` or the fill one tonal step; nothing moves.

### Condition badges

Rectangular (`6px`) tags. `pristine` / `like new` use `primary/10` fill with `primary` text; `good` / `refurbished` use `surface-container-high` with `on-surface-variant` text.

### Inputs

`8px` radius, `surface-container-low` fill, `outline-variant` border. Focus changes the border to `primary`. Placeholder uses `outline`.

### Motion

Interaction feedback only, `150–200ms` and `ease-out`.

- Allowed: color and border transitions, `translate-x` on arrow icons inside links, opacity on overlays, a spinner while loading.
- Not allowed: entrance animations on scroll, looping decoration, hover lift, scale, or shadow growth.

Motion honors `prefers-reduced-motion` through standard CSS transitions only.
