# Data Model Notes

## Product Pricing
- `pricingMode`: `live` or `manual` (string in schema; validate in code).
- Live mode computes from `netWeight`, `makingPercent`, `profitPercent`, `taxPercent` and market gold price; stores computed value in `manualPrice` (display/fallback field) plus `lastComputedPrice/lastPricedAt`.
- Manual mode uses `manualPrice` input directly.

## Orders
- `Order.status` defaults to `pending`; `paymentStatus` defaults to `unpaid`.
- `OrderItem` stores denormalized product snapshot fields (`productName`, `productSlug`, `unitPrice`) to preserve history.
- `Payment.idempotencyKey` is unique.

## Auth
- User identity is phone-first (`phone` unique). OTP fields live on User.
- NextAuth credentials provider is configured under `src/app/api/auth/[...nextauth]/route.ts`.

## Repositories
- DB-backed repositories exist for blog/categories/collections/content.
- Product repository reads from Prisma (`src/server/products/repository.ts`) and maps to storefront view models.
