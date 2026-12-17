"use client";

import { createPortal } from "react-dom";
import { SafeImage } from "@/components/ui/SafeImage";
import Link from "next/link";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCart } from "@/components/providers/CartProvider";
import { useToast } from "@/components/providers/ToastProvider";
import { CartIcon, CloseIcon } from "@/components/ui/icons";

const faNumber = new Intl.NumberFormat("fa-IR");
const emptySubscribe = () => () => {};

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
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;

    restoreFocusRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const raf = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onCloseRef.current();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      restoreFocusRef.current?.focus?.();
    };
  }, [isOpen]);

  const panelTransition = reduceMotion
    ? { duration: 0.01 }
    : { type: "spring" as const, stiffness: 380, damping: 36, mass: 0.9 };
  const overlayTransition = reduceMotion ? { duration: 0.01 } : { duration: 0.22, ease: "easeOut" as const };
  const fadeTransition = reduceMotion ? { duration: 0.01 } : { duration: 0.2, ease: "easeOut" as const };

  const content = (
    <AnimatePresence>
      {isOpen ? (
        <div className="fixed inset-0 z-[70]" aria-hidden={false}>
          <motion.button
            type="button"
            aria-label="بستن سبد خرید"
            className="absolute inset-0 bg-text-primary/35 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={overlayTransition}
            onClick={onClose}
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="سبد خرید"
            className="absolute inset-y-0 start-0 flex w-[min(92vw,26rem)] max-w-full flex-col border-e border-border bg-surface shadow-2xl"
            initial={reduceMotion ? { opacity: 1 } : { x: "100%", opacity: 0.98 }}
            animate={reduceMotion ? { opacity: 1 } : { x: 0, opacity: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { x: "100%", opacity: 0.98 }}
            transition={panelTransition}
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <div className="flex min-w-0 items-center gap-2">
                <h2 className="text-base font-semibold text-text-primary">سبد خرید</h2>
                <motion.span
                  key={items.length}
                  initial={reduceMotion ? false : { scale: 0.85, opacity: 0.5 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="inline-flex min-w-6 items-center justify-center rounded-full bg-bg-primary px-2 py-0.5 text-[11px] font-medium text-text-secondary tabular-nums"
                >
                  {faNumber.format(items.length)}
                </motion.span>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="بستن سبد خرید"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-text-secondary transition-colors duration-200 hover:bg-bg-primary hover:text-text-primary"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              {items.length === 0 ? (
                <motion.div
                  key="empty"
                  initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={fadeTransition}
                  className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-10 text-center"
                >
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-bg-primary text-deep-rose-gold">
                    <CartIcon className="h-8 w-8" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-text-primary">سبد خرید شما خالی است</p>
                    <p className="mt-1 text-xs leading-6 text-text-secondary">محصولی را انتخاب کنید تا اینجا نمایش داده شود.</p>
                  </div>
                  <Link
                    href="/products"
                    onClick={onClose}
                    className="inline-flex h-10 items-center justify-center rounded-lg bg-deep-teal px-5 text-sm font-medium text-on-dark transition-colors duration-200 hover:bg-deep-rose-gold"
                  >
                    مشاهده محصولات
                  </Link>
                </motion.div>
              ) : (
                <motion.div
                  key="content"
                  initial={reduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  transition={fadeTransition}
                  className="flex min-h-0 flex-1 flex-col"
                >
                  <div className="min-h-0 flex-1 overflow-y-auto px-4 py-3">
                    <AnimatePresence initial={false}>
                      {items.map((item) => (
                        <motion.div
                          key={item.product.id}
                          layout={!reduceMotion}
                          initial={reduceMotion ? false : { opacity: 0, y: 10, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -24, scale: 0.96, transition: { duration: 0.18 } }}
                          transition={reduceMotion ? { duration: 0.01 } : { duration: 0.22, ease: "easeOut" }}
                          className="border-b border-border py-3 last:border-b-0"
                        >
                          <div className="flex gap-3">
                            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-border bg-bg-primary">
                              <SafeImage
                                src={item.product.imageUrl || "/placeholder-jewelry.svg"}
                                alt={item.product.name}
                                fill
                                className="object-cover"
                                sizes="80px"
                              />
                            </div>

                            <div className="min-w-0 flex-1">
                              <p className="line-clamp-2 text-sm font-medium leading-6 text-text-primary">
                                {item.product.name}
                              </p>
                              <p className="mt-1 text-xs text-text-secondary">
                                {faNumber.format(item.product.manualPrice)} تومان
                              </p>

                              <div className="mt-2.5 flex items-center justify-between gap-2">
                                <div className="inline-flex items-center rounded-lg border border-border bg-bg-primary/40">
                                  <button
                                    type="button"
                                    onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                    aria-label={`کاهش تعداد ${item.product.name}`}
                                    className="inline-flex h-8 w-8 items-center justify-center rounded-s-lg text-text-secondary transition-colors duration-200 hover:bg-bg-primary hover:text-text-primary"
                                  >
                                    −
                                  </button>
                                  <motion.span
                                    key={item.quantity}
                                    initial={reduceMotion ? false : { y: -4, opacity: 0.5 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    className="inline-flex min-w-8 items-center justify-center px-1 text-xs font-medium tabular-nums text-text-primary"
                                    aria-label={`تعداد: ${faNumber.format(item.quantity)}`}
                                  >
                                    {faNumber.format(item.quantity)}
                                  </motion.span>
                                  <button
                                    type="button"
                                    onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                    aria-label={`افزایش تعداد ${item.product.name}`}
                                    className="inline-flex h-8 w-8 items-center justify-center rounded-e-lg text-text-secondary transition-colors duration-200 hover:bg-bg-primary hover:text-text-primary"
                                  >
                                    +
                                  </button>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => {
                                    removeItem(item.product.id);
                                    show("از سبد خرید حذف شد");
                                  }}
                                  className="inline-flex min-h-8 items-center rounded-md px-1 text-xs text-text-secondary transition-colors duration-200 hover:text-error"
                                >
                                  حذف
                                </button>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>

                  <div className="space-y-3 border-t border-border bg-surface px-5 py-4">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-sm text-text-secondary">جمع جزء</span>
                      <motion.span
                        key={subtotal}
                        initial={reduceMotion ? false : { opacity: 0.6, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-base font-semibold tabular-nums text-price"
                      >
                        {faNumber.format(subtotal)} تومان
                      </motion.span>
                    </div>
                    <p className="text-[11px] leading-5 text-text-secondary">هزینه ارسال در مرحله تسویه محاسبه می‌شود.</p>
                    <Link
                      href="/cart"
                      onClick={onClose}
                      className="flex h-11 items-center justify-center rounded-lg bg-deep-teal text-sm font-medium text-on-dark transition-colors duration-200 hover:bg-deep-rose-gold"
                    >
                      مشاهده سبد خرید
                    </Link>
                    <Link
                      href="/checkout"
                      onClick={onClose}
                      className="flex h-11 items-center justify-center rounded-lg border border-accent text-sm font-medium text-text-primary transition-colors duration-200 hover:bg-bg-primary"
                    >
                      تکمیل خرید
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        clear();
                        show("سبد خرید خالی شد");
                      }}
                      className="mx-auto block min-h-9 px-2 text-xs text-text-secondary transition-colors duration-200 hover:text-error"
                    >
                      پاک کردن سبد
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );

  if (!mounted) return null;
  return createPortal(content, document.body);
}
