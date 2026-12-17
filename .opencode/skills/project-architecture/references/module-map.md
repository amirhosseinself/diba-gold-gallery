# Module Map (Diba Gold Gallery)

## App Routes (actual)
- Storefront: `/`, `/products`, `/products/[slug]`, `/categories*`, `/collections*`, `/cart`, `/checkout`, `/payment/mock/[paymentId]`, `/track-order`, `/search`, `/blog*`, `/gold-trade`, `/contact`, `/about`, `/faq`, content pages.
- Account (auth-gated): `/account`, `/account/orders`, `/account/orders/[id]`, `/account/profile`, `/account/addresses`.
- Admin (role-gated): `/admin`, `/admin/login`, `/admin/products*`, `/admin/categories`, `/admin/collections`, `/admin/orders*`, `/admin/blog*`, `/admin/content`, `/admin/gold-trade`, `/admin/settings`.

## Data Flow Patterns
- Public product list/detail pages -> `src/server/products/repository.ts` (Prisma) -> `src/features/products/types.ts` (view model) -> UI.
- Admin product mutations -> `src/app/admin/products/actions.ts` -> Prisma + pricing helpers (`src/lib/pricing.ts`, `src/lib/market-prices.ts`) -> revalidate storefront/admin paths.
- Auth gate: `src/proxy.ts` checks JWT token (`next-auth/jwt`) for `/admin/*` and `/account/*`; admin actions also call `requireAdmin()`.
- Rate-limited public APIs: `src/app/api/products/route.ts`, `src/app/api/otp/route.ts` (and other API routes) use `src/lib/rate-limit.ts`.

## Domain Ownership
- Catalog/admin catalog: `src/app/admin/products/*`, `src/app/admin/categories/*`, `src/server/products/*`, `src/server/categories/*`, `src/features/products/*`.
- Orders/checkout: `src/app/checkout/*`, `src/app/admin/orders/*`, `src/app/account/orders/*`, `src/lib/order-status.ts`.
- Gold trade: `src/app/gold-trade/*`, `src/app/api/gold-trade/*`, `src/server/*` + `src/lib/gold-trade*.ts`.
- Content/blog: `src/app/blog/*`, `src/app/admin/blog/*`, `src/server/blog/*`, `src/server/content/*`.

## Integration Points
- `src/lib/prisma.ts` is the single Prisma client.
- `src/lib/auth.ts` is the server-side session/role guard helper.
- `src/components/providers/Providers.tsx` composes Session/Query/Cart/Wishlist/Toast providers for the app shell.
