# Doris Website Analysis — Reference Audit

**Reference:** https://doris.ir  
**Audited on:** 2026-11-30  
**Auditor:** Researcher agent (via browser inspection)  
**Status:** Accessible. Pages below were directly inspected.  
**Note:** Doris is used as a functional/UX reference only. Its exact layouts, assets, texts, and branding must not be copied.

## 1. Site Identity (Verified)

- Site title: "فروشگاه طلا و جواهر درریس" (Doris Gold & Jewelry Store).
- Live gold price displayed in header: "قیمت طلا" 25,997,000 تومان (observed at audit time; value changes).
- Support phone: 021 26355472.
- WhatsApp support: 098 9051104858.
- Online support hours: 9–17 (Thu 10–14).
- Language: Persian (RTL).
- Currency: Iranian Toman.

## 2. Header & Navigation (Verified)

- Top bar shows live gold price.
- Phone number link.
- Logo.
- Search icon.
- Wishlist icon (counter 0 observed).
- Cart icon with item count.
- Login/account link.
- Mega menu with top-level categories: زنانه (Women), مردانه (Men), کودک (Kids), شمش (Gold bar), کالکشن (Collections).
- Each top-level category expands to subcategories and deeper sub-subcategories.
- Additional top-level links: کم اجرت (Low wage), پروموشن (Promotion), پرفروش‌ترین‌ها (Best sellers), هدیه (Gift) with price-range sublinks.
- Navigation is persistent across pages.

## 3. Product Catalog Structure (Verified)

- Category hierarchy is deep (3 levels), e.g. Women → Necklace → Pendant/Choker/Chain/etc.
- Collections (کالکشن) are themed product groups (Mother, Yalda, Christmas, Valentine, etc.).
- Special merchandising groups: Low wage, Promotion, Best sellers, Gift (by price range).
- Product listing shows product count (e.g., 1755 products on Necklace page).
- Pagination present (117 pages observed on Necklace listing).

## 4. Product Listing Page (Verified)

- Breadcrumb: درریس / زنانه / گردنبند.
- Product count.
- "فیلتر محصولات" (Filter products) panel with:
  - Price range: from/to Toman inputs + quick "cheapest/most expensive".
  - Category filters (checkbox list of subcategories).
  - "اعمال تغییرات" (Apply changes) and "بازنشانی فیلترها" (Reset filters).
- Sort options: "مرتبط‌ترین" (Most relevant), "بیشترین قیمت" (Highest price), "کمترین قیمت" (Lowest price).
- Product cards display: badges (NEW IN, PROMOTION), product name, price (original struck-through + discounted), currency.
- "مشاهده محصول" (View product) link on some cards.
- Trending searches and trending products shown in empty/cart states.

## 5. Product Detail Page (Verified)

- Product title (e.g., "انگشتر آرکو").
- Description paragraph.
- Ring thickness spec (e.g., 6 mm).
- "انتخاب ویژگی" (Select attribute) with variant buttons (e.g., "طلا زرد-سایز۵۶ شعبه مارکیز"), pressed state.
- "راهنمای سایز" (Size guide) link.
- Specs list: Weight (گرم), Wage (اجرت %).
- Price: original (strikethrough) + promotional price + "PROMOTION" badge.
- "افزودن به سبد خرید" (Add to cart) button.
- "امکان پرداخت با اسنپ پی" (SnappPay installment) notice.
- Shipping info tabs: "شرایط ارسال" and "توضیحات تکمیلی".
- Shipping details by region:
  - Tehran: free courier, max 24 business hours.
  - Under 3M Toman (provinces): regular post, 5–7 business days, free.
  - Over 3M Toman (provinces): express post, 3–4 business days, free.

## 6. Cart (Verified)

- Empty cart state: "به نظر می‌رسه سبد خرید شما کمی تنهاست!" (Your cart seems a bit lonely!).
- Search box and trending searches/products shown in empty state.
- Cart count badge in header.

## 7. Authentication (Verified)

- Login page: "به دُرریس خوش آمدید!" (Welcome to Doris!).
- Mobile number input + "ورود" (Login) button.
- Phone-based OTP-style entry (assumed; exact verification flow not fully observed).
- Login accessible via /login?ref=/.

## 8. Store Locator / Agencies (Verified)

