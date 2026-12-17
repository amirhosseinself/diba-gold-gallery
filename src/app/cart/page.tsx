"use client";

import { SafeImage } from "@/components/ui/SafeImage";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCart } from "@/components/providers/CartProvider";
import { useToast } from "@/components/providers/ToastProvider";
import { CartIcon } from "@/components/ui/icons";

const faNumber = new Intl.NumberFormat("fa-IR");

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal, clear } = useCart();
  const { show } = useToast();
  const reduceMotion = useReducedMotion();

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <nav aria-label="مسیر صفحه" className="text-xs text-text-secondary">
        <Link href="/" className="transition-colors duration-200 hover:text-deep-rose-gold">
          خانه
        </Link>
        <span aria-hidden="true"> / </span>
        <span className="text-text-primary">سبد خرید</span>
      </nav>

      <div className="flex items-end justify-between gap-3">
        <h1 className="text-2xl font-semibold text-text-primary">سبد خرید</h1>
        <AnimatePresence initial={false}>
          {items.length > 0 ? (
            <motion.p
              key={items.length}
              initial={reduceMotion ? false : { opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-xs text-text-secondary tabular-nums"
            >
              {faNumber.format(items.length)} قلم
            </motion.p>
          ) : null}
        </AnimatePresence>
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
              <CartIcon className="h-7 w-7" />
            </span>
            <h2 className="text-2xl font-semibold text-text-primary">سبد خرید خالی است</h2>
            <p className="text-sm text-text-secondary">هنوز محصولی به سبد خرید اضافه نکرده‌اید.</p>
            <Link
              href="/products"
              className="inline-flex h-11 items-center justify-center rounded-xl bg-deep-teal px-6 text-sm font-medium text-on-dark transition-colors duration-200 hover:bg-deep-rose-gold"
            >
              مشاهده محصولات
            </Link>
          </motion.div>
        ) : (
          <motion.div
            key="cart"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="grid gap-6 lg:grid-cols-[3fr_2fr]"
          >
            <ul className="space-y-3">
              <AnimatePresence initial={false}>
                {items.map((item) => (
                  <motion.li
                    key={item.product.id}
                    layout={!reduceMotion}
                    initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.985 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -28, scale: 0.97, transition: { duration: 0.2 } }}
                    transition={{ duration: 0.24, ease: "easeOut" }}
                    className="flex gap-3 rounded-2xl border border-border bg-surface p-3 sm:gap-4 sm:p-4"
                  >
                    <SafeImage
                      src={item.product.imageUrl}
                      alt={item.product.name}
                      width={96}
                      height={120}
                      className="h-[104px] w-[84px] shrink-0 rounded-xl object-cover sm:h-[120px] sm:w-[96px]"
                    />
                    <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                      <Link
                        href={`/products/${item.product.slug}`}
                        className="line-clamp-1 text-sm font-medium text-text-primary transition-colors duration-200 hover:text-deep-rose-gold"
                      >
                        {item.product.name}
                      </Link>
                      <p className="text-[11px] text-text-secondary tabular-nums">
                        {item.product.purity}
                        <span aria-hidden="true"> · </span>
                        {faNumber.format(item.product.netWeight)} گرم
                      </p>
                      <div className="mt-auto flex flex-wrap items-center justify-between gap-2">
                        <div className="inline-flex items-center rounded-lg border border-border bg-bg-primary/50">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="h-8 w-8 text-sm text-text-secondary transition-colors duration-200 hover:text-text-primary"
                            aria-label="کم کردن تعداد"
                          >
                            −
                          </button>
                          <motion.span
                            key={item.quantity}
                            initial={reduceMotion ? false : { y: -4, opacity: 0.5 }}
                            animate={{ y: 0, opacity: 1 }}
                            className="min-w-7 text-center text-xs font-medium text-text-primary tabular-nums"
                          >
                            {faNumber.format(item.quantity)}
                          </motion.span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="h-8 w-8 text-sm text-text-secondary transition-colors duration-200 hover:text-text-primary"
                            aria-label="افزایش تعداد"
                          >
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            removeItem(item.product.id);
                            show("محصول از سبد خرید حذف شد");
                          }}
                          className="text-[11px] text-text-secondary transition-colors duration-200 hover:text-error"
                        >
                          حذف
                        </button>
                      </div>
                    </div>
                    <motion.p
                      key={item.product.manualPrice * item.quantity}
                      initial={reduceMotion ? false : { opacity: 0.6 }}
                      animate={{ opacity: 1 }}
                      className="self-start text-sm font-semibold text-price tabular-nums"
                    >
                      {faNumber.format(item.product.manualPrice * item.quantity)}
                      <span className="ms-1 text-[10px] font-normal text-text-secondary">تومان</span>
                    </motion.p>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>

            <aside className="h-fit rounded-2xl border border-border bg-surface p-5 sm:p-6">
              <h2 className="mb-5 text-base font-semibold text-text-primary">خلاصه سفارش</h2>
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-text-secondary">جمع محصولات</span>
                  <motion.span
                    key={subtotal}
                    initial={reduceMotion ? false : { opacity: 0.6, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="font-medium text-text-primary tabular-nums"
                  >
                    {faNumber.format(subtotal)}
                  </motion.span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-text-secondary">ارسال</span>
                  <span className="text-xs font-medium text-text-secondary">در مرحله بعد مشخص می‌شود</span>
                </div>
                <div className="flex items-center justify-between border-t border-border pt-3">
                  <span className="font-medium text-text-primary">مبلغ قابل پرداخت (برآورد)</span>
                  <motion.span
                    key={`total-${subtotal}`}
                    initial={reduceMotion ? false : { opacity: 0.6, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="font-bold text-price tabular-nums"
                  >
                    {faNumber.format(subtotal)}
                    <span className="ms-1 text-[10px] font-normal text-text-secondary">تومان</span>
                  </motion.span>
                </div>
              </div>
              <p className="mt-3 text-[11px] leading-6 text-text-secondary">
                مبلغ نهایی هنگام ثبت سفارش بر اساس قیمت روز طلا و فرمول قیمت‌گذاری محاسبه می‌شود و پرداخت آنلاین انجام خواهد شد.
              </p>

              <div className="mt-6 space-y-2.5">
                <Link
                  href="/checkout"
                  className="flex h-11 w-full items-center justify-center rounded-xl bg-deep-teal text-sm font-medium text-on-dark transition-colors duration-200 hover:bg-deep-rose-gold"
                >
                  ادامه و ثبت سفارش
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    clear();
                    show("سبد خرید خالی شد");
                  }}
                  className="flex h-10 w-full items-center justify-center rounded-xl border border-border text-xs text-text-secondary transition-colors duration-200 hover:border-error/40 hover:text-error"
                >
                  خالی کردن سبد
                </button>
              </div>
            </aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
