"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { ProductCard } from "@/components/storefront/ProductCard";
import { ArrowLeftIcon, ChevronLeftIcon, ChevronRightIcon } from "@/components/ui/icons";
import type { Product } from "@/features/products/types";

const faNumber = new Intl.NumberFormat("fa-IR");

function getPositionCount(scroller: HTMLDivElement) {
  const cards = scroller.querySelectorAll<HTMLElement>("[data-rail-card]");
  const firstCard = cards[0];
  if (!firstCard) return 1;

  const gap = Number.parseFloat(getComputedStyle(scroller).columnGap) || 16;
  const cardWidth = firstCard.getBoundingClientRect().width;
  if (cardWidth <= 0) return 1;

  const visibleCards = Math.max(
    1,
    Math.min(
      cards.length,
      Math.floor((scroller.clientWidth + gap) / (cardWidth + gap) + 0.02)
    )
  );

  return Math.max(1, cards.length - visibleCards + 1);
}

export function ProductRail({
  eyebrow = "Selected",
  title,
  description,
  href = "/products",
  hrefLabel = "مشاهده همه",
  products,
  badges,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  href?: string;
  hrefLabel?: string;
  products: Product[];
  /** Optional per-product editorial label, keyed by product id. */
  badges?: Record<string, string>;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [dotCount, setDotCount] = useState(1);
  const [activeDot, setActiveDot] = useState(0);
  // While a programmatic scroll is animating, follow the target dot instead of
  // the in-flight scroll position so repeated arrow clicks do not lose steps.
  const targetDotRef = useRef<number | null>(null);
  const targetScrollRef = useRef(0);

  const releaseTarget = useCallback(() => {
    targetDotRef.current = null;
  }, []);

  const measure = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const maxScroll = Math.max(0, scroller.scrollWidth - scroller.clientWidth);
    if (maxScroll < 8) {
      targetDotRef.current = null;
      setDotCount(1);
      setActiveDot(0);
      return;
    }

    const positions = getPositionCount(scroller);
    setDotCount(positions);

    if (targetDotRef.current !== null) {
      setActiveDot(Math.min(positions - 1, targetDotRef.current));
      if (Math.abs(Math.abs(scroller.scrollLeft) - targetScrollRef.current) < 2) {
        targetDotRef.current = null;
      }
      return;
    }

    const progress = Math.min(1, Math.abs(scroller.scrollLeft) / maxScroll);
    setActiveDot(Math.min(positions - 1, Math.round(progress * (positions - 1))));
  }, []);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    measure();
    scroller.addEventListener("scroll", measure, { passive: true });
    scroller.addEventListener("pointerdown", releaseTarget, { passive: true });
    scroller.addEventListener("touchstart", releaseTarget, { passive: true });
    scroller.addEventListener("wheel", releaseTarget, { passive: true });
    const observer = new ResizeObserver(() => {
      releaseTarget();
      measure();
    });
    observer.observe(scroller);

    return () => {
      scroller.removeEventListener("scroll", measure);
      scroller.removeEventListener("pointerdown", releaseTarget);
      scroller.removeEventListener("touchstart", releaseTarget);
      scroller.removeEventListener("wheel", releaseTarget);
      observer.disconnect();
    };
  }, [measure, releaseTarget]);

  const scrollToDot = useCallback(
    (dot: number) => {
      const scroller = scrollerRef.current;
      if (!scroller) return;

      const maxScroll = Math.max(0, scroller.scrollWidth - scroller.clientWidth);
      const positions = getPositionCount(scroller);
      const clamped = Math.min(Math.max(dot, 0), positions - 1);
      const target = positions <= 1 ? 0 : (clamped / (positions - 1)) * maxScroll;
      const rtl = getComputedStyle(scroller).direction === "rtl";

      targetDotRef.current = clamped;
      targetScrollRef.current = target;
      setActiveDot(clamped);
      scroller.scrollTo({
        left: rtl ? -target : target,
        behavior: reduceMotion ? "auto" : "smooth",
      });
    },
    [reduceMotion]
  );

  function stepDot(delta: 1 | -1) {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const positions = getPositionCount(scroller);
    if (positions <= 1) return;

    const current = targetDotRef.current ?? activeDot;
    scrollToDot(Math.min(Math.max(current, 0), positions - 1) + delta);
  }

  if (products.length === 0) return null;

  return (
    <section className="space-y-4 sm:space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-deep-rose-gold">
            {eyebrow}
          </p>
          <h2 className="mt-1 text-lg font-semibold text-text-primary sm:text-2xl">{title}</h2>
          {description ? (
            <p className="mt-2 hidden text-sm leading-7 text-text-secondary sm:block">
              {description}
            </p>
          ) : null}
        </div>

        <Link
          href={href}
          className="inline-flex items-center gap-1.5 py-1 text-xs font-medium text-deep-rose-gold transition-colors duration-200 hover:text-text-primary sm:text-sm"
        >
          {hrefLabel}
          <ArrowLeftIcon className="h-4 w-4" />
        </Link>
      </div>

      <div
        ref={scrollerRef}
        style={{ scrollbarWidth: "none" }}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[11vw] sm:mx-0 sm:px-0"
      >
        {products.map((product) => (
          <div
            key={product.id}
            data-rail-card
            className="w-[78vw] max-w-[300px] shrink-0 snap-center sm:w-[44%] sm:max-w-none sm:snap-start md:w-[31.5%] lg:w-[calc(25%-12px)]"
          >
            <ProductCard product={product} badge={badges?.[product.id]} />
          </div>
        ))}
      </div>

      <div className="flex min-h-8 items-center justify-center gap-2 sm:min-h-9 sm:gap-3">
        <button
          type="button"
          onClick={() => stepDot(-1)}
          disabled={dotCount <= 1 || activeDot === 0}
          aria-label="محصولات قبلی"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-text-primary transition-colors duration-200 hover:border-accent hover:text-deep-rose-gold disabled:cursor-default disabled:opacity-35 disabled:hover:border-border disabled:hover:text-text-primary sm:h-10 sm:w-10"
        >
          <ChevronRightIcon className="h-4 w-4" />
        </button>

        <div
          className="flex flex-wrap items-center justify-center gap-0 sm:gap-0.5"
          role="group"
          aria-label="صفحه‌بندی محصولات"
        >
          {dotCount > 1
            ? Array.from({ length: dotCount }, (_, index) => {
                const active = index === activeDot;

                return (
                  <button
                    key={index}
                    type="button"
                    onClick={() => scrollToDot(index)}
                    aria-label={`رفتن به موقعیت ${faNumber.format(index + 1)}`}
                    aria-current={active ? "true" : undefined}
                    className="inline-flex h-10 w-10 items-center justify-center sm:h-9 sm:w-9"
                  >
                    <span
                      className={`h-1.5 rounded-full transition-all duration-300 sm:h-2 ${
                        active
                          ? "w-4 bg-deep-rose-gold sm:w-6"
                          : "w-1.5 bg-border hover:bg-accent sm:w-2"
                      }`}
                    />
                  </button>
                );
              })
            : null}
        </div>

        <button
          type="button"
          onClick={() => stepDot(1)}
          disabled={dotCount <= 1 || activeDot >= dotCount - 1}
          aria-label="محصولات بعدی"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-text-primary transition-colors duration-200 hover:border-accent hover:text-deep-rose-gold disabled:cursor-default disabled:opacity-35 disabled:hover:border-border disabled:hover:text-text-primary sm:h-10 sm:w-10"
        >
          <ChevronLeftIcon className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
