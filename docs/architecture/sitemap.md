# Recommended Sitemap & URL Strategy — Diba Gold Gallery (Draft)

**Status:** Draft for owner review.

## URL Strategy

- Base: https://diba-gold-gallery.example/ (domain TBD).
- Prefer Latin (ASCII) slugs for SEO stability and sharing; optionally include Persian display titles in metadata.
- Trade-off: Persian slugs improve local readability but can cause encoding issues and inconsistent analytics; Latin slugs are safer for SEO and tooling.
- Recommendation: Latin slugs + Persian metadata/title.

## Public Routes

- / — Home
- /products — All products
- /products/{categorySlug} — Category
- /products/{categorySlug}/{subcategorySlug} — Subcategory
- /product/{id}/{slug} — Product detail
- /collections — Collections index
- /collections/{id} — Collection detail
- /search?q= — Search
- /cart — Cart
- /checkout — Checkout
- /login — Login
- /register — Register (if separate)
- /about — About
- /contact — Contact
- /stores — Store info
- /blog — Blog index
- /blog/{slug} — Blog post
- /blog/category/{slug} — Blog category
- /faq — FAQ
- /shipping — Shipping
- /privacy — Privacy
- /returns — Returns
- /size-guide — Size guide
- /cooperation — Cooperation
- /wishlist — Wishlist (auth)

## Account (Auth)

- /account
- /account/orders
- /account/orders/{id}
- /account/addresses
- /account/profile

## Merchandising

- /products/promotion
- /products/best-sellers
- /products/gift
- /products/gift/{range}

## Admin

- /admin
- /admin/products
- /admin/orders
- /admin/customers
- /admin/blog
- /admin/settings

## SEO Notes

- Canonical URLs per page.
- Structured data: Product, BreadcrumbList, Organization.
- Sitemap index + robots.txt.
- Pagination with rel next/prev or standard links.
- Filter URLs should be noindex or canonicalized to avoid duplicate content.