"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { JEWELRY_PLACEHOLDER, isMissingImage } from "@/lib/media";

type SafeImageProps = ImageProps & {
  /** Optional override for the fallback artwork. */
  fallbackSrc?: string;
};

/**
 * `next/image` with a graceful, branded fallback for missing or broken files.
 * Keeps layout (width/height/fill) intact so there is no shift on failure.
 */
export function SafeImage({
  src,
  alt,
  fallbackSrc = JEWELRY_PLACEHOLDER,
  onError,
  ...props
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  const empty = typeof src === "string" && isMissingImage(src);
  const resolved = failed || empty ? fallbackSrc : src;

  return (
    <Image
      {...props}
      src={resolved}
      alt={alt}
      onError={(event) => {
        setFailed(true);
        onError?.(event);
      }}
    />
  );
}
