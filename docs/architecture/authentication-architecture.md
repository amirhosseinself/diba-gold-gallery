# Authentication Architecture — Diba Gold Gallery

**Status:** Options documented; final choice pending owner approval.

## Requirements

- Mobile-first customer authentication.
- Full customer account (profile, addresses, orders, wishlist).
- Secure, Iran-compatible (SMS availability).

## Options

1. **Mobile OTP (passwordless):**
   - User enters mobile number; receives OTP via SMS; verifies.
   - Pros: simple, mobile-first, no passwords.
   - Cons: SMS provider dependency, cost, delivery reliability.

2. **Mobile + Password:**
   - Registration with mobile + password; login with credentials.
   - Pros: no SMS per login.
   - Cons: password management, reset flow via SMS.

3. **OAuth/Social (e.g., Google):**
   - Pros: convenience.
   - Cons: may be unreliable for Iranian users; privacy concerns.

## Recommendation (Pending Approval)

- Primary: Mobile OTP via Iranian SMS provider (provider TBD).
- Fallback: manual verification workflow if SMS unavailable.
- Admin authentication: separate, stronger (password + 2FA recommended).

## Considerations

- Rate limiting on OTP requests.
- OTP expiry and attempt limits.
- Session management (Auth.js or custom JWT) — decision pending.
- Do not assume OTP approved until owner confirms.