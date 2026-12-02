import Link from "next/link";
import { SafeImage } from "@/components/ui/SafeImage";
import { CalendarIcon, CameraIcon, HeartIcon, SparklesIcon } from "@/components/ui/icons";

export const metadata = {
  title: "لایف‌استایل",
  description: "محتواهای سبک زندگی دیبا گالری: بیهایند صحنه، راهنمای استایل، ترندهای طلا، و داستان‌های مشتریان.",
};

const lifestyleCategories = [
  {
    icon: SparklesIcon,
    title: "راهنمای استایل",
    slug: "style-guide",
    description: "نکات کلیدی برای ترکیب و ماتچ طلا با لباس، مناسبت و سلیقه شخصی",
    count: 12,
    color: "bg-deep-rose-gold/10 text-deep-rose-gold",
  },
  {
    icon: CameraIcon,
    title: "بیهایند صحنه",
    slug: "behind-scenes",
    description: "فرآیند طراحی، ساخت و کنترل کیفیت در کارگاه‌های تخصصی دیبا",
    count: 8,
    color: "bg-deep-teal/10 text-deep-teal",
  },
  {
    icon: CalendarIcon,
    title: "تقویم مناسبت‌ها",
    slug: "occasions",
    description: "پیشنهادهای طلا برای هر المناسبة: ازدواج، سالگرد، تولد، روز مادر و...",
    count: 15,
    color: "bg-amber-500/10 text-amber-600",
  },
  {
    icon: HeartIcon,
    title: "داستان مشتریان",
    slug: "customer-stories",
    description: "روایت‌های واقعی از لحظات خاص که با طلا دیبا جاودانه شده‌اند",
    count: 10,
    color: "bg-emerald-500/10 text-emerald-600",
  },
];

const featuredArticles = [
  {
    slug: "how-to-stack-rings",
    title: "هنر استک کردن انگشترها: راهنمای کامل",
    excerpt: "از ترکیب متال‌ها تا توازن بصری؛ همه چیز برای ایجاد یک استک انگشتر منحصر به فرد و زیبا.",
    category: "راهنمای استایل",
    date: "۱۴۰۳/۰۸/۲۰",
    readTime: "۵ دقیقه",
    image: "/images/lifestyle/ring-stacking.jpg",
    featured: true,
  },
  {
    slug: "bridal-jewelry-guide-1403",
    title: "راهنمای کامل جواهرات عروس ۱۴۰۳: ترندها و کلاسیک‌ها",
    excerpt: "مجموعه عروس مدرن، مینیمال، یا کلاسیک؟ بررسی ترندهای سال و نکات انتخاب ست طلای عروس.",
    category: "تقویم مناسبت‌ها",
    date: "۱۴۰۳/۰۸/۱۰",
    readTime: "۸ دقیقه",
    image: "/images/lifestyle/bridal-guide.jpg",
    featured: true,
  },
  {
    slug: "gold-care-guide",
    title: "مراقبت از طلا: ۷ نکته طلایی برای حفظ درخشش مدام‌العمر",
    excerpt: "تمیزکاری، نگهداری، و جلوگیری از آسیب؛ راهکارهای ساده برای اینکه طلاهایتان همیشه درخشان بمانند.",
    category: "راهنمای استایل",
    date: "۱۴۰۳/۰۷/۲۵",
    readTime: "۴ دقیقه",
    image: "/images/lifestyle/gold-care.jpg",
  },
  {
    slug: "behind-scenes-omega-collection",
    title: "بیهایند صحنه: کالکشن امگا - از طراحی تا تولید",
    excerpt: "سفر به قلب کارگاه دیبا برای شناخت فرآیند خلق کالکشن امگا؛ دقت، فن‌آوری و هنر طلاکاری.",
    category: "بیهایند صحنه",
    date: "۱۴۰۳/۰۷/۱۲",
    readTime: "۶ دقیقه",
    image: "/images/lifestyle/omega-behind.jpg",
  },
  {
    slug: "pearl-jewelry-trends",
    title: "مروارید در مد ۱۴۰۳: کلاسیکیت با لمسه مدرن",
    excerpt: "چرا مروارید همیشه در ترند است؟ بررسی مدل‌های روز، از یقه‌کشی 클래식 تا طراحی‌های معماری.",
    category: "راهنمای استایل",
    date: "۱۴۰۳/۰۶/۳۰",
    readTime: "۵ دقیقه",
    image: "/images/lifestyle/pearl-trends.jpg",
  },
  {
    slug: "customer-story-wedding-anniversary",
    title: "داستان مریم و آرش: سالگرد دهم با نیم‌ست مرواریدی",
    excerpt: "چگونگی انتخاب کادوی ایده‌آل برای سالگرد ازدواج؛ از مشاوره تا لحظه تحویل و واکنش عروس.",
    category: "داستان مشتریان",
    date: "۱۴۰۳/۰۶/۱۵",
    readTime: "۴ دقیقه",
    image: "/images/lifestyle/customer-anniversary.jpg",
  },
];

const newsletterData = {
  title: "همیشه در جریان بمانید",
  description: "جدیدترین مقالات، ترندها و پیشنهادهای اختصاصی مستقیماً در اینباکس شما. بدون اسپم، فقط محتوای باارزش.",
};

