# Technical Architecture — Diba Gold Gallery

**Status:** Master plan (pending owner approval).

## Architecture Style

- Modular Monolith within a single Next.js project.
- Clear module boundaries: catalog, categories, variants, inventory, pricing, cart, wishlist, accounts, addresses, checkout, payments, orders, shipping, blog, reviews, admin, SEO, store config.
- Prefer Server Components; Client Components only for interaction.

## Stack (Verified Installed)

- Next.js 16.4.6 (App Router), React 19.3.0, TypeScript 5.
- Tailwind CSS 4.3.3.
- ESLint 9.
- No backend/database/auth yet.

## Recommended Additions (Not Installed — Approval Required)

- shadcn/ui, Motion, Prisma, Zod, React Hook Form, Zustand, TanStack Query, Auth.js (or custom mobile auth).
- PostgreSQL database.
- Iranian SMS/payment providers (TBD).

## Modules

See section 6 of master plan. Each module has its own folder under src/modules or src/lib with clear boundaries.

## Single Store

- One physical store; store config allows future multi-branch migration (branch_id optional with default).

## Security & Data

- No secrets in docs/client.
- Server-side validation (Zod).
- Rate limiting.
- HTTPS in production.

## Performance & SEO

- ISR for product pages, static for content.
- Image optimization.
- Core Web Vitals targets.

## Iran-Specific

- Avoid unnecessary foreign API dependencies.
- Evaluate Iranian SMS/payment providers.
- Object storage choice (local/S3-compatible) — TBD.