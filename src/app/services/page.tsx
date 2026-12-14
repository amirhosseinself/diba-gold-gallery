import Link from "next/link";
import {
  WrenchIcon,
  RulerIcon,
  GiftIcon,
  ShieldIcon,
  TruckIcon,
  HeadphonesIcon,
  SparklesIcon,
  RefreshCwIcon,
} from "@/components/ui/icons";

export const metadata = {
  title: "خدمات",
  description: "خدمات دیبا گالری: تعمیر و مرمت، سایزینگ، بسته‌بندی هدیه، اصالت‌نامه، ارسال امن و مشاوره خرید.",
};

const services = [
  {
    icon: WrenchIcon,
    title: "تعمیر و مرمت تخصصی",
    description: "تعمیر طلا و جواهرات با دقت و حفظ اصالت قطعه. لحیم، تراش، صیقل و تعویض قطعات آسیب‌دیده پس از بررسی کارشناسی انجام می‌شود.",
    features: ["لحیم و جوشکاری طلا", "تراش و صیقل", "تعویض میخ و قفل", "بررسی و ترمیم سنگ"],
    cta: "درخواست مشاوره تعمیر",
    href: "/contact?subject=repair",
  },
  {
    icon: RulerIcon,
    title: "سایزینگ و تغییر سایز",
    description: "تغییر سایز انگشتر، دستبند و گردنبند با اندازه‌گیری دقیق. قبل از انجام کار، امکان‌پذیری و هزینه با شما هماهنگ می‌شود.",
    features: ["بزرگ/کوچک کردن انگشتر", "تعدیل طول گردنبند", "تغییر سایز دستبند", "اندازه‌گیری راهنما"],
    cta: "هماهنگی سایز",
    href: "/contact?subject=sizing",
  },
  {
    icon: GiftIcon,
    title: "بسته‌بندی هدیه",
    description: "آماده‌سازی محصول با بسته‌بندی شکیل برای هدیه دادن. گزینه‌های مناسب برای تولد، سالگرد و مناسبت‌های خاص فراهم است.",
    features: ["جعبه هدیه مناسب", "پاکت و کارت پیام", "آماده‌سازی برای ارسال", "هماهنگی قبل از ارسال"],
    cta: "مشاهده محصولات",
    href: "/products",
  },
  {
    icon: ShieldIcon,
    title: "اصالت و فاکتور معتبر",
    description: "خرید از دیبا همراه با مشخصات شفاف محصول و فاکتور معتبر انجام می‌شود تا خیال شما از بابت اصالت و جزئیات خرید راحت باشد.",
    features: ["مشخصات شفاف محصول", "فاکتور خرید", "شفافیت عیار و وزن", "پیگیری سفارش"],
    cta: "سوالات متداول",
    href: "/faq",
  },
  {
    icon: TruckIcon,
    title: "ارسال امن سفارش",
    description: "سفارش‌ها پس از ثبت و بررسی، با بسته‌بندی ایمن ارسال می‌شوند. جزئیات ارسال در زمان ثبت سفارش و پیگیری سفارش قابل مشاهده است.",
    features: ["بسته‌بندی ایمن", "پیگیری وضعیت سفارش", "هماهنگی پیش از ارسال", "ارسال در شهرهای تحت پوشش"],
    cta: "شرایط ارسال",
    href: "/shipping",
  },
  {
    icon: HeadphonesIcon,
    title: "مشاوره خرید",
    description: "قبل از خرید می‌توانید برای انتخاب سایز، مدل، موجودی و هماهنگی سفارش با تیم دیبا در تماس باشید.",
    features: ["راهنمای انتخاب سایز", "بررسی موجودی", "مشاوره هدیه", "پاسخ‌گویی در ساعات کاری"],
    cta: "تماس با ما",
    href: "/contact",
  },
  {
    icon: SparklesIcon,
    title: "پولیش و سرویس ظاهری",
    description: "برای بازگرداندن درخشندگی طلا، خدمات پولیش و تمیزکاری تخصصی پس از بررسی قطعه ارائه می‌شود.",
    features: ["پولیش تخصصی", "تمیزکاری حرفه‌ای", "بررسی قفل و اتصالات", "مشاوره نگهداری"],
    cta: "درخواست سرویس",
    href: "/contact?subject=polish",
  },
  {
    icon: RefreshCwIcon,
    title: "راهنمای نگهداری و استفاده",
    description: "برای حفظ زیبایی و دوام طلا، نکات نگهداری و استفاده روزمره را در اختیار شما می‌گذاریم.",
    features: ["راهنمای نگهداری", "نکات استفاده روزمره", "محافظت از سنگ و قفل", "پشتیبانی پس از خرید"],
    cta: "مشاهده راهنما",
    href: "/faq",
  },
];

