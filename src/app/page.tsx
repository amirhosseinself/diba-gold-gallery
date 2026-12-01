import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/storefront/ProductCard";
import { ProductRail } from "@/components/storefront/ProductRail";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { getCatalogProducts } from "@/server/products/repository";
import { getCollections } from "@/server/collections/repository";
import { faqs } from "@/features/content/faq";
import {
  ArrowLeftIcon,
  CheckIcon,
  GemIcon,
  InstagramIcon,
  MapPinIcon,
  PhoneIcon,
  SearchIcon,
  ShieldCheckIcon,
  SparklesIcon,
  TruckIcon,
} from "@/components/ui/icons";

export const instant = false;

const categories = [
  {
    name: "انگشتر",
    hint: "حلقه و انگشتر",
    image: "/images/products/ring-minimal.jpg",
  },
  {
    name: "گردنبند",
    hint: "گردنبند و آویز",
    image: "/images/products/necklace-moon.jpg",
  },
  {
    name: "گوشواره",
    hint: "گوشواره و میخ",
    image: "/images/products/earring-hoop.jpg",
  },
  {
    name: "دستبند",
    hint: "دستبند و النگو",
    image: "/images/products/bracelet-chain.jpg",
  },
];

const values = [
  {
    title: "اصالت تضمین‌شده",
    description: "تمام قطعات ۱۸ عیار با مشخصات عیار و وزن شفاف.",
    icon: ShieldCheckIcon,
  },
  {
    title: "ظرافت در ساخت",
    description: "طراحی مدرن با پرداخت دقیق و جزئیات تمیز.",
    icon: GemIcon,
  },
  {
    title: "ارسال امن",
    description: "هماهنگی ارسال مطمئن به سراسر کشور.",
    icon: TruckIcon,
  },
  {
    title: "مشاوره تخصصی",
    description: "همراهی پیش و پس از انتخاب قطعه.",
    icon: PhoneIcon,
  },
];

const instagramImages = [
  "/images/editorial/hero.jpg",
  "/images/editorial/about.jpg",
  "/images/editorial/blog-1.jpg",
  "/images/editorial/blog-2.jpg",
  "/images/editorial/stores.jpg",
  "/images/editorial/collection-modern.jpg",
];

