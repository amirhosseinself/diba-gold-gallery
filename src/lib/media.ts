/**
 * Branded fallback used wherever a product/media image may be missing or
 * broken. Data URIs bypass the Next.js image optimizer, so the placeholder
 * always renders even when the source file does not exist.
 */
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000" viewBox="0 0 800 1000">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F6F3EE"/>
      <stop offset="100%" stop-color="#EDE6DA"/>
    </linearGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#D8C08C"/>
      <stop offset="100%" stop-color="#B99A65"/>
    </linearGradient>
  </defs>
  <rect width="800" height="1000" fill="url(#bg)"/>
  <circle cx="400" cy="470" r="150" fill="none" stroke="url(#gold)" stroke-width="10" opacity="0.55"/>
  <path d="M400 320l46 92 92 46-92 46-46 92-46-92-92-46 92-46z" fill="url(#gold)" opacity="0.35"/>
  <text x="400" y="720" text-anchor="middle" font-family="Arial, sans-serif" font-size="34" letter-spacing="10" fill="#8A7350">DIBA</text>
  <text x="400" y="765" text-anchor="middle" font-family="Arial, sans-serif" font-size="20" fill="#A79A86">GOLD GALLERY</text>
</svg>`;

export const JEWELRY_PLACEHOLDER = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;

export const JEWELRY_PLACEHOLDER_SVG = svg;

/** True when a stored image URL is empty or explicitly a placeholder. */
export function isMissingImage(url?: string | null): boolean {
  if (!url) return true;
  const value = url.trim();
  return value === "" || value === "/placeholder-jewelry.svg";
}
