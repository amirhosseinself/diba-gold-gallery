"use client";

import { useEffect, useRef, useState } from "react";
import { useCart } from "@/components/providers/CartProvider";
import { useWishlist } from "@/components/providers/WishlistProvider";
import { useToast } from "@/components/providers/ToastProvider";
import { CartIcon, HeartIcon } from "@/components/ui/icons";
import type { Product } from "@/features/products/types";

const faNumber = new Intl.NumberFormat("fa-IR");

const MAX_CART_QTY = 10;

export function ProductActions({ product }: { product: Product }) {
  const { addItem, getQuantity } = useCart();
  const { isWishlisted, toggle } = useWishlist();
  const { show } = useToast();
  const wishlisted = isWishlisted(product.id);

  const inlineRef = useRef<HTMLDivElement>(null);
  const [showSticky, setShowSticky] = useState(false);

  // Keep a primary action in view on phones: the bottom bar is visible while
  // the inline CTA is off-screen (including the initial fold) and steps aside
  // as soon as the inline buttons appear, so the two never overlap. It also
  // yields once the footer is reached so it never covers footer links.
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
    show("به سبد خرید اضافه شد");
  }

  function handleWishlist() {
    toggle(product);
    show(wishlisted ? "از علاقه‌مندی‌ها حذف شد" : "به علاقه‌مندی‌ها اضافه شد");
  }

  return (
    <>
      <div ref={inlineRef} className="flex gap-2.5 sm:gap-3">
        <button
          type="button"
          disabled={!product.isAvailable}
          onClick={handleAdd}
          className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-deep-teal px-4 text-sm font-medium text-on-dark transition-colors duration-200 hover:bg-deep-rose-gold disabled:cursor-not-allowed disabled:bg-border disabled:text-text-secondary sm:px-5"
        >
          <CartIcon className="h-4 w-4" />
          {product.isAvailable ? "افزودن به سبد خرید" : "ناموجود"}
        </button>
        <button
          type="button"
          onClick={handleWishlist}
          aria-pressed={wishlisted}
          aria-label={wishlisted ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
          className={`inline-flex h-12 w-12 shrink-0 items-center justify-center gap-2 rounded-xl border text-sm font-medium transition-colors duration-200 sm:w-auto sm:px-4 ${
            wishlisted
              ? "border-deep-rose-gold bg-deep-rose-gold text-on-dark"
              : "border-border text-text-primary hover:border-accent hover:bg-bg-primary"
          }`}
        >
          <HeartIcon filled={wishlisted} className="h-4 w-4" />
          <span className="hidden sm:inline">
            {wishlisted ? "حذف از علاقه‌مندی" : "علاقه‌مندی"}
          </span>
        </button>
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
              className="inline-flex h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-xl bg-deep-teal px-3 text-[13px] font-medium text-on-dark transition-colors duration-200 hover:bg-deep-rose-gold disabled:cursor-not-allowed disabled:bg-border disabled:text-text-secondary min-[400px]:flex-none min-[400px]:px-5 min-[400px]:text-sm"
            >
              <CartIcon className="h-4 w-4 shrink-0" />
              <span className="truncate">
                {product.isAvailable ? "افزودن به سبد" : "ناموجود"}
              </span>
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
