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
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  href?: string;
  hrefLabel?: string;
  products: Product[];
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [dotCount, setDotCount] = useState(1);
  const [activeDot, setActiveDot] = useState(0);

  const measure = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const maxScroll = Math.max(0, scroller.scrollWidth - scroller.clientWidth);
    if (maxScroll < 8) {
      setDotCount(1);
      setActiveDot(0);
      return;
    }

    const positions = getPositionCount(scroller);
    const progress = Math.min(1, Math.abs(scroller.scrollLeft) / maxScroll);

    setDotCount(positions);
    setActiveDot(Math.min(positions - 1, Math.round(progress * (positions - 1))));
  }, []);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    measure();
    scroller.addEventListener("scroll", measure, { passive: true });
    const observer = new ResizeObserver(measure);
    observer.observe(scroller);

    return () => {
      scroller.removeEventListener("scroll", measure);
      observer.disconnect();
    };
  }, [measure]);

  const scrollToDot = useCallback(
    (dot: number) => {
      const scroller = scrollerRef.current;
      if (!scroller) return;

      const maxScroll = Math.max(0, scroller.scrollWidth - scroller.clientWidth);
      const positions = getPositionCount(scroller);
      const clamped = Math.min(Math.max(dot, 0), positions - 1);
      const target = positions <= 1 ? 0 : (clamped / (positions - 1)) * maxScroll;
      const rtl = getComputedStyle(scroller).direction === "rtl";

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

    const maxScroll = Math.max(0, scroller.scrollWidth - scroller.clientWidth);
    const positions = getPositionCount(scroller);
    const current =
      maxScroll < 8
        ? 0
        : Math.round((Math.abs(scroller.scrollLeft) / maxScroll) * (positions - 1));

    scrollToDot(current + delta);
  }

  if (products.length === 0) return null;

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-deep-rose-gold">
            {eyebrow}
          </p>
          <h2 className="mt-1 text-xl font-semibold text-text-primary sm:text-2xl">{title}</h2>
          {description ? (
            <p className="mt-2 text-sm leading-7 text-text-secondary">{description}</p>
          ) : null}
        </div>

        <Link
          href={href}
          className="inline-flex items-center gap-1.5 py-1 text-sm font-medium text-deep-rose-gold transition-colors duration-200 hover:text-text-primary"
        >
          {hrefLabel}
          <ArrowLeftIcon className="h-4 w-4" />
        </Link>
      </div>

      <div
        ref={scrollerRef}
        style={{ scrollbarWidth: "none" }}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 sm:mx-0 sm:px-0"
      >
        {products.map((product) => (
          <div
            key={product.id}
            data-rail-card
            className="w-[70%] max-w-[280px] shrink-0 snap-start sm:w-[44%] md:w-[31.5%] lg:w-[calc(25%-12px)]"
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      <div className="flex min-h-9 items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => stepDot(-1)}
          disabled={dotCount <= 1 || activeDot === 0}
          aria-label="محصولات قبلی"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-text-primary transition-colors duration-200 hover:border-accent hover:text-deep-rose-gold disabled:cursor-default disabled:opacity-35 disabled:hover:border-border disabled:hover:text-text-primary"
        >
          <ChevronRightIcon className="h-4 w-4" />
        </button>

        <div
          className="flex flex-wrap items-center justify-center gap-0.5"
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
                    className="inline-flex h-6 w-6 items-center justify-center"
                  >
                    <span
                      className={`h-2 rounded-full transition-all duration-300 ${
                        active ? "w-6 bg-deep-rose-gold" : "w-2 bg-border hover:bg-accent"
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
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-text-primary transition-colors duration-200 hover:border-accent hover:text-deep-rose-gold disabled:cursor-default disabled:opacity-35 disabled:hover:border-border disabled:hover:text-text-primary"
        >
          <ChevronLeftIcon className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
