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
  title: "سرویس‌ها",
  description: "سرویس‌های تخصصی دیبا گالری: تعمیر و مرمت، سایزینگ، بسته‌بندی کادو، گارانتی مادام‌العمر، ارسال رایگان و مشاوره رایگان.",
};

const services = [
  {
    icon: WrenchIcon,
    title: "تعمیر و مرمت تخصصی",
    description: "تعمیر هرگونه طلا و جواهرات با تجهیزات پیشرفته و متخصصان با تجربه. لحیم، تراش، صیقل، و تعویض قطعات خراب با حفظ اصالت و ارزش قطعه.",
    features: ["لحیم و جوشکاری طلا", "تراش و صیقل مجدد", "تعویض میخ و قفل", "ترمیم الماس و سنگ‌های قیمتی"],
    cta: "درخواست تعمیر",
    href: "/services/repair",
  },
  {
    icon: RulerIcon,
    title: "سایزینگ و تغییر سایز",
    description: "تغییر سایز انگشتر، گردنبند و دستبند با دقت بالا و بدون ضرر به ساختار طلا. اندازه‌گیری رایگان در نمایشگاه و راهنمایی برای سایز مناسب.",
    features: ["بزرگ/کوچک کردن انگشتر", "تعدیل طول گردنبند", "تغییر سایز دستبند", "اندازه‌گیری رایگان"],
    cta: "رزرو وقت",
    href: "/services/sizing",
  },
  {
    icon: GiftIcon,
    title: "بسته‌بندی کادو لوکس",
    description: "بسته‌بندی اختصاصی و لوکس برای مناسبت‌های خاص. جعبه‌های ولوتی، کارت پیام viết‌دستی، و روسری ابریشم در بسته‌بندی‌های ویژه دیبا.",
    features: ["جعبه ولوتی برنددار", "کارت پیام شخصی‌سازی", "روسری ابریشم", "بسته‌بندی مناسبت خاص"],
    cta: "مشاهده گزینه‌ها",
    href: "/services/gift-wrapping",
  },
  {
    icon: ShieldIcon,
    title: "گارانتی مادام‌العمر",
    description: "تمام محصولات دیبا گالری با گواهی‌نامه اصالت و گارانتی مادام‌العمر عیار ۱۸ همراهند. تعهد به اصالت، کیفیت و شفافیت در هر خرید.",
    features: ["گواهی‌نامه رسمی عیار", "گارانتی مادام‌العمر", "بازبینی سالانه رایگان", "بیمه حمل و نقل"],
    cta: "مطالعه شرایط",
    href: "/services/warranty",
  },
  {
    icon: TruckIcon,
    title: "ارسال رایگان و ایمن",
    description: "ارسال رایگان به تمام نقاط ایران با بیمه کامل و پک‌های امنیتی مخصوص طلا. ردیابی لحظه‌ای و تحویل درب منزل با امضای گیرنده.",
    features: ["ارسال رایگان سراسری", "بیمه کامل تا تحویل", "پک امنیتی مخصوص", "ردیابی آنلاین"],
    cta: "شرایط ارسال",
    href: "/services/shipping",
  },
  {
    icon: HeadphonesIcon,
    title: "مشاوره رایگان تخصصی",
    description: "مشاوره حضوری و آنلاین با کارشناسان طلا برای انتخاب بهترین گزینه متناسب با بودجه، سلیقه و مناسبت. بدون هیچ تعهدی برای خرید.",
    features: ["مشاوره حضوری در نمایشگاه", "ویدیو کال مشاوره", "راهنمای خرید آنلاین", "پاسخ به سوالات فنی"],
    cta: "درخواست مشاوره",
    href: "/contact",
  },
  {
    icon: SparklesIcon,
    title: "تمیزکاری و صیقل سالانه",
    description: "تمیزکاری عمیق و صیقل حرفه‌ای برای حفظ درخشش و زیبایی طلا در طول زمان. سرویس رایگان یک‌بار در سال برای مشتریان دیبا.",
    features: ["تمیزکاری با دستگاه ماکروسونیک", "صیقل مروری آینه‌ای", "بررسی قفل و میخ", "رایگان برای مشتریان"],
    cta: "رزرو وقت",
    href: "/services/cleaning",
  },
  {
    icon: RefreshCwIcon,
    title: "تبدیل و ارتقای طلا",
    description: "امکان تبدیل طلاهای قدیمی به طرح‌های جدید و مدرن با احتساب ارزش روز طلا. طراحی مجدد و خلق قطعه منحصر به فرد از طلاهای قبلی.",
    features: ["ارزش‌گذاری طلاهای قدیمی", "طراحی مجدد سفارشی", "احتساب قیمت روز", "گواهی‌نامه جدید"],
    cta: "مشاوره تبدیل",
    href: "/services/upgrade",
  },
];

