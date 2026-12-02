/**
 * Route segments can arrive percent-encoded (this is especially true for
 * Persian slugs such as `انگشتر-...`). Always compare decoded values against
 * catalog data, and never throw on malformed input.
 */
export function decodeSlug(value: string): string {
  if (!value) return "";
  let decoded = value;
  try {
    decoded = decodeURIComponent(value);
  } catch {
    decoded = value;
  }
  return decoded.trim();
}

export function normalizeSlug(value: string): string {
  return decodeSlug(value).toLowerCase();
}

/**
 * Match a route param against a catalog slug, tolerating encoding, casing,
 * surrounding whitespace and an accidental leading slash.
 */
export function matchesSlug(candidate: string | undefined, slug: string): boolean {
  if (!candidate) return false;
  const normalized = normalizeSlug(slug).replace(/^\/+/, "");
  const target = normalizeSlug(candidate);
  return target === normalized || decodeSlug(candidate) === decodeSlug(slug);
}
