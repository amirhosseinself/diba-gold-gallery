"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useSession } from "next-auth/react";
import { CartCount } from "@/components/layout/CartCount";
import { AccountNavLink } from "@/components/layout/AccountNavLink";
import { SearchDialog } from "@/components/layout/SearchDialog";
import { useWishlist } from "@/components/providers/WishlistProvider";
import {
  ChevronDownIcon,
  ChevronRightIcon,
  CloseIcon,
  HeartIcon,
  MenuIcon,
  SearchIcon,
  ShieldCheckIcon,
} from "@/components/ui/icons";
import { getMainCategories, getSubCategories } from "@/lib/categories";
import { GOLD_TRADE_BULLION_ENABLED } from "@/lib/gold-trade";

const primaryNavLinks = [
  { href: "/collections", label: "کالکشن‌ها", shortLabel: "کالکشن" },
  {
    href: "/gold-trade",
    label: GOLD_TRADE_BULLION_ENABLED ? "شمش و سکه طلا" : "سکه طلا",
    shortLabel: GOLD_TRADE_BULLION_ENABLED ? "شمش و سکه" : "سکه طلا",
  },
  { href: "/track-order", label: "پیگیری سفارش", shortLabel: "پیگیری" },
] as const;

const secondaryNavLinks = [
  { href: "/blog", label: "بلاگ" },
  { href: "/about", label: "درباره ما" },
  { href: "/contact", label: "تماس" },
] as const;

const navLinks = [...primaryNavLinks, ...secondaryNavLinks];

const actionClass =
  "relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-text-primary transition-colors duration-200 hover:bg-bg-primary hover:text-deep-rose-gold";

function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function CategoryIcon({
  icon: Icon,
  className = "h-4 w-4",
}: {
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  className?: string;
}) {
  return <Icon className={className} aria-hidden="true" />;
}

function getCategoryHref(category: { slug: string; name: string }) {
  if (category.slug === "coin" || category.slug.startsWith("coin-")) return "/gold-trade";
  return `/products?category=${encodeURIComponent(category.name)}`;
}

