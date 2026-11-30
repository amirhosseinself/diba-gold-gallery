import Link from "next/link";
import Image from "next/image";
import { ProductCard } from "@/components/storefront/ProductCard";
import { getCatalogProducts } from "@/server/products/repository";

export const instant = false;

export default async function HomePage() {
  const products = await getCatalogProducts();
  const featured = products.filter((p) => p.isPublished);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 space-y-16">
      {/* Announcement */}
      <div className="rounded-lg bg-duck-egg px-6 py-3 text-center text-sm text-text-primary border border-accent/30">
        قیمت طلا: ۲۵٬۹۹۷٬۰۰۰ تومان · تماس: ۰۲۸۳۳۳۵۲۹۰۱
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden rounded-2xl bg-surface border border-border">
        <div className="grid gap-0 md:grid-cols-2">
          <div className="relative h-[500px] md:h-[700px] overflow-hidden">
            <Image
              src="/placeholder-jewelry.svg"
              alt="Hero"
              width={1200}
              height={800}
              className="h-full w-full object-cover"
              loading="eager"
              priority
            />
          </div>
          <div className="flex flex-col justify-center px-6 py-12 md:px-12 md:py-20 space-y-6">
            <p className="text-sm uppercase tracking-widest text-accent font-medium">DIBA</p>
            <h1 className="text-3xl font-semibold leading-tight md:text-5xl text-text-primary">
              طلاهای خاص و مدرن
            </h1>
            <p className="text-base text-text-secondary max-w-xs md:max-w-lg">
              مجموعه‌ای منتخب از جواهرات ۱۸ عیار با طراحی مدرن و عیار دقیق.
            </p>
            <div className="flex gap-3">
              <Link
                href="/products"
                className="inline-flex items-center justify-center rounded-md bg-text-primary px-6 py-3 text-sm text-bg-secondary hover:bg-deep-rose-gold transition-colors"
              >
                مشاهده محصولات
              </Link>
              <Link
                href="/collections"
                className="inline-flex items-center justify-center rounded-md border border-border px-6 py-3 text-sm text-text-primary hover:bg-bg-secondary transition-colors"
              >
                کالکشن‌ها
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-text-primary">دسته‌بندی‌ها</h2>
          <Link href="/categories" className="text-sm text-accent hover:underline">
            مشاهده همه →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {["انگشتر", "گردنبند", "گوشواره", "دستبند"].map((c) => (
            <Link
              key={c}
              href={`/categories/${encodeURIComponent(c)}`}
              className="rounded-xl bg-bg-secondary p-8 text-center text-sm font-medium border border-border hover:border-accent/50 hover:bg-duck-egg/30 transition-all"
            >
              {c}
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-text-primary">منتخب‌ها</h2>
          <Link href="/products" className="text-sm text-accent hover:underline">
            مشاهده همه →
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Trust */}
      <section className="rounded-2xl bg-duck-egg/40 p-8 text-center text-sm text-text-primary border border-accent/30">
        گالری طلای دیبا · قزوین، مرکز خرید ایرانیان، طبقه سوم، پلاک ۷۹ · ۰۲۸۳۳۳۵۲۹۰۱
      </section>
    </div>
  );
}