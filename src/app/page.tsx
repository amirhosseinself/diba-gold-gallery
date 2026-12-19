import Image from "next/image";
import Link from "next/link";
import { ProductRail } from "@/components/storefront/ProductRail";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { getCatalogProducts } from "@/server/products/repository";
import { getCollections } from "@/server/collections/repository";
import { getCategoryFamilyNames, getMainCategories } from "@/lib/categories";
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

const categoryImages: Record<string, string> = {
  set: "/images/editorial/collection-bridal.jpg",
  necklace: "/images/products/necklace-moon.jpg",
  pendant: "/images/editorial/collection-heritage.jpg",
  bracelet: "/images/products/bracelet-chain.jpg",
  ring: "/images/products/ring-minimal.jpg",
  piercing: "/images/products/earring-stud.jpg",
  men: "/images/editorial/stores.jpg",
  coin: "/images/editorial/collection-modern.jpg",
};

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
  // The landing page must stay usable when the catalog database is down:
  // degrade only the catalog-driven sections and keep the editorial content.
  const [productsResult, collectionsResult] = await Promise.allSettled([
    getCatalogProducts(),
    getCollections(),
  ]);

  const products = productsResult.status === "fulfilled" ? productsResult.value : [];
  const collections = collectionsResult.status === "fulfilled" ? collectionsResult.value : [];
  const catalogUnavailable = productsResult.status === "rejected";

  if (productsResult.status === "rejected" || collectionsResult.status === "rejected") {
    console.error("[home] catalog load failed", {
      products: productsResult.status === "rejected" ? String(productsResult.reason) : null,
      collections: collectionsResult.status === "rejected" ? String(collectionsResult.reason) : null,
    });
  }

  const published = products.filter((product) => product.isPublished);

  // One editorial showcase: the hero already features one product, so it and
  // every product shown below are excluded from any other home-page section.
  const usedIds = new Set<string>();
  const featured = published.find((product) => product.isAvailable) ?? published[0];
  if (featured) usedIds.add(featured.id);

  const showcase = published
    .filter((product) => !usedIds.has(product.id) && product.isAvailable)
    .slice(0, 6);
  showcase.forEach((product) => usedIds.add(product.id));

  const showcaseBadges: Record<string, string> = {};
  showcase.forEach((product, index) => {
    showcaseBadges[product.id] = index < 3 ? "جدید" : "انتخاب گالری";
  });

  const featuredCollections = collections.slice(0, 3);
  const mainCategories = getMainCategories();
  const categoryCounts = new Map(
    mainCategories.map((category) => [
      category.slug,
      published.filter((product) =>
        getCategoryFamilyNames(category.name).includes(product.category),
      ).length,
    ]),
  );
  // Empty categories would lead to a "0 محصول" dead end. Coin still links to
  // the dedicated gold-trade page, and all links stay visible if the DB is down.
  const visibleCategories = mainCategories.filter(
    (category) =>
      catalogUnavailable ||
      category.slug === "coin" ||
      (categoryCounts.get(category.slug) ?? 0) > 0,
  );

  return (
    <>
      {/* Hero — brand, value, primary CTA and category access in the first screen */}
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

        <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl flex-col justify-between px-4 pb-5 pt-9 sm:px-6 sm:pb-8 sm:pt-14 lg:h-[calc(100vh-4rem)] lg:min-h-0 lg:px-8 lg:pt-20">
          <div className="grid flex-1 items-center gap-10 py-4 lg:grid-cols-[1.1fr_0.9fr] lg:py-0">
            <div className="max-w-xl">
              <p className="hero-reveal hero-reveal-1 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-warm-rose-gold">
                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-warm-rose-gold/70"
                />
                DIBA · GOLD GALLERY
              </p>
              <h1 className="hero-reveal hero-reveal-2 mt-4 text-[2.15rem] font-semibold leading-[1.25] text-white sm:mt-5 sm:text-5xl lg:text-[3.6rem] lg:leading-[1.15]">
                طلا، به روایت دیبا
              </h1>
              <p className="hero-reveal hero-reveal-3 mt-4 max-w-md text-[13px] leading-7 text-white/80 sm:mt-5 sm:text-base sm:leading-8">
                مجموعه‌ای منتخب از جواهرات ۱۸ عیار با طراحی مدرن، عیار دقیق و
                اصالت تضمین‌شده؛ ساخته‌شده برای لحظه‌های ماندگار.
              </p>

              <div className="hero-reveal hero-reveal-4 mt-7 flex items-center gap-2.5 sm:mt-8 sm:gap-3">
                <Link
                  href="/products"
                  className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-warm-rose-gold px-5 text-sm font-semibold text-[#2a2420] transition-colors duration-200 hover:bg-[#d9b291] sm:h-11 sm:flex-none sm:px-6 sm:font-medium"
                >
                  مشاهده محصولات
                  <ArrowLeftIcon className="h-4 w-4" />
                </Link>
                <Link
                  href="/collections"
                  className="inline-flex h-12 flex-1 items-center justify-center rounded-xl border border-white/35 px-5 text-sm font-medium text-white transition-colors duration-200 hover:border-white/60 hover:bg-white/10 sm:h-11 sm:flex-none sm:px-6"
                >
                  کالکشن‌ها
                </Link>
              </div>

              <ul className="hero-reveal hero-reveal-5 mt-7 flex flex-wrap gap-x-5 gap-y-2.5 text-[11px] text-white/75 sm:mt-10 sm:gap-x-8 sm:text-xs">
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

          {/* Mobile: category access without leaving the first screen */}
          <div className="hero-reveal hero-reveal-5 mt-6 lg:hidden">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[11px] font-medium tracking-[0.1em] text-white/65">
                خرید بر اساس دسته‌بندی
              </p>
              <Link
                href="/categories"
                className="inline-flex h-8 items-center gap-1 text-[11px] font-medium text-warm-rose-gold transition-colors duration-200 hover:text-white"
              >
                همه دسته‌ها
                <ArrowLeftIcon className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="no-scrollbar -mx-4 mt-2 overflow-x-auto px-4">
              <ul className="flex w-max gap-2 pb-1">
                {mainCategories.map((category) => (
                  <li key={category.slug}>
                    <Link
                      href={`/products?category=${encodeURIComponent(category.name)}`}
                      className="flex w-[4.5rem] flex-col items-center gap-1.5 rounded-2xl border border-white/15 bg-white/10 px-1.5 py-2.5 text-center backdrop-blur-md transition-colors duration-200 hover:border-warm-rose-gold/60 hover:bg-white/15"
                    >
                      <category.icon className="h-5 w-5 text-warm-rose-gold" />
                      <span className="text-[10.5px] font-medium leading-4 text-white">
                        {category.name}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Desktop: storefront strip stays out of the mobile first viewport */}
          <div className="mt-8 hidden flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-4 text-xs text-white/70 lg:flex">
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

      <div className="mx-auto max-w-7xl space-y-10 px-4 pb-12 pt-8 sm:space-y-14 sm:px-6 sm:pt-12 lg:space-y-20 lg:px-8 lg:py-20">
        {/* One product showcase: no second product grid and no repeated hero item */}
        {catalogUnavailable ? (
          <CatalogUnavailableNotice />
        ) : showcase.length >= 3 ? (
          <ProductRail
            eyebrow="انتخاب گالری"
            title="ویترین دیبا"
            description="تازه رسیدهها و انتخاب گالری، در یک ویترین واحد."
            href="/products"
            hrefLabel="همه محصولات"
            products={showcase}
            badges={showcaseBadges}
          />
        ) : (
          <section className="fade-up rounded-2xl border border-dashed border-border bg-surface p-6 text-center">
            <p className="text-sm font-medium text-text-primary">به زودی ویترین دیبا</p>
            <p className="mt-2 text-xs leading-6 text-text-secondary">
              در حال حاضر محصولی برای نمایش وجود ندارد. میتوانید همه محصولات را ببینید.
            </p>
            <Link
              href="/products"
              className="mt-4 inline-flex h-10 items-center justify-center rounded-xl bg-deep-teal px-5 text-sm font-medium text-white transition-colors hover:bg-deep-rose-gold"
            >
              مشاهده محصولات
            </Link>
          </section>
        )}

        {/* Collections */}
        {featuredCollections.length > 0 ? (
          <section className="space-y-5 sm:space-y-8">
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
                className="inline-flex h-9 items-center gap-1.5 text-xs font-medium text-deep-rose-gold transition-colors duration-200 hover:text-text-primary sm:text-sm fade-up-delay-2"
              >
                همه کالکشن‌ها
                <ArrowLeftIcon className="h-4 w-4" />
              </Link>
            </div>

            <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
              {featuredCollections.map((collection, index) => (
                <Link
                  key={collection.id}
                  href={`/collections/${collection.slug}`}
                  className="group relative w-[80vw] max-w-[340px] shrink-0 snap-start overflow-hidden rounded-2xl border border-border bg-bg-primary shadow-sm transition-all duration-500 hover:shadow-[0_32px_64px_-32px_rgba(64,84,84,0.45)] sm:w-auto sm:max-w-none sm:rounded-[2rem]"
                  style={{
                    animation: `fade-in-up 0.5s cubic-bezier(0.16, 1, 0.3, 1) both ${0.12 * (index + 1)}s`,
                  }}
                >
                  <div className="relative aspect-[16/11] sm:aspect-[4/5]">
                    <Image
                      src={collection.image || "/placeholder-jewelry.svg"}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 80vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-text-primary/95 via-text-primary/25 to-transparent transition-opacity duration-300 group-hover:from-text-primary" />
                    <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 lg:p-8">
                      <h3 className="text-lg font-semibold text-white sm:text-2xl">
                        {collection.name}
                      </h3>
                      {collection.description ? (
                        <p className="mt-1.5 line-clamp-2 text-[11px] leading-5 text-white/80 sm:mt-3 sm:text-sm sm:leading-7">
                          {collection.description}
                        </p>
                      ) : null}
                      <span className="mt-3 inline-flex items-center gap-2 text-[11px] font-medium text-white transition-colors duration-200 group-hover:text-accent sm:mt-5 sm:text-sm">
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
        <section className="grid items-center gap-6 overflow-hidden rounded-[2rem] border border-border bg-white p-5 sm:gap-8 sm:rounded-[2.5rem] sm:p-10 lg:grid-cols-2 lg:gap-16 lg:p-16 fade-up">
          <div className="relative aspect-[16/11] overflow-hidden rounded-2xl bg-bg-primary sm:rounded-[2rem] lg:aspect-[5/4]">
            <Image
              src="/images/editorial/about.jpg"
              alt="ظرافت ساخت جواهرات دیبا"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute bottom-4 start-4 rounded-xl border border-white/50 bg-white/90 px-4 py-3 shadow-xl backdrop-blur-md sm:bottom-6 sm:start-6 sm:rounded-2xl sm:px-5 sm:py-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-deep-rose-gold">
                18K Gold
              </p>
              <p className="mt-1 text-xs font-semibold text-text-primary sm:text-sm">
                ظرافت در هر جزئیات
              </p>
            </div>
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-deep-rose-gold">
              Our Story
            </p>
            <h2 className="mt-3 text-2xl font-semibold leading-tight text-text-primary sm:mt-4 sm:text-4xl lg:text-5xl">
              طلا، روایتگر لحظه‌های شما
            </h2>
            <p className="mt-4 text-[13px] leading-7 text-text-secondary sm:mt-6 sm:text-base sm:leading-9">
              در دیبا گالری، هر قطعه با نگاه به جزئیات انتخاب می‌شود؛ از فرم و
              پرداخت سطح تا تناسب وزن و راحتی استفاده. هدف ما این است که جواهر
              شما سال‌ها همراه روزهای مهم زندگی‌تان بماند.
            </p>
            <ul className="mt-6 space-y-3 sm:mt-8 sm:space-y-4">
              {[
                "طلای ۱۸ عیار با مشخصات شفاف",
                "طراحی مدرن و قابل استفاده روزمره",
                "همراهی و مشاوره پیش از انتخاب",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-[13px] font-medium text-text-primary sm:gap-3.5 sm:text-base"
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
              className="mt-7 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-deep-teal px-6 text-sm font-medium text-white transition-all duration-200 hover:bg-deep-rose-gold hover:shadow-lg sm:mt-10 sm:h-12 sm:px-8"
            >
              درباره دیبا گالری
              <ArrowLeftIcon className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* Categories — editorial mosaic, separated from showcase by Story */}
        <section aria-labelledby="home-categories-heading" className="space-y-5 sm:space-y-8 fade-up">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-medium tracking-[0.18em] text-text-secondary sm:text-[11px]">
                دسته‌بندی‌ها
              </p>
              <h2
                id="home-categories-heading"
                className="mt-1.5 text-xl font-semibold text-text-primary sm:text-3xl"
              >
                هر سبک، یک انتخاب
              </h2>
              <p className="mt-2 max-w-xl text-[13px] leading-7 text-text-secondary sm:text-sm">
                از گردنبند و انگشتر تا آویز و دستبند؛ مسیر سریع به دسته‌ای که دنبال آن هستید.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex h-9 items-center gap-1.5 text-xs font-medium text-deep-rose-gold transition-colors duration-200 hover:text-text-primary sm:text-sm"
            >
              همه محصولات
              <ArrowLeftIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-12 lg:auto-rows-[132px]">
            {visibleCategories.map((category, index) => {
              const count = categoryCounts.get(category.slug) ?? 0;
              const href =
                category.slug === "coin"
                  ? "/gold-trade"
                  : `/products?category=${encodeURIComponent(category.name)}`;
              const layout =
                index === 0
                  ? "col-span-2 aspect-[16/10] sm:aspect-[2/1] lg:col-span-7 lg:row-span-3 lg:aspect-auto"
                  : index === 1
                    ? "aspect-[4/5] sm:aspect-[5/6] lg:col-span-5 lg:row-span-3 lg:aspect-auto"
                    : "aspect-[4/5] sm:aspect-[5/6] lg:col-span-4 lg:row-span-2 lg:aspect-auto";

              return (
                <Link
                  key={category.slug}
                  href={href}
                  className={`group relative overflow-hidden rounded-2xl bg-bg-primary sm:rounded-[1.75rem] ${layout}`}
                >
                  <Image
                    src={categoryImages[category.slug] ?? "/images/editorial/collection-modern.jpg"}
                    alt={`دسته‌بندی ${category.name}`}
                    fill
                    sizes={
                      index < 2
                        ? "(min-width: 1024px) 50vw, 100vw"
                        : "(min-width: 1024px) 33vw, 50vw"
                    }
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/68 via-black/18 to-black/0" />
                  <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10 transition-colors duration-300 group-hover:ring-white/25 sm:rounded-[1.75rem]" />

                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <div className="flex items-end justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[10px] font-medium tracking-[0.12em] text-white/75 sm:text-[11px]">
                          {category.hint}
                        </p>
                        <h3 className={`mt-1 font-semibold text-white ${index === 0 ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl"}`}>
                          {category.name}
                        </h3>
                        <p className="mt-1.5 text-[11px] text-white/80 sm:text-xs">
                          {category.slug === "coin"
                            ? "مشاهده قیمت و خرید"
                            : count > 0
                              ? `${faNumber.format(count)} محصول`
                              : "مشاهده محصولات"}
                        </p>
                      </div>
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-sm transition-all duration-300 group-hover:bg-white group-hover:text-deep-teal">
                        <ArrowLeftIcon className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Trust */}
        <section className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {values.map((value, index) => (
            <article
              key={value.title}
              className="group rounded-2xl border border-border bg-white p-4 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-accent hover:shadow-xl sm:rounded-[2rem] sm:p-6"
              style={{
                animation: `fade-in-up 0.5s cubic-bezier(0.16, 1, 0.3, 1) both ${0.1 * index}s`,
              }}
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-bg-primary text-deep-rose-gold transition-colors duration-300 group-hover:bg-accent group-hover:text-white sm:h-12 sm:w-12 sm:rounded-2xl">
                <value.icon className="h-5 w-5 sm:h-6 sm:w-6" />
              </span>
              <h3 className="mt-3.5 text-sm font-semibold text-text-primary sm:mt-5 sm:text-lg">
                {value.title}
              </h3>
              <p className="mt-1.5 text-[11px] leading-5 text-text-secondary sm:mt-2 sm:text-sm sm:leading-7">
                {value.description}
              </p>
            </article>
          ))}
        </section>

        {/* FAQ */}
        <section className="grid gap-6 rounded-[2rem] border border-border bg-white/90 p-5 sm:gap-10 sm:rounded-[2.5rem] sm:p-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-20 lg:p-16 fade-up">
          <div className="lg:sticky lg:top-24">
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-deep-rose-gold">
              FAQ
            </p>
            <h2 className="mt-2 text-xl font-semibold text-text-primary sm:mt-3 sm:text-4xl">
              پرسش‌های پرتکرار
            </h2>
            <p className="mt-3 text-[13px] leading-7 text-text-secondary sm:mt-5 sm:text-base sm:leading-9">
              پاسخ کوتاه به سؤال‌هایی که پیش از خرید طلا بیشتر پرسیده می‌شود.
              اگر پاسخ خود را پیدا نکردید، خوشحال می‌شویم کمک کنیم.
            </p>
            <div className="mt-5 flex flex-wrap gap-3 sm:mt-8 sm:gap-4">
              <Link
                href="/faq"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border bg-white px-5 text-sm font-medium text-text-primary transition-all duration-200 hover:border-accent hover:text-deep-rose-gold hover:shadow-md sm:h-12 sm:px-6"
              >
                همه سؤالات
                <ArrowLeftIcon className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-11 items-center justify-center rounded-xl bg-deep-teal px-6 text-sm font-medium text-white transition-all duration-200 hover:bg-deep-rose-gold hover:shadow-md sm:h-12 sm:px-8"
              >
                تماس با ما
              </Link>
            </div>
          </div>
          <div>
            <FaqAccordion items={faqs.slice(0, 5)} defaultOpen={0} />
          </div>
        </section>

        {/* Instagram */}
        <section className="space-y-5 sm:space-y-8 fade-up">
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
              className="inline-flex h-9 items-center gap-2 text-xs font-semibold text-deep-rose-gold transition-colors duration-200 hover:text-text-primary sm:gap-2.5 sm:text-sm"
              dir="ltr"
            >
              <InstagramIcon className="h-5 w-5" />
              @diba_gold_gallery
            </a>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:gap-4 md:grid-cols-6">
            {instagramImages.map((src, index) => (
              <a
                key={src}
                href="https://instagram.com/diba_gold_gallery"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="مشاهده دیبا گالری در اینستاگرام"
                className="group relative aspect-square overflow-hidden rounded-xl bg-bg-primary shadow-sm sm:rounded-2xl"
                style={{
                  animation: `fade-in-up 0.5s cubic-bezier(0.16, 1, 0.3, 1) both ${0.08 * index}s`,
                }}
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
        <section className="relative overflow-hidden rounded-[2rem] bg-deep-teal px-5 py-10 text-on-dark sm:rounded-[3rem] sm:px-12 sm:py-24 lg:px-20 fade-up">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -end-24 -top-24 h-96 w-96 rounded-full border border-white/5"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -start-24 h-80 w-80 rounded-full border border-white/5"
          />
          <div className="relative flex flex-col gap-7 sm:gap-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.3em] text-white/60">
                <SparklesIcon className="h-5 w-5 text-accent" />
                Visit Diba Gallery
              </p>
              <h2 className="mt-4 text-2xl font-semibold leading-tight sm:mt-5 sm:text-5xl">
                برای دیدن از نزدیک، منتظر شما هستیم
              </h2>
              <p className="mt-4 text-[13px] leading-7 text-white/80 sm:mt-6 sm:text-lg sm:leading-9">
                قزوین، مرکز خرید ایرانیان، طبقه سوم، پلاک ۷۹ — پیش از مراجعه
                برای بررسی موجودی تماس بگیرید.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
              <Link
                href="/stores"
                className="inline-flex h-12 w-full items-center justify-center gap-3 rounded-2xl bg-white px-8 text-sm font-semibold text-deep-teal transition-all duration-300 hover:bg-warm-rose-gold hover:text-white hover:shadow-2xl hover:shadow-warm-rose-gold/20 sm:h-14 sm:w-auto sm:px-10 sm:text-base"
              >
                <MapPinIcon className="h-5 w-5" />
                مسیر و فروشگاه
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-12 w-full items-center justify-center rounded-2xl border border-white/20 bg-white/5 px-8 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-white/50 hover:bg-white/10 sm:h-14 sm:w-auto sm:px-10 sm:text-base"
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

function CatalogUnavailableNotice() {
  return (
    <section className="fade-up" aria-label="پیشنهادهای دیبا">
      <div className="flex flex-col items-start gap-4 rounded-2xl border border-border/60 bg-surface p-5 shadow-sm sm:flex-row sm:items-center sm:gap-5 sm:p-6">
        <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-bg-primary text-deep-rose-gold">
          <GemIcon className="h-6 w-6" />
        </span>
        <div className="min-w-0">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-deep-rose-gold">
            Curated
          </p>
          <h2 className="mt-1 text-lg font-semibold text-text-primary sm:text-2xl">
            پیشنهادهای دیبا
          </h2>
          <p className="mt-2 text-xs leading-6 text-text-secondary sm:text-sm">
            در حال حاضر نمایش محصولات ممکن نیست. لطفاً کمی بعد دوباره تلاش
            کنید؛ بقیه بخش‌های سایت در دسترس است.
          </p>
        </div>
      </div>
    </section>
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
          {product.purity} ·{" "}
          {new Intl.NumberFormat("fa-IR").format(product.netWeight)} گرم
        </span>
        <span className="mt-2 flex items-baseline gap-1 text-price">
          <span className="text-sm font-bold tabular-nums">
            {new Intl.NumberFormat("fa-IR").format(product.manualPrice)}
          </span>
          <span className="text-[10px] font-medium text-text-secondary">
            تومان
          </span>
        </span>
      </span>
      <ArrowLeftIcon className="h-4 w-4 shrink-0 text-deep-rose-gold transition-transform duration-300 group-hover:-translate-x-1" />
    </Link>
  );
}
