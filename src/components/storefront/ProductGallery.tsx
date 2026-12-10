"use client";

import { useCallback, useRef, useState } from "react";
import { SafeImage } from "@/components/ui/SafeImage";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/ui/icons";

export type GalleryImage = { id: string; url: string; alt: string };

const faNumber = new Intl.NumberFormat("fa-IR");
const SWIPE_THRESHOLD = 40;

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
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const gallery =
    images.length > 0
      ? images
      : [{ id: "placeholder", url: "", alt: name }];

  const safeIndex = activeIndex < gallery.length ? activeIndex : 0;
  const active = gallery[safeIndex] ?? gallery[0];
  const hasMultiple = gallery.length > 1;
  const showDots = hasMultiple && gallery.length <= 8;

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
      goTo(safeIndex - 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(safeIndex + 1);
    }
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
    touchStartY.current = event.touches[0]?.clientY ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (!hasMultiple || touchStartX.current === null) {
      resetTouch();
      return;
    }
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const endY = event.changedTouches[0]?.clientY ?? touchStartY.current ?? 0;
    const deltaX = endX - touchStartX.current;
    const deltaY = endY - (touchStartY.current ?? endY);

    touchStartX.current = null;
    touchStartY.current = null;

    // Ignore diagonal/vertical gestures so the page can still scroll.
    if (Math.abs(deltaX) < SWIPE_THRESHOLD || Math.abs(deltaX) <= Math.abs(deltaY)) {
      return;
    }
    // Swipe left → next image, swipe right → previous image.
    goTo(deltaX < 0 ? safeIndex + 1 : safeIndex - 1);
  };

  const resetTouch = () => {
    touchStartX.current = null;
    touchStartY.current = null;
  };

  return (
    <div className="space-y-2.5 sm:space-y-3">
      <div
        className="group relative aspect-square max-h-[78vh] touch-pan-y select-none overflow-hidden rounded-2xl border border-border bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 sm:aspect-[4/5] sm:max-h-[640px]"
        role={hasMultiple ? "group" : undefined}
        aria-label={hasMultiple ? `گالری تصاویر ${name}` : undefined}
        tabIndex={hasMultiple ? 0 : -1}
        onKeyDown={handleKeyDown}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={resetTouch}
      >
        {/* Rendered visible on the server as well, so slow mobile devices never
            see an empty gallery while the client bundle hydrates. */}
        <div key={active?.id ?? "empty"} className="h-full w-full">
          <SafeImage
            src={active?.url}
            alt={active?.alt || name}
            width={800}
            height={1000}
            sizes="(min-width: 1024px) 50vw, 100vw"
            priority
            draggable={false}
            className="h-full w-full object-cover"
          />
        </div>

        <span className="absolute start-3 top-3 rounded-full bg-surface/90 px-2.5 py-1 text-[11px] font-medium text-text-primary shadow-sm backdrop-blur sm:start-4 sm:top-4 sm:px-3">
          {purity}
        </span>

        {hasMultiple ? (
          <>
            <span
              aria-hidden="true"
              className="absolute end-3 top-3 rounded-full bg-surface/90 px-2.5 py-1 text-[11px] font-medium text-text-primary shadow-sm backdrop-blur tabular-nums sm:end-4 sm:top-4"
            >
              {faNumber.format(safeIndex + 1)} / {faNumber.format(gallery.length)}
            </span>
            <span className="sr-only" aria-live="polite">
              تصویر {faNumber.format(safeIndex + 1)} از {faNumber.format(gallery.length)}
            </span>

            {/* Pointer arrows stay desktop-only; on touch screens the swipe
                and thumbnail strip are the primary navigation. */}
            <button
              type="button"
              onClick={() => goTo(safeIndex + 1)}
              aria-label="تصویر بعدی"
              className="absolute start-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-surface/85 text-text-primary shadow-sm backdrop-blur transition-opacity duration-200 hover:border-accent hover:text-deep-rose-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 sm:inline-flex sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100"
            >
              <ChevronRightIcon className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => goTo(safeIndex - 1)}
              aria-label="تصویر قبلی"
              className="absolute end-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-surface/85 text-text-primary shadow-sm backdrop-blur transition-opacity duration-200 hover:border-accent hover:text-deep-rose-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 sm:inline-flex sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100"
            >
              <ChevronLeftIcon className="h-5 w-5" />
            </button>
          </>
        ) : null}
      </div>

      {hasMultiple ? (
        <>
          {showDots ? (
            <div className="flex items-center justify-center gap-0.5 sm:hidden">
              {gallery.map((image, index) => {
                const isActive = index === safeIndex;
                return (
                  <button
                    key={image.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`تصویر ${faNumber.format(index + 1)}`}
                    aria-pressed={isActive}
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full"
                  >
                    <span
                      aria-hidden="true"
                      className={`block h-1.5 rounded-full transition-all duration-200 ${
                        isActive
                          ? "w-4 bg-deep-rose-gold"
                          : "w-1.5 bg-border hover:bg-accent"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          ) : null}

          <ul
            aria-label="تصاویر محصول"
            className="-mx-4 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:grid sm:grid-cols-4 sm:gap-3 sm:overflow-visible sm:px-0 sm:pb-0"
          >
            {gallery.map((image, index) => {
              const isActive = index === safeIndex;
              return (
                <li key={image.id} className="w-[72px] shrink-0 snap-start sm:w-auto">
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
                      sizes="(min-width: 640px) 25vw, 72px"
                      draggable={false}
                      className="h-full w-full object-cover"
                    />
                  </button>
                </li>
              );
            })}
          </ul>

          <p className="type-caption text-center text-text-secondary sm:hidden">
            برای دیدن همه تصاویر سوایپ کنید.
          </p>
        </>
      ) : null}
    </div>
  );
}