function CategoriesMenu() {
  const [open, setOpen] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const pathname = usePathname();
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const subTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const openedByHoverRef = useRef(false);
  const reduceMotion = useReducedMotion();

  const mainCategories = getMainCategories();
  const productsActive =
    pathname.startsWith("/products") || pathname.startsWith("/categories") || pathname.startsWith("/gold-trade");

  const clearSubTimeout = () => {
    if (subTimeoutRef.current) {
      clearTimeout(subTimeoutRef.current);
      subTimeoutRef.current = null;
    }
  };

  const openSub = (slug: string) => {
    clearSubTimeout();
    setExpandedCategory(slug);
  };

  const scheduleCloseSub = (slug: string) => {
    clearSubTimeout();
    subTimeoutRef.current = setTimeout(() => {
      setExpandedCategory((prev) => (prev === slug ? null : prev));
    }, 180);
  };

  const handleEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    openedByHoverRef.current = true;
    setOpen(true);
  };

  const handleLeave = () => {
    timeoutRef.current = setTimeout(() => {
      openedByHoverRef.current = false;
      setOpen(false);
      setExpandedCategory(null);
    }, 150);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (subTimeoutRef.current) clearTimeout(subTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        openedByHoverRef.current = false;
        setOpen(false);
        setExpandedCategory(null);
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        openedByHoverRef.current = false;
        setOpen(false);
        setExpandedCategory(null);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  const toggleSubCategory = (slug: string) => {
    clearSubTimeout();
    setExpandedCategory((prev) => (prev === slug ? null : slug));
  };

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
          if (open && openedByHoverRef.current) {
            openedByHoverRef.current = false;
            return;
          }
          setOpen((prev) => !prev);
        }}
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls="categories-menu"
        className={`relative z-50 inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2 py-2 text-[13px] font-medium transition-colors duration-200 hover:bg-bg-primary xl:px-3 xl:text-sm ${
          open || productsActive
            ? "bg-bg-primary text-deep-rose-gold"
            : "text-text-primary"
        }`}
      >
        <span className="hidden xl:inline">دسته‌بندی محصولات</span>
        <span className="xl:hidden">دسته‌بندی</span>
        <ChevronDownIcon
          className={`h-4 w-4 shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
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
            <div className="w-[26rem] rounded-2xl border border-border bg-surface p-2 shadow-xl shadow-text-primary/10">
              <p className="px-3 pb-2 pt-1 text-[11px] font-medium uppercase tracking-[0.18em] text-text-secondary">
                مرور بر اساس دسته‌بندی
              </p>
              <ul className="space-y-0.5">
                {mainCategories.map((category) => {
                  const subCategories = getSubCategories(category.slug);
                  const hasSubs = subCategories.length > 0;
                  const isExpanded = expandedCategory === category.slug;

                  return (
                    <li
                      key={category.slug}
                      onMouseEnter={() => { if (hasSubs) openSub(category.slug); }}
                      onMouseLeave={() => { if (hasSubs) scheduleCloseSub(category.slug); }}
                      onFocusCapture={() => { if (hasSubs) openSub(category.slug); }}
                      onBlurCapture={(e) => {
                        if (!hasSubs) return;
                        const next = e.relatedTarget as Node | null;
                        if (!next || !e.currentTarget.contains(next)) scheduleCloseSub(category.slug);
                      }}
                    >
                      {hasSubs ? (
                        <div className={`flex items-center gap-1 rounded-xl px-1 py-1 transition-colors ${isExpanded ? "bg-bg-primary/70" : "hover:bg-bg-primary/60"}`}>
                          <Link
                            href={getCategoryHref(category)}
                            onClick={() => {
                              setOpen(false);
                              setExpandedCategory(null);
                            }}
                            className="flex min-w-0 flex-1 items-center gap-3 rounded-lg px-2 py-2 text-sm font-medium text-text-primary transition-colors duration-200 hover:text-deep-rose-gold"
                          >
                            <CategoryIcon icon={category.icon} />
                            <span className="truncate">{category.name}</span>
                          </Link>
                          <button
                            type="button"
                            onClick={() => toggleSubCategory(category.slug)}
                            aria-label={isExpanded ? `بستن زیرمجموعه‌های ${category.name}` : `نمایش زیرمجموعه‌های ${category.name}`}
                            aria-expanded={isExpanded}
                            aria-controls={`desktop-subcats-${category.slug}`}
                            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-text-secondary transition-colors hover:bg-bg-primary hover:text-deep-rose-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
                          >
                            <ChevronRightIcon
                              className={`h-4 w-4 transition-transform duration-200 ${isExpanded ? "rotate-90" : ""}`}
                            />
                          </button>
                        </div>
                      ) : (
                        <Link
                          href={getCategoryHref(category)}
                          onClick={() => setOpen(false)}
                          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-text-primary transition-colors duration-200 hover:bg-bg-primary hover:text-deep-rose-gold"
                        >
                          <CategoryIcon icon={category.icon} />
                          {category.name}
                          <span className="ms-auto text-[11px] text-text-secondary">{category.hint}</span>
                        </Link>
                      )}
                      <AnimatePresence initial={false}>
                        {hasSubs && isExpanded && (
                          <motion.ul
                            id={`desktop-subcats-${category.slug}`}
                            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={reduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                            transition={{ duration: 0.15, ease: "easeOut" }}
                            className="mt-1 ml-8 space-y-1 overflow-hidden border-r border-border/50 pr-2"
                          >
                            <li>
                              <Link
                                href={getCategoryHref(category)}
                                onClick={() => {
                                  setOpen(false);
                                  setExpandedCategory(null);
                                }}
                                className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-[13px] font-medium text-deep-rose-gold transition-colors duration-200 hover:bg-bg-primary"
                              >
                                مشاهده همه {category.name}
                              </Link>
                            </li>
                            {subCategories.map((sub) => (
                              <li key={sub.slug}>
                                <Link
                                  href={getCategoryHref(sub)}
                                  onClick={() => {
                                    setOpen(false);
                                    setExpandedCategory(null);
                                  }}
                                  className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-[13px] text-text-secondary transition-colors duration-200 hover:bg-bg-primary hover:text-deep-rose-gold"
                                >
                                  <CategoryIcon icon={sub.icon} className="h-3.5 w-3.5" />
                                  {sub.name}
                                </Link>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                })}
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

function MoreMenu({ links }: { links: readonly { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  const openedByHoverRef = useRef(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const pathname = usePathname();
  const hasActive = links.some((link) => isActivePath(pathname, link.href));

  const clearCloseTimeout = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  const handleEnter = () => {
    clearCloseTimeout();
    openedByHoverRef.current = true;
    setOpen(true);
  };

  const handleLeave = () => {
    clearCloseTimeout();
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
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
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
      className="relative z-50 hidden lg:block xl:hidden"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <button
        type="button"
        onClick={(event) => {
          event.preventDefault();
          clearCloseTimeout();
          if (open && openedByHoverRef.current) {
            openedByHoverRef.current = false;
            return;
          }
          setOpen((prev) => !prev);
        }}
        aria-label="لینک‌های بیشتر"
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls="more-links-menu"
        className={`relative inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-2 py-2 text-[13px] font-medium transition-colors duration-200 hover:bg-bg-primary ${
          open || hasActive ? "bg-bg-primary text-deep-rose-gold" : "text-text-primary"
        }`}
      >
        بیشتر
        <ChevronDownIcon
          className={`h-4 w-4 shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="more-links-menu"
            className="absolute start-0 top-full z-50 pt-2"
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            onMouseEnter={handleEnter}
            onMouseLeave={handleLeave}
          >
            <div className="w-44 rounded-xl border border-border bg-surface p-1.5 shadow-lg shadow-text-primary/10">
              <ul className="space-y-0.5">
                {links.map((link) => {
                  const active = isActivePath(pathname, link.href);
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={() => {
                          clearCloseTimeout();
                          setOpen(false);
                        }}
                        aria-current={active ? "page" : undefined}
                        className={`block whitespace-nowrap rounded-lg px-3 py-2 text-[13px] font-medium transition-colors duration-200 ${
                          active
                            ? "bg-bg-primary text-deep-rose-gold"
                            : "text-text-primary hover:bg-bg-primary hover:text-deep-rose-gold"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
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
  isAdmin,
}: {
  open: boolean;
  onClose: () => void;
  onSearchOpen: () => void;
  isAdmin: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const pathname = usePathname();
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const productsActive = pathname.startsWith("/products") || pathname.startsWith("/gold-trade");
  const cartActive = pathname === "/cart" || pathname.startsWith("/checkout");
  const wishlistActive = pathname === "/wishlist";

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setExpandedCategory(null);
        onClose();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const closeMenu = () => {
    setExpandedCategory(null);
    onClose();
  };

  const mainCategories = getMainCategories();

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 top-16 z-30 bg-text-primary/25 backdrop-blur-[2px] lg:hidden"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeMenu}
            aria-hidden="true"
          />
          <motion.nav
            id="mobile-menu"
            aria-label="منوی موبایل"
            className="absolute inset-x-0 top-full z-40 max-h-[calc(100vh-4rem)] overflow-y-auto border-b border-border bg-surface px-4 pb-6 pt-4 shadow-xl lg:hidden"
            initial={reduceMotion ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            <p className="px-1 pb-2 text-[11px] font-medium uppercase tracking-[0.18em] text-text-secondary">
              دسته‌بندی محصولات
            </p>
            <ul className="space-y-1">
              {mainCategories.map((category) => {
                const subCategories = getSubCategories(category.slug);
                const hasSubs = subCategories.length > 0;
                const isExpanded = expandedCategory === category.slug;

                return (
                  <li key={category.slug} className="rounded-xl border border-border bg-bg-primary/50">
                    {hasSubs ? (
                      <div>
                        <div className="flex items-center gap-1 p-1.5">
                          <Link
                            href={getCategoryHref(category)}
                            onClick={closeMenu}
                            className="flex min-w-0 flex-1 items-center gap-3 rounded-lg px-2.5 py-2.5 text-sm font-medium text-text-primary transition-colors duration-200 hover:bg-bg-primary hover:text-deep-rose-gold"
                          >
                            <CategoryIcon icon={category.icon} />
                            <span className="truncate">{category.name}</span>
                          </Link>
                          <button
                            type="button"
                            onClick={() => setExpandedCategory((prev) => (prev === category.slug ? null : category.slug))}
                            aria-label={isExpanded ? `بستن زیرمجموعه‌های ${category.name}` : `نمایش زیرمجموعه‌های ${category.name}`}
                            aria-expanded={isExpanded}
                            aria-controls={`mobile-subcats-${category.slug}`}
                            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-text-secondary transition-colors hover:bg-bg-primary hover:text-deep-rose-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
                          >
                            <ChevronDownIcon className={`h-4 w-4 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`} />
                          </button>
                        </div>
                        <AnimatePresence initial={false}>
                          {isExpanded ? (
                            <motion.ul
                              id={`mobile-subcats-${category.slug}`}
                              initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={reduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                              transition={{ duration: 0.16, ease: "easeOut" }}
                              className="overflow-hidden border-t border-border/70 px-2 pb-2 pt-1"
                            >
                              <li>
                                <Link
                                  href={getCategoryHref(category)}
                                  onClick={closeMenu}
                                  className="flex items-center gap-2 rounded-lg px-2 py-2 text-[13px] font-medium text-deep-rose-gold transition-colors duration-200 hover:bg-bg-primary"
                                >
                                  مشاهده همه {category.name}
                                </Link>
                              </li>
                              {subCategories.map((sub) => (
                                <li key={sub.slug}>
                                  <Link
                                    href={getCategoryHref(sub)}
                                    onClick={closeMenu}
                                    className="flex items-center gap-2 rounded-lg px-2 py-2 text-[13px] text-text-secondary transition-colors duration-200 hover:bg-bg-primary hover:text-deep-rose-gold"
                                  >
                                    <CategoryIcon icon={sub.icon} className="h-3.5 w-3.5" />
                                    {sub.name}
                                  </Link>
                                </li>
                              ))}
                            </motion.ul>
                          ) : null}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <Link
                        href={getCategoryHref(category)}
                        onClick={closeMenu}
                        className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-text-primary transition-colors duration-200 hover:bg-bg-primary hover:text-deep-rose-gold"
                      >
                        <CategoryIcon icon={category.icon} />
                        {category.name}
                      </Link>
                    )}
                  </li>
                );
              })}
              <li className="mt-2 border-t border-border pt-2">
                <Link
                  href="/products"
                  onClick={closeMenu}
                  aria-current={pathname.startsWith("/products") ? "page" : undefined}
                  className={`flex items-center justify-between gap-3 rounded-xl border px-3 py-3 text-sm font-medium transition-colors duration-200 ${
                    productsActive && !pathname.startsWith("/gold-trade")
                      ? "border-accent bg-bg-primary text-deep-rose-gold"
                      : "border-border bg-bg-primary/60 text-text-primary hover:border-accent hover:text-deep-rose-gold"
                  }`}
                >
                  همه محصولات
                  {productsActive && !pathname.startsWith("/gold-trade") ? (
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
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
                    onClick={closeMenu}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-200 ${
                      active
                        ? "bg-bg-primary text-deep-rose-gold"
                        : "text-text-primary hover:bg-bg-primary"
                    }`}
                  >
                    {link.label}
                    {active ? <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" /> : null}
                  </Link>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  closeMenu();
                  onSearchOpen();
                }}
                className="block w-full rounded-lg px-3 py-2.5 text-start text-sm font-medium text-text-primary transition-colors duration-200 hover:bg-bg-primary"
              >
                جستجو
              </button>
              <Link
                href="/cart"
                onClick={closeMenu}
                aria-current={cartActive ? "page" : undefined}
                className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-200 ${
                  cartActive ? "bg-bg-primary text-deep-rose-gold" : "text-text-primary hover:bg-bg-primary"
                }`}
              >
                سبد خرید
                {cartActive ? <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" /> : null}
              </Link>
              <Link
                href="/wishlist"
                onClick={closeMenu}
                aria-current={wishlistActive ? "page" : undefined}
                className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-200 ${
                  wishlistActive ? "bg-bg-primary text-deep-rose-gold" : "text-text-primary hover:bg-bg-primary"
                }`}
              >
                علاقه‌مندی‌ها
                {wishlistActive ? <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" /> : null}
              </Link>
              <Link
                href="/account"
                onClick={closeMenu}
                className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-text-primary transition-colors duration-200 hover:bg-bg-primary"
              >
                حساب کاربری / ورود
              </Link>
                            {isAdmin ? (
                <Link
                  href="/admin"
                  onClick={closeMenu}
                  className="mt-1 flex items-center justify-between rounded-xl border border-deep-teal/20 bg-deep-teal/10 px-3 py-2.5 text-sm font-semibold text-deep-teal transition-colors duration-200 hover:bg-deep-teal hover:text-white"
                >
                  <span className="flex items-center gap-2">
                    <ShieldCheckIcon className="h-4 w-4" />
                    داشبورد ادمین
                  </span>
                  <span className="rounded-full bg-deep-teal/10 px-2 py-0.5 text-[10px] font-medium">مدیر</span>
                </Link>
              ) : null}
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
  const { data: session, status } = useSession();
  const isAdmin =
    status === "authenticated" && (session?.user as { role?: string | null } | undefined)?.role === "admin";

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-bg-secondary/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-4 sm:gap-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => setMobileOpen((value) => !value)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "بستن منو" : "باز کردن منو"}
          className={`${actionClass} lg:hidden`}
        >
          {mobileOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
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
            <span className="text-base font-semibold tracking-[0.22em] text-text-primary">DIBA</span>
            <span className="mt-1 hidden text-[9px] tracking-[0.3em] text-text-secondary xl:block">GOLD GALLERY</span>
          </span>
        </Link>

        <nav aria-label="منوی اصلی" className="mx-auto hidden items-center gap-1 whitespace-nowrap text-[13px] lg:flex xl:text-sm">
          <CategoriesMenu />
          {primaryNavLinks.map((link) => {
            const active = isActivePath(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-lg px-2 py-2 font-medium transition-colors duration-200 xl:px-3 ${
                  active
                    ? "bg-bg-primary text-deep-rose-gold"
                    : "text-text-primary hover:bg-bg-primary hover:text-deep-rose-gold"
                }`}
              >
                <span className="xl:hidden">{link.shortLabel}</span>
                <span className="hidden xl:inline">{link.label}</span>
                {active ? <span aria-hidden="true" className="absolute inset-x-2 bottom-1 h-0.5 rounded-full bg-accent/80 xl:inset-x-3" /> : null}
              </Link>
            );
          })}
          <MoreMenu links={secondaryNavLinks} />
          {secondaryNavLinks.map((link) => {
            const active = isActivePath(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative hidden rounded-lg px-3 py-2 font-medium transition-colors duration-200 xl:block ${
                  active
                    ? "bg-bg-primary text-deep-rose-gold"
                    : "text-text-primary hover:bg-bg-primary hover:text-deep-rose-gold"
                }`}
              >
                {link.label}
                {active ? <span aria-hidden="true" className="absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-accent/80" /> : null}
              </Link>
            );
          })}
        </nav>

        <div className="ms-auto flex min-w-0 shrink-0 items-center gap-0 sm:gap-1 lg:ms-0">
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
            className={`hidden lg:inline-flex ${actionClass} ${wishlistActive ? "bg-bg-primary text-deep-rose-gold" : ""}`}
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
          {isAdmin ? (
            <Link
              href="/admin"
              aria-label="پنل مدیریت"
              title="پنل مدیریت"
              className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full bg-deep-teal/10 text-deep-teal transition-colors duration-200 hover:bg-deep-teal hover:text-white lg:inline-flex"
            >
              <ShieldCheckIcon className="h-5 w-5" />
            </Link>
          ) : null}
          <AccountNavLink className={`hidden lg:inline-flex ${actionClass}`} />
          <CartCount />
        </div>
      </div>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onSearchOpen={() => setSearchOpen(true)}
        isAdmin={isAdmin}
      />
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
