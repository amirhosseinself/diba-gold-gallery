"use client";

import { useCallback, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { SafeImage } from "@/components/ui/SafeImage";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/ui/icons";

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

  const gallery =
    images.length > 0
      ? images
      : [{ id: "placeholder", url: "", alt: name }];

  const active = gallery[activeIndex] ?? gallery[0];
  const hasMultiple = gallery.length > 1;

  const goTo = useCallback(
    (index: number) => {
      const next = (index + gallery.length) % gallery.length;
      setActiveIndex(next);
    },
    [gallery.length]
  );

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (!hasMultiple) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(activeIndex - 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(activeIndex + 1);
    }
  };

  return (
    <div className="space-y-3">
      <div
        className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
        role={hasMultiple ? "group" : undefined}
        aria-label={hasMultiple ? `گالری تصاویر ${name}` : undefined}
        tabIndex={hasMultiple ? 0 : -1}
        onKeyDown={handleKeyDown}
      >
        <motion.div
          key={active?.id ?? "empty"}
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="h-full w-full"
        >
          <SafeImage
            src={active?.url}
            alt={active?.alt || name}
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

        {hasMultiple ? (
          <>
            <span className="absolute end-4 top-4 rounded-full bg-surface/90 px-2.5 py-1 text-[11px] font-medium text-text-primary shadow-sm backdrop-blur tabular-nums">
              {faNumber.format(activeIndex + 1)} / {faNumber.format(gallery.length)}
            </span>

            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              aria-label="تصویر بعدی"
              className="absolute start-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-surface/85 text-text-primary shadow-sm backdrop-blur transition-opacity duration-200 hover:border-accent hover:text-deep-rose-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100"
            >
              <ChevronRightIcon className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              aria-label="تصویر قبلی"
              className="absolute end-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-surface/85 text-text-primary shadow-sm backdrop-blur transition-opacity duration-200 hover:border-accent hover:text-deep-rose-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100"
            >
              <ChevronLeftIcon className="h-5 w-5" />
            </button>
          </>
        ) : null}
      </div>

      {hasMultiple ? (
        <ul className="flex gap-3 overflow-x-auto pb-1 sm:grid sm:grid-cols-4 sm:overflow-visible sm:pb-0">
          {gallery.map((image, index) => {
            const isActive = index === activeIndex;
            return (
              <li key={image.id} className="w-20 shrink-0 sm:w-auto">
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`تصویر ${faNumber.format(index + 1)} — ${name}`}
                  aria-pressed={isActive}
                  className={`relative block aspect-square w-full overflow-hidden rounded-xl border transition-colors duration-200 ${
                    isActive
                      ? "border-deep-rose-gold ring-1 ring-deep-rose-gold/30"
                      : "border-border hover:border-accent"
                  }`}
                >
                  <SafeImage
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
