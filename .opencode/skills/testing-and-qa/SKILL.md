---
name: testing-and-qa
description: Defines validation and QA practices for Diba Gold Gallery. Use when verifying changes, adding tests, reproducing bugs, checking responsive/accessibility behavior, or preparing a change for merge.
---

# Testing and QA

## Current Reality (verified)
- No `test` script in `package.json`.
- Available checks: `npm run lint`, `npm run check:text`, `npm run build` (runs text check + `prisma generate` + `next build`).
- ESLint uses `eslint-config-next` core-web-vitals + TypeScript.
- `check:text` scans text files for mojibake/control-char corruption (important in this Persian repo).

## Minimum Validation by Change Type
- UI-only change: `npm run lint`; manual responsive check (360px, tablet, desktop) and keyboard/focus pass.
- Server action/API/data change: `npm run lint` + `npm run build`; manual flow test for success/error paths.
- Schema/Prisma change: `npm run build` (generates client) and verify affected queries/actions.
- Copy/content/text encoding fixes: `npm run check:text`.

## Manual QA Priorities
- Auth guards: `/admin/*` and `/account/*` redirect/role behavior.
- Admin product CRUD: create/edit/delete/publish, slug uniqueness, image handling, revalidation.
- Storefront catalog: product list/detail, category filters, unavailable states.
- Cart/checkout/track-order happy path and validation errors. Payment flow currently uses the in-repo mock payment page (`/payment/mock/[paymentId]`) as a test gateway; verify status transitions and order updates.
- OTP/login flows: rate limit and Persian error messages.
- RTL layout: no horizontal overflow, correct icon direction, readable Persian text.

## Accessibility Checks
- Keyboard-only navigation for header/menu/dialog/forms.
- Visible focus on links/buttons/inputs.
- Labels/aria for icon-only controls.
- Semantic headings and form labels.
- Color contrast not relied on alone for status.

## Bug Reporting / Regression Notes
- Record reproduction steps, expected vs actual, affected route, role (guest/user/admin), and viewport.
- For data bugs, include entity IDs/slugs and confirm DB record state (published/active/availability).
- Prefer fixing root cause; add guard/validation to prevent recurrence.

## When Adding Automated Tests (future)
- Prefer colocated or `tests/` by domain; add a `test` script only when infrastructure exists.
- Start with pure logic: pricing (`src/lib/pricing.ts`), order status normalization, slug/validation helpers.
- Add integration tests for server actions/API routes before broad E2E.

## Validation Checklist
- [ ] Lint passes.
- [ ] Text encoding check passes for content/code changes.
- [ ] Build passes for type/routing/schema changes.
- [ ] Manual happy path and at least one failure path tested.
- [ ] Mobile + desktop + RTL checked for UI changes.
- [ ] No regression in auth/rate-limit/revalidation behavior.

## References
- `references/manual-qa-matrix.md`
