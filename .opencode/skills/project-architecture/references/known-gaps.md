# Known Gaps / Evidence Notes

These are observed from code/docs during skill creation (verify before relying on them):

- Product catalog was previously split between mock and DB paths; storefront product reads now use Prisma (`src/server/products/repository.ts`). If catalog issues appear, verify DB data, `isPublished` flags, and Prisma connectivity before adding fallbacks.
- Docs contain mojibake/encoding artifacts in some files (e.g. `docs/design-system/design-tokens.md`, parts of docs and some schema comments show corrupted Persian text). Prefer source code and `src/app/globals.css` for actual tokens.
- `docs/` is extensive but not fully synchronized with implementation details (e.g. auth/proxy and current route inventory). Use docs for intent, code for truth.
- `README.md` is still the default create-next-app template and does not describe real project workflows.
- Next.js 16 uses `src/proxy.ts` (not `middleware.ts`) in this project; preserve this convention.
- Validation is mixed: some actions do manual validation; `zod` is installed but not consistently used. Prefer adding zod at boundaries when modifying those flows.
- No automated test script in `package.json` (`lint`, `build`, `check:text` exist). QA relies on build/lint/manual verification.
