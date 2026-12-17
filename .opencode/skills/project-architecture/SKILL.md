---
name: project-architecture
description: Defines Diba Gold Gallery project structure, boundaries, and implementation patterns. Use when adding routes, modules, server actions, repositories, or deciding where code belongs in this Next.js + Prisma codebase.
---

# Project Architecture

## Scope
- Apply when creating or moving files, adding features, or refactoring module boundaries.
- Source of truth is code in `src/`, `prisma/schema.prisma`, and `package.json`. Docs in `docs/` are planning/reference and may lag implementation.

## Stack and Runtime (verified)
- Next.js `16.4.6` App Router (`src/app`), React `19.3.0`, TypeScript strict (`tsconfig.json`, `@/*` -> `src/*`).
- Tailwind CSS `4.3.3` via `@tailwindcss/turbopack` + `src/app/globals.css` (no `tailwind.config.*`).
- Auth: `next-auth@4.24.15` credentials/OTP in `src/app/api/auth/[...nextauth]/route.ts`; session helper in `src/lib/auth.ts`.
- Data: Prisma `7.10.1` + PostgreSQL adapter (`src/lib/prisma.ts`, `prisma/schema.prisma`, `prisma.config.ts`).
- Validation: `zod@4.6.7` available; use for new input boundaries (API/actions/forms) when touching them.
- State/data fetching: local React state + Context providers (`src/components/providers/*`), TanStack React Query provider exists (`QueryProvider`) and `useProductsQuery` hook exists.

## Directory Map (real)
- `src/app/` - routes/layouts/metadata handlers; route groups by domain (`admin/`, `account/`, storefront pages).
- `src/app/api/**/route.ts` - HTTP route handlers (auth, otp, products, contact, gold-trade, admin upload/export, account profile).
- `src/app/**/actions.ts` / `payment-actions.ts` - server actions for mutations (admin CRUD, checkout, track-order, account address/payment).
- `src/components/ui/` - primitives (`SafeImage`, icons, accordion).
- `src/components/layout/` - site shell (Header/Footer/Search/RouteProgress/CartCount).
- `src/components/storefront/` - storefront UI blocks (ProductCard, Filters, Gallery, Cart drawer).
- `src/components/admin/` - admin UI (ImageUploader, shell pieces).
- `src/components/providers/` - app providers (Auth SessionProvider, Query, Cart, Wishlist, Toast).
- `src/features/` - domain types/selectors/client hooks (`features/products/*`, `features/content/*`).
- `src/server/<domain>/repository.ts` - server-side data access boundary.
- `src/lib/` - cross-cutting infra/domain helpers (prisma, auth, pricing, rate-limit, otp, slug, media, telegram, order-status).
- `src/proxy.ts` - Next 16 request proxy (route protection for `/admin/:path*`, `/account/:path*`).
- `prisma/` - schema, seed, migrations/config.
- `docs/` - architecture/brand/design/research/project-management records.
- `scripts/` - utility scripts (`check-text-encoding.mjs`).

## Boundaries and Responsibilities
- Route handlers (`route.ts`) handle HTTP concerns only: parse request, rate-limit/auth checks, call domain/service/repo, return `NextResponse`.
- Server actions handle form/mutation concerns: `"use server"`, require auth (`requireAdmin()` for admin), validate/normalize input, persist via Prisma/repo, `revalidatePath`, then return state or `redirect`.
- Repositories (`src/server/*`) own data reads/writes composition. Do not duplicate Prisma query shapes across many pages when a repository exists.
- `src/features/*` holds shared domain types and pure/client-side domain logic; avoid importing server-only modules there.
- `src/lib/*` is for reusable infra/helpers, not page-specific UI.

## Known Project Realities (respect these)
- Storefront product reads go through `src/server/products/repository.ts` (Prisma + live pricing mapping). Admin product CRUD also uses Prisma via server actions. Keep one DB-backed source of truth for catalog data.
- `Product` type in `src/features/products/types.ts` is a storefront view model (includes `category` slug, `imageUrl`). Prisma model is richer (`Product` + `ProductImage` + category relation).
- Blog/categories/collections/content/gold-trade have Prisma-backed repositories under `src/server/*`; prefer this pattern for new DB-backed domains.

## Routing and Data Patterns
- Public storefront pages live at top-level routes (`/products`, `/products/[slug]`, `/cart`, `/checkout`, etc.).
- Admin pages are under `/admin/*` and protected by `src/proxy.ts` plus server-action `requireAdmin()`.
- Customer account pages are under `/account/*` and protected by proxy token check.
- `src/app/api/auth/[...nextauth]/route.ts` owns NextAuth options; `src/lib/auth.ts` wraps session access.

## Naming and File Conventions
- Components: PascalCase file names for React components (`ProductCard.tsx`); hooks `useX.ts`; route files follow Next conventions.
- Server actions: colocate with route as `actions.ts` when route-specific; name exports by verb (`createProduct`, `updateProduct`).
- Slugs/IDs: product/category/blog slugs are lowercase hyphenated; validate with `validateSlug()` style checks before DB writes.
- Persian user-facing copy is used across UI/errors; keep copy consistent and RTL-aware.

## Change Rules
- New feature: pick domain folder first (`app` route + `server` repo + `features` type/hook + `components` UI). Reuse existing helpers.
- New DB field: update `prisma/schema.prisma`, migration/seed as needed, repository mapping, admin form/action, storefront type mapping.
- New admin mutation: enforce `requireAdmin()`, validate input, handle Prisma known errors, revalidate affected paths, redirect or return typed action state.
- Do not move files across domains without updating imports and verifying build/lint.

## Validation Checklist
- [ ] File placed in correct domain/boundary (route vs component vs server vs lib).
- [ ] No server-only import leaks into client components.
- [ ] Auth/role guard present for protected mutations/routes.
- [ ] Revalidation covers all affected public/admin paths.
- [ ] Types updated across Prisma -> repository -> feature/UI.
- [ ] `npm run lint` and relevant build/type checks pass.

## References
- Read `references/module-map.md` for the route/module inventory and data-flow notes.
- Read `references/known-gaps.md` before touching product/catalog or auth-sensitive areas.