const processSteps = [
  { number: "۱", title: "تماس یا ثبت درخواست", description: "نیاز خود را از طریق تماس یا فرم سایت اعلام کنید." },
  { number: "۲", title: "بررسی و هماهنگی", description: "امکان انجام کار، زمان و هزینه (در صورت نیاز) با شما هماهنگ می‌شود." },
  { number: "۳", title: "انجام سرویس", description: "کار توسط تیم دیبا با دقت انجام می‌شود." },
  { number: "۴", title: "تحویل مطمئن", description: "نتیجه نهایی پس از بررسی کیفیت تحویل شما می‌شود." },
];

export default function ServicesPage() {
  return (
    <div className="bg-bg-primary">
      <section className="border-b border-border bg-surface/60">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <p className="text-[11px] font-medium tracking-[0.28em] text-deep-rose-gold">DIBA SERVICES</p>
          <h1 className="mt-4 max-w-2xl text-3xl font-semibold leading-tight text-text-primary sm:text-4xl">
            خدماتی که کنار خرید طلا، خیال شما را راحت می‌کند
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-8 text-text-secondary sm:text-base">
            از مشاوره خرید تا سرویس و نگهداری، دیبا کنار شماست. برای خدمات حضوری یا بررسی تخصصی، ابتدا با ما هماهنگ کنید.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/contact" className="inline-flex h-11 items-center justify-center rounded-xl bg-deep-teal px-6 text-sm font-medium text-white transition-colors hover:bg-deep-rose-gold">
              تماس و هماهنگی
            </Link>
            <Link href="/faq" className="inline-flex h-11 items-center justify-center rounded-xl border border-border px-6 text-sm font-medium text-text-primary transition-colors hover:border-accent hover:bg-bg-primary">
              سوالات متداول
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" aria-label="خدمات دیبا">
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article key={service.title} className="rounded-2xl border border-border bg-surface p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-bg-primary text-deep-rose-gold">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-lg font-semibold text-text-primary">{service.title}</h2>
                    <p className="mt-2 text-sm leading-7 text-text-secondary">{service.description}</p>
                  </div>
                </div>
                <ul className="mt-4 grid grid-cols-2 gap-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-xs text-text-secondary">
                      <span className="h-1 w-1 shrink-0 rounded-full bg-deep-rose-gold" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="mt-5">
                  <Link href={service.href} className="inline-flex items-center gap-1.5 text-sm font-medium text-deep-rose-gold transition-colors hover:text-text-primary">
                    {service.cta}
                    <span aria-hidden="true">←</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-y border-border bg-surface/60" aria-label="روند دریافت خدمات">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <p className="text-[11px] font-medium tracking-[0.28em] text-deep-rose-gold">HOW IT WORKS</p>
            <h2 className="mt-2 text-2xl font-semibold text-text-primary">روند دریافت خدمات</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <div key={step.number} className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-deep-teal text-lg font-semibold text-white">
                  {step.number}
                </div>
                <h3 className="mt-4 text-base font-semibold text-text-primary">{step.title}</h3>
                <p className="mt-2 text-sm leading-7 text-text-secondary">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8 text-center">
          <h2 className="text-xl font-semibold text-text-primary">برای دریافت خدمت نیاز به راهنمایی دارید؟</h2>
          <p className="mt-2 text-sm leading-7 text-text-secondary">با ما تماس بگیرید تا بهترین راه را برای نیاز شما پیشنهاد کنیم.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <a href="tel:+982833352901" className="inline-flex h-11 items-center justify-center rounded-xl bg-deep-teal px-6 text-sm font-medium text-white transition-colors hover:bg-deep-rose-gold">تماس تلفنی</a>
            <Link href="/contact" className="inline-flex h-11 items-center justify-center rounded-xl border border-border px-6 text-sm font-medium text-text-primary transition-colors hover:border-accent hover:bg-bg-primary">ارسال پیام</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
