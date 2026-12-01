import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/storefront/ProductCard";
import { getCatalogProducts } from "@/server/products/repository";
import { ArrowLeftIcon, CheckIcon, MapPinIcon, PhoneIcon } from "@/components/ui/icons";

export const instant = false;

const categories = [
  { name: "انگشتر", hint: "حلقه و انگشتر" },
  { name: "گردنبند", hint: "گردنبند و آویز" },
  { name: "گوشواره", hint: "گوشواره و میخ" },
  { name: "دستبند", hint: "دستبند و النگو" },
];

export default async function HomePage() {
  const products = await getCatalogProducts();
  const featured = products.filter((product) => product.isPublished).slice(0, 8);

  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-8 sm:px-6 lg:px-8 lg:space-y-20">
      {/* Announcement */}
      <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-accent/25 bg-duck-egg/60 px-5 py-3 text-center text-xs text-text-primary sm:flex-row sm:gap-4 sm:text-sm">
        <span className="inline-flex items-center gap-2">
          <MapPinIcon className="h-4 w-4 text-deep-rose-gold" />
          قزوین، مرکز خرید ایرانیان، طبقه سوم، پلاک ۷۹
        </span>
        <span aria-hidden="true" className="hidden text-border sm:inline">
          |
        </span>
        <a
          href="tel:+982833352901"
          className="inline-flex items-center gap-2 py-0.5 font-medium transition-colors duration-200 hover:text-deep-rose-gold"
          dir="ltr"
        >
          <PhoneIcon className="h-4 w-4 text-deep-rose-gold" />
          ۰۲۸۳۳۳۵۲۹۰۱
        </a>
      </div>

      {/* Hero */}
      <section className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
        <div className="grid lg:grid-cols-2">
          <div className="flex flex-col justify-center gap-5 px-6 py-10 sm:px-10 sm:py-14 lg:px-12 lg:py-16">
            <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-deep-rose-gold">
              DIBA · GOLD GALLERY
            </p>
            <h1 className="text-3xl font-semibold leading-[1.25] text-text-primary sm:text-4xl lg:text-5xl">
              طلاهای خاص و مدرن
            </h1>
            <p className="max-w-md text-sm leading-7 text-text-secondary sm:text-base">
              مجموعه‌ای منتخب از جواهرات ۱۸ عیار با طراحی مدرن، عیار دقیق و اصالت
              تضمین‌شده؛ ساخته‌شده برای لحظه‌های ماندگار.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/products"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-deep-teal px-6 text-sm font-medium text-on-dark transition-colors duration-200 hover:bg-deep-rose-gold"
              >
                مشاهده محصولات
                <ArrowLeftIcon className="h-4 w-4" />
              </Link>
              <Link
                href="/collections"
                className="inline-flex h-11 items-center justify-center rounded-xl border border-border px-6 text-sm font-medium text-text-primary transition-colors duration-200 hover:border-accent hover:bg-bg-primary"
              >
                کالکشن‌ها
              </Link>
            </div>
          </div>

          <div className="relative min-h-[280px] bg-bg-primary sm:min-h-[380px] lg:min-h-[560px]">
            <Image
              src="/images/editorial/hero.jpg"
              alt="جواهرات ۱۸ عیار گالری دیبا"
              width={1600}
              height={1082}
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-deep-rose-gold">
              Collections
            </p>
            <h2 className="mt-1 text-xl font-semibold text-text-primary sm:text-2xl">
              دسته‌بندی‌ها
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 py-1 text-sm font-medium text-deep-rose-gold transition-colors duration-200 hover:text-text-primary"
          >
            مشاهده همه
            <ArrowLeftIcon className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {categories.map((category) => {
            const count = products.filter(
              (product) => product.isPublished && product.category === category.name
            ).length;

            return (
              <Link
                key={category.name}
                href={`/products?category=${encodeURIComponent(category.name)}`}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface px-4 py-5 transition-colors duration-200 hover:border-accent sm:px-5 sm:py-6"
              >
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-text-primary transition-colors duration-200 group-hover:text-deep-rose-gold sm:text-base">
                    {category.name}
                  </span>
                  <span className="mt-1 block text-[11px] text-text-secondary">
                    {count > 0
                      ? `${new Intl.NumberFormat("fa-IR").format(count)} محصول`
                      : category.hint}
                  </span>
                </span>
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-text-secondary transition-colors duration-200 group-hover:border-accent group-hover:text-deep-rose-gold">
                  <ArrowLeftIcon className="h-4 w-4" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured products */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-deep-rose-gold">
              Selected
            </p>
            <h2 className="mt-1 text-xl font-semibold text-text-primary sm:text-2xl">
              منتخب‌ها
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 py-1 text-sm font-medium text-deep-rose-gold transition-colors duration-200 hover:text-text-primary"
          >
            مشاهده همه
            <ArrowLeftIcon className="h-4 w-4" />
          </Link>
        </div>

        {featured.length === 0 ? (
          <div className="rounded-2xl border border-border bg-surface px-6 py-16 text-center text-sm text-text-secondary">
            به‌زودی محصولات جدید در این بخش نمایش داده می‌شوند.
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Trust */}
      <section className="grid gap-3 rounded-2xl border border-accent/25 bg-duck-egg/40 p-5 sm:grid-cols-3 sm:gap-4 sm:p-6">
        {[
          "عیار ۱۸ و اصالت تضمین‌شده",
          "مشاوره تخصصی پیش از خرید",
          "بازدید حضوری در گالری دیبا",
        ].map((item) => (
          <div key={item} className="flex items-center gap-2.5 text-sm text-text-primary">
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface text-deep-rose-gold">
              <CheckIcon className="h-4 w-4" />
            </span>
            {item}
          </div>
        ))}
      </section>
    </div>
  );
}
