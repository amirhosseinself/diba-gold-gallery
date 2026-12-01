# Recommended Sitemap & URL Strategy — Diba Gold Gallery (Draft)

**Status:** Implemented (see `src/app` for the current route tree).

## URL Strategy

- Base: https://diba-gold-gallery.example/ (domain TBD).
- Prefer Latin (ASCII) slugs for SEO stability and sharing; optionally include Persian display titles in metadata.
- Trade-off: Persian slugs improve local readability but can cause encoding issues and inconsistent analytics; Latin slugs are safer for SEO and tooling.
- Recommendation: Latin slugs + Persian metadata/title.

## Public Routes

- / — Home
- /products — All products (filters via query params: q, category, min, max, available, sort, page)
- /products/{slug} — Product detail
- /categories — Category index
- /categories/{slug} — Category detail (products filtered by category slug)
- /collections — Collections index
- /collections/{slug} — Collection detail
- /search?q= — Search
- /cart — Cart
- /checkout — Checkout
- /login — Login (placeholder until auth provider is selected)
- /register — Register (placeholder until auth provider is selected)
- /about — About
- /contact — Contact
- /stores — Store info
- /blog — Blog index
- /blog/{slug} — Blog post
- /faq — FAQ
- /shipping — Shipping
- /privacy — Privacy
- /returns — Returns
- /size-guide — Size guide
- /cooperation — Cooperation
- /wishlist — Wishlist (client-side until auth)

## Account (Auth)

- /account
- /account/orders
- /account/orders/{id}
- /account/addresses
- /account/profile

## Planned Merchandising (not implemented yet)

- /products/promotion
- /products/best-sellers
- /products/gift
- /products/gift/{range}

## Admin

- /admin — Dashboard
- /admin/products — Product list
- /admin/products/new — New product
- /admin/categories — Categories
- /admin/collections — Collections
- /admin/blog — Blog
- /admin/orders — Orders
- /admin/content — Content
- /admin/settings — Settings
- /admin/login — Admin login

## SEO Notes

- Canonical URL on product detail pages (`alternates.canonical`).
- Structured data (Product, BreadcrumbList, Organization) — planned, not implemented.
- `robots.txt` and dynamic `sitemap.xml` implemented (`src/app/robots.ts`, `src/app/sitemap.ts`).
- Pagination via `page` query param with standard links.
- Filter URLs should be noindex or canonicalized to avoid duplicate content (planned).