import Link from "next/link";
import { ProductCard } from "@/components/storefront/ProductCard";
import { getCatalogProducts } from "@/server/products/repository";

export const instant = false;

export default async function HomePage() {
  const products = await getCatalogProducts();
  const featured = products.filter((p) => p.isPublished);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 space-y-12">
      {/* Announcement */}
      <div className="rounded-md bg-duck-egg/60 px-4 py-2 text-center text-sm text-text-primary">
        قیمت طلا: ۲۵٬۹۹۷٬۰۰۰ تومان · تماس: ۰۲۸۳۳۳۵۲۹۰۱
      </div>

      {/* Hero */}
      <section className="grid gap-6 md:grid-cols-2 md:items-center">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-widest text-text-secondary">DIBA</p>
          <h1 className="text-3xl font-semibold leading-tight md:text-5xl">
            طلاهای خاص و مدرن
          </h1>
          <p className="text-base text-text-secondary">
            مجموعه‌ای منتخب از جواهرات ۱۸ عیار با طراحی مدرن و عیار دقیق.
          </p>
          <Link
            href="/products"
            className="inline-flex items-center rounded-md bg-text-primary px-5 py-2 text-sm text-bg-secondary"
          >
            مشاهده محصولات
          </Link>
        </div>
        <div className="overflow-hidden rounded-2xl bg-bg-secondary">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/placeholder-jewelry.svg" alt="Hero" className="h-full w-full object-cover" />
        </div>
      </section>

      {/* Categories */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">دسته‌بندی‌ها</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {["انگشتر", "گردنبند", "گوشواره", "دستبند"].map((c) => (
            <a
              key={c}
              href={`/products?category=${encodeURIComponent(c)}`}
              className="rounded-lg bg-bg-secondary p-6 text-center text-sm font-medium hover:bg-duck-egg/40"
            >
              {c}
            </a>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">منتخب‌ها</h2>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Trust */}
      <section className="rounded-2xl bg-duck-egg/40 p-6 text-center text-sm text-text-primary">
        گالری طلای دیبا · قزوین، مرکز خرید ایرانیان، طبقه سوم، پلاک ۷۹ · ۰۲۸۳۳۳۵۲۹۰۱
      </section>
    </div>
  );
}