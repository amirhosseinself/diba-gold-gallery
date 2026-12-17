---
name: code-quality
description: Enforces code quality standards for Diba Gold Gallery. Use when implementing or refactoring TypeScript/React/Next.js code, fixing bugs, improving validation, error handling, naming, and maintainability.
---

# Code Quality

## Core Standards
- Keep TypeScript strict-safe (`tsconfig.json` has `strict: true`); avoid `any` and unsafe casts unless isolated and justified.
- Match existing style: functional React components, small helpers, explicit types for props/state/action results.
- Prefer simple, local solutions over abstractions used once.
- Preserve behavior unless the task explicitly changes it.

## Naming and Structure
- Files: PascalCase components, `useX` hooks, `route.ts` handlers, `actions.ts` server actions.
- Functions: verb-first (`createProduct`, `parseProduct`, `normalizeOrderStatus`).
- Types: descriptive domain names (`ProductActionState`, `RateLimitResult`).
- Keep modules focused; extract helpers when logic is reused or a function becomes hard to scan.

## Validation and Error Handling
- Validate all external input (formData, JSON body, query params) before DB/external calls.
- Return actionable Persian error messages for user-facing flows; log technical details server-side.
- Use typed action state for form actions (`{ error?: string }` pattern).
- Handle Prisma known errors where relevant (e.g., duplicate slug `P2002` in product actions).
- Do not swallow errors silently; either return a safe fallback or surface a controlled error.

## Types and Data Mapping
- Keep Prisma schema, server mapping, and UI types in sync.
- Avoid leaking DB-only shapes into client UI when a view model exists (`src/features/products/types.ts`).
- Use narrow unions/literals for statuses/modes (`"live" | "manual"`, order status unions).

## React/Next Quality
- Client components only when needed; keep server components default.
- Avoid unnecessary `useEffect`/state; derive values when possible.
- Clean up timers/listeners in effects (see `Header` timeout/listener cleanup).
- Keep accessibility in JSX (labels, keyboard handlers, semantic elements).

## Security and Reliability Basics
- Never expose secrets/env values to client or logs.
- Use `requireAdmin()` for admin mutations and role checks for protected APIs.
- Use rate limiting for public abuse-prone endpoints.
- Revalidate affected paths after mutations.

## Dependencies and Tooling
- Do not add dependencies unless necessary; prefer existing stack.
- If a dependency is required, pick latest stable compatible version and document why.
- Use project scripts: `npm run lint`, `npm run check:text`, `npm run build` (build also runs Prisma generate/check:text).

## When Editing
- Read surrounding code first; follow local conventions.
- Do not mass-reformat unrelated files.
- Keep comments rare and useful (business rules/invariants), not narration.

## Validation Checklist
- [ ] Types are explicit where needed; no new `any`.
- [ ] Input validated; errors handled with safe user-facing messages.
- [ ] No secret leakage or unsafe logging.
- [ ] Server/client boundaries respected.
- [ ] Affected paths revalidated; stale UI avoided.
- [ ] Lint/check/build pass for the touched scope.

## References
- `references/review-checklist.md`