export default function LifestylePage() {
  return (
    <div className="bg-bg-primary">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <nav aria-label="مسیر صفحه" className="mb-6 text-xs text-text-secondary">
          <Link href="/" className="hover:text-deep-rose-gold">خانه</Link>
          <span aria-hidden="true"> / </span>
          <span className="text-text-primary">لایف‌استایل</span>
        </nav>
        <div className="max-w-3xl">
          <p className="text-[11px] font-medium tracking-[0.28em] text-deep-rose-gold">DIBA GOLD GALLERY</p>
          <h1 className="mt-4 font-[family-name:var(--font-vazirmatn)] text-3xl font-semibold leading-tight text-text-primary sm:text-4xl lg:text-5xl">
            لایف‌استایل دیبا
          </h1>
          <p className="mt-5 text-sm leading-8 text-text-secondary sm:text-base">
            فراتر از جواهرات: الهام‌بخشی، راهنمایی و روایت زیبایی برای لحظات خاص زندگی شما.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8" aria-label="دسته‌بندی محتوا">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {lifestyleCategories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/lifestyle/${cat.slug}`}
              className="group relative rounded-2xl border border-border bg-surface p-6 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1 hover:border-accent/50"
            >
              <div
                className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${cat.color}`}
              >
                <cat.icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-lg font-semibold text-text-primary group-hover:text-deep-rose-gold transition-colors">
                {cat.title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-text-secondary line-clamp-2">{cat.description}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs font-medium text-deep-rose-gold">{cat.count} مطلب</span>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-deep-rose-gold group-hover:translate-x-1 transition-transform">
                  مطالعه
                  <span aria-hidden="true">←</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 sm:pb-14 lg:px-8" aria-label="مقالات ویژه">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-semibold text-text-primary">مقالات ویژه</h2>
            <p className="mt-1 text-sm text-text-secondary">انتخاب‌های編集 تیم دیبا برای شما</p>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-deep-rose-gold hover:text-text-primary transition-colors"
          >
            همه مقالات
            <span aria-hidden="true">←</span>
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredArticles.map((article, index) => (
            <article
              key={article.slug}
              className={`relative rounded-2xl border border-border bg-surface overflow-hidden shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${article.featured ? "lg:col-span-2" : ""}`}
            >
              {article.featured && index === 0 ? (
                <>
                  <div className="absolute top-3 start-3 z-10">
                    <span className="inline-flex items-center gap-1 rounded-full bg-deep-rose-gold px-2.5 py-1 text-[10px] font-medium text-on-dark">
                      <SparklesIcon className="h-3 w-3" aria-hidden="true" />
                      ویژه
                    </span>
                  </div>
                  <div className="relative aspect-[16/9] lg:aspect-[4/3]">
                    <SafeImage
                      src={article.image}
                      alt={article.title}
                      fill
                      priority
                      sizes="(min-width: 1024px) 66vw, 100vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-text-primary/70 via-transparent to-transparent" />
                  </div>
                  <div className="absolute inset-0 p-6 flex flex-col justify-end">
                    <span className="text-xs font-medium text-white/80 uppercase tracking-[0.15em]">{article.category}</span>
                    <h3 className="mt-2 text-xl font-semibold text-white sm:text-2xl lg:text-3xl line-clamp-2">{article.title}</h3>
                    <p className="mt-3 text-sm text-white/80 line-clamp-2">{article.excerpt}</p>
                    <div className="mt-4 flex items-center gap-4 text-xs text-white/70">
                      <time dateTime={article.date.replace(/\//g, "-")}>{article.date}</time>
                      <span>{article.readTime}</span>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <SafeImage
                      src={article.image}
                      alt={article.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-xs font-medium text-deep-rose-gold uppercase tracking-[0.15em]">{article.category}</span>
                    <h3 className="mt-2 text-base font-semibold text-text-primary line-clamp-2 group-hover:text-deep-rose-gold transition-colors">
                      {article.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-text-secondary line-clamp-2">{article.excerpt}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center gap-3 text-xs text-text-secondary">
                        <time dateTime={article.date.replace(/\//g, "-")}>{article.date}</time>
                        <span>{article.readTime}</span>
                      </div>
                      <Link
                        href={`/blog/${article.slug}`}
                        className="inline-flex items-center gap-1 text-sm font-medium text-deep-rose-gold hover:text-text-primary transition-colors"
                      >
                        مطالعه
                        <span aria-hidden="true">←</span>
                      </Link>
                    </div>
                  </div>
                </>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8" aria-label="خبرنامه">
        <div className="rounded-2xl border border-border bg-gradient-to-br from-deep-teal/10 to-deep-rose-gold/10 p-6 sm:p-8 lg:p-10 text-center">
          <h2 className="text-2xl font-semibold text-text-primary sm:text-3xl">{newsletterData.title}</h2>
          <p className="mt-3 max-w-2xl mx-auto text-sm leading-8 text-text-secondary">{newsletterData.description}</p>
          <form className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center max-w-md mx-auto" action="/newsletter" method="post">
            <label htmlFor="email" className="sr-only">آدرس ایمیل</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="آدرس ایمیل خود را وارد کنید"
              required
              className="flex-1 rounded-lg border border-border bg-surface px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40"
            />
            <button
              type="submit"
              className="inline-flex h-11 items-center justify-center rounded-xl bg-deep-teal px-6 text-sm font-medium text-on-dark transition-colors duration-200 hover:bg-deep-rose-gold"
            >
              اشتراک
            </button>
          </form>
          <p className="mt-4 text-[11px] text-text-secondary">با ثبت‌نام، شما با <Link href="/privacy" className="underline hover:text-deep-rose-gold">قوانین حفظ حریم خصوصی</Link> موافقت می‌کنید.</p>
        </div>
      </section>
    </div>
  );
}