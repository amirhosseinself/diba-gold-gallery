"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { ProductCard } from "@/components/storefront/ProductCard";
import { ArrowLeftIcon, ChevronLeftIcon, ChevronRightIcon } from "@/components/ui/icons";
import type { Product } from "@/features/products/types";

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
  const [pageCount, setPageCount] = useState(1);
  const [activePage, setActivePage] = useState(0);

  const measure = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const maxScroll = Math.max(0, scroller.scrollWidth - scroller.clientWidth);
    if (maxScroll < 8) {
      setPageCount(1);
      setActivePage(0);
      return;
    }

    const pages = Math.max(2, Math.round(scroller.scrollWidth / scroller.clientWidth));
    const progress = Math.min(1, Math.abs(scroller.scrollLeft) / maxScroll);

    setPageCount(pages);
    setActivePage(Math.min(pages - 1, Math.round(progress * (pages - 1))));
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

  const scrollToPage = useCallback(
    (page: number) => {
      const scroller = scrollerRef.current;
      if (!scroller) return;

      const maxScroll = Math.max(0, scroller.scrollWidth - scroller.clientWidth);
      const pages = Math.max(2, Math.round(scroller.scrollWidth / scroller.clientWidth));
      const clamped = Math.min(Math.max(page, 0), pages - 1);
      const target = (clamped / (pages - 1)) * maxScroll;
      const rtl = getComputedStyle(scroller).direction === "rtl";

      scroller.scrollTo({
        left: rtl ? -target : target,
        behavior: reduceMotion ? "auto" : "smooth",
      });
    },
    [reduceMotion]
  );

  function stepPage(delta: 1 | -1) {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const maxScroll = Math.max(0, scroller.scrollWidth - scroller.clientWidth);
    const pages = Math.max(1, pageCount);
    const current =
      maxScroll < 8
        ? 0
        : Math.round((Math.abs(scroller.scrollLeft) / maxScroll) * (pages - 1));

    scrollToPage(current + delta);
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
          onClick={() => stepPage(-1)}
          disabled={pageCount <= 1 || activePage === 0}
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
          {pageCount > 1
            ? Array.from({ length: pageCount }, (_, index) => {
                const active = index === activePage;

                return (
                  <button
                    key={index}
                    type="button"
                    onClick={() => scrollToPage(index)}
                    aria-label={`رفتن به صفحه ${index + 1}`}
                    aria-current={active ? "true" : undefined}
                    className="inline-flex h-7 w-7 items-center justify-center"
                  >
                    <span
                      className={`h-2 rounded-full transition-all duration-300 ${
                        active
                          ? "w-6 bg-deep-rose-gold"
                          : "w-2 bg-border hover:bg-accent"
                      }`}
                    />
                  </button>
                );
              })
            : null}
        </div>

        <button
          type="button"
          onClick={() => stepPage(1)}
          disabled={pageCount <= 1 || activePage >= pageCount - 1}
          aria-label="محصولات بعدی"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-text-primary transition-colors duration-200 hover:border-accent hover:text-deep-rose-gold disabled:cursor-default disabled:opacity-35 disabled:hover:border-border disabled:hover:text-text-primary"
        >
          <ChevronLeftIcon className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