export default async function HomePage() {
  const [products, collections] = await Promise.all([
    getCatalogProducts(),
    getCollections(),
  ]);

  const published = products.filter((product) => product.isPublished);
  const latest = published.slice(0, 4);
  const latestIds = new Set(latest.map((product) => product.id));
  const curated = published.filter(
    (product) => !latestIds.has(product.id) && product.isAvailable,
  );
  const railProducts =
    curated.length >= 4 ? curated.slice(0, 8) : published.slice(0, 8);
  const featuredCollections = collections.slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6 lg:space-y-14 lg:px-8">
      {/* Announcement */}
      <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 rounded-xl border border-accent/25 bg-duck-egg/60 px-5 py-3 text-center text-xs text-text-primary sm:text-sm">
        <span className="inline-flex items-center gap-2">
          <TruckIcon className="h-4 w-4 text-deep-rose-gold" />
          ارسال امن به سراسر کشور
        </span>
        <span aria-hidden="true" className="hidden text-border sm:inline">
          |
        </span>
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
              مجموعه‌ای منتخب از جواهرات ۱۸ عیار با طراحی مدرن، عیار دقیق و
              اصالت تضمین‌شده؛ ساخته‌شده برای لحظه‌های ماندگار.
            </p>

            <form action="/search" role="search" className="relative max-w-md">
              <label htmlFor="home-search" className="sr-only">
                جستجو در محصولات
              </label>
              <SearchIcon
                className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary"
                aria-hidden="true"
              />
              <input
                id="home-search"
                name="q"
                type="search"
                placeholder="جستجو در محصولات..."
                className="h-12 w-full rounded-xl border border-border bg-bg-primary/60 pe-24 ps-11 text-sm text-text-primary placeholder:text-text-secondary/70 transition-colors duration-200 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
              />
              <button
                type="submit"
                className="absolute end-1.5 top-1.5 h-9 rounded-lg bg-deep-teal px-4 text-xs font-medium text-on-dark transition-colors duration-200 hover:bg-deep-rose-gold"
              >
                جستجو
              </button>
            </form>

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

          <div className="relative min-h-[300px] overflow-hidden bg-bg-primary sm:min-h-[400px] lg:min-h-[580px]">
            <Image
              src="/images/editorial/hero.jpg"
              alt="جواهرات ۱۸ عیار گالری دیبا"
              width={1600}
              height={1082}
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-text-primary/55 via-text-primary/10 to-transparent p-5 sm:p-6">
              <p className="text-[10px] uppercase tracking-[0.3em] text-white/75">
                Diba Collection
              </p>
              <p className="mt-1 text-sm font-medium text-white">
                ظرافت در جزئیات، اعتماد در انتخاب
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="space-y-4 sm:space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-deep-rose-gold sm:text-[11px]">
              Categories
            </p>
            <h2 className="mt-1 text-lg font-semibold text-text-primary sm:text-2xl">
              دسته‌بندی‌ها
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 py-1 text-xs font-medium text-deep-rose-gold transition-colors duration-200 hover:text-text-primary sm:text-sm"
          >
            مشاهده همه
            <ArrowLeftIcon className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {categories.map((category, index) => {
            const count = published.filter(
              (product) => product.category === category.name,
            ).length;

            return (
              <Link
                key={category.name}
                href={`/products?category=${encodeURIComponent(category.name)}`}
                className="group relative overflow-hidden rounded-[1.5rem] border border-border bg-surface shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-[0_24px_50px_-30px_rgba(64,84,84,0.55)]"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-bg-primary">
                  <Image
                    src={category.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-text-primary/90 via-text-primary/25 to-transparent" />
                  <span className="absolute end-3 top-3 text-[9px] font-medium tracking-[0.24em] text-white/55 sm:end-4 sm:top-4 sm:text-[10px]">
                    {new Intl.NumberFormat("fa-IR", { minimumIntegerDigits: 2 }).format(
                      index + 1,
                    )}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 sm:gap-3 sm:p-4">
                    <div className="min-w-0">
                      <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-2 py-0.5 text-[9px] text-white/85 backdrop-blur-sm sm:text-[10px]">
                        {count > 0
                          ? `${new Intl.NumberFormat("fa-IR").format(count)} محصول`
                          : category.hint}
                      </span>
                      <h3 className="mt-1.5 text-sm font-semibold text-white sm:mt-2 sm:text-lg">
                        {category.name}
                      </h3>
                      <p className="mt-0.5 hidden text-[11px] text-white/65 sm:block">
                        {category.hint}
                      </p>
                    </div>
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-sm transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-text-primary sm:h-9 sm:w-9">
                      <ArrowLeftIcon className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Curated products rail */}
      <ProductRail
        eyebrow="Curated"
        title="پیشنهادهای دیبا"
        description="انتخابی متعادل از طرح‌های شاخص دیبا برای استفاده روزمره و مناسبت‌ها."
        products={railProducts}
      />

      {/* Collections */}
      {featuredCollections.length > 0 ? (
        <section className="space-y-4 sm:space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-deep-rose-gold sm:text-[11px]">
                Collections
              </p>
              <h2 className="mt-1 text-lg font-semibold text-text-primary sm:text-2xl">
                کالکشن‌های منتخب
              </h2>
            </div>
            <Link
              href="/collections"
              className="inline-flex items-center gap-1.5 py-1 text-xs font-medium text-deep-rose-gold transition-colors duration-200 hover:text-text-primary sm:text-sm"
            >
              همه کالکشن‌ها
              <ArrowLeftIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredCollections.map((collection) => (
              <Link
                key={collection.id}
                href={`/collections/${collection.slug}`}
                className="group relative overflow-hidden rounded-2xl border border-border bg-bg-primary shadow-sm transition-shadow duration-300 hover:shadow-[0_20px_45px_-28px_rgba(64,84,84,0.55)]"
              >
                <div className="relative aspect-[4/5]">
                  <Image
                    src={collection.image || "/placeholder-jewelry.svg"}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-text-primary/80 via-text-primary/15 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <h3 className="text-base font-semibold text-white sm:text-lg">
                      {collection.name}
                    </h3>
                    {collection.description ? (
                      <p className="mt-1 line-clamp-2 text-[11px] leading-5 text-white/80 sm:mt-1.5 sm:text-xs sm:leading-6">
                        {collection.description}
                      </p>
                    ) : null}
                    <span className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-medium text-white sm:mt-3 sm:text-xs">
                      مشاهده کالکشن
                      <ArrowLeftIcon className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {/* Story */}
      <section className="grid items-center gap-6 overflow-hidden rounded-[2rem] border border-border bg-bg-secondary p-5 sm:p-8 lg:grid-cols-2 lg:p-10">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-bg-primary lg:aspect-[5/4]">
          <Image
            src="/images/editorial/about.jpg"
            alt="ظرافت ساخت جواهرات دیبا"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="absolute bottom-4 start-4 rounded-xl bg-surface/90 px-4 py-3 shadow-sm backdrop-blur">
            <p className="text-[10px] uppercase tracking-[0.22em] text-deep-rose-gold">
              18K Gold
            </p>
            <p className="mt-1 text-sm font-medium text-text-primary">
              ظرافت در هر جزئیات
            </p>
          </div>
        </div>
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-deep-rose-gold">
            Our Story
          </p>
          <h2 className="mt-3 text-2xl font-semibold leading-snug text-text-primary sm:text-3xl">
            طلا، روایتگر لحظه‌های شما
          </h2>
          <p className="mt-4 text-sm leading-8 text-text-secondary sm:text-base">
            در دیبا گالری، هر قطعه با نگاه به جزئیات انتخاب می‌شود؛ از فرم و
            پرداخت سطح تا تناسب وزن و راحتی استفاده. هدف ما این است که جواهر شما
            سال‌ها همراه روزهای مهم زندگی‌تان بماند.
          </p>
          <ul className="mt-5 space-y-3">
            {[
              "طلای ۱۸ عیار با مشخصات شفاف",
              "طراحی مدرن و قابل استفاده روزمره",
              "همراهی و مشاوره پیش از انتخاب",
            ].map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-text-primary"
              >
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-duck-egg/70 text-deep-teal">
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <Link
            href="/about"
            className="mt-7 inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border px-6 text-sm font-medium text-text-primary transition-colors duration-200 hover:border-accent hover:text-deep-rose-gold"
          >
            درباره دیبا گالری
            <ArrowLeftIcon className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* New arrivals */}
      {latest.length > 0 ? (
        <section className="space-y-4 sm:space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-deep-rose-gold sm:text-[11px]">
                New Arrivals
              </p>
              <h2 className="mt-1 text-lg font-semibold text-text-primary sm:text-2xl">
                تازه رسیده‌ها
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 py-1 text-xs font-medium text-deep-rose-gold transition-colors duration-200 hover:text-text-primary sm:text-sm"
            >
              مشاهده همه
              <ArrowLeftIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 lg:gap-5">
            {latest.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      ) : null}

      {/* Trust */}
      <section className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {values.map((value) => (
          <article
            key={value.title}
            className="rounded-2xl border border-border bg-surface p-4 shadow-sm sm:p-5"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-bg-primary text-deep-rose-gold">
              <value.icon className="h-5 w-5" />
            </span>
            <h3 className="mt-3 text-sm font-semibold text-text-primary">
              {value.title}
            </h3>
            <p className="mt-1.5 text-xs leading-6 text-text-secondary">
              {value.description}
            </p>
          </article>
        ))}
      </section>

      {/* FAQ */}
      <section className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-12">
        <div className="lg:sticky lg:top-24">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-deep-rose-gold">
            FAQ
          </p>
          <h2 className="mt-1 text-xl font-semibold text-text-primary sm:text-2xl">
            پرسش‌های پرتکرار
          </h2>
          <p className="mt-3 text-sm leading-7 text-text-secondary">
            پاسخ کوتاه به سؤال‌هایی که پیش از خرید طلا بیشتر پرسیده می‌شود. اگر
            پاسخ خود را پیدا نکردید، خوشحال می‌شویم کمک کنیم.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/faq"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-border px-5 text-sm font-medium text-text-primary transition-colors duration-200 hover:border-accent hover:text-deep-rose-gold"
            >
              همه سؤالات
              <ArrowLeftIcon className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-10 items-center justify-center rounded-xl bg-deep-teal px-5 text-sm font-medium text-on-dark transition-colors duration-200 hover:bg-deep-rose-gold"
            >
              تماس با ما
            </Link>
          </div>
        </div>
        <FaqAccordion items={faqs.slice(0, 4)} defaultOpen={0} />
      </section>

      {/* Instagram */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-deep-rose-gold">
              Instagram
            </p>
            <h2 className="mt-1 text-xl font-semibold text-text-primary sm:text-2xl">
              دیبا در اینستاگرام
            </h2>
          </div>
          <a
            href="https://instagram.com/diba_gold_gallery"
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 py-1 text-sm font-medium text-deep-rose-gold transition-colors duration-200 hover:text-text-primary"
            dir="ltr"
          >
            <InstagramIcon className="h-4 w-4" />
            @diba_gold_gallery
          </a>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:gap-3 md:grid-cols-6">
          {instagramImages.map((src) => (
            <a
              key={src}
              href="https://instagram.com/diba_gold_gallery"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="مشاهده دیبا گالری در اینستاگرام"
              className="group relative aspect-square overflow-hidden rounded-xl bg-bg-primary"
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="(min-width: 768px) 16vw, 33vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-text-primary/45 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <InstagramIcon className="h-6 w-6 text-white" />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Visit CTA */}
      <section className="relative overflow-hidden rounded-[2rem] bg-deep-teal px-6 py-10 text-on-dark sm:px-10 lg:px-12">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -end-20 -top-20 h-64 w-64 rounded-full border border-white/10"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -start-16 h-56 w-56 rounded-full border border-white/10"
        />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-white/70">
              <SparklesIcon className="h-4 w-4 text-accent" />
              Visit Diba
            </p>
            <h2 className="mt-3 text-2xl font-semibold leading-snug sm:text-3xl">
              برای دیدن از نزدیک، منتظر شما هستیم
            </h2>
            <p className="mt-3 text-sm leading-7 text-white/75">
              قزوین، مرکز خرید ایرانیان، طبقه سوم، پلاک ۷۹ — پیش از مراجعه برای
              بررسی موجودی تماس بگیرید.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/stores"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-medium text-deep-teal transition-colors duration-200 hover:bg-warm-rose-gold hover:text-white"
            >
              <MapPinIcon className="h-4 w-4" />
              مسیر و فروشگاه
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-white/25 px-6 text-sm font-medium text-white transition-colors duration-200 hover:border-white/60 hover:bg-white/10"
            >
              تماس با ما
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
