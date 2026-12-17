"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useCart } from "@/components/providers/CartProvider";
import { useWishlist } from "@/components/providers/WishlistProvider";
import { useToast } from "@/components/providers/ToastProvider";
import { CartIcon, CheckIcon, HeartIcon } from "@/components/ui/icons";
import type { Product } from "@/features/products/types";

const faNumber = new Intl.NumberFormat("fa-IR");
const MAX_CART_QTY = 10;

export function ProductActions({ product }: { product: Product }) {
  const { addItem, getQuantity } = useCart();
  const { isWishlisted, toggle } = useWishlist();
  const { show } = useToast();
  const reduceMotion = useReducedMotion();
  const wishlisted = isWishlisted(product.id);
  const inCartQty = getQuantity(product.id);
  const [justAdded, setJustAdded] = useState(false);
  const addTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const inlineRef = useRef<HTMLDivElement>(null);
  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    return () => {
      if (addTimerRef.current) clearTimeout(addTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const inline = inlineRef.current;
    if (!inline || typeof IntersectionObserver === "undefined") return;

    const footer = document.querySelector("footer");
    let inlineVisible = true;
    let footerVisible = false;
    const update = () => setShowSticky(!inlineVisible && !footerVisible);

    const inlineObserver = new IntersectionObserver(
      ([entry]) => {
        inlineVisible = entry.isIntersecting;
        update();
      },
      { rootMargin: "-72px 0px 0px 0px", threshold: 0 }
    );

    const footerObserver = footer
      ? new IntersectionObserver(
          ([entry]) => {
            footerVisible = entry.isIntersecting;
            update();
          },
          { threshold: 0 }
        )
      : null;

    inlineObserver.observe(inline);
    footerObserver?.observe(footer as Element);

    return () => {
      inlineObserver.disconnect();
      footerObserver?.disconnect();
    };
  }, []);

  function handleAdd() {
    const current = getQuantity(product.id);
    if (current >= MAX_CART_QTY) {
      show("حداکثر تعداد این محصول در سبد خرید انتخاب شده است.");
      return;
    }
    addItem(product);
    show(current > 0 ? "تعداد این محصول در سبد خرید افزایش یافت" : "به سبد خرید اضافه شد");
    setJustAdded(true);
    if (addTimerRef.current) clearTimeout(addTimerRef.current);
    addTimerRef.current = setTimeout(() => setJustAdded(false), 1400);
  }

  function handleWishlist() {
    toggle(product);
    show(wishlisted ? "از علاقه‌مندی‌ها حذف شد" : "به علاقه‌مندی‌ها اضافه شد");
  }

  const addLabel = !product.isAvailable
    ? "ناموجود"
    : justAdded
      ? "به سبد اضافه شد"
      : inCartQty > 0
        ? `افزودن دوباره (${faNumber.format(inCartQty)} در سبد)`
        : "افزودن به سبد خرید";

  const stickyLabel = !product.isAvailable
    ? "ناموجود"
    : justAdded
      ? "اضافه شد"
      : inCartQty > 0
        ? `افزودن (${faNumber.format(inCartQty)})`
        : "افزودن به سبد";

  return (
    <>
      <div ref={inlineRef} className="space-y-3">
        <div className="flex gap-2.5 sm:gap-3">
          <motion.button
            type="button"
            disabled={!product.isAvailable}
            onClick={handleAdd}
            whileTap={reduceMotion || !product.isAvailable ? undefined : { scale: 0.985 }}
            className={`inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl px-4 text-sm font-medium transition-all duration-300 sm:px-5 ${
              !product.isAvailable
                ? "cursor-not-allowed bg-border text-text-secondary"
                : justAdded
                  ? "bg-emerald-700 text-white shadow-[0_10px_24px_-16px_rgba(4,120,87,0.9)]"
                  : "bg-deep-teal text-on-dark hover:bg-deep-rose-gold"
            }`}
          >
            <span className="relative inline-flex h-4 w-4 items-center justify-center">
              <CartIcon className={`h-4 w-4 transition-all duration-200 ${justAdded ? "scale-75 opacity-0" : "scale-100 opacity-100"}`} />
              <CheckIcon className={`absolute h-4 w-4 transition-all duration-200 ${justAdded ? "scale-100 opacity-100" : "scale-75 opacity-0"}`} />
            </span>
            <span>{addLabel}</span>
          </motion.button>

          <button
            type="button"
            onClick={handleWishlist}
            aria-pressed={wishlisted}
            aria-label={wishlisted ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
            className={`inline-flex h-12 w-12 shrink-0 items-center justify-center gap-2 rounded-xl border text-sm font-medium transition-colors duration-200 sm:w-auto sm:px-4 ${
              wishlisted
                ? "border-deep-rose-gold bg-deep-rose-gold text-on-dark"
                : "border-border bg-surface text-text-primary hover:border-accent hover:bg-bg-primary"
            }`}
          >
            <HeartIcon filled={wishlisted} className="h-4 w-4" />
            <span className="hidden sm:inline">
              {wishlisted ? "حذف از علاقه‌مندی" : "علاقه‌مندی"}
            </span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-text-secondary" aria-live="polite">
          {inCartQty > 0 ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-bg-primary px-2.5 py-1 text-text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
              <span className="tabular-nums">{faNumber.format(inCartQty)} عدد در سبد خرید شما</span>
            </span>
          ) : (
            <span>پس از افزودن، می‌توانید تعداد را در سبد خرید تغییر دهید.</span>
          )}
        </div>
      </div>

      {showSticky ? (
        <div
          role="region"
          aria-label="خرید سریع"
          className="sticky-cta-enter fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/95 shadow-[0_-10px_30px_-24px_rgba(64,84,84,0.55)] backdrop-blur md:hidden"
        >
          <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 pb-safe pt-2.5 sm:px-6">
            <div className="hidden min-w-0 flex-1 min-[400px]:block">
              <p className="type-caption truncate text-text-secondary">قیمت نهایی</p>
              <p className="flex items-baseline gap-1 text-price">
                <span className="text-base font-bold tabular-nums">
                  {faNumber.format(product.manualPrice)}
                </span>
                <span className="type-caption font-medium text-text-secondary">تومان</span>
              </p>
            </div>

            <button
              type="button"
              onClick={handleWishlist}
              aria-pressed={wishlisted}
              aria-label={wishlisted ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
              className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors duration-200 ${
                wishlisted
                  ? "border-deep-rose-gold bg-deep-rose-gold text-on-dark"
                  : "border-border text-text-primary hover:border-accent hover:bg-bg-primary"
              }`}
            >
              <HeartIcon filled={wishlisted} className="h-4 w-4" />
            </button>

            <button
              type="button"
              disabled={!product.isAvailable}
              onClick={handleAdd}
              className={`inline-flex h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-xl px-3 text-[13px] font-medium transition-all duration-300 min-[400px]:flex-none min-[400px]:px-5 min-[400px]:text-sm ${
                !product.isAvailable
                  ? "cursor-not-allowed bg-border text-text-secondary"
                  : justAdded
                    ? "bg-emerald-700 text-white"
                    : "bg-deep-teal text-on-dark hover:bg-deep-rose-gold"
              }`}
            >
              {justAdded ? <CheckIcon className="h-4 w-4 shrink-0" /> : <CartIcon className="h-4 w-4 shrink-0" />}
              <span className="truncate">{stickyLabel}</span>
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
