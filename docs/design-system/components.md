# Component Specifications — Diba Gold Gallery

**Status:** Initial inventory based on Doris reference patterns. Detailed specs in Phase 5.

## Layout

- Header (top bar with gold price, phone, logo, search, wishlist, cart, account); active route states on desktop links, mobile menu entries and wishlist/cart icons.
- Mega menu (categories, collections, merchandising).
- Footer (links, support info, social, copyright).
- Container / grid system.

## Product

- Product card (image, badges, name, price); mobile-first dense layout with 12px title, 14px price, 10px padding and a circular quick-add, expanding to the roomier desktop treatment at `sm`.
- Product gallery (to be validated: zoom, thumbnails).
- Variant selector (size, color, branch).
- Specs list (weight, wage).
- Size guide modal/link.
- Shipping info block.
- Add to cart button.

## Catalog

- Filter panel (price range, subcategory checkboxes).
- Sort selector.
- Pagination.
- Breadcrumbs.
- Empty state with trending suggestions.

## Cart & Checkout

- Cart item row.
- Cart summary.
- Empty cart state.
- Checkout steps (address, shipping, payment, confirmation).

## Account

- Login form (mobile number).
- OTP verification (TBD).
- Order list/detail.

## Shared UI

- Button, Input, Select, Checkbox, Radio.
- Modal/Drawer (mobile filter).
- Toast/notification.
- Badge.
- Skeleton loaders.
- Image with fallback.
- Product rail (`ProductRail`): horizontal snap-scroll cards with RTL-aware prev/next controls, hidden native scrollbar, and dots calculated per scroll position (items minus visible cards plus one); touch swipe on mobile.
- FAQ accordion (`FaqAccordion`): accessible single-open accordion with animated height and `aria-expanded`/`aria-controls`; shared data in `features/content/faq.ts`.

## Accessibility Requirements

- Keyboard operable.
- Focus visible.
- Sufficient contrast.
- Screen-reader labels for icon buttons.