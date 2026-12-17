# Manual QA Matrix

## Smoke (always)
- Home loads without console errors.
- Header mobile menu open/close, search dialog, cart/wishlist links.
- `/products` and a product detail page render.

## Admin
- Unauthenticated `/admin` redirects to `/admin/login`.
- Admin can create/edit/delete product; duplicate slug shows Persian error.
- Product publish toggle updates visible state.

## Commerce
- Add to cart, update quantity, checkout form validation.
- Order tracking form validates required fields and handles not-found.

## Security/Abuse
- OTP send/verify rate limit returns 429 with retry message.
- Protected server actions reject non-admin sessions.

## Responsive/A11y
- 360x800, 768px, 1280px widths.
- Keyboard tab order and visible focus.
- No clipped Persian text in buttons/badges.
