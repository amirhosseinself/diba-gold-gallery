# UI Patterns (Observed)

## App Shell
- `src/app/layout.tsx`: RTL html, local Vazir font variable, skip link to `#main-content`, `Providers` + `Header` + `Footer`.
- `src/components/layout/Header.tsx`: sticky blurred header, desktop category menu with hover+click, mobile drawer/menu, search dialog trigger, wishlist/cart/account actions, `aria-*` labels and active-state styling.

## Product Card
- `src/components/storefront/ProductCard.tsx`: image-first 3/4 card, soft overlay, minimal badges, wishlist/cart icon actions, price in Persian digits (`fa-IR`), `SafeImage`, Motion hover/tap with reduced-motion guard.

## Styling Primitives
- Global tokens/utilities in `src/app/globals.css` (`type-*`, `pb-safe`, `hero-reveal`, `fade-up`).
- Use `tabular-nums` for prices/counts.
- Use `line-clamp` for compact titles and `min-w-0`/`truncate` in flex rows.

## Admin UI
- Admin pages use simpler card/table/form layouts but still tokenized colors and RTL labels.
- Keep forms explicit: labels, hints, inline validation errors, disabled/loading states (`ذخیره...`, `در حال ...`).

## Feedback Patterns
- Toasts via `src/components/providers/ToastProvider.tsx` / `useToast()`.
- Inline form errors/success blocks with semantic colors.
- Loading states via route `loading.tsx` and button disabled states.
