# Progress — Diba Gold Gallery

## Current Phase
Phase 8: Complete Application Skeleton (implemented). Phase 10 (Content & SEO) partially implemented.

## Completed
- All planned storefront routes: home, products + detail, categories + detail, collections + detail, search, wishlist, cart, checkout, blog + detail, about, contact, stores, faq.
- Policy and support pages: shipping, returns, privacy, size guide, cooperation.
- Checkout (pending order creation).
- Account routes with honest "auth not active yet" placeholders (account, profile, addresses, orders list/detail).
- Admin dashboard + CRUD (products, categories) + guard.
- Order list/detail wired to the Prisma `Order`/`OrderItem` schema.
- SEO: metadata per page, dynamic product metadata, `robots.ts`, `sitemap.ts` covering static, product, category, collection and blog routes.
- Footer customer-service links and real gallery contact information.
- Demo content: 14 products (10 new), 3 collections, 3 blog posts, all with real images (Metropolitan Museum Open Access, CC0).
- Product/category routing fixes for Persian category slugs.
- Home page editorial build-out: hero search, curated product rail, collections band, brand story, new arrivals, trust grid, FAQ accordion, Instagram grid and visit CTA.
- Mobile refinement: centered, scrollbar-free product rail with per-position dots, image-first compact product cards, and active route states in the header and mobile menu.
- TypeScript/lint/build pass.

## In Progress
- Phase 10 remaining: final content pass and keyword mapping (see `docs/architecture/sitemap.md`).
- Phases 9 and 11–12: UI audit, visual refinement, QA, deployment.

## Blocked
- Production auth provider not selected (`open-questions.md`).
- Payment gateway and SMS/OTP provider not selected.

## Not Started
- Phases 9–12 (UI audit, visual refinement, QA, deployment).
