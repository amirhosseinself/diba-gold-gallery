import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/storefront/ProductCard";
import { ProductRail } from "@/components/storefront/ProductRail";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { getCatalogProducts } from "@/server/products/repository";
import { getCollections } from "@/server/collections/repository";
import { faqs } from "@/features/content/faq";
import type { Product } from "@/features/products/types";
import {
  ArrowLeftIcon,
  CheckIcon,
  GemIcon,
  InstagramIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldCheckIcon,
  SparklesIcon,
  TruckIcon,
} from "@/components/ui/icons";

export const instant = false;

const faNumber = new Intl.NumberFormat("fa-IR");

const categories = [
  {
    name: "سرویس",
    hint: "نیم‌ست و ست کامل",
    image: "/images/editorial/collection-bridal.jpg",
  },
  {
    name: "گردنبند",
    hint: "گردنبند و آویز",
    image: "/images/products/necklace-moon.jpg",
  },
  {
    name: "آویز",
    hint: "آویز، چارم و گوشواره",
    image: "/images/editorial/collection-heritage.jpg",
  },
  {
    name: "دستبند",
    hint: "دستبند، بنگل و بندی",
    image: "/images/products/bracelet-chain.jpg",
  },
  {
    name: "انگشتر",
    hint: "حلقه و انگشتر",
    image: "/images/products/ring-minimal.jpg",
  },
  {
    name: "پیرسینگ",
    hint: "جواهر بدنه و گوش",
    image: "/images/products/earring-stud.jpg",
  },
  {
    name: "مردونه",
    hint: "مجموعه آقایان",
    image: "/images/editorial/stores.jpg",
  },
  {
    name: "سکه",
    hint: "سکه و گرمی",
    image: "/images/editorial/collection-modern.jpg",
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
  const featured = published.find((product) => product.isAvailable) ?? published[0];

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-deep-teal">
        <Image
          src="/images/editorial/hero.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hero-media object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-l from-[#17211f]/95 via-[#223030]/80 to-[#2b3a3a]/40"
        />
        <div aria-hidden="true" className="hero-grain absolute inset-0" />

        <div className="relative mx-auto flex h-[calc(100dvh-4rem)] max-w-7xl flex-col justify-between px-4 pb-6 pt-12 sm:px-6 sm:pb-8 sm:pt-16 lg:h-[calc(100vh-4rem)] lg:px-8 lg:pt-20">
          <div className="grid flex-1 items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="max-w-xl">
              <p className="hero-reveal hero-reveal-1 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.34em] text-warm-rose-gold">
                <span aria-hidden="true" className="h-px w-8 bg-warm-rose-gold/70" />
                DIBA · GOLD GALLERY
              </p>
              <h1 className="hero-reveal hero-reveal-2 mt-5 text-4xl font-semibold leading-[1.2] text-white sm:text-5xl lg:text-[3.6rem] lg:leading-[1.15]">
                طلا، به روایت دیبا
              </h1>
              <p className="hero-reveal hero-reveal-3 mt-5 max-w-md text-sm leading-8 text-white/75 sm:text-base">
                مجموعه‌ای منتخب از جواهرات ۱۸ عیار با طراحی مدرن، عیار دقیق و
                اصالت تضمین‌شده؛ ساخته‌شده برای لحظه‌های ماندگار.
              </p>

              <div className="hero-reveal hero-reveal-4 mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/products"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-warm-rose-gold px-6 text-sm font-medium text-[#2a2420] transition-colors duration-200 hover:bg-[#d9b291]"
                >
                  مشاهده محصولات
                  <ArrowLeftIcon className="h-4 w-4" />
                </Link>
                <Link
                  href="/collections"
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-white/35 px-6 text-sm font-medium text-white transition-colors duration-200 hover:border-white/60 hover:bg-white/10"
                >
                  کالکشن‌ها
                </Link>
              </div>

              <ul className="hero-reveal hero-reveal-5 mt-10 flex flex-wrap gap-x-8 gap-y-3 text-xs text-white/75">
                <li className="inline-flex items-center gap-2">
                  <ShieldCheckIcon className="h-4 w-4 text-warm-rose-gold" />
                  ضمانت اصالت
                </li>
                <li className="inline-flex items-center gap-2">
                  <GemIcon className="h-4 w-4 text-warm-rose-gold" />
                  عیار ۱۸
                </li>
                <li className="inline-flex items-center gap-2">
                  <TruckIcon className="h-4 w-4 text-warm-rose-gold" />
                  ارسال بیمه‌شده
                </li>
              </ul>
            </div>

            {featured ? (
              <div className="hidden lg:flex lg:items-end lg:justify-end">
                <HeroProductCard product={featured} />
              </div>
            ) : null}
          </div>

          {featured ? (
            <div className="mt-10 lg:hidden">
              <HeroProductCard product={featured} />
            </div>
          ) : null}

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-4 text-[11px] text-white/70 sm:text-xs">
            <span className="inline-flex items-center gap-2">
              <MapPinIcon className="h-4 w-4 text-warm-rose-gold" />
              قزوین، مرکز خرید ایرانیان، طبقه سوم، پلاک ۷۹
            </span>
            <a
              href="tel:+982833352901"
              dir="ltr"
              className="inline-flex items-center gap-2 py-0.5 transition-colors duration-200 hover:text-white"
            >
              <PhoneIcon className="h-4 w-4 text-warm-rose-gold" />
              ۰۲۸۳۳۳۵۲۹۰۱
            </a>
            <span className="hidden items-center gap-2 sm:inline-flex">
              <TruckIcon className="h-4 w-4 text-warm-rose-gold" />
              ارسال امن به سراسر کشور
            </span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 lg:space-y-20 lg:px-8 lg:py-20">
        {/* Categories */}
        <section className="space-y-6 sm:space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4 fade-up">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-deep-rose-gold sm:text-[11px]">
                Categories
              </p>
              <h2 className="mt-1.5 text-xl font-semibold text-text-primary sm:text-3xl fade-up-delay-1">
                دسته‌بندی‌ها
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 py-1 text-xs font-medium text-deep-rose-gold transition-colors duration-200 hover:text-text-primary sm:text-sm fade-up-delay-2"
            >
              مشاهده همه
              <ArrowLeftIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {categories.map((category, index) => {
              const count = published.filter(
                (product) => product.category === category.name,
              ).length;

              return (
                <Link
                  key={category.name}
                  href={`/products?category=${encodeURIComponent(category.name)}`}
                  className="group relative overflow-hidden rounded-[2rem] border border-border bg-surface shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-accent hover:shadow-[0_32px_64px_-32px_rgba(64,84,84,0.45)]"
                  style={{ animation: `fade-in-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) both ${0.1 * (index + 1)}s` }}
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-bg-primary">
                    <Image
                      src={category.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 25vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-text-primary/95 via-text-primary/20 to-transparent transition-opacity duration-300 group-hover:from-text-primary" />
                    <span className="absolute end-4 top-4 text-[10px] font-medium tracking-[0.24em] text-white/50 sm:end-5 sm:top-5 sm:text-[11px]">
                      {faNumber.format(index + 1).padStart(2, "۰")}
                    </span>
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:gap-4 sm:p-6">
                      <div className="min-w-0">
                        <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[9px] text-white/90 backdrop-blur-md sm:text-[10px]">
                          {count > 0
                            ? `${faNumber.format(count)} محصول`
                            : category.hint}
                        </span>
                        <h3 className="mt-2 text-base font-semibold text-white sm:mt-2.5 sm:text-xl">
                          {category.name}
                        </h3>
                        <p className="mt-1 hidden text-xs text-white/70 sm:block">
                          {category.hint}
                        </p>
                      </div>
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-text-primary sm:h-11 sm:w-11">
                        <ArrowLeftIcon className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-1" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Curated products rail */}
        <section className="fade-up">
          <ProductRail
            eyebrow="Curated"
            title="پیشنهادهای دیبا"
            description="انتخابی متعادل از طرح‌های شاخص دیبا برای استفاده روزمره و مناسبت‌ها."
            products={railProducts}
          />
        </section>

        {/* Collections */}
        {featuredCollections.length > 0 ? (
          <section className="space-y-6 sm:space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4 fade-up">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-deep-rose-gold sm:text-[11px]">
                  Collections
                </p>
                <h2 className="mt-1.5 text-xl font-semibold text-text-primary sm:text-3xl fade-up-delay-1">
                  کالکشن‌های منتخب
                </h2>
              </div>
              <Link
                href="/collections"
                className="inline-flex items-center gap-1.5 py-1 text-xs font-medium text-deep-rose-gold transition-colors duration-200 hover:text-text-primary sm:text-sm fade-up-delay-2"
              >
                همه کالکشن‌ها
                <ArrowLeftIcon className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featuredCollections.map((collection, index) => (
                <Link
                  key={collection.id}
                  href={`/collections/${collection.slug}`}
                  className="group relative overflow-hidden rounded-[2rem] border border-border bg-bg-primary shadow-sm transition-all duration-500 hover:shadow-[0_32px_64px_-32px_rgba(64,84,84,0.45)]"
                  style={{ animation: `fade-in-up 0.5s cubic-bezier(0.16, 1, 0.3, 1) both ${0.12 * (index + 1)}s` }}
                >
                  <div className="relative aspect-[4/5]">
                    <Image
                      src={collection.image || "/placeholder-jewelry.svg"}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-text-primary/95 via-text-primary/20 to-transparent transition-opacity duration-300 group-hover:from-text-primary" />
                    <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                      <h3 className="text-lg font-semibold text-white sm:text-2xl">
                        {collection.name}
                      </h3>
                      {collection.description ? (
                        <p className="mt-2 line-clamp-2 text-xs leading-6 text-white/80 sm:mt-3 sm:text-sm sm:leading-7">
                          {collection.description}
                        </p>
                      ) : null}
                      <span className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-white transition-colors duration-200 group-hover:text-accent sm:mt-5 sm:text-sm">
                        مشاهده کالکشن
                        <ArrowLeftIcon className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        {/* Story */}
        <section className="grid items-center gap-8 overflow-hidden rounded-[2.5rem] border border-border bg-white p-6 sm:p-10 lg:grid-cols-2 lg:gap-16 lg:p-16 fade-up">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-bg-primary lg:aspect-[5/4]">
            <Image
              src="/images/editorial/about.jpg"
              alt="ظرافت ساخت جواهرات دیبا"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute bottom-6 start-6 rounded-2xl bg-white/90 px-5 py-4 shadow-xl backdrop-blur-md border border-white/50">
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-deep-rose-gold">
                18K Gold
              </p>
              <p className="mt-1 text-sm font-semibold text-text-primary">
                ظرافت در هر جزئیات
              </p>
            </div>
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-deep-rose-gold">
              Our Story
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-text-primary sm:text-4xl lg:text-5xl">
              طلا، روایتگر لحظه‌های شما
            </h2>
            <p className="mt-6 text-sm leading-8 text-text-secondary sm:text-base sm:leading-9">
              در دیبا گالری، هر قطعه با نگاه به جزئیات انتخاب می‌شود؛ از فرم و
              پرداخت سطح تا تناسب وزن و راحتی استفاده. هدف ما این است که جواهر شما
              سال‌ها همراه روزهای مهم زندگی‌تان بماند.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                "طلای ۱۸ عیار با مشخصات شفاف",
                "طراحی مدرن و قابل استفاده روزمره",
                "همراهی و مشاوره پیش از انتخاب",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3.5 text-sm font-medium text-text-primary sm:text-base"
                >
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-duck-egg/60 text-deep-teal">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/about"
              className="mt-10 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-deep-teal px-8 text-sm font-medium text-white transition-all duration-200 hover:bg-deep-rose-gold hover:shadow-lg"
            >
              درباره دیبا گالری
              <ArrowLeftIcon className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* New arrivals */}
        {latest.length > 0 ? (
          <section className="space-y-6 sm:space-y-8 fade-up">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-deep-rose-gold sm:text-[11px]">
                  New Arrivals
                </p>
                <h2 className="mt-1.5 text-xl font-semibold text-text-primary sm:text-3xl">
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

            <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4 lg:gap-8">
              {latest.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        ) : null}

        {/* Trust */}
        <section className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {values.map((value, index) => (
            <article
              key={value.title}
              className="group rounded-[2rem] border border-border bg-white p-6 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-accent hover:shadow-xl"
              style={{ animation: `fade-in-up 0.5s cubic-bezier(0.16, 1, 0.3, 1) both ${0.1 * index}s` }}
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-bg-primary text-deep-rose-gold transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                <value.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-base font-semibold text-text-primary sm:text-lg">
                {value.title}
              </h3>
              <p className="mt-2 text-xs leading-6 text-text-secondary sm:text-sm sm:leading-7">
                {value.description}
              </p>
            </article>
          ))}
        </section>

        {/* FAQ */}
        <section className="grid gap-10 rounded-[2.5rem] border border-border bg-bg-primary/30 p-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-20 lg:p-16 fade-up">
          <div className="lg:sticky lg:top-24">
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-deep-rose-gold">
              FAQ
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-text-primary sm:text-4xl">
              پرسش‌های پرتکرار
            </h2>
            <p className="mt-5 text-sm leading-8 text-text-secondary sm:text-base sm:leading-9">
              پاسخ کوتاه به سؤال‌هایی که پیش از خرید طلا بیشتر پرسیده می‌شود. اگر
              پاسخ خود را پیدا نکردید، خوشحال می‌شویم کمک کنیم.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/faq"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-border bg-white px-6 text-sm font-medium text-text-primary transition-all duration-200 hover:border-accent hover:text-deep-rose-gold hover:shadow-md"
              >
                همه سؤالات
                <ArrowLeftIcon className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-12 items-center justify-center rounded-xl bg-deep-teal px-8 text-sm font-medium text-white transition-all duration-200 hover:bg-deep-rose-gold hover:shadow-md"
              >
                تماس با ما
              </Link>
            </div>
          </div>
          <div className="bg-white rounded-3xl p-2 shadow-sm">
            <FaqAccordion items={faqs.slice(0, 5)} defaultOpen={0} />
          </div>
        </section>

        {/* Instagram */}
        <section className="space-y-6 sm:space-y-8 fade-up">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-deep-rose-gold">
                Instagram
              </p>
              <h2 className="mt-1.5 text-xl font-semibold text-text-primary sm:text-3xl">
                دیبا در اینستاگرام
              </h2>
            </div>
            <a
              href="https://instagram.com/diba_gold_gallery"
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2.5 py-1.5 text-sm font-semibold text-deep-rose-gold transition-colors duration-200 hover:text-text-primary"
              dir="ltr"
            >
              <InstagramIcon className="h-5 w-5" />
              @diba_gold_gallery
            </a>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-4 md:grid-cols-6">
            {instagramImages.map((src, index) => (
              <a
                key={src}
                href="https://instagram.com/diba_gold_gallery"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="مشاهده دیبا گالری در اینستاگرام"
                className="group relative aspect-square overflow-hidden rounded-2xl bg-bg-primary shadow-sm"
                style={{ animation: `fade-in-up 0.5s cubic-bezier(0.16, 1, 0.3, 1) both ${0.08 * index}s` }}
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 16vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-text-primary/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <InstagramIcon className="h-8 w-8 text-white" />
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* Visit CTA */}
        <section className="relative overflow-hidden rounded-[3rem] bg-deep-teal px-8 py-16 text-on-dark sm:px-12 sm:py-24 lg:px-20 fade-up">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -end-24 -top-24 h-96 w-96 rounded-full border border-white/5"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -start-24 h-80 w-80 rounded-full border border-white/5"
          />
          <div className="relative flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.3em] text-white/60">
                <SparklesIcon className="h-5 w-5 text-accent" />
                Visit Diba Gallery
              </p>
              <h2 className="mt-5 text-3xl font-semibold leading-tight sm:text-5xl">
                برای دیدن از نزدیک، منتظر شما هستیم
              </h2>
              <p className="mt-6 text-sm leading-8 text-white/80 sm:text-lg sm:leading-9">
                قزوین، مرکز خرید ایرانیان، طبقه سوم، پلاک ۷۹ — پیش از مراجعه برای
                بررسی موجودی تماس بگیرید.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/stores"
                className="inline-flex h-14 items-center justify-center gap-3 rounded-2xl bg-white px-10 text-base font-semibold text-deep-teal transition-all duration-300 hover:bg-warm-rose-gold hover:text-white hover:shadow-2xl hover:shadow-warm-rose-gold/20"
              >
                <MapPinIcon className="h-5 w-5" />
                مسیر و فروشگاه
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-14 items-center justify-center rounded-2xl border border-white/20 bg-white/5 px-10 text-base font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-white/50 hover:bg-white/10"
              >
                تماس با ما
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

function HeroProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      aria-label={`مشاهده ${product.name}`}
      className="group flex w-full max-w-[21rem] items-center gap-3.5 rounded-2xl border border-white/50 bg-bg-primary/95 p-3 shadow-[0_28px_60px_-24px_rgba(0,0,0,0.65)] backdrop-blur-md transition-transform duration-300 hover:-translate-y-1"
    >
      <span className="relative block h-24 w-[4.5rem] shrink-0 overflow-hidden rounded-xl bg-surface">
        <Image
          src={product.imageUrl}
          alt=""
          fill
          sizes="72px"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-deep-rose-gold">
          قطعهٔ منتخب
        </span>
        <span className="mt-1 block truncate text-sm font-semibold text-text-primary">
          {product.name}
        </span>
        <span className="mt-0.5 block text-[11px] text-text-secondary">
          {product.purity} · {new Intl.NumberFormat("fa-IR").format(product.netWeight)} گرم
        </span>
        <span className="mt-2 flex items-baseline gap-1 text-price">
          <span className="text-sm font-bold tabular-nums">
            {new Intl.NumberFormat("fa-IR").format(product.manualPrice)}
          </span>
          <span className="text-[10px] font-medium text-text-secondary">تومان</span>
        </span>
      </span>
      <ArrowLeftIcon className="h-4 w-4 shrink-0 text-deep-rose-gold transition-transform duration-300 group-hover:-translate-x-1" />
    </Link>
  );
}
