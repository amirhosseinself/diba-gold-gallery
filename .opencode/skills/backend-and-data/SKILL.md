---
name: backend-and-data
description: Guides backend and data work for Diba Gold Gallery. Use when changing Prisma schema, repositories, server actions, route handlers, auth, pricing/order logic, validation, or data integrity/security behavior.
---

# Backend and Data

## Scope
- Apply to `prisma/schema.prisma`, `prisma.config.ts`, `src/lib/prisma.ts`, `src/server/**`, `src/app/api/**`, server actions, and auth/data helpers in `src/lib`.
- This project uses PostgreSQL + Prisma Client (`@prisma/client` + `@prisma/adapter-pg`).

## Data Model (key entities)
- Identity: `User` (phone unique, optional email/password, OTP fields, role), `Address`.
- Catalog: `Category` (self-relation), `Product`, `ProductImage`, `ProductVariant`, `Collection`, `CollectionProduct`.
- Commerce: `Order`, `OrderItem`, `Payment` (idempotency key unique), `TradeRequest`, `GoldTradeInventory`.
- Content: `BlogCategory`, `BlogPost`, `ContentPage`.
- Pricing fields on Product: `pricingMode` (`live`/`manual`), weight/making/profit/tax percents, `manualPrice`, `lastComputedPrice`.

## Prisma and DB Rules
- Use the shared client from `src/lib/prisma.ts`; never create ad-hoc Prisma clients per request.
- Keep schema changes intentional: update `prisma/schema.prisma`, then generate/migrate appropriately (`npm run build` runs `prisma generate`; use migration workflow when schema persistence is required).
- Prefer transactions for multi-step writes that must stay consistent (see product image replacement in `updateProduct`).
- Use `select`/`include` deliberately; avoid over-fetching.
- Handle unique/constraint errors (`P2002`) with clear Persian messages.

## API and Server Action Patterns
- Admin mutations: `"use server"`, `await requireAdmin()` first, parse/validate input, persist, `revalidatePath`, return typed state or redirect.
- Public route handlers: validate input, rate-limit (`checkRateLimit/getClientIp/rateLimitHeaders`), return explicit status codes.
- Auth endpoints must not leak secrets/OTP internals beyond intended responses.
- Normalize phone/slug inputs before lookup/write.

## Validation and Integrity
- Validate required fields, numeric bounds, slug format, and enum-like modes before DB writes.
- For pricing: use `calcProductPrice`/`roundToman`; keep manual fallback behavior explicit.
- For orders/payments: preserve status/idempotency semantics; do not invent new status strings without updating `src/lib/order-status.ts` and UI.
- Use Zod for new API/action boundaries when practical (dependency already installed).

## Security
- Never expose `DATABASE_URL`, `NEXTAUTH_SECRET`, OTP codes, or provider secrets.
- Enforce role checks server-side; proxy is not sufficient.
- Limit public endpoints (OTP send/verify, product list) and return `Retry-After` headers.
- Log server errors with context, but no secrets/PII dumps.

## Domain-Specific Notes
- `src/lib/pricing.ts` defines the pricing formula; comments include business meaning (Persian). Keep formula changes coordinated with admin UI and docs.
- `src/server/products/repository.ts` is the DB-backed storefront catalog read path (Prisma). Keep it aligned with admin product writes and pricing fields.
- `src/lib/order-status.ts` normalizes legacy `confirmed` -> `processing`.

## Validation Checklist
- [ ] Auth/role check present for protected mutation.
- [ ] Inputs validated and normalized.
- [ ] DB writes are atomic where needed.
- [ ] Errors mapped to safe Persian messages; P2002 handled when relevant.
- [ ] Affected pages revalidated.
- [ ] No secrets or sensitive values leaked.

## References
- `references/data-model.md`
- `references/security-and-validation.md`
