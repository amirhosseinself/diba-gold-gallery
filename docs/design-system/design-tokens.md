# Design Tokens — Diba Gold Gallery

**Status:** Phase 9 recovery, second pass. Every value below is implemented in
`src/app/globals.css` or in the named component.

Style direction: **Modern Editorial Luxury**, Persian RTL, Vazirmatn.

## Brand Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `--color-bg-primary` | `#F4F0EA` | Warm Ivory — page background |
| `--color-bg-secondary` | `#FFFFFF` | White — header, cards, panels |
| `--color-surface` | `#FFFFFF` | White — cards, drawers, dropdowns |
| `--color-text-primary` | `#405454` | Deep Teal — headings and body text |
| `--color-text-secondary` | `#5A534A` | Muted warm gray — captions, meta text |
| `--color-on-dark` | `#FFFFFF` | Text on deep-teal / rose-gold surfaces |
| `--color-accent` | `#CC9C74` | Warm Rose Gold — accents, badges, focus hints |
| `--color-accent-secondary` | `#C9DBDB` | Duck Egg Blue — editorial panels |
| `--color-border` | `#D2D0CE` | Soft Ivory Gray — borders and dividers |
| `--color-price` | `#A87958` | Deep Rose Gold — prices and hover emphasis |
| `--color-deep-teal` | `#405454` | Solid CTA background |
| `--color-deep-rose-gold` | `#A87958` | CTA hover, link emphasis |
| `--color-duck-egg` | `#C9DBDB` | Announcement bar, trust section |
| `--color-success` | `#2E7D32` | Success state |
| `--color-warning` | `#ED6C02` | Warning state |
| `--color-error` | `#D32F2F` | Error and destructive text |
| `--color-disabled` | `#BDBDBD` | Disabled fill (not used for text) |

### Solid CTA rule

Solid buttons use `bg-deep-teal` + `text-on-dark` (white). Hover is
`bg-deep-rose-gold`. Disabled buttons use `bg-border` + `text-text-secondary`.
Never pair a dark fill with `text-text-primary`; that produced the invisible
"dark green on dark green" button.

### Cascade rule

Element resets live in `@layer base`. There is **no unlayered
`a { color: inherit }`** anymore, because an unlayered author rule beats every
Tailwind `text-*` utility regardless of specificity. Link color is always set
by a utility class.

## Typography

| Token | Value |
|-------|-------|
| `--font-sans` | `var(--font-vazirmatn), var(--font-inter), system-ui, sans-serif` |
| Persian | Vazirmatn |
| Latin | Inter |

| Role | Classes | Usage |
|------|---------|-------|
| Page title | `text-2xl font-semibold` | Listing, cart, wishlist |
| Hero | `text-3xl sm:text-4xl lg:text-5xl font-semibold` | Homepage |
| Section title | `text-xl sm:text-2xl font-semibold` | Homepage sections |
| Card title | `text-sm font-semibold leading-5 line-clamp-2` | Product cards |
| Meta | `text-[11px] text-text-secondary` | Purity, weight, captions |
| Price | `text-base font-bold text-price tabular-nums` | Product cards |
| Eyebrow | `text-[11px] uppercase tracking-[0.22em] text-deep-rose-gold` | Section labels |

Numbers use `Intl.NumberFormat("fa-IR")` and `tabular-nums`.

## Spacing

| Step | Value | Usage |
|------|-------|-------|
| 1 | 4px | Icon gaps |
| 2 | 8px | Inline gaps |
| 3 | 12px | Card grid gaps (mobile) |
| 4 | 16px | Page padding, card padding |
| 5 | 20px | Card padding (desktop) |
| 6 | 24px | Section gaps |
| 8 | 32px | Page vertical padding |
| 14 | 56px | Homepage section rhythm (`space-y-14`) |
| 20 | 80px | Homepage section rhythm (`lg:space-y-20`) |

## Containers

| Token | Classes | Usage |
|-------|---------|-------|
| Wide | `max-w-7xl px-4 sm:px-6 lg:px-8` | Home, listing, detail, cart, wishlist |
| Focused | `max-w-3xl px-4 sm:px-6` | Checkout, empty states |

## Radii

| Class | Value | Usage |
|-------|-------|-------|
| `rounded-lg` | 8px | Inputs, quantity steppers |
| `rounded-xl` | 12px | Buttons, CTA, small panels |
| `rounded-2xl` | 16px | Cards, sections, footer panels |
| `rounded-full` | 9999px | Icon buttons, badges, logo |

## Component Dimensions

| Component | Size |
|-----------|------|
| Header height | `h-16` (64px) |
| Icon action button | `h-11 w-11` (44px touch target) |
| Wishlist button on card | `h-9 w-9` (36px), centered SVG |
| Primary CTA | `h-10` cards / `h-11` page / `h-12` product detail |
| Input | `h-10`, `rounded-lg` |
| Product card image | `aspect-[4/5]`, `object-cover` |
| Product card padding | `p-4 sm:p-5` |
| Cart drawer | `max-w-md`, anchored left, slides from `-100%` |
| Dropdown panel | `w-[22rem]`, `p-2`, opens under the trigger |

## Navigation

- Desktop: logo → `دسته‌بندی‌ها` dropdown → کالکشن‌ها / درباره ما / تماس → search / wishlist / cart.
- Categories live inside the dropdown, not as top-level buttons.
- The dropdown opens on **mouse hover**, **click/tap**, and **keyboard focus**; it closes on Escape, outside pointer-down, or focus leaving the group. A click after hover pins it open instead of toggling it shut.
- Mobile (`< 768px`): hamburger opens a full-width panel with categories and links; the hamburger icon becomes a close icon.

## Motion

Library: **motion** (`motion/react`). Toast library: **sonner**.

| Interaction | Motion |
|-------------|--------|
| Dropdown enter/exit | opacity + `y: 8`, 180ms `easeOut`, exit faster |
| Mobile menu | opacity + `y: -12`, 220ms |
| Cart drawer | `x: -100%` → `0`, 280ms `cubic-bezier(0.22, 1, 0.36, 1)` |
| Overlay | opacity, 200ms |
| Card hover | `y: -4`, 200ms |
| Wishlist tap | scale `0.9` |
| Cart badge | spring (500 / 28) |
| Toasts | sonner, bottom-center, RTL, 2800ms |

Rules:

- Animate `transform` / `opacity` only.
- Never `transition-all`.
- Every animated component reads `useReducedMotion()` and falls back to no
  transform; `globals.css` also shortens all transitions under
  `prefers-reduced-motion`.
- Exit animations are shorter than entrance animations.

## Feedback & Accessibility

- Toasts: sonner `<Toaster position="bottom-center" dir="rtl" />`; call sites
  keep using `useToast().show(message, type)`.
- Cart count is also exposed through a visually hidden `aria-live="polite"`
  region.
- Icon-only controls have `aria-label` and a 44px target.
- The cart drawer is `role="dialog" aria-modal="true"`, traps initial focus on
  the close button, closes on Escape, locks body scroll, and restores focus.
- Skip link: `پرش به محتوای اصلی` → `#main-content`.
- Focus ring: 2px `--color-accent` with 2px offset, applied through
  `:focus-visible` and never removed by `outline-none`.
