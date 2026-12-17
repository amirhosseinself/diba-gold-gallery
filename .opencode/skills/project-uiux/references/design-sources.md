# Design Sources of Truth

## Primary (code)
- `src/app/globals.css` - actual tokens, type utilities, motion, base styles.
- `src/app/layout.tsx` - font loading, RTL/lang, global shell.
- `src/components/layout/*` - navigation and shell behavior.
- `src/components/storefront/ProductCard.tsx` - canonical product-card visual pattern.
- `src/components/ui/*` - shared UI primitives.

## Secondary (intent/reference)
- `docs/design-system/design-tokens.md`
- `docs/design-system/components.md`
- `docs/brand/visual-identity.md`
- `docs/design-system/responsive-guidelines.md`

## Drift Warning
- Some docs contain mojibake/encoding corruption (Persian text appears garbled) and may not match current code. When docs and code disagree, follow code and propose a doc/skill update via the proposal process.
