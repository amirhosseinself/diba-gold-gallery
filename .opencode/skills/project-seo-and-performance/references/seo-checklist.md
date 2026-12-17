# SEO Checklist

- Root layout metadata uses correct site name/locale/base URL.
- Dynamic pages (`products/[slug]`, blog posts, category/collection pages) provide page-specific metadata.
- `sitemap.ts` includes public indexable routes; excludes admin/account/private endpoints.
- `robots.ts` disallows admin/account as appropriate.
- Canonical URLs resolve to the real deployment domain (`NEXT_PUBLIC_SITE_URL`).
- Pages have meaningful H1 and Persian copy; no placeholder metadata.
- Images have alt text and stable dimensions.
- No broken links or redirect loops after slug changes.