const processSteps = [
  { step: "۰۱", title: "ارتباط اولیه", description: "تماس تلفنی، واتس‌اپ یا مراجعه حضوری برای بررسی نیاز شما" },
  { step: "۰۲", title: "بررسی و ارزیابی", description: "معاینه قطعه توسط کارشناس و ارائه گزارش شفاف از وضعیت و هزینه" },
  { step: "۰۳", title: "تایید و آغاز", description: "تایید قیمت و زمان‌بندی توسط شما و آغاز فرآیند با پیگیری لحظه‌ای" },
  { step: "۰۴", title: "تحویل و گارانتی", description: "تحویل قطعه با گواهی‌نامه و گارانتی کتبی، همراه با راهنمای مراقبت" },
];

export default function ServicesPage() {
  return (
    <div className="bg-bg-primary">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <nav aria-label="مسیر صفحه" className="mb-6 text-xs text-text-secondary">
          <Link href="/" className="hover:text-deep-rose-gold">خانه</Link>
          <span aria-hidden="true"> / </span>
          <span className="text-text-primary">سرویس‌ها</span>
        </nav>
        <div className="max-w-3xl">
          <p className="text-[11px] font-medium tracking-[0.28em] text-deep-rose-gold">DIBA GOLD GALLERY</p>
          <h1 className="mt-4 font-[family-name:var(--font-vazirmatn)] text-3xl font-semibold leading-tight text-text-primary sm:text-4xl lg:text-5xl">
            سرویس‌های تخصصی
          </h1>
          <p className="mt-5 text-sm leading-8 text-text-secondary sm:text-base">
            فراتر از فروش: تعهد دیبا گالری برای حفظ ارزش، زیبایی و اعتماد در طول عمر طلا و جواهرات شما.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 sm:pb-14 lg:px-8" aria-label="لیست سرویس‌ها">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="relative rounded-2xl border border-border bg-surface p-6 shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-accent/50"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-bg-primary text-deep-rose-gold">
                <service.icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-lg font-semibold text-text-primary">{service.title}</h2>
              <p className="mt-3 text-sm leading-7 text-text-secondary">{service.description}</p>
              <ul className="mt-4 space-y-2" role="list">
                {service.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-text-secondary">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-accent flex-shrink-0" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href={service.href}
                className="mt-6 block w-full text-center rounded-xl border border-border bg-bg-primary/60 px-4 py-2.5 text-sm font-medium text-text-primary transition-colors duration-200 hover:border-accent hover:text-deep-rose-gold hover:bg-bg-primary"
              >
                {service.cta}
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8" aria-label="فرآیند سرویس">
        <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8 lg:p-10">
          <header className="text-center mb-10">
            <p className="text-[11px] font-medium tracking-[0.24em] text-deep-rose-gold">فرآیند دریافت سرویس</p>
            <h2 className="mt-3 text-2xl font-semibold text-text-primary sm:text-3xl">چهار قدم تا رسیدن به نتیجه مطلوب</h2>
          </header>
          <div className="relative">
            <div className="hidden lg:absolute lg:start-1/2 lg:top-0 lg:bottom-0 lg:w-px lg:bg-border" aria-hidden="true" />
            <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 relative z-10">
              {processSteps.map((step) => (
                <li key={step.step} className="relative text-center">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-deep-teal text-on-dark font-bold text-lg tabular-nums">
                    {step.step}
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-text-primary">{step.title}</h3>
                  <p className="mt-2 text-sm text-text-secondary">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8" aria-label="پشتیبانی">
        <div className="rounded-2xl border border-border bg-gradient-to-br from-deep-teal/10 to-deep-rose-gold/10 p-6 sm:p-8 lg:p-10 text-center">
          <h2 className="text-2xl font-semibold text-text-primary sm:text-3xl">نیاز به مشاوره دارید؟</h2>
          <p className="mt-3 max-w-2xl mx-auto text-sm leading-8 text-text-secondary">
            کارشناسان دیبا گالری در تمام مراحل از انتخاب تا سرویس‌های پس از فروش، در کنار شما هستند.
          </p>
          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/contact"
              className="inline-flex h-11 items-center justify-center rounded-xl bg-deep-teal px-6 text-sm font-medium text-on-dark transition-colors duration-200 hover:bg-deep-rose-gold"
            >
              تماس با کارشناس
            </Link>
            <Link
              href="https://wa.me/989123456789"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-border bg-bg-secondary px-6 text-sm font-medium text-text-primary transition-colors duration-200 hover:border-accent hover:text-deep-rose-gold"
            >
              چت در واتس‌اپ
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}