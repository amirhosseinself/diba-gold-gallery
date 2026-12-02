import Image from "next/image";
import Link from "next/link";

export const instant = false;

export const metadata = {
  title: "درباره ما",
  description: "داستان دیبا گالری، تعهد به اصالت، ظرافت در طراحی و همراهی مطمئن در انتخاب طلای ۱۸ عیار.",
};

const aboutContent = {
  title: "درباره دیبا گالری",
  intro:
    "دیبا گالری با تمرکز بر طلا و جواهرات ۱۸ عیار، ترکیبی از طراحی مدرن، اصالت و تجربه‌ای مطمئن را برای انتخاب‌های خاص شما خلق می‌کند. هر قطعه پیش از رسیدن به ویترین، از مراحل دقیق طراحی، ساخت و کنترل کیفیت عبور می‌کند تا زیبایی و دوام آن در کنار هم دیده شود.",
  story:
    "از یک انتخاب ساده تا ساختن مجموعه‌ای که امروز در کنار شماست، مسیر دیبا بر پایه احترام به سلیقه، شفافیت در اطلاعات و همراهی صادقانه شکل گرفته است. ما باور داریم خرید طلا باید آرام، روشن و خاطره‌انگیز باشد؛ چه در گالری و چه در تجربه خرید آنلاین.",
};

const values = [
  {
    title: "اصالت تضمین‌شده",
    description: "هر قطعه با تمرکز بر کیفیت، عیار و شفافیت اطلاعات ارائه می‌شود تا انتخاب شما با اطمینان همراه باشد.",
  },
  {
    title: "طراحی ماندگار",
    description: "در دیبا، زیبایی صرفاً ظاهری نیست؛ فرم، جزئیات و تناسب هر قطعه برای استفاده‌ی ماندگار طراحی می‌شود.",
  },
  {
    title: "همراهی محترمانه",
    description: "از مشاهده تا انتخاب، تجربه‌ای آرام، روشن و حرفه‌ای برای شما می‌سازیم؛ آنلاین و در فروشگاه.",
  },
];

export default function AboutPage() {
  const title = aboutContent.title;
  const content = aboutContent.intro;
  const story = aboutContent.story;

  return (
    <div className="bg-bg-primary">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] border border-border bg-surface shadow-[0_24px_80px_-48px_rgba(64,84,84,0.45)]">
          <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-2 lg:items-center lg:p-12">
            <div className="max-w-xl">
              <p className="text-[11px] font-medium tracking-[0.28em] text-deep-rose-gold">DIBA GOLD GALLERY</p>
              <h1 className="mt-4 font-[family-name:var(--font-vazirmatn)] text-3xl font-semibold leading-tight text-text-primary sm:text-4xl lg:text-5xl">
                {title}
              </h1>
              <p className="mt-5 text-sm leading-8 text-text-secondary sm:text-base">
                {content}
              </p>
              <p className="mt-4 text-sm leading-8 text-text-secondary sm:text-base">
                {story}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/products"
                  className="inline-flex h-11 items-center justify-center rounded-xl bg-deep-teal px-6 text-sm font-medium text-on-dark transition-colors duration-200 hover:bg-deep-rose-gold"
                >
                  مشاهده محصولات
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-border bg-bg-secondary px-6 text-sm font-medium text-text-primary transition-colors duration-200 hover:border-accent hover:text-deep-rose-gold"
                >
                  تماس با ما
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 rounded-[2rem] bg-accent/20 blur-2xl" aria-hidden="true" />
              <div className="relative overflow-hidden rounded-[1.75rem] border border-border bg-bg-primary">
                <Image
                  src="/images/editorial/about.jpg"
                  alt="جواهرات دست‌ساز گالری دیبا"
                  width={1600}
                  height={1600}
                  priority
                  className="h-full w-full object-cover"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-text-primary/55 via-text-primary/0 to-transparent p-5 sm:p-6">
                  <p className="text-sm font-medium text-white">ظرافت در جزئیات، اطمینان در انتخاب</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 sm:pb-14 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {values.map((value, index) => (
            <article
              key={value.title}
              className="rounded-2xl border border-border bg-surface p-6 shadow-sm transition-shadow duration-200 hover:shadow-md"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-bg-primary text-sm font-semibold text-deep-rose-gold tabular-nums">
                {new Intl.NumberFormat("fa-IR").format(index + 1)}
              </div>
              <h2 className="mt-4 text-base font-semibold text-text-primary">{value.title}</h2>
              <p className="mt-3 text-sm leading-7 text-text-secondary">{value.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="grid gap-6 rounded-[2rem] border border-border bg-bg-secondary p-6 sm:p-8 lg:grid-cols-[1.2fr_0.8fr] lg:p-10">
          <div>
            <p className="text-[11px] font-medium tracking-[0.24em] text-text-secondary">OUR PROMISE</p>
            <h2 className="mt-3 text-2xl font-semibold text-text-primary sm:text-3xl">تجربه‌ای که به آرامش شما احترام می‌گذارد</h2>
            <p className="mt-4 max-w-2xl text-sm leading-8 text-text-secondary sm:text-base">
              ما باور داریم خرید طلا باید شفاف، زیبا و مطمئن باشد. از ارائه اطلاعات محصول تا پشتیبانی در مسیر انتخاب، هدف دیبا گالری
              ساختن تجربه‌ای است که در آن کیفیت دیده شود و اعتماد احساس شود.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <div className="rounded-2xl border border-border bg-surface p-5">
              <p className="text-xs text-text-secondary">مکان</p>
              <p className="mt-2 text-sm font-medium leading-7 text-text-primary">قزوین، مرکز خرید ایرانیان، طبقه سوم، پلاک ۷۹</p>
            </div>
            <div className="rounded-2xl border border-border bg-surface p-5">
              <p className="text-xs text-text-secondary">تمرکز</p>
              <p className="mt-2 text-sm font-medium text-text-primary">طلا و جواهرات ۱۸ عیار با طراحی مدرن</p>
            </div>
            <div className="rounded-2xl border border-border bg-surface p-5 sm:col-span-2 lg:col-span-1">
              <p className="text-xs text-text-secondary">پشتیبانی</p>
              <p className="mt-2 text-sm font-medium text-text-primary">همراهی قبل و بعد از انتخاب محصول</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}