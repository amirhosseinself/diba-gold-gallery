# Design Tokens — Diba Gold Gallery

**Status:** Phase 9 Recovery. Values match the implemented code in `src/app/globals.css`.

## Brand Colors (Verified from DIBA Logo)

| Token | Hex | Usage |
|-------|-----|-------|
| `--color-bg-primary` | `#F4F0EA` | Warm Ivory — dominant page background |
| `--color-bg-secondary` | `#FFFFFF` | White — card surfaces, modals |
| `--color-surface` | `#FFFFFF` | White — panels, overlays |
| `--color-text-primary` | `#405454` | Deep Teal — headings, body text, high-contrast content |
| `--color-text-secondary` | `#5A534A` | Muted warm gray — secondary text, captions |
| `--color-accent` | `#CC9C74` | Warm Rose Gold — primary logo-inspired accent, CTAs |
| `--color-accent-secondary` | `#C9DBDB` | Duck Egg Blue — secondary brand background, editorial sections |
| `--color-border` | `#D2D0CE` | Soft Ivory Gray — borders, dividers, muted elements |
| `--color-price` | `#A87958` | Deep Rose Gold — price display emphasis |
| `--color-success` | `#2E7D32` | Green — success states |
| `--color-warning` | `#ED6C02` | Orange — warning states |
| `--color-error` | `#D32F2F` | Red — error states |
| `--color-disabled` | `#BDBDBD` | Light gray — disabled states |

## Color Usage Rules

- Warm Ivory (`#F4F0EA`) and White: dominant neutral surfaces — do not use Duck Egg Blue as background of every section
- Duck Egg Blue (`#C9DBDB`): primary brand background, selective editorial sections, subtle badges
- Warm Rose Gold (`#CC9C74`): primary accent — buttons, links, price highlights — do not use on every button/icon/border
- Deep Rose Gold (`#A87958`): restrained secondary accent — hover states, price emphasis
- Deep Teal (`#405454`): typography and strong contrast — headings, body text
- Product photography remains the primary visual source of gold color — do not overuse gold UI decoration

## Typography

| Token | Value | Usage |
|-------|-------|-------|
| `--font-sans` | `var(--font-vazirmatn), var(--font-inter), system-ui, sans-serif` | All body and heading text |
| Persian | Vazirmatn | Primary UI font |
| Latin | Inter | Secondary UI font |

### Type Scale

| Token | Size | Weight | Usage |
|-------|------|--------|-------|
| Heading 1 | `text-3xl` (1.875rem) | 600 | Page titles, hero headings |
| Heading 2 | `text-xl` (1.25rem) | 600 | Section headings |
| Heading 3 | `text-lg` (1.125rem) | 600 | Component headings |
| Body | `text-sm` / `text-base` (0.875rem / 1rem) | 400 | Body text |
| Label | `text-sm` (0.875rem) | 500 | Form labels, metadata |
| Caption | `text-xs` (0.75rem) | 400 | Captions, helpers |
| Price | `text-sm` / `text-2xl` | 600 / 700 | Price display |

## Spacing Scale

Consistent 4px/8px incremental spacing system:

| Token | Tailwind | Value | Usage |
|-------|----------|-------|-------|
| `--space-1` | `px-1` / `py-1` | 0.25rem (4px) | Tight internal padding |
| `--space-2` | `px-2` / `py-2` | 0.5rem (8px) | Component padding |
| `--space-3` | `px-3` / `py-3` | 0.75rem (12px) | Input height, header padding |
| `--space-4` | `px-4` / `py-4` | 1rem (16px) | Card padding, section gaps |
| `--space-6` | `px-6` / `py-6` | 1.5rem (24px) | Section spacing |
| `--space-8` | `px-8` / `py-8` | 2rem (32px) | Page vertical padding |
| `--space-12` | `px-12` / `py-12` | 3rem (48px) | Footer padding |
| `--space-16` | `px-16` / `py-16` | 4rem (64px) | Empty state padding |

## Container Widths

| Token | Tailwind | Usage |
|-------|----------|-------|
| `--container-wide` | `max-w-7xl` | Homepage, listing, cart |
| `--container-focused` | `max-w-3xl` | Checkout, account, about, contact |

## Border Radius

| Token | Tailwind | Usage |
|-------|----------|-------|
| `rounded-md` | 0.375rem (6px) | Buttons, inputs, small cards |
| `rounded-lg` | 0.5rem (8px) | Product cards, modals, sections |
| `rounded-xl` | 0.75rem (12px) | Hero section, info panels |
| `rounded-2xl` | 1rem (16px) | Large hero, featured sections |
| `rounded-full` | 9999px | Badges, avatars |

## Shadows

| Token | Tailwind | Usage |
|-------|----------|-------|
| `shadow-sm` | 0 1px 2px 0 | Subtle card elevation |
| `shadow` | 0 1px 3px 0 | Standard card elevation |
| `shadow-lg` | 0 10px 15px -3px | Mini-cart drawer, overlays |

## Animation Durations

| Token | CSS | Usage |
|-------|-----|-------|
| `--duration-fast` | 150ms | Button hover, focus states |
| `--duration-medium` | 200–250ms | Card interactions, menu open |
| `--duration-slow` | 300–400ms | Drawer transitions, page fades |

Easing: `ease` for all transitions (deceleration on arrival, acceleration on departure)

## Responsive Breakpoints

| Token | Tailwind | Value | Usage |
|-------|----------|-------|-------|
| `sm` | `sm:` | 640px | Small mobile |
| `md` | `md:` | 768px | Tablet |
| `lg` | `lg:` | 1024px | Laptop |
| `xl` | `xl:` | 1280px | Desktop |

## Component Dimensions

| Component | Height | Padding | Font Size |
|-----------|--------|---------|-----------|
| Button (primary/secondary) | `py-2` to `py-3` | `px-4` to `px-5` | `text-sm` |
| Input | `py-2` | `px-3` | `text-sm` |
| Select | `py-2` | `px-2` | `text-sm` |
| Badge | `py-0.5` | `px-2` | `text-xs` |
| Card image | `aspect-square` or `aspect-[4/5]` | — | — |

## Motion Rules

- Use `transform`/`opacity` only — never animate `width`/`height`/`top`/`left`
- Honor `prefers-reduced-motion` — disable or reduce animations
- Exit animations shorter than enter (~60–70% of enter duration)
- Max 1–2 animated elements per view
- No `transition: all` — list properties explicitly