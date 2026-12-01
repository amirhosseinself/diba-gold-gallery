import Image from "next/image";
import Link from "next/link";
import { InstagramIcon, MapPinIcon, PhoneIcon } from "@/components/ui/icons";

const quickLinks = [
  { href: "/products", label: "محصولات" },
  { href: "/collections", label: "کالکشن‌ها" },
  { href: "/blog", label: "بلاگ" },
  { href: "/about", label: "درباره ما" },
  { href: "/stores", label: "فروشگاه" },
  { href: "/contact", label: "تماس با ما" },
  { href: "/faq", label: "سؤالات متداول" },
];

const serviceLinks = [
  { href: "/shipping", label: "ارسال و تحویل" },
  { href: "/returns", label: "بازگشت کالا" },
  { href: "/size-guide", label: "راهنمای سایز" },
  { href: "/privacy", label: "حریم خصوصی" },
  { href: "/cooperation", label: "همکاری با ما" },
];

const categoryLinks = [
  { href: `/products?category=${encodeURIComponent("انگشتر")}`, label: "انگشتر" },
  { href: `/products?category=${encodeURIComponent("گردنبند")}`, label: "گردنبند" },
  { href: `/products?category=${encodeURIComponent("گوشواره")}`, label: "گوشواره" },
  { href: `/products?category=${encodeURIComponent("دستبند")}`, label: "دستبند" },
];

const linkClass =
  "block py-1.5 text-sm text-text-secondary transition-colors duration-200 hover:text-deep-rose-gold";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.4fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3" aria-label="دیبا گالری">
              <Image
                src="/icon.jpg"
                alt=""
                width={44}
                height={44}
                className="h-11 w-11 rounded-full object-cover ring-1 ring-border"
              />
              <span className="flex flex-col leading-none">
                <span className="text-base font-semibold tracking-[0.22em] text-text-primary">
                  DIBA
                </span>
                <span className="mt-1 text-[9px] tracking-[0.3em] text-text-secondary">
                  GOLD GALLERY
                </span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-6 text-text-secondary">
              گالری طلای دیبا؛ مجموعه‌ای منتخب از جواهرات ۱۸ عیار با طراحی مدرن و اصالت تضمین‌شده.
            </p>
          </div>

          <nav aria-label="دسترسی سریع">
            <h2 className="mb-3 text-sm font-semibold text-text-primary">دسترسی سریع</h2>
            <ul>
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="دسته‌بندی محصولات">
            <h2 className="mb-3 text-sm font-semibold text-text-primary">دسته‌بندی‌ها</h2>
            <ul>
              {categoryLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mb-3 text-sm font-semibold text-text-primary">تماس با گالری</h2>
            <ul className="space-y-3 text-sm text-text-secondary">
              <li className="flex gap-2.5">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span className="leading-6">
                  قزوین، مرکز خرید ایرانیان، طبقه سوم، پلاک ۷۹
                </span>
              </li>
              <li className="flex gap-2.5">
                <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <a
                  href="tel:+982833352901"
                  className="inline-block py-0.5 transition-colors duration-200 hover:text-deep-rose-gold"
                  dir="ltr"
                >
                  ۰۲۸۳۳۳۵۲۹۰۱
                </a>
              </li>
              <li className="flex gap-2.5">
                <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <a
                  href="tel:+989357511735"
                  className="inline-block py-0.5 transition-colors duration-200 hover:text-deep-rose-gold"
                  dir="ltr"
                >
                  ۰۹۳۵۷۵۱۱۷۳۵
                </a>
              </li>
              <li className="flex gap-2.5">
                <InstagramIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <a
                  href="https://instagram.com/diba_gold_gallery"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-block py-0.5 transition-colors duration-200 hover:text-deep-rose-gold"
                  dir="ltr"
                >
                  @diba_gold_gallery
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 space-y-4 border-t border-border pt-6 text-xs text-text-secondary">
          <nav aria-label="خدمات مشتریان" className="flex flex-wrap gap-x-5 gap-y-2">
            {serviceLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-block py-0.5 transition-colors duration-200 hover:text-deep-rose-gold"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p>© ۲۰۲۶ گالری طلای دیبا. تمامی حقوق محفوظ است.</p>
            <p>طراحی شده برای تجربه‌ای آرام و لوکس از خرید طلا.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
