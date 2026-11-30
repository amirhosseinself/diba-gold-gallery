# Doris Pages Inventory

**Reference:** https://doris.ir  
**Audited on:** 2026-11-30  
**Status legend:** Verified = directly inspected; Inferred = linked/observed but not deeply audited; Inaccessible = not accessible without auth/data.

## Pages Discovered

| # | Page | URL Pattern | Status | Purpose |
|---|------|-------------|--------|---------|
| 1 | Homepage | / | Verified | Hero, categories, collections, promotions, trending products |
| 2 | Product listing (category) | /products/{slug} | Verified | Filterable/sortable product grid with pagination |
| 3 | Product detail | /product/{id}/{slug} | Verified | Product info, variants, price, specs, shipping, add to cart |
| 4 | Collections listing | /products/collection | Inferred | Themed collection entry |
| 5 | Collection detail | /collections/{id} | Verified | Products in a themed collection |
| 6 | Cart | /cart | Verified | Cart view (empty state observed) |
| 7 | Login | /login?ref= | Verified | Mobile number entry |
| 8 | Store locator | /agencies | Verified (shallow) | Physical branches/stores |
| 9 | About | /about (footer link text "درباره درریس") | Inferred | Brand/company info |
| 10 | Blog | footer link "بلاگ درریس" | Inferred | Content/blog |
| 11 | Contact | footer link "تماس باما" | Inferred | Contact info/form |
| 12 | Shipping methods | footer link "روش‌های ارسال" | Inferred | Shipping policy |
| 13 | Privacy policy | footer link "سیاست‌های حریم خصوصی" | Inferred | Privacy policy |
| 14 | Exchange/return | footer link "شرایط تعویض و استرداد" | Inferred | Return/exchange policy |
| 15 | Complaints | footer link "ثبت شکایات" | Inferred | Complaint registration |
| 16 | Size guide | footer link "راهنمای سایزبندی" | Inferred | Sizing guide |
| 17 | SnappPay credit | footer link "سرویس اعتباری اسنپ‌پی" | Inferred | Installment info |
| 18 | FAQ | footer link "سوالات متداول" | Inferred | Frequently asked questions |
| 19 | Cooperation | footer link "همکاری با درریس" | Inferred | Partnership info |

## Not Observed

- Checkout page (not tested; requires cart + login).
- Customer account / profile / order history / order tracking (requires login; not verified).
- Wishlist page (icon present; behavior not tested).
- Search results page (not separately audited).
- Password/OTP verification page (not observed).

## Notes

- URLs use Persian slugs and numeric IDs.
- Category routes: /products/{categorySlug}.
- Product routes: /product/{numericId}/{slug}.
- Collection routes: /collections/{numericId}.