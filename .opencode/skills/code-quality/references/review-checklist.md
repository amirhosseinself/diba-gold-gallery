# Review Checklist

## Correctness
- Does the code handle empty/invalid/missing input?
- Are edge cases covered (nulls, duplicate slugs, missing records, rate limits)?
- Are numeric calculations safe (`Number.isFinite`, bounds) before persistence?

## Security
- Is auth enforced server-side for protected mutations?
- Are secrets/env vars kept server-only?
- Are public endpoints rate-limited where appropriate?

## UX/Behavior
- Are user-facing errors in Persian and understandable?
- Are success/loading/disabled states handled?
- Are cache revalidations complete?

## Maintainability
- Is the change in the right module?
- Is naming consistent with nearby code?
- Did we avoid duplicate logic that already exists in `src/lib`/`src/server`?

## Evidence Before Done
- `npm run lint`
- `npm run check:text` (or `npm run build` which includes it)
- `npm run build` for route/schema/typing changes when feasible
