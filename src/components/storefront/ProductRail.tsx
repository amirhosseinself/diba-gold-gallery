"use client";

import Link from "next/link";
import { useRef } from "react";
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

  function scrollByCard(direction: 1 | -1) {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const firstCard = scroller.querySelector<HTMLElement>("[data-rail-card]");
    const gap = 16;
    const amount = (firstCard?.offsetWidth ?? 280) + gap;
    const rtl = getComputedStyle(scroller).direction === "rtl";

    scroller.scrollBy({
      left: rtl ? -direction * amount : direction * amount,
      behavior: reduceMotion ? "auto" : "smooth",
    });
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

        <div className="flex items-center gap-2">
          <Link
            href={href}
            className="inline-flex items-center gap-1.5 py-1 text-sm font-medium text-deep-rose-gold transition-colors duration-200 hover:text-text-primary"
          >
            {hrefLabel}
            <ArrowLeftIcon className="h-4 w-4" />
          </Link>
          <div className="hidden items-center gap-1.5 sm:flex" aria-label="پیمایش محصولات">
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="محصولات بعدی"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-text-primary transition-colors duration-200 hover:border-accent hover:text-deep-rose-gold"
            >
              <ChevronLeftIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="محصولات قبلی"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-text-primary transition-colors duration-200 hover:border-accent hover:text-deep-rose-gold"
            >
              <ChevronRightIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0"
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
    </section>
  );
}
