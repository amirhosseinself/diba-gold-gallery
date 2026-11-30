import Link from "next/link";
import { CartCount } from "@/components/layout/CartCount";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg-secondary/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-lg font-semibold tracking-wide text-text-primary">
          DIBA
        </Link>
        <nav className="hidden items-center gap-6 text-sm md:flex" aria-label="Main navigation">
          <Link href="/products" className="hover:text-accent">محصولات</Link>
          <Link href="/collections" className="hover:text-accent">کالکشن‌ها</Link>
          <Link href="/blog" className="hover:text-accent">بلاگ</Link>
          <Link href="/about" className="hover:text-accent">درباره ما</Link>
        </nav>
        <div className="flex items-center gap-4 text-sm">
          <Link href="/search" aria-label="Search">جستجو</Link>
          <Link href="/wishlist" aria-label="Wishlist">علاقه‌مندی</Link>
          <CartCount />
          <Link href="/account" aria-label="Account">حساب</Link>
        </div>
      </div>
    </header>
  );
}