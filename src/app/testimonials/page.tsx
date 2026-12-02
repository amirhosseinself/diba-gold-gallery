import Link from "next/link";
import { SafeImage } from "@/components/ui/SafeImage";
import { StarIcon } from "@/components/ui/icons";

export const metadata = {
  title: "مشتری‌ها",
  description: "نظرات و تجربیات مشتریان راضی دیبا گالری؛ اعتماد، کیفیت و رضایت در انتخاب طلا و جواهرات ۱۸ عیار.",
};

const testimonials = [
  {
    id: 1,
    name: "مریم حسینی",
    location: "تهران",
    date: "۱۴۰۳/۰۸/۱۵",
    rating: 5,
    text: "انگشتر الماسی که از دیبا گالری خریداری کردم فوق‌العاده زیبا و با کیفیت عالی بود. مشاوره حضوری بسیار صبورانه و حرفه‌ای بود. بسته‌بندی هم فوق‌العاده شیک و لوکس. قطعاً برای خریدهای بعدی مراجعه می‌کنم.",
    product: "انگشتر الماس تک نگین",
    verified: true,
    avatar: "/images/testimonials/maryam.jpg",
  },
  {
    id: 2,
    name: "احمد رضایی",
    location: "قزوین",
    date: "۱۴۰۳/۰۷/۲۲",
    rating: 5,
    text: "برای سالگرد ازدواج گردنبند مرواریدی خریدم. کیفیت مرواریدها و ظرافت کار طلا واقعاً قابل تحسین است. تیم دیبا در انتخاب سایز و مدل کامل راهنمایی کردند. تجربه خرید فوق‌العاده‌ای بود.",
    product: "گردنبند مروارید کشیده",
    verified: true,
    avatar: "/images/testimonials/ahmad.jpg",
  },
  {
    id: 3,
    name: "فاطمه محمدی",
    location: "مشهد",
    date: "۱۴۰۳/۰۶/۱۰",
    rating: 5,
    text: "ست گوشواره و گردنبند (نیم‌ست) برای مادرم در روز مادر خریداری کردم. مادرم عاشقش شد! طراحی klasik و در عین حال مدرن، عیار ۱۸ با گواهی‌نامه رسمی. ارسال هم بسیار سریع و ایمن بود.",
    product: "نیم‌ست مرواریدی",
    verified: true,
    avatar: "/images/testimonials/fatemeh.jpg",
  },
  {
    id: 4,
    name: "رضا کریمی",
    location: "اصفهان",
    date: "۱۴۰۳/۰۵/۲۸",
    rating: 5,
    text: "به عنوان یک مرد، همیشه خرید طلا برایم چالش بود. در دیبا مجموعه مردانه بسیار متنوع و شیکی دارند. انگشتر پهن طلا که خریداری کردم وزن و کیفیتی عالی دارد. مشاوره کاملاً مردانه و محترمانه بود.",
    product: "انگشتر مردانه پهن",
    verified: true,
    avatar: "/images/testimonials/reza.jpg",
  },
  {
    id: 5,
    name: "سارا نعمتی",
    location: "شیراز",
    date: "۱۴۰۳/۰۴/۱۸",
    rating: 5,
    text: "چرم‌های آویز (چارم) مجموعه فوق‌العاده‌ای دارند. برای بریسلیت خود چند تا چارم خریدم که هر کدام داستان خاص خود را دارند. کیفیت طلا و جزئیات کار فوق‌العاده است. کادوی ایده‌آل برای دوستان.",
    product: "چارم قلب طلا / چارم پرنده",
    verified: true,
    avatar: "/images/testimonials/sara.jpg",
  },
  {
    id: 6,
    name: "علی و زهرا",
    location: "کرج",
    date: "۱۴۰۳/۰۳/۰۵",
    rating: 5,
    text: "حلقه نامزدی و ازدواج را از دیبا گالری سفارش دادیم. تیم طراحی با صبر کامل مدل‌ها را بررسی کردند و نهایتاً یک طرح منحصر به فرد برای ما ساختند. کیفیت الماس و طلا بی‌نظیر. ممنون از تیم دیبا.",
    product: "حلقه نامزدی سفارشی",
    verified: true,
    avatar: "/images/testimonials/ali-zahra.jpg",
  },
];

const stats = [
  { value: "۲۵۰۰+", label: "مشتری راضی" },
  { value: "۴.۹/۵", label: "میانگین امتیاز" },
  { value: "۹۸٪", label: "نرخ رضایت" },
  { value: "۱۰+ سال", label: "تجربه و اعتماد" },
];

export default function TestimonialsPage() {
  return (
    <div className="bg-bg-primary">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <nav aria-label="مسیر صفحه" className="mb-6 text-xs text-text-secondary">
          <Link href="/" className="hover:text-deep-rose-gold">خانه</Link>
          <span aria-hidden="true"> / </span>
          <span className="text-text-primary">مشتری‌ها</span>
        </nav>
        <div className="max-w-3xl">
          <p className="text-[11px] font-medium tracking-[0.28em] text-deep-rose-gold">DIBA GOLD GALLERY</p>
          <h1 className="mt-4 font-[family-name:var(--font-vazirmatn)] text-3xl font-semibold leading-tight text-text-primary sm:text-4xl lg:text-5xl">
            بازخورد مشتریان
          </h1>
          <p className="mt-5 text-sm leading-8 text-text-secondary sm:text-base">
            اعتماد شما، بزرگترین سرمایه ماست. تجربه‌های واقعی از کسانی که دیبا را برای لحظات خاص خود انتخاب کرده‌اند.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8" aria-label="آمار اعتماد">
        <div className="grid gap-4 md:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-border bg-surface p-6 text-center shadow-sm transition-shadow duration-200 hover:shadow-md"
            >
              <p className="font-[family-name:var(--font-vazirmatn)] text-3xl font-bold text-text-primary sm:text-4xl lg:text-5xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-text-secondary">{stat.label}</p>
              {index < stats.length - 1 && (
                <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 h-8 w-px bg-border" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 sm:pb-14 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.id}
              className="relative rounded-2xl border border-border bg-surface p-6 shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon
                    key={i}
                    className={`h-4 w-4 ${i < testimonial.rating ? "fill-current text-amber-500" : "text-border"}`}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <blockquote className="mt-4 text-sm leading-7 text-text-secondary">
                &ldquo;{testimonial.text}&rdquo;
              </blockquote>
              <footer className="mt-6 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-bg-primary overflow-hidden ring-1 ring-border flex-shrink-0">
                  <SafeImage
                    src={testimonial.avatar}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="40px"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-text-primary truncate">{testimonial.name}</p>
                  <p className="text-[11px] text-text-secondary">
                    {testimonial.location} · {testimonial.date}
                  </p>
                </div>
                {testimonial.verified && (
                  <span className="ms-auto inline-flex h-5 items-center rounded-full bg-emerald-100 px-2 text-[10px] font-medium text-emerald-700">
                    تایید شده
                  </span>
                )}
              </footer>
              <div className="mt-4 pt-4 border-t border-border">
                <span className="inline-flex items-center gap-1 rounded-full bg-bg-primary px-2.5 py-1 text-[11px] text-text-secondary">
                  خرید: <span className="font-medium text-text-primary">{testimonial.product}</span>
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-border bg-bg-secondary p-8 text-center">
          <p className="text-sm text-text-secondary">
            شما هم تجربه خرید خود را به اشتراک بگذارید
          </p>
          <Link
            href="/contact"
            className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-deep-teal px-6 py-3 text-sm font-medium text-on-dark transition-colors duration-200 hover:bg-deep-rose-gold"
          >
            ارسال نظر
          </Link>
        </div>
      </section>
    </div>
  );
}