# DIBA MASTER PLAN — Diba Gold Gallery

**Version:** 1.0 (Draft for approval)  
**Date:** 2026-11-30  
**Status:** Planning only. No implementation.

## 1. Confirmed Business Decisions

- Project: Diba Gold Gallery.
- Business type: Premium gold and jewelry e-commerce.
- Store model: Single physical branch + online sales.
- Language: Persian, RTL.
- Pricing: Dynamic gold-based; centrally managed.
- Payment: Online via banking payment gateway (provider TBD).
- Customer account: Full (profile, addresses, orders, tracking).
- Additional features: Wishlist, Blog.
- Brand source: Instagram diba_gold_gallery.
- Functional/UX reference: https://doris.ir.

## 2. Instagram Research Results

- Accessed via authenticated browser session.
- Profile: 197 posts, 3,364 followers, 12 following; Business service.
- Location: Qazvin, Markaz Kharid Iranian, 3rd floor, plaque 79.
- Contact: 02833352901 / 09357511735.
- Highlights: rings, necklaces, earrings, bracelets, charms, sets, single-stone, gallery, customers, etc.
- Post pattern: product name, "موجود در گالری طلای دیبا✨", weight after stone deduction, price via DM, address, hashtags, 18k.
- Tone: modern, luxury, Persian, emoji-rich.
- Visual details pending designer review of screenshots.

## 3. Proposed Technical Architecture

- Modular Monolith on Next.js App Router + TypeScript + Tailwind v4.
- Server components by default; client only when needed.
- PostgreSQL + Prisma (recommended, pending approval).
- Zod validation, React Hook Form, Zustand, TanStack Query where useful.
- Auth: mobile OTP recommended (pending approval) with Iranian SMS provider.
- Payment: provider-independent adapter; gateway TBD.
- Single store now; store config allows future multi-branch migration.

Modules: Product Catalog, Categories/Collections, Variants, Inventory, Gold Pricing Engine, Cart, Wishlist, Customer Accounts, Address Management, Checkout, Payment, Order Management, Shipping, Blog/CMS, Reviews, Admin Dashboard, SEO, Store Configuration.

## 4. Gold Pricing Engine Specification (FINAL)

- Prices displayed directly; dynamic via Gold Pricing Engine; online purchase enabled (inquiry-only rejected).

See docs/architecture/pricing-engine.md. Key points:
- Decimal arithmetic; no floating point.
- Inputs: gold price, weight, making charge, profit, tax, other costs, rounding.
- Gold price management: manual now, external provider via adapter later.
- PriceQuote with validity; revalidate at checkout/payment.
- Immutable price snapshot per order item.
- Never pay outdated price without validation.

## 5. Database Design

See docs/architecture/database-design.md. Conceptual entities with relationships, constraints, indexes, decimal fields. No Prisma/migrations yet.

## 6. Payment & Authentication Strategy

- Payment: provider-independent adapter; idempotent callbacks; statuses pending/success/failed/refunded; inventory reservation/release; amount validation server-side.
- Auth: options documented (OTP, password, OAuth); OTP recommended for mobile-first; admin auth stronger.

## 7. Full Sitemap

See docs/architecture/sitemap.md. Includes public, account, merchandising, admin routes + URL strategy (Latin slugs recommended).

## 8. SEO Strategy

- Persian/RTL SEO; canonical URLs; metadata.
- Structured data: Product, BreadcrumbList, Organization.
- Sitemap index + robots.txt.
- Image SEO (alt, compression, lazy loading).
- Internal linking, blog architecture, category content.
- Pagination/filtering SEO (noindex/canonicalize filters).
- Core Web Vitals performance.

## 9. Agent Team Structure

- Project Manager (primary): orchestration, docs, roadmap.
- Researcher, UI/UX Designer, Frontend Developer, Backend Developer, E-commerce Specialist, QA Engineer (subagents).

## 10. Updated Development Roadmap

Phase 6 visual preview specifications completed (text-based due to image service limitation). Phase 4/5 documentation completed. Each phase requires owner approval.

## 11. Open Questions

See docs/project-management/open-questions.md. Key: payment/SMS providers, auth method, domain/hosting, tax rules, shipping rules, MVP scope, slug language, multi-branch future, master plan approval. (Price visibility resolved: direct dynamic pricing.)

## 12. Files Created/Updated

See final report.

## Approval

STOP. Awaiting explicit owner approval before implementation.