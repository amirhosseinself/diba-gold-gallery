"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CartCount } from "@/components/layout/CartCount";
import { SearchDialog } from "@/components/layout/SearchDialog";
import { useWishlist } from "@/components/providers/WishlistProvider";
import {
  ChevronDownIcon,
  CloseIcon,
  HeartIcon,
  MenuIcon,
  SearchIcon,
} from "@/components/ui/icons";

const categories = [
  { name: "انگشتر", hint: "حلقه و انگشتر ۱۸ عیار" },
  { name: "گردنبند", hint: "گردنبند و آویز" },
  { name: "گوشواره", hint: "گوشواره و میخ" },
  { name: "دستبند", hint: "دستبند و النگو" },
];

const navLinks = [
  { href: "/collections", label: "کالکشن‌ها" },
  { href: "/blog", label: "بلاگ" },
  { href: "/about", label: "درباره ما" },
  { href: "/contact", label: "تماس" },
];

const actionClass =
  "relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-text-primary transition-colors duration-200 hover:bg-bg-primary hover:text-deep-rose-gold";

function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function CategoriesMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const openedByHoverRef = useRef(false);
  const reduceMotion = useReducedMotion();
  const productsActive =
    pathname.startsWith("/products") || pathname.startsWith("/categories");

  const handleEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    openedByHoverRef.current = true;
    setOpen(true);
  };

  const handleLeave = () => {
    timeoutRef.current = setTimeout(() => {
      openedByHoverRef.current = false;
      setOpen(false);
    }, 150);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        openedByHoverRef.current = false;
        setOpen(false);
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        openedByHoverRef.current = false;
        setOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <div
      ref={wrapperRef}
      className="relative z-50"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          if (timeoutRef.current) clearTimeout(timeoutRef.current);
          // If hover opened it, first click pins it open (no change). Second click closes.
          if (open && openedByHoverRef.current) {
            openedByHoverRef.current = false;
            return;
          }
          setOpen((prev) => !prev);
        }}
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls="categories-menu"
        className={`relative z-50 inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 hover:bg-bg-primary ${
          open || productsActive
            ? "bg-bg-primary text-deep-rose-gold"
            : "text-text-primary"
        }`}
      >
        دسته‌بندی‌ها
        <ChevronDownIcon
          className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
        {productsActive ? (
          <span
            aria-hidden="true"
            className="absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-accent/80"
          />
        ) : null}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="categories-menu"
            className="absolute start-0 top-full z-50 pt-2"
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            onMouseEnter={handleEnter}
            onMouseLeave={handleLeave}
          >
            <div className="w-[22rem] rounded-2xl border border-border bg-surface p-2 shadow-xl shadow-text-primary/10">
              <p className="px-3 pb-2 pt-1 text-[11px] font-medium uppercase tracking-[0.18em] text-text-secondary">
                خرید بر اساس دسته‌بندی
              </p>
              <ul className="space-y-0.5">
                {categories.map((category) => (
                  <li key={category.name}>
                    <Link
                      href={`/products?category=${encodeURIComponent(category.name)}`}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition-colors duration-200 hover:bg-bg-primary"
                    >
                      <span className="text-sm font-medium text-text-primary">
                        {category.name}
                      </span>
                      <span className="text-[11px] text-text-secondary">
                        {category.hint}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-2 border-t border-border pt-2">
                <Link
                  href="/products"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-deep-rose-gold transition-colors duration-200 hover:bg-bg-primary"
                >
                  مشاهده همه محصولات
                  <span aria-hidden="true">←</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MobileMenu({
  open,
  onClose,
  onSearchOpen,
}: {
  open: boolean;
  onClose: () => void;
  onSearchOpen: () => void;
}) {
  const reduceMotion = useReducedMotion();
  const pathname = usePathname();
  const productsActive = pathname.startsWith("/products");
  const cartActive = pathname === "/cart" || pathname.startsWith("/checkout");
  const wishlistActive = pathname === "/wishlist";

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 top-16 z-30 bg-text-primary/25 backdrop-blur-[2px] md:hidden"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.nav
            id="mobile-menu"
            aria-label="ناوبری موبایل"
            className="absolute inset-x-0 top-full z-40 max-h-[calc(100vh-4rem)] overflow-y-auto border-b border-border bg-surface px-4 pb-6 pt-4 shadow-xl md:hidden"
            initial={reduceMotion ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            <p className="px-1 pb-2 text-[11px] font-medium uppercase tracking-[0.18em] text-text-secondary">
              دسته‌بندی‌ها
            </p>
            <ul className="grid grid-cols-2 gap-2">
              {categories.map((category) => (
                <li key={category.name}>
                  <Link
                    href={`/products?category=${encodeURIComponent(category.name)}`}
                    onClick={onClose}
                    className="block rounded-xl border border-border bg-bg-primary/60 px-3 py-3 text-sm font-medium text-text-primary transition-colors duration-200 hover:border-accent hover:text-deep-rose-gold"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
              <li className="col-span-2">
                <Link
                  href="/products"
                  onClick={onClose}
                  aria-current={productsActive ? "page" : undefined}
                  className={`flex items-center justify-between gap-3 rounded-xl border px-3 py-3 text-sm font-medium transition-colors duration-200 ${
                    productsActive
                      ? "border-accent bg-bg-primary text-deep-rose-gold"
                      : "border-border bg-bg-primary/60 text-text-primary hover:border-accent hover:text-deep-rose-gold"
                  }`}
                >
                  همه محصولات
                  {productsActive ? (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-accent"
                    />
                  ) : null}
                </Link>
              </li>
            </ul>

            <div className="mt-5 space-y-1 border-t border-border pt-3">
              {navLinks.map((link) => {
                const active = isActivePath(pathname, link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={onClose}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-200 ${
                      active
                        ? "bg-bg-primary text-deep-rose-gold"
                        : "text-text-primary hover:bg-bg-primary"
                    }`}
                  >
                    {link.label}
                    {active ? (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-accent"
                      />
                    ) : null}
                  </Link>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onSearchOpen();
                }}
                className="block w-full rounded-lg px-3 py-2.5 text-start text-sm font-medium text-text-primary transition-colors duration-200 hover:bg-bg-primary"
              >
                جستجو
              </button>
              <Link
                href="/cart"
                onClick={onClose}
                aria-current={cartActive ? "page" : undefined}
                className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-200 ${
                  cartActive
                    ? "bg-bg-primary text-deep-rose-gold"
                    : "text-text-primary hover:bg-bg-primary"
                }`}
              >
                سبد خرید
                {cartActive ? (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-accent"
                  />
                ) : null}
              </Link>
              <Link
                href="/wishlist"
                onClick={onClose}
                aria-current={wishlistActive ? "page" : undefined}
                className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-200 ${
                  wishlistActive
                    ? "bg-bg-primary text-deep-rose-gold"
                    : "text-text-primary hover:bg-bg-primary"
                }`}
              >
                علاقه‌مندی‌ها
                {wishlistActive ? (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-accent"
                  />
                ) : null}
              </Link>
            </div>
          </motion.nav>
        </>
      )}
    </AnimatePresence>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { items: wishlistItems } = useWishlist();
  const wishlistCount = wishlistItems.length;
  const pathname = usePathname();
  const wishlistActive = pathname === "/wishlist";

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-bg-secondary/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-4 sm:gap-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => setMobileOpen((value) => !value)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "بستن منو" : "باز کردن منو"}
          className={`${actionClass} md:hidden`}
        >
          {mobileOpen ? (
            <CloseIcon className="h-5 w-5" />
          ) : (
            <MenuIcon className="h-5 w-5" />
          )}
        </button>

        <Link href="/" className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <Image
            src="/icon.jpg"
            alt=""
            width={40}
            height={40}
            priority
            className="h-10 w-10 rounded-full object-cover ring-1 ring-border"
          />
          <span className="hidden min-[370px]:flex flex-col leading-none">
            <span className="text-base font-semibold tracking-[0.22em] text-text-primary">
              DIBA
            </span>
            <span className="mt-1 text-[9px] tracking-[0.3em] text-text-secondary">
              GOLD GALLERY
            </span>
          </span>
        </Link>

        <nav
          aria-label="ناوبری اصلی"
          className="mx-auto hidden items-center gap-1 text-sm md:flex"
        >
          <CategoriesMenu />
          {navLinks.map((link) => {
            const active = isActivePath(pathname, link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-lg px-3 py-2 font-medium transition-colors duration-200 ${
                  active
                    ? "bg-bg-primary text-deep-rose-gold"
                    : "text-text-primary hover:bg-bg-primary hover:text-deep-rose-gold"
                }`}
              >
                {link.label}
                {active ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-accent/80"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="ms-auto flex shrink-0 items-center gap-0.5 md:ms-0">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="جستجو"
            title="جستجو"
            className={actionClass}
          >
            <SearchIcon className="h-5 w-5" />
          </button>
          <Link
            href="/wishlist"
            aria-label="علاقه‌مندی‌ها"
            title="علاقه‌مندی‌ها"
            aria-current={wishlistActive ? "page" : undefined}
            className={`${actionClass} ${
              wishlistActive ? "bg-bg-primary text-deep-rose-gold" : ""
            }`}
          >
            <HeartIcon className="h-5 w-5" />
            {wishlistCount > 0 ? (
              <span
                aria-hidden="true"
                className="absolute -top-0.5 -end-0.5 inline-flex min-w-5 items-center justify-center rounded-full bg-accent px-1.5 py-0.5 text-[10px] font-semibold leading-none text-text-primary tabular-nums"
              >
                {new Intl.NumberFormat("fa-IR").format(wishlistCount)}
              </span>
            ) : null}
          </Link>
          <CartCount />
        </div>
      </div>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onSearchOpen={() => setSearchOpen(true)}
      />
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
