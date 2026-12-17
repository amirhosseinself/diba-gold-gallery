"use client";

import { SafeImage } from "@/components/ui/SafeImage";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useWishlist } from "@/components/providers/WishlistProvider";
import { useCart } from "@/components/providers/CartProvider";
import { useToast } from "@/components/providers/ToastProvider";
import { CartIcon, HeartIcon } from "@/components/ui/icons";

const faNumber = new Intl.NumberFormat("fa-IR");

export default function WishlistPage() {
  const { items, remove } = useWishlist();
  const { addItem } = useCart();
  const { show } = useToast();
  const reduceMotion = useReducedMotion();

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <h1 className="text-2xl font-semibold text-text-primary">علاقه‌مندی‌ها</h1>
        <motion.p
          key={items.length}
          initial={reduceMotion ? false : { opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs text-text-secondary tabular-nums"
        >
          {faNumber.format(items.length)} محصول ذخیره‌شده
        </motion.p>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {items.length === 0 ? (
          <motion.div
            key="empty"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="mx-auto max-w-3xl space-y-5 px-4 py-14 text-center sm:px-6"
          >
            <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-surface text-text-secondary shadow-sm">
              <HeartIcon className="h-7 w-7" />
            </span>
            <h2 className="text-2xl font-semibold text-text-primary">لیست علاقه‌مندی خالی است</h2>
            <p className="text-sm text-text-secondary">
              محصولات موردعلاقه‌تان را ذخیره کنید تا بعداً راحت‌تر پیدایشان کنید.
            </p>
            <Link
              href="/products"
              className="inline-flex h-11 items-center justify-center rounded-xl bg-deep-teal px-6 text-sm font-medium text-on-dark transition-colors duration-200 hover:bg-deep-rose-gold"
            >
              مشاهده محصولات
            </Link>
          </motion.div>
        ) : (
          <motion.div
            key="grid"
            layout={!reduceMotion}
            className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-5"
          >
            <AnimatePresence initial={false}>
              {items.map((product) => (
                <motion.article
                  key={product.id}
                  layout={!reduceMotion}
                  initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8, transition: { duration: 0.18 } }}
                  transition={{ duration: 0.24, ease: "easeOut" }}
                  className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-sm"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-bg-primary">
                    <Link href={`/products/${product.slug}`} className="block h-full w-full" tabIndex={-1}>
                      <SafeImage
                        src={product.imageUrl}
                        alt=""
                        width={600}
                        height={750}
                        sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.02]"
                        loading="lazy"
                      />
                    </Link>
                    <motion.button
                      type="button"
                      whileTap={reduceMotion ? undefined : { scale: 0.92 }}
                      onClick={() => {
                        remove(product.id);
                        show("از علاقه‌مندی‌ها حذف شد");
                      }}
                      className="absolute end-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-deep-rose-gold bg-deep-rose-gold text-on-dark shadow-sm transition-colors duration-200 hover:border-text-primary hover:bg-text-primary"
                      aria-label="حذف از علاقه‌مندی‌ها"
                    >
                      <HeartIcon filled className="h-4 w-4" />
                    </motion.button>
                  </div>

                  <div className="flex flex-1 flex-col gap-2.5 p-4 sm:p-5">
                    <Link href={`/products/${product.slug}`}>
                      <h2 className="line-clamp-2 min-h-10 text-sm font-semibold leading-5 text-text-primary transition-colors duration-200 hover:text-deep-rose-gold">
                        {product.name}
                      </h2>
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
                        show("به سبد خرید اضافه شد");
                      }}
                      className="mt-1 inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-deep-teal px-3 text-xs font-medium text-on-dark transition-colors duration-200 hover:bg-deep-rose-gold disabled:cursor-not-allowed disabled:bg-border disabled:text-text-secondary"
                    >
                      <CartIcon className="h-4 w-4" />
                      {product.isAvailable ? "افزودن به سبد" : "ناموجود"}
                    </button>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
