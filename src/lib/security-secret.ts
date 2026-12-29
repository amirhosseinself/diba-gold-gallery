/**
 * Shared server-side secret for signing/hashing auth artifacts (OTP hashes,
 * password-reset tokens). Uses dedicated env vars when provided, otherwise
 * falls back to the NextAuth secret. Fails closed in production if missing.
 */
export function getServerAuthSecret(): string {
  const secret =
    process.env.AUTH_TOKEN_SECRET ||
    process.env.NEXTAUTH_SECRET ||
    process.env.AUTH_SECRET;

  if (secret && secret.length > 0) return secret;

  if (process.env.NODE_ENV === "production") {
    throw new Error("AUTH_TOKEN_SECRET or NEXTAUTH_SECRET must be configured.");
  }

  return "diba-development-only-secret";
}
