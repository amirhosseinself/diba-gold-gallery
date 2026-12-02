"use client";

import { SafeImage } from "@/components/ui/SafeImage";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCart } from "@/components/providers/CartProvider";
import { useToast } from "@/components/providers/ToastProvider";
import { CartIcon, CloseIcon } from "@/components/ui/icons";

const faNumber = new Intl.NumberFormat("fa-IR");

export function MiniCartDrawer({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const { items, removeItem, updateQuantity, subtotal, clear } = useCart();
  const { show } = useToast();
  const reduceMotion = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;

    restoreFocusRef.current = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCloseRef.current();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      restoreFocusRef.current?.focus();
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-text-primary/40 backdrop-blur-sm"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="mini-cart-title"
            className="fixed inset-y-0 left-0 z-50 flex h-dvh w-full max-w-md flex-col border-r border-border bg-bg-secondary shadow-2xl"
            style={{ overscrollBehavior: "contain" }}
            initial={reduceMotion ? false : { x: "-100%" }}
            animate={{ x: 0 }}
            exit={reduceMotion ? { x: 0 } : { x: "-100%" }}
            transition={{ type: "tween", duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <h2 id="mini-cart-title" className="text-base font-semibold text-text-primary">
                سبد خرید
                {items.length > 0 ? (
                  <span className="ms-2 text-xs font-normal text-text-secondary">
                    ({faNumber.format(items.length)} کالا)
                  </span>
                ) : null}
              </h2>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-text-secondary transition-colors duration-200 hover:bg-bg-primary hover:text-text-primary"
                aria-label="بستن سبد خرید"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 py-10 text-center">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-bg-primary text-text-secondary">
                    <CartIcon className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-text-primary">سبد خرید خالی است</p>
                    <p className="mt-1 text-xs text-text-secondary">
                      محصولی را انتخاب کنید تا اینجا نمایش داده شود.
                    </p>
                  </div>
                  <Link
                    href="/products"
                    onClick={onClose}
                    className="inline-flex h-10 items-center justify-center rounded-xl bg-deep-teal px-5 text-sm font-medium text-on-dark transition-colors duration-200 hover:bg-deep-rose-gold"
                  >
                    مشاهده محصولات
                  </Link>
                </div>
              ) : (
                <ul className="space-y-3">
                  {items.map((item) => (
                    <li
                      key={item.product.id}
                      className="flex gap-3 rounded-xl border border-border bg-bg-primary/40 p-3"
                    >
                      <SafeImage
                        src={item.product.imageUrl}
                        alt=""
                        width={72}
                        height={90}
                        className="h-[90px] w-[72px] shrink-0 rounded-lg object-cover"
                      />
                      <div className="flex min-w-0 flex-1 flex-col gap-1">
                        <Link
                          href={`/products/${item.product.slug}`}
                          onClick={onClose}
                          className="line-clamp-1 text-sm font-medium text-text-primary transition-colors duration-200 hover:text-deep-rose-gold"
                        >
                          {item.product.name}
                        </Link>
                        <p className="text-[11px] text-text-secondary tabular-nums">
                          {item.product.purity}
                          <span aria-hidden="true"> · </span>
                          {faNumber.format(item.product.netWeight)} گرم
                        </p>
                        <p className="text-sm font-semibold text-price tabular-nums">
                          {faNumber.format(item.product.manualPrice * item.quantity)}
                          <span className="ms-1 text-[10px] font-normal text-text-secondary">تومان</span>
                        </p>
                        <div className="mt-auto flex items-center justify-between">
                          <div className="inline-flex items-center rounded-lg border border-border bg-surface">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.product.id, item.quantity - 1)
                              }
                              className="h-8 w-8 text-sm text-text-secondary transition-colors duration-200 hover:text-text-primary"
                              aria-label="کم کردن تعداد"
                            >
                              −
                            </button>
                            <span className="min-w-7 text-center text-xs font-medium text-text-primary tabular-nums">
                              {faNumber.format(item.quantity)}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.product.id, item.quantity + 1)
                              }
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
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 ? (
              <div className="space-y-3 border-t border-border px-5 py-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">جمع کل</span>
                  <span className="font-bold text-price tabular-nums">
                    {faNumber.format(subtotal)}
                    <span className="ms-1 text-[11px] font-normal text-text-secondary">تومان</span>
                  </span>
                </div>
                <Link
                  href="/checkout"
                  onClick={onClose}
                  className="flex h-11 w-full items-center justify-center rounded-xl bg-deep-teal text-sm font-medium text-on-dark transition-colors duration-200 hover:bg-deep-rose-gold"
                >
                  ادامه سفارش
                </Link>
                <div className="flex items-center justify-between gap-2">
                  <Link
                    href="/cart"
                    onClick={onClose}
                    className="text-xs font-medium text-text-primary transition-colors duration-200 hover:text-deep-rose-gold"
                  >
                    مشاهده سبد خرید
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      clear();
                      show("سبد خرید خالی شد");
                    }}
                    className="text-xs text-text-secondary transition-colors duration-200 hover:text-error"
                  >
                    خالی کردن سبد
                  </button>
                </div>
              </div>
            ) : null}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
