# Next 16.4 Patterns for This Repo

## Use These Existing Patterns
- Server action mutation + revalidate + redirect:
  - `src/app/admin/products/actions.ts`
- Route handler with rate limit and JSON errors:
  - `src/app/api/products/route.ts`
  - `src/app/api/otp/route.ts`
- Auth guard for server actions:
  - `src/lib/auth.ts` (`requireAdmin`, `getSession`)
- Request-level auth gate:
  - `src/proxy.ts` (matcher for `/account/:path*`, `/admin/:path*`)
- Local font + root metadata:
  - `src/app/layout.tsx`

## Notes
- Read `node_modules/next/dist/docs/` before using unfamiliar Next 16 APIs.
- `cacheComponents: true` is enabled. Be deliberate about dynamic APIs and caching behavior.
- Prefer `revalidatePath` for explicit freshness after admin/content mutations.
- For public endpoints, always consider abuse/rate limits and clear 4xx Persian messages.
