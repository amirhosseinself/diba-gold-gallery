# Final Design Blueprint — Diba Gold Gallery (PROPOSED — AWAITING USER APPROVAL)

**Status:** Phase 5.5. Documentation only. No implementation.

## 1. Brand Identity Findings

Verified from Instagram (authenticated session):
- Brand: Diba Gold Gallery; positioning "طلاهای خاص و مدرن".
- Single store: Qazvin, Markaz Kharid Iranian, 3rd floor, plaque 79.
- Contact: 02833352901 / 09357511735.
- 18k gold; categories: rings, necklaces, earrings, bracelets, charms, sets, single-stone.
- Weight-based selling; price via DM (website will show dynamic prices).
- Tone: modern, luxury, Persian, emoji-rich.
- Imagery: jewelry photography with lifestyle props; carousels common.

Hypotheses (unverified): color palette, typography, logo, exact lighting.

## 2. Final Proposed Color System

| Token | HEX | Purpose | Brand Relation |
|-------|-----|---------|----------------|
| bg-primary | #F7F4F0 | Page background | Warm neutral, editorial |
| bg-secondary | #FFFFFF | Cards/surfaces | Clean contrast |
| surface | #FFFFFF | Panels/modals | Clarity |
| text-primary | #1A1A1A | Body/headings | High contrast |
| text-secondary | #5A534A | Muted text | Warm secondary |
| accent-primary | #C9A24D | Gold accent, prices, CTAs | Brand gold |
| accent-secondary | #8A8175 | Secondary accent | Warm neutral |
| border | #E6E0D8 | Borders/dividers | Subtle separation |
| price | #C9A24D | Price display | Emphasis |
| success | #2E7D32 | Success states | Standard |
| warning | #ED6C02 | Warnings | Standard |
| error | #D32F2F | Errors | Standard |
| disabled | #BDBDBD | Disabled | De-emphasis |

Accessibility: text-primary on bg-primary contrast high; accent used for emphasis not body text.

Comparison with previous palette (#F7F4F0, #FFFFFF, #1A1A1A, #C9A24D, #8A8175): retained all; added secondary text, border, semantic colors. Reasoning: warm editorial base aligns with brand; gold accent ties to jewelry.

## 3. Typography

- Persian (primary): Modern sans (TBD) with Persian support; fallback: Vazirmatn, system-ui.
- Latin (secondary): Clean sans; fallback: system-ui.
- Heading scale: 2xl–4xl; Body: base–lg; Caption: sm–xs.
- Price typography: bold, tabular nums, accent color.
- Line heights: headings 1.25, body 1.5, long text 1.75.
- Licensing/performance: choose web-optimized fonts; subset Persian.

## 4. Photography & Image Art Direction

- Product: macro details, consistent lighting, neutral backgrounds, multi-angle carousels.
- Model/campaign: lifestyle, editorial, hands/coffee props per Instagram.
- Homepage hero: editorial crop, large imagery.
- Collection covers: consistent aspect ratio.
- Blog/editorial: magazine-style layouts.
- Ratios: 4:3 product cards, 16:9 hero, 1:1 thumbnails.
- Fallback: inconsistent product images → neutral background, standard crop, placeholder with alt.

## 5. Page-Level Visual Specifications

### Homepage
- Header: top bar (gold price, phone), logo, search, wishlist, cart, account; mega menu.
- Hero: editorial large image, minimal overlay text.
- Categories: tile grid.
- Featured collections: carousel.
- Product merchandising: carousels/grids.
- Editorial content: text + image blocks.
- Trust: contact/support strip.
- Footer: comprehensive links.

### Product Listing
- Breadcrumb, title, count.
- Filter panel/bottom sheet: price range, subcategories.
- Sort dropdown.
- Product grid (responsive).
- Pagination.

### Product Detail
- Gallery (main + thumbnails, zoom).
- Title, gold purity, net gold weight, attributes.
- Live gold price, making charge, final price, validity timestamp.
- Purchase controls (variant, qty, add to cart).
- Availability.
- Shipping info.
- Related products.

### Cart
- Item list, qty adjust, remove.
- Summary with price recalculation and change notices.
- Empty state with trending.

### Checkout
- Steps: contact, address, shipping, payment.
- Order summary, final price confirmation.
- Error/success states.

### Customer Dashboard
- Orders, wishlist, addresses, settings.

### Admin Dashboard
- Overview, products, orders, gold pricing, inventory, content.

## 6. Doris UX Integration

Doris functional patterns preserved; visual identity original:
- Deep category navigation → mega menu with Diba styling.
- Filters/sort → bottom sheets on mobile.
- Product info hierarchy → weight/karat/price prominent.
- Cart behavior → empty-state trending.
- Mobile navigation → accordion/drawer.

## 7. Responsive Design

Breakpoints: 320, 375, 768, 1024, 1440+.
- Header transforms to hamburger/drawer.
- Product grid: 2 cols mobile → 3–4 desktop.
- Gallery swipe on mobile.
- Filter bottom sheets.
- Sticky add-to-cart.
- Typography scaling.

## 8. Motion & Interaction

- Hover: image zoom, card elevation.
- Drawers/modals: slide/fade.
- Gallery: swipe/zoom.
- Loading: skeletons.
- Buttons: press feedback.
- Respect prefers-reduced-motion.

## 9. Design Critic Evaluation

Independent review should assess brand authenticity, originality, consistency, product presentation, Persian RTL, Doris integration, mobile usability, accessibility, performance, generic patterns. Identify weaknesses before approval.

## 10. Pricing Requirements (Final)

- Direct dynamic pricing; online purchase.
- Centralized Gold Pricing Engine.
- Price timestamp/validity.
- Server-side revalidation.
- Cart/checkout price-change handling.

## 11. Remaining Uncertainties

- Final colors/fonts/logo pending visual verification.
- Payment/SMS/auth providers.
- Domain/hosting, tax/shipping/return rules.
- Gold pricing formula, purity options, stone pricing.

## 12. Approval

This blueprint is PROPOSED — AWAITING USER APPROVAL. No implementation until approved.