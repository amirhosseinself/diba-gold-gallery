# Security and Validation

## AuthZ
- Proxy (`src/proxy.ts`) is UX/routing protection only.
- Server actions that mutate admin data must call `requireAdmin()`.
- Account routes require authenticated token.

## Rate Limiting
- Use `checkRateLimit` for public/high-abuse endpoints.
- Key by route + IP + normalized identifier when relevant (OTP uses phone).
- Return 429 with Persian message and retry metadata.

## Input Validation
- Slugs: `^[a-z0-9]+(?:-[a-z0-9]+)*$`.
- Numbers: parse safely, reject NaN/negative where invalid.
- Strings: trim and enforce required fields.
- Files/uploads: validate type/size/server-side (admin upload route).

## Errors
- Known DB conflicts -> clear message (e.g. duplicate slug).
- Unknown errors -> generic Persian error + server log.
- Never return stack traces or secrets.
