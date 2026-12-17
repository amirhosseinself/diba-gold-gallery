---
name: project-seo-and-performance
description: Maintains SEO and performance standards for Diba Gold Gallery. Use when changing metadata, sitemap/robots, content pages, images/fonts, loading behavior, caching/revalidation, or Core Web Vitals-sensitive UI.
---

# Project SEO and Performance

## Scope
- Apply to `src/app/**` metadata, `robots.ts`, `sitemap.ts`, content/product pages, image/font usage, and loading/caching decisions.

## Current Baseline (observed)
- Root metadata in `src/app/layout.tsx` sets `metadataBase`, title template, description, icons, viewport/theme color, and RTL Persian locale.
- `src/app/robots.ts` and `src/app/sitemap.ts` exist (verify routes stay current when adding pages).
- Local Vazir font via `next/font/local` with `display: swap`; no Google font runtime fetch.
- `next/image` / `SafeImage` used for product/media rendering.
- `cacheComponents: true` enabled in `next.config.ts`.

## SEO Rules
- Every indexable page needs accurate Persian `title`/`description`; use `generateMetadata` for dynamic pages (product/blog/category).
- Keep canonical URL behavior aligned with `NEXT_PUBLIC_SITE_URL`/`metadataBase`.
- Use semantic headings (one clear H1 per page) and meaningful link text.
- Do not index private/admin/account routes unintentionally; confirm robots/sitemap rules.
- Structured data: add JSON-LD only when fields are real (product price/availability, breadcrumbs, article). Never fabricate ratings/prices.
- For Persian content, keep slugs stable and human-readable; avoid changing slugs without redirects/updates.

## Performance Rules
- Prefer Server Components and server-side data reads for initial content.
- Use `next/image` sizes correctly; avoid oversized images and layout shifts.
- Keep client JS minimal: only add `"use client"` for real interactivity.
- Reuse existing animations; avoid heavy continuous effects. Respect reduced motion.
- Avoid N+1 query patterns in repositories; select only needed fields.
- Use `revalidatePath`/cache strategy intentionally after mutations.

## Media and Fonts
- Store/serve optimized images; keep alt text meaningful.
- Remote images are allowed by Next config; prefer trusted sources and correct dimensions.
- Keep Vazir local and preloaded as currently configured unless there is a measured reason to change.

## Core Web Vitals Focus
- LCP: hero/product main image prioritized/sized correctly; avoid blocking scripts.
- CLS: always reserve image space, avoid late-loading layout jumps.
- INP: keep handlers light; avoid expensive client renders on input/scroll.

## Validation Checklist
- [ ] Metadata present and accurate for new/changed pages.
- [ ] Sitemap/robots updated for new indexable routes.
- [ ] Images optimized with proper `alt` and `sizes`.
- [ ] No unnecessary client-side rendering or heavy effects added.
- [ ] Build passes; no obvious CWV regressions from layout/media changes.

## References
- `references/seo-checklist.md`
