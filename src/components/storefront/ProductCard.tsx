"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { useCart } from "@/components/providers/CartProvider";
import { useWishlist } from "@/components/providers/WishlistProvider";
import { useToast } from "@/components/providers/ToastProvider";
import { SafeImage } from "@/components/ui/SafeImage";
import { CartIcon, HeartIcon } from "@/components/ui/icons";
import type { Product } from "@/features/products/types";

const faNumber = new Intl.NumberFormat("fa-IR");

function formatPrice(value: number) {
  return faNumber.format(value);
}

type ProductCardProps = {
  product: Product;
  /** Toggle the add-to-cart CTA (default: shown). */
  showAddToCart?: boolean;
  /** Toggle the purity/weight meta line (default: shown). */
  showMeta?: boolean;
};

export function ProductCard({
  product,
  showAddToCart = true,
  showMeta = true,
}: ProductCardProps) {
  const { addItem, getQuantity } = useCart();
  const { isWishlisted, toggle } = useWishlist();
  const { show } = useToast();
  const reduceMotion = useReducedMotion();

  const wishlisted = isWishlisted(product.id);
  const inCartQty = getQuantity(product.id);
  const href = `/products/${product.slug}`;
  const addLabel = !product.isAvailable
    ? "ناموجود"
    : inCartQty > 0
      ? "افزودن بیشتر"
      : "افزودن به سبد";
  const addAriaLabel =
    inCartQty > 0 ? `${addLabel} (${faNumber.format(inCartQty)} در سبد)` : addLabel;

  function handleAdd() {
    addItem(product);
    show(inCartQty > 0 ? "تعداد در سبد خرید افزایش یافت" : "به سبد خرید اضافه شد");
  }

  return (
    <motion.article
      whileHover={reduceMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-border/80 bg-surface shadow-none transition-shadow duration-300 hover:shadow-[0_20px_45px_-28px_rgba(64,84,84,0.55)] sm:rounded-2xl sm:shadow-sm"
    >
      {/* ---------- Media ---------- */}
      <div className="relative aspect-[4/5] overflow-hidden bg-bg-primary">
        <SafeImage
          src={product.imageUrl}
          alt=""
          width={600}
          height={750}
          sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 78vw"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          loading="lazy"
        />

        <div className="pointer-events-none absolute start-2 top-2 z-10 flex flex-col items-start gap-1.5 sm:start-3 sm:top-3 sm:gap-2">
          <span className="rounded-full bg-surface/90 px-2 py-0.5 text-[10px] font-medium text-text-primary shadow-sm backdrop-blur sm:px-2.5 sm:py-1 sm:text-[11px]">
            {product.purity}
          </span>
          {product.noMakingCharge ? (
            <span className="rounded-full bg-deep-rose-gold/90 px-2 py-0.5 text-[10px] font-medium text-on-dark shadow-sm backdrop-blur sm:px-2.5 sm:py-1 sm:text-[11px]">
              بدون اجرت
            </span>
          ) : null}
          {inCartQty > 0 ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-deep-teal/92 px-2 py-0.5 text-[10px] font-medium text-on-dark shadow-sm backdrop-blur sm:px-2.5 sm:py-1 sm:text-[11px]">
              <span className="h-1.5 w-1.5 rounded-full bg-white/90" aria-hidden="true" />
              در سبد{inCartQty > 1 ? ` · ${faNumber.format(inCartQty)}` : ""}
            </span>
          ) : null}
        </div>

        <motion.button
          type="button"
          whileTap={reduceMotion ? undefined : { scale: 0.9 }}
          onClick={() => {
            toggle(product);
            show(
              wishlisted ? "از علاقه‌مندی‌ها حذف شد" : "به علاقه‌مندی‌ها اضافه شد"
            );
          }}
          aria-pressed={wishlisted}
          aria-label={wishlisted ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
          className={`absolute end-2 top-2 z-20 inline-flex h-8 w-8 items-center justify-center rounded-full border shadow-sm backdrop-blur transition-colors duration-200 sm:end-3 sm:top-3 sm:h-9 sm:w-9 ${
            wishlisted
              ? "border-deep-rose-gold bg-deep-rose-gold text-on-dark"
              : "border-border bg-surface/90 text-text-primary hover:border-accent hover:text-deep-rose-gold"
          }`}
        >
          <HeartIcon filled={wishlisted} className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        </motion.button>

        {!product.isAvailable ? (
          <span className="absolute inset-x-2 bottom-2 rounded-lg bg-text-primary/85 py-1.5 text-center text-[11px] font-medium text-on-dark backdrop-blur sm:inset-x-3 sm:bottom-3 sm:py-2 sm:text-xs">
            ناموجود
          </span>
        ) : null}
      </div>

      {/* ---------- Body ---------- */}
      <div className="flex flex-1 flex-col gap-2 p-3 sm:gap-2.5 sm:p-4">
        <h3 className="line-clamp-2 min-h-9 text-xs font-semibold leading-[18px] text-text-primary transition-colors duration-200 group-hover:text-deep-rose-gold sm:min-h-10 sm:text-sm sm:leading-5">
          {product.name}
        </h3>

        {showMeta ? (
          <p className="line-clamp-1 text-[11px] leading-5 text-text-secondary tabular-nums sm:text-xs">
            {product.purity}
            <span aria-hidden="true"> · </span>
            {faNumber.format(product.netWeight)} گرم خالص
          </p>
        ) : null}

        <div className="mt-auto flex flex-col gap-2 pt-1">
          <p className="flex items-baseline gap-1 text-price">
            <span className="text-sm font-bold tabular-nums sm:text-base">
              {formatPrice(product.manualPrice)}
            </span>
            <span className="text-[10px] font-medium text-text-secondary sm:text-[11px]">
              تومان
            </span>
          </p>

          {showAddToCart ? (
            <button
              type="button"
              disabled={!product.isAvailable}
              onClick={handleAdd}
              aria-label={addAriaLabel}
              title={addAriaLabel}
              className={`relative z-20 inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg px-3 text-xs font-medium transition-colors duration-200 disabled:cursor-not-allowed disabled:bg-border disabled:text-text-secondary sm:h-10 sm:rounded-xl ${
                inCartQty > 0
                  ? "border border-deep-teal/25 bg-deep-teal/8 text-deep-teal hover:bg-deep-teal hover:text-on-dark"
                  : "bg-deep-teal text-on-dark hover:bg-deep-rose-gold"
              }`}
            >
              <CartIcon className="h-4 w-4 shrink-0" />
              <span className="truncate">{addLabel}</span>
            </button>
          ) : null}
        </div>
      </div>

      {/* Full-card link: stretched overlay keeps the whole card clickable while
          the wishlist and cart buttons stay interactive above it. */}
      <Link
        href={href}
        aria-label={product.name}
        className="absolute inset-0 z-10 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent sm:rounded-2xl"
      />
    </motion.article>
  );
}
