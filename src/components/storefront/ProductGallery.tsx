"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

export type GalleryImage = { id: string; url: string; alt: string };

const faNumber = new Intl.NumberFormat("fa-IR");

export function ProductGallery({
  images,
  name,
  purity,
}: {
  images: GalleryImage[];
  name: string;
  purity: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const active = images[activeIndex] ?? images[0];

  return (
    <div className="space-y-3">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-surface">
        <motion.div
          key={active?.id ?? "empty"}
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="h-full w-full"
        >
          <Image
            src={active?.url ?? "/placeholder-jewelry.svg"}
            alt={name}
            width={800}
            height={1000}
            sizes="(min-width: 768px) 50vw, 100vw"
            priority
            className="h-full w-full object-cover"
          />
        </motion.div>

        <span className="absolute start-4 top-4 rounded-full bg-surface/90 px-3 py-1 text-xs font-medium text-text-primary shadow-sm backdrop-blur">
          {purity}
        </span>
      </div>

      {images.length > 1 ? (
        <ul className="grid grid-cols-4 gap-3">
          {images.map((image, index) => {
            const isActive = index === activeIndex;
            return (
              <li key={image.id}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`تصویر ${faNumber.format(index + 1)} — ${name}`}
                  aria-pressed={isActive}
                  className={`relative block aspect-square w-full overflow-hidden rounded-xl border transition-colors duration-200 ${
                    isActive
                      ? "border-deep-rose-gold"
                      : "border-border hover:border-accent"
                  }`}
                >
                  <Image
                    src={image.url}
                    alt=""
                    width={160}
                    height={160}
                    sizes="120px"
                    className="h-full w-full object-cover"
                  />
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
