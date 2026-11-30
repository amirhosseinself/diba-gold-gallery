"use client";

import Link from "next/link";
import { useState } from "react";
import { CartIconButton } from "@/components/layout/CartIcon";

const categories = ["انگشتر", "گردنبند", "گوشواره", "دستبند"];

export function Header() {
  const [megaOpen, setMegaOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg-secondary/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold tracking-wide text-text-primary">
          DIBA
        </Link>

        {/* Main Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-8 text-sm md:flex">
          {categories.map((cat) => (
            <button
              key={cat}
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
              onFocus={() => setMegaOpen(true)}
              onBlur={() => setMegaOpen(false)}
              className="relative group text-text-primary hover:text-accent focus:text-accent transition-colors cursor-pointer"
              aria-haspopup="true"
            >
              {cat}
            </button>
          ))}
          <Link href="/collections" className="hover:text-accent focus:text-accent">کالکشن‌ها</Link>
          <Link href="/blog" className="hover:text-accent focus:text-accent">بلاگ</Link>
          <Link href="/about" className="hover:text-accent focus:text-accent">درباره ما</Link>
        </nav>

        {/* Right side: Search, Wishlist, Cart */}
        <div className="flex items-center gap-4 text-sm">
          <Link href="/search" aria-label="Search" className="hover:text-accent focus:text-accent">
            جستجو
          </Link>
          <Link href="/wishlist" aria-label="Wishlist" className="hover:text-accent focus:text-accent">
            علاقه‌مندی
          </Link>
          <CartIconButton />
        </div>

        {/* Mega Menu Overlay */}
        {megaOpen && (
          <div className="absolute top-full left-0 right-0 z-40 mt-2 rounded-lg bg-surface border border-border shadow-lg py-4">
            <div className="mx-auto max-w-7xl px-4 grid grid-cols-2 gap-6 md:grid-cols-4">
              {categories.map((cat) => (
                <div key={cat} className="space-y-2">
                  <p className="text-sm font-medium text-text-secondary">{cat}</p>
                  <Link
                    href={`/categories/${encodeURIComponent(cat)}`}
                    className="text-sm text-text-primary hover:text-accent focus:text-accent"
                  >
                    مشاهده همه
                  </Link>
                </div>
              ))}
              <div className="space-y-2">
                <p className="text-sm font-medium text-text-secondary">کالکشن‌ها</p>
                <Link href="/collections" className="text-sm text-text-primary hover:text-accent focus:text-accent">
                  مشاهده همه
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}