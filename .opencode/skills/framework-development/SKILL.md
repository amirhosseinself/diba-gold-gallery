---
name: framework-development
description: Applies Next.js 16.4 App Router patterns used by Diba Gold Gallery. Use when working on routes, layouts, metadata, server actions, route handlers, proxy auth, caching/revalidation, or Next/Image/font behavior.
---

# Framework Development (Next.js 16.4)

## Version-Specific Facts (this project)
- Next `16.4.6`, React `19.3.0`, App Router in `src/app`.
- `next.config.ts` enables `cacheComponents: true` and configures `images.remotePatterns` + turbopack CSS rule.
- Request protection uses `src/proxy.ts` (Next 16 file convention present here), not `middleware.ts`.
- Route handlers use `export async function GET/POST(...)` in `route.ts`.
- Server actions use `"use server"` and are used for admin CRUD, checkout, and account mutations.

## Routing and Files
- Follow App Router conventions: `page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`, `route.ts`.
- Keep route segments domain-based (`admin`, `account`, storefront). Metadata routes exist (`sitemap.ts`, `robots.ts`).
- For dynamic routes, use folder params (`[slug]`, `[id]`).

## Server vs Client Components
- Default to Server Components for pages/layouts/data fetching.
- Add `"use client"` only for stateful/interactive UI (forms, menus, drawers, localStorage, motion handlers).
- Do not import server-only modules (`@/lib/prisma`, `fs`, secrets) into client components.
- Pass serializable props from server to client components.

## Data, Mutations, and Caching
- Reads: server components call repositories (`src/server/*`) or domain helpers.
- Mutations: server actions or route handlers; validate input, enforce auth, then persist.
- After mutations, call `revalidatePath(...)` for every affected route (admin list/detail + public pages). Existing pattern in `src/app/admin/products/actions.ts`.
- Use `redirect()` after successful form action when UX expects navigation.
- Avoid client-side fetching for initial page data when server render is sufficient.

## Route Handlers (API)
- Parse and validate request input (`request.json()`, query params).
- Apply rate limiting for public endpoints using `src/lib/rate-limit.ts` (`getClientIp`, `checkRateLimit`, `rateLimitHeaders`).
- Return `NextResponse.json(...)` with explicit status codes; include `Retry-After`/rate headers when limited.
- Keep handlers thin; move reusable logic to `src/lib`/`src/server`.

## Auth and Protection
- `src/proxy.ts` protects `/account/:path*` and `/admin/:path*` by JWT token/role.
- Do not rely on proxy alone for mutations. Admin server actions must call `requireAdmin()` (`src/lib/auth.ts`).
- Use `getSession()` for server-side session reads.

## Rendering/Performance
- Use `next/image` (or project `SafeImage`) with `sizes` for responsive images; prefer local/static assets where possible.
- Use `next/font/local` for Vazir (already configured); do not reintroduce Google font fetches.
- Keep `cacheComponents: true` compatible: avoid accidental request-time APIs in shared layouts/pages unless required.
- Prefer streaming-friendly loading states (`loading.tsx`) for slow routes.

## SEO and Metadata
- Use `metadata`/`generateMetadata` in server files; keep titles/descriptions Persian and accurate.
- Preserve `metadataBase` in `src/app/layout.tsx` and route metadata files.
- Ensure canonical/robots/sitemap behavior stays coherent when adding pages.

## Project-Specific Constraints
- Tailwind v4 is configured through CSS/Turbopack; do not create a legacy Tailwind config unless explicitly needed.
- Product pricing is TOMAN (integer-ish) with Persian formatting in UI.
- Some docs may be stale; follow code and Next 16.4 docs (`node_modules/next/dist/docs/`) when uncertain.

## Validation Checklist
- [ ] Correct file type chosen (`page/layout/route/action`) for the job.
- [ ] Server/client boundary is minimal and safe.
- [ ] Auth/rate-limit applied where required.
- [ ] All affected paths revalidated after mutation.
- [ ] No deprecated Next patterns introduced.
- [ ] `npm run lint` and `npm run build` pass for framework-sensitive changes.

## References
- `references/next16-patterns.md`
