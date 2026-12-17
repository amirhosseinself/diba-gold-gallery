---
name: project-uiux
description: Preserves Diba Gold Gallery's premium RTL jewelry UI system. Use when building or changing pages/components, styling, layout, typography, imagery, motion, or accessibility in the storefront/admin UI.
---

# Project UI/UX

## Scope
- Apply to `src/app/**`, `src/components/**`, and `src/app/globals.css`.
- Use this skill for visual/layout decisions, not backend/data logic.

## Brand and Visual Direction (code-observed)
- Premium, calm, image-first jewelry storefront with warm ivory surfaces and teal/rose-gold accents.
- Primary shell is RTL (`html lang="fa" dir="rtl"` in `src/app/layout.tsx`) with Persian copy.
- Avoid generic neon/gradient-heavy/AI-looking UI. Reuse existing palette, spacing rhythm, and soft-shadow/elevated-card language.

## Design Tokens (single source: `src/app/globals.css`)
- Colors: `--color-bg-primary #f4f0ea`, `--color-surface #ffffff`, `--color-text-primary #405454`, `--color-text-secondary #5a534a`, `--color-accent #cc9c74`, `--color-accent-secondary #c9dbdb`, `--color-price #a87958`, semantic success/warning/error.
- Fonts: `--font-sans` maps to local Vazir variable font (`src/app/fonts/Vazir-Variable.woff2`) with fallback stack.
- Type utilities: use `type-display/h1/h2/h3/body/body-sm/meta/caption/eyebrow/price/price-price-lg` instead of ad-hoc font-size/leading pairs.
- Radius/shadow patterns seen: `rounded-lg/xl/2xl/full`, subtle borders `border-border/50..80`, soft shadows.

## Layout and Composition Rules
- Mobile-first; enhance with `sm/md/lg/xl` breakpoints.
- Use container pattern already common: `mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`.
- Keep product imagery dominant (see `ProductCard`: 3/4 image, minimal overlay/meta, restrained badges).
- Preserve clear hierarchy: section eyebrow/title -> content -> CTA. Avoid dense multi-column mobile layouts.
- Use existing primitives/patterns before inventing new ones (`SafeImage`, `Header/Footer`, card/button styles).

## Component and Styling Conventions
- Prefer Tailwind utility classes + existing token utilities; do not add arbitrary hex values when a token exists.
- Use semantic/status colors consistently (`error/success/warning`, `text-secondary` for supporting copy).
- Keep interactive targets comfortably tappable (header actions use `h-11 w-11`; buttons generally `h-11+`).
- For images use `next/image` via `SafeImage` where remote/fallback safety matters; provide meaningful `alt` (decorative images use empty alt).
- Preserve RTL spacing with logical properties (`ms/me/ps/pe/start/end`) where possible.

## Motion and Interaction
- Motion is used sparingly (`motion/react`) for reveal/hover/tap feedback (`ProductCard`, header menus).
- Respect `prefers-reduced-motion` (globals already disable animations/transitions; also gate Motion with `useReducedMotion()`).
- Use existing animations (`hero-reveal*`, `fade-up`, `sticky-cta-enter`) before adding new keyframes.

## Accessibility and UX
- Maintain visible focus (`:focus-visible` is globally styled) and do not remove outlines.
- Provide labels/`aria-*` for icon-only buttons (Header/Search/Cart/Wishlist patterns).
- Keep keyboard support for menus/dialogs/drawers (Escape closes, focusable controls).
- Ensure Persian numerals/currency formatting uses `Intl.NumberFormat("fa-IR")` when displaying prices/counts.
- Error/success feedback should be clear and nearby (forms use inline messages; toast provider exists).

## Do / Don't
- Do reuse `type-*` utilities and token colors.
- Do keep admin UI utilitarian but consistent with tokens and RTL.
- Don't introduce a second design system, new font families, or random spacing scales.
- Don't hardcode English UI labels into Persian flows.
- Don't rely on color alone for status (pair with text/icon).

## Validation Checklist
- [ ] Looks correct at 360px width and desktop widths; no horizontal overflow.
- [ ] RTL layout, alignment, and icon direction are correct.
- [ ] Uses token colors/type utilities; no unjustified arbitrary values.
- [ ] Focus states, labels, and keyboard behavior work.
- [ ] Images have proper sizing/alt and no layout shift surprises.
- [ ] Motion respects reduced-motion.

## References
- `references/ui-patterns.md` for concrete component patterns.
- `references/design-sources.md` for source-of-truth files and drift notes.
