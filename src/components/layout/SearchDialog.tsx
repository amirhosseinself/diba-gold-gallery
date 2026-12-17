"use client";

import { createPortal } from "react-dom";
import { SafeImage } from "@/components/ui/SafeImage";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useProductsQuery } from "@/features/products/useProductsQuery";
import { CloseIcon, SearchIcon } from "@/components/ui/icons";

const faNumber = new Intl.NumberFormat("fa-IR");
const emptySubscribe = () => () => {};

export function SearchDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const reduceMotion = useReducedMotion();
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  useEffect(() => {
    const t = setTimeout(() => setDebounced(query.trim()), 300);
    return () => clearTimeout(t);
  }, [query]);

  const { data, isFetching } = useProductsQuery({
    q: debounced,
    limit: 6,
    enabled: open && debounced.length >= 1,
  });

  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  const handleClose = () => {
    setQuery("");
    setDebounced("");
    onCloseRef.current();
  };

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setQuery("");
        setDebounced("");
        onCloseRef.current();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const items = data?.items ?? [];
  const showHint = debounced.length < 1;
  const showEmpty = !showHint && items.length === 0 && !isFetching;

  const content = (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80]">
          <motion.button
            type="button"
            aria-label="بستن جستجو"
            className="absolute inset-0 bg-text-primary/40 backdrop-blur-sm"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
            onClick={handleClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="جستجوی محصولات"
            className="absolute inset-x-4 top-[10vh] mx-auto max-w-2xl overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl"
            initial={reduceMotion ? false : { opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -16, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-border px-4 py-3">
              <SearchIcon className="h-5 w-5 shrink-0 text-text-secondary" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="جستجوی نام محصول، دسته‌بندی…"
                className="h-10 w-full bg-transparent text-sm text-text-primary placeholder:text-text-secondary/70 focus:outline-none"
                aria-label="جستجوی محصول"
              />
              {isFetching && (
                <span className="h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-border border-t-deep-rose-gold" aria-label="در حال جستجو" />
              )}
              <button
                type="button"
                onClick={handleClose}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-text-secondary transition-colors duration-200 hover:bg-bg-primary hover:text-text-primary"
                aria-label="بستن جستجو"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-2">
              <AnimatePresence mode="wait" initial={false}>
                {showHint ? (
                  <motion.p
                    key="hint"
                    initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="px-3 py-8 text-center text-sm text-text-secondary"
                  >
                    نام محصول یا دسته‌بندی را وارد کنید
                  </motion.p>
                ) : showEmpty ? (
                  <motion.p
                    key="empty"
                    initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="px-3 py-8 text-center text-sm text-text-secondary"
                  >
                    محصولی یافت نشد
                  </motion.p>
                ) : (
                  <motion.ul
                    key={`results-${debounced}`}
                    initial={reduceMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-1"
                  >
                    {items.map((p, index) => (
                      <motion.li
                        key={p.id}
                        initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.18, delay: reduceMotion ? 0 : index * 0.02 }}
                      >
                        <Link
                          href={`/products/${p.slug}`}
                          onClick={handleClose}
                          className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors duration-200 hover:bg-bg-primary"
                        >
                          <SafeImage
                            src={p.imageUrl}
                            alt=""
                            width={48}
                            height={60}
                            className="h-[60px] w-[48px] shrink-0 rounded-lg bg-bg-primary object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium text-text-primary">{p.name}</p>
                            <p className="text-[11px] text-text-secondary">
                              {p.category} · {p.purity}
                            </p>
                          </div>
                          <div className="shrink-0 text-end">
                            <p className="text-sm font-semibold text-price tabular-nums">
                              {faNumber.format(p.manualPrice)}
                            </p>
                            <p className="text-[10px] text-text-secondary">تومان</p>
                          </div>
                        </Link>
                      </motion.li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>

            {debounced.length >= 1 && (
              <div className="border-t border-border px-4 py-3">
                <Link
                  href={`/products?q=${encodeURIComponent(debounced)}`}
                  onClick={handleClose}
                  className="text-sm font-medium text-deep-rose-gold transition-colors duration-200 hover:text-text-primary"
                >
                  مشاهده همه نتایج برای «{debounced}»
                </Link>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );

  if (!mounted) return null;
  return createPortal(content, document.body);
}
