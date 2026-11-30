# Doris UX Analysis

**Reference:** https://doris.ir  
**Audited on:** 2026-11-30

## Overall UX Patterns (Verified)

- RTL Persian interface.
- Persistent mega menu with 3-level category drill-down.
- Live gold price always visible in header (trust/urgency).
- Product cards with clear pricing and badges.
- Filter panel (price range + subcategory checkboxes) and sort options.
- Variant selection with pressed-state buttons and branch info.
- Specs presented as definition list (weight, wage).
- Shipping info organized by region with delivery time and cost.
- Empty states with trending searches/products (reduces dead-ends).
- Pagination for large catalogs.

## Strengths (Observed)

- Deep categorization supports large catalog.
- Price transparency (original vs promotional).
- Clear shipping expectations.
- Size guide accessible from product page.
- Installment payment highlighted.

## Risks / Considerations for Diba

- Deep 3-level menu may be heavy on mobile; consider simplified mobile nav.
- Filter panel contains many checkboxes; mobile should use bottom sheet/drawer.
- Live gold price must be sourced reliably if adopted.
- Variant+branch coupling increases complexity; confirm business need.
- Page count (117 pages for a category) suggests pagination; consider infinite scroll or better filtering for UX.

## Mobile Behavior (Not Verified)

- Responsive layouts not tested in this audit. Requires dedicated responsive QA phase.

## Visual Design Notes (Limited)

- Accessibility tree only; visual styling (colors, typography, spacing) not fully evaluated. Screenshot-based review recommended in Phase 5.
- Do not copy visual identity; Diba brand must come from Instagram/owner assets.