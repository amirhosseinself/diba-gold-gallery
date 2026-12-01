"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { useCart } from "@/components/providers/CartProvider";
import { useWishlist } from "@/components/providers/WishlistProvider";
import { useToast } from "@/components/providers/ToastProvider";
import { CartIcon, HeartIcon } from "@/components/ui/icons";
import type { Product } from "@/features/products/types";

const faNumber = new Intl.NumberFormat("fa-IR");

export function ProductCard({ product }: { product: Product }) {
  const { addItem, getQuantity } = useCart();
  const { isWishlisted, toggle } = useWishlist();
  const { show } = useToast();
  const reduceMotion = useReducedMotion();

  const wishlisted = isWishlisted(product.id);
  const inCartQty = getQuantity(product.id);
  const href = `/products/${product.slug}`;

  return (
    <motion.article
      whileHover={reduceMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition-shadow duration-300 hover:shadow-[0_20px_45px_-28px_rgba(64,84,84,0.55)]"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-bg-primary">
        <Link href={href} className="block h-full w-full" tabIndex={-1} aria-hidden="true">
          <Image
            src={product.imageUrl}
            alt=""
            width={600}
            height={750}
            sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            loading="lazy"
          />
        </Link>

        <div className="absolute start-3 top-3 flex flex-col items-start gap-2">
          <span className="rounded-full bg-surface/90 px-2.5 py-1 text-[11px] font-medium text-text-primary shadow-sm backdrop-blur">
            {product.purity}
          </span>
          {inCartQty > 0 ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-deep-teal/92 px-2.5 py-1 text-[11px] font-medium text-on-dark shadow-sm backdrop-blur">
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
          className={`absolute end-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border shadow-sm backdrop-blur transition-colors duration-200 ${
            wishlisted
              ? "border-deep-rose-gold bg-deep-rose-gold text-on-dark"
              : "border-border bg-surface/90 text-text-primary hover:border-accent hover:text-deep-rose-gold"
          }`}
        >
          <HeartIcon filled={wishlisted} className="h-4 w-4" />
        </motion.button>

        {!product.isAvailable ? (
          <span className="absolute inset-x-3 bottom-3 rounded-lg bg-text-primary/85 py-2 text-center text-xs font-medium text-on-dark backdrop-blur">
            ناموجود
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-2.5 p-4 sm:p-5">
        <Link href={href} className="focus-visible:outline-none">
          <h3 className="line-clamp-2 min-h-10 text-sm font-semibold leading-5 text-text-primary transition-colors duration-200 group-hover:text-deep-rose-gold">
            {product.name}
          </h3>
        </Link>

        <p className="text-[11px] text-text-secondary tabular-nums">
          {product.purity}
          <span aria-hidden="true"> · </span>
          {faNumber.format(product.netWeight)} گرم خالص
        </p>

        <p className="mt-auto flex items-baseline gap-1.5 text-price">
          <span className="text-base font-bold tabular-nums">
            {faNumber.format(product.manualPrice)}
          </span>
          <span className="text-[11px] font-medium text-text-secondary">تومان</span>
        </p>

        <button
          type="button"
          disabled={!product.isAvailable}
          onClick={() => {
            addItem(product);
            show(inCartQty > 0 ? "تعداد در سبد خرید افزایش یافت" : "به سبد خرید اضافه شد");
          }}
          className={`mt-1 inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl px-3 text-xs font-medium transition-colors duration-200 disabled:cursor-not-allowed disabled:bg-border disabled:text-text-secondary ${
            inCartQty > 0
              ? "border border-deep-teal/25 bg-deep-teal/8 text-deep-teal hover:bg-deep-teal hover:text-on-dark"
              : "bg-deep-teal text-on-dark hover:bg-deep-rose-gold"
          }`}
        >
          <CartIcon className="h-4 w-4" />
          {!product.isAvailable
            ? "ناموجود"
            : inCartQty > 0
              ? `افزودن بیشتر${inCartQty > 1 ? ` (${faNumber.format(inCartQty)})` : ""}`
              : "افزودن به سبد"}
        </button>
      </div>
    </motion.article>
  );
}