- Page: "فروشگاه‌ها" (Stores).
- Header navigation link "فروشگاه‌های درریس".
- Purpose: physical store/branch locator (details not fully captured; content beyond header/nav not audited in depth).

## 9. Footer (Verified)

Links:
- About Doris (درباره درریس)
- Branches (شعب درریس)
- Blog (بلاگ درریس)
- Contact (تماس باما)
- Shipping methods (روش‌های ارسال)
- Privacy policy (سیاست‌های حریم خصوصی)
- Exchange/return policy (شرایط تعویض و استرداد)
- Complaint registration (ثبت شکایات)
- Size guide (راهنمای سایزبندی)
- SnappPay credit service (سرویس اعتباری اسنپ‌پی)
- FAQ (سوالات متداول)
- Cooperation (همکاری با درریس)
- Support phone, WhatsApp, hours.
- Social media icons (platforms not identified).
- Copyright notice.

## 10. Additional Observed Features (Verified)

- Live gold price in header (market-driven).
- Product badges: NEW IN, PROMOTION.
- Discounted pricing display.
- Variant selection with stock/location (branch) info.
- Size guide.
- Installment payment via SnappPay.
- Free shipping tiers.
- Trending searches/products in empty states.
- Pagination.

## 11. Not Observed / Inaccessible During Audit

- Checkout flow: not directly tested (requires cart items + login); existence inferred from cart but not verified.
- Customer account / order history / tracking: not accessible without login; not verified.
- Product image gallery behavior (zoom, thumbnails): not captured in accessibility snapshot; needs visual/screenshot review.
- Search results page behavior: not separately audited.
- Mobile/responsive layouts: not tested on device viewport; requires responsive QA.
- Store locator detail content: page loaded but deep content not captured.
- Blog, About, Contact, FAQ, Policies content: not audited in depth.
- Wishlist functionality: icon present; behavior not tested.

## 12. UX Patterns Worth Adapting (Recommendations)

- Live gold price in header (relevant for gold e-commerce).
- Deep category mega menu with 3 levels.
- Filter panel with price range + subcategory checkboxes + sort.
- Variant selection with branch/availability info.
- Shipping info by region.
- Empty-state trending suggestions.
- Product badges for promotions/new items.
- Installment payment option (SnappPay) — business decision needed.

## 13. Potential Improvements for Diba (Recommendations)

- Verify and adapt checkout/account flows after business requirements are confirmed.
- Ensure product gallery supports zoom and multiple images (to be validated).
- Consider clearer mobile filter UX (bottom sheet) given deep category tree.
- Confirm whether live gold price and installment payments are in scope for Diba.
- Confirm store/branch model (Diba may be single store or multi-branch).

## 14. Doris UX Benchmark — Adopt / Improve / Avoid

| Area | Doris Does | Why Useful | Diba Adopt | Diba Improve | Diba Avoid |
|------|------------|------------|------------|--------------|------------|
| Header/Nav | Live gold price, mega menu, icons | Trust, navigation | Live gold price, mega menu | Visual identity | Copying exact layout |
| Mega Menu | 3-level categories | Deep catalog | 3-level with Diba styling | Mobile accordion | Visual duplication |
| Homepage Merchandising | Collections, promotions, trending | Discovery | Similar sections | Original composition | Copying hero |
| Product Listing | Filters, sort, pagination, count | Usability | Same functionality | Filter UX mobile | Exact card layout |
| Product Cards | Badges, price, name | Clarity | Badges, price | Original card design | Generic 3-col repeat |
| Product Detail | Variants, specs, price, shipping | Transparency | Weight, karat, price breakdown | Visual layout | Copying arrangement |
| Product Gallery | Images (not fully audited) | Presentation | Zoom/thumbnails | Diba styling | Unverified assumptions |
| Cart | Empty state with trending | Reduce dead-ends | Trending suggestions | Original empty state | Copying text |
| Checkout | Not audited (login required) | — | Standard flow | — | Assuming features |
| Account | Not audited | — | Standard | — | — |
| Search | Trending searches | Discovery | Trending suggestions | Original UI | — |
| Mobile Nav | Not tested | — | Mobile-first | Bottom sheets | — |
| Trust Signals | Phone, hours, support | Credibility | Contact/support | Original styling | — |
| Footer | Comprehensive links | Info | Similar info architecture | Visual style | Copying |

**Sources:** Direct browser inspection of https://doris.ir and subpages on 2026-11-30. No content copied.