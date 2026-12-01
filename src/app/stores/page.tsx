import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "فروشگاه",
  description: "آدرس و اطلاعات تماس شعبه دیبا گالری در قزوین، مرکز خرید ایرانیان.",
};

export default function StoresPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <nav aria-label="مسیر صفحه" className="mb-6 text-xs text-text-secondary">
        <Link href="/" className="hover:text-deep-rose-gold">خانه</Link>
        <span aria-hidden="true"> / </span>
        <span className="text-text-primary">فروشگاه</span>
      </nav>
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div className="rounded-[2rem] border border-border bg-surface p-6 shadow-sm sm:p-8">
          <p className="text-[11px] font-medium tracking-[0.28em] text-deep-rose-gold">DIBA GOLD GALLERY</p>
          <h1 className="mt-4 text-2xl font-semibold text-text-primary sm:text-3xl">شعبه قزوین</h1>
          <p className="mt-4 text-sm leading-8 text-text-secondary">
            مراجعه حضوری برای مشاهده نزدیک‌تر محصولات، مشاوره انتخاب و هماهنگی خرید.
          </p>
          <dl className="mt-8 space-y-5 text-sm">
            <div>
              <dt className="text-xs text-text-secondary">آدرس</dt>
              <dd className="mt-1 font-medium leading-7 text-text-primary">
                قزوین، مرکز خرید ایرانیان، طبقه سوم، پلاک ۷۹
              </dd>
            </div>
            <div>
              <dt className="text-xs text-text-secondary">تلفن</dt>
              <dd className="mt-1">
                <a href="tel:+982833352901" className="font-medium text-text-primary tabular-nums hover:text-deep-rose-gold" dir="ltr">
                  ۰۲۸۳۳۳۵۲۹۰۱
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs text-text-secondary">موبایل / واتساپ</dt>
              <dd className="mt-1">
                <a href="tel:+989357511735" className="font-medium text-text-primary tabular-nums hover:text-deep-rose-gold" dir="ltr">
                  ۰۹۳۵۷۵۱۱۷۳۵
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs text-text-secondary">اینستاگرام</dt>
              <dd className="mt-1">
                <a
                  href="https://instagram.com/diba_gold_gallery"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="font-medium text-text-primary hover:text-deep-rose-gold"
                  dir="ltr"
                >
                  @diba_gold_gallery
                </a>
              </dd>
            </div>
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex h-11 items-center justify-center rounded-xl bg-deep-teal px-6 text-sm font-medium text-on-dark transition-colors hover:bg-deep-rose-gold"
            >
              تماس و پیام
            </Link>
            <Link
              href="/products"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-border px-6 text-sm font-medium text-text-primary transition-colors hover:border-accent hover:text-deep-rose-gold"
            >
              مشاهده محصولات
            </Link>
          </div>
        </div>
        <div className="overflow-hidden rounded-[2rem] border border-border bg-bg-secondary p-4 sm:p-6">
          <Image
            src="/images/editorial/stores.jpg"
            alt="نمایش جواهرات در گالری دیبا"
            width={1600}
            height={1600}
            className="mx-auto aspect-square w-full max-w-sm rounded-2xl object-cover ring-1 ring-border"
          />
          <p className="mt-4 text-center text-xs leading-6 text-text-secondary">
            برای نمایش نقشهٔ دقیق می‌توانید از لینک‌های نقشهٔ آنلاین (در صورت نیاز) استفاده کنید؛ آدرس بالا مبنای مراجعه است.
          </p>
        </div>
      </div>
    </div>
  );
}