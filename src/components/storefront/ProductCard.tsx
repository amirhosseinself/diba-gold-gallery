"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { useCart } from "@/components/providers/CartProvider";
import { useWishlist } from "@/components/providers/WishlistProvider";
import { useToast } from "@/components/providers/ToastProvider";
import { SafeImage } from "@/components/ui/SafeImage";
import { CartIcon, CheckIcon, HeartIcon } from "@/components/ui/icons";
import type { Product } from "@/features/products/types";

const faNumber = new Intl.NumberFormat("fa-IR");
function formatPrice(value: number) {
  return faNumber.format(value);
}

type ProductCardProps = {
  product: Product;
  /** Toggle the add-to-cart CTA (default: shown). */
  showAddToCart?: boolean;
  /** Optional editorial label shown on the image (e.g. "جدید" or "انتخاب گالری"). */
  badge?: string;
  /** Kept for API compatibility; text meta is intentionally minimal in image-first cards. */
  showMeta?: boolean;
};

export function ProductCard({
  product,
  showAddToCart = true,
  badge,
}: ProductCardProps) {
  const { addItem, getQuantity } = useCart();
  const { isWishlisted, toggle } = useWishlist();
  const { show } = useToast();
  const reduceMotion = useReducedMotion();
  const [justAdded, setJustAdded] = useState(false);
  const addTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const wishlisted = isWishlisted(product.id);
  const inCartQty = getQuantity(product.id);
  const href = `/products/${product.slug}`;
  const addLabel = !product.isAvailable ? "ناموجود" : justAdded ? "به سبد اضافه شد" : inCartQty > 0 ? "افزوده شد" : "افزودن به سبد";

  useEffect(() => {
    return () => {
      if (addTimerRef.current) clearTimeout(addTimerRef.current);
    };
  }, []);

  function handleAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (!product.isAvailable) return;
    const current = getQuantity(product.id);
    if (current >= 10) {
      show("حداکثر تعداد این محصول در سبد خرید انتخاب شده است.");
      return;
    }
    addItem(product);
    show(current > 0 ? "تعداد در سبد خرید افزایش یافت" : "به سبد خرید اضافه شد");
    setJustAdded(true);
    if (addTimerRef.current) clearTimeout(addTimerRef.current);
    addTimerRef.current = setTimeout(() => setJustAdded(false), 1200);
  }

  function handleWishlist(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    toggle(product);
    show(wishlisted ? "از علاقه‌مندی‌ها حذف شد" : "به علاقه‌مندی‌ها اضافه شد");
  }

  return (
    <motion.article
      whileHover={reduceMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/50 bg-surface shadow-sm transition-shadow duration-300 hover:shadow-[0_24px_60px_-30px_rgba(35,35,35,0.45)]"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-[#f3eee8]">
        <SafeImage
          src={product.imageUrl}
          alt={product.name}
          width={900}
          height={1200}
          sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 85vw"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
          loading="lazy"
        />

        {/* Soft visual overlay; keeps photo dominant */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-black/0 opacity-90" />
        <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/5" />

        {/* Minimal top badges */}
        <div className="pointer-events-none absolute start-3 top-3 z-10 flex flex-wrap items-center gap-1.5">
          {badge ? (
            <span className="rounded-full bg-deep-teal/90 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur">
              {badge}
            </span>
          ) : null}
          {product.noMakingCharge ? (
            <span className="rounded-full bg-white/88 px-2.5 py-1 text-[10px] font-medium text-text-primary backdrop-blur">
              بدون اجرت
            </span>
          ) : null}
          {!product.isAvailable ? (
            <span className="rounded-full bg-black/55 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur">
              ناموجود
            </span>
          ) : null}
        </div>

        {/* Actions over image */}
        <div className="absolute end-3 top-3 z-20 flex flex-col gap-2">
          <motion.button
            type="button"
            whileTap={reduceMotion ? undefined : { scale: 0.92 }}
            onClick={handleWishlist}
            aria-pressed={wishlisted}
            aria-label={wishlisted ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur transition-colors duration-200 ${
              wishlisted
                ? "border-deep-rose-gold bg-deep-rose-gold text-white"
                : "border-white/50 bg-white/78 text-text-primary hover:bg-white hover:text-deep-rose-gold"
            }`}
          >
            <HeartIcon filled={wishlisted} className="h-4 w-4" />
          </motion.button>

          {showAddToCart ? (
            <motion.button
              type="button"
              whileTap={reduceMotion ? undefined : { scale: 0.92 }}
              onClick={handleAdd}
              disabled={!product.isAvailable}
              aria-label={addLabel}
              title={addLabel}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-45 ${
                justAdded
                  ? "border-emerald-600 bg-emerald-600 text-white"
                  : inCartQty > 0
                    ? "border-deep-teal bg-deep-teal text-white"
                    : "border-white/50 bg-white/78 text-text-primary hover:bg-deep-teal hover:text-white"
              }`}
            >
              <span className="relative inline-flex h-4 w-4 items-center justify-center">
                <CartIcon className={`h-4 w-4 transition-all duration-200 ${justAdded ? "scale-75 opacity-0" : "scale-100 opacity-100"}`} />
                <CheckIcon className={`absolute h-4 w-4 transition-all duration-200 ${justAdded ? "scale-100 opacity-100" : "scale-75 opacity-0"}`} />
              </span>
            </motion.button>
          ) : null}
        </div>

        {/* Minimal bottom info - photo remains the hero */}
        <div className="absolute inset-x-0 bottom-0 z-10 p-3 sm:p-4">
          <div className="flex items-end justify-between gap-3">
            <div className="min-w-0">
              <h3 className="line-clamp-1 text-[13px] font-medium tracking-[0.01em] text-white/95 drop-shadow-sm sm:text-sm">
                {product.name}
              </h3>
              <p className="mt-1 text-[11px] text-white/75 tabular-nums">
                <span className="font-medium text-white/95">{formatPrice(product.manualPrice)}</span>
                <span className="ms-1">تومان</span>
              </p>
            </div>
            {inCartQty > 0 ? (
              <motion.span
                key={inCartQty}
                initial={reduceMotion ? false : { scale: 0.85, opacity: 0.6 }}
                animate={{ scale: 1, opacity: 1 }}
                className="shrink-0 rounded-full bg-white/18 px-2 py-1 text-[10px] text-white backdrop-blur tabular-nums"
              >
                {faNumber.format(inCartQty)}
              </motion.span>
            ) : null}
          </div>
        </div>

        <Link
          href={href}
          aria-label={product.name}
          className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
        >
          <span className="sr-only">مشاهده {product.name}</span>
        </Link>
      </div>
    </motion.article>
  );
}
