import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/storefront/ContactForm";
import { ArrowLeftIcon } from "@/components/ui/icons";

export const metadata = {
  title: "تماس با ما",
  description: "راه‌های ارتباطی با دیبا گالری، آدرس فروشگاه، ساعات پاسخ‌گویی و فرم ارسال پیام.",
};

const contactCards = [
  {
    label: "تلفن فروشگاه",
    value: "۰۲۸۳۳۳۵۲۹۰۱",
    href: "tel:+982833352901",
    hint: "پاسخ‌گویی در ساعات کاری",
  },
  {
    label: "موبایل / واتساپ",
    value: "۰۹۳۵۷۵۱۱۷۳۵",
    href: "tel:+989357511735",
    hint: "مشاوره و پیگیری سریع",
  },
  {
    label: "اینستاگرام",
    value: "@diba_gold_gallery",
    href: "https://instagram.com/diba_gold_gallery",
    hint: "مشاهده جدیدترین محصولات و اطلاعیه‌ها",
    external: true,
  },
];

export default function ContactPage() {
  return (
    <div className="bg-bg-primary">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[11px] font-medium tracking-[0.28em] text-deep-rose-gold">CONTACT DIBA</p>
          <h1 className="mt-4 text-3xl font-semibold leading-tight text-text-primary sm:text-4xl">
            در کنار شما برای انتخابی مطمئن
          </h1>
          <p className="mt-4 text-sm leading-8 text-text-secondary sm:text-base">
            برای مشاوره، بررسی موجودی یا هماهنگی حضوری، از طریق راه‌های زیر با دیبا گالری در ارتباط باشید.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-5">
          <aside className="space-y-4 lg:col-span-2">
            {contactCards.map((card) => (
              <a
                key={card.label}
                href={card.href}
                target={card.external ? "_blank" : undefined}
                rel={card.external ? "noreferrer noopener" : undefined}
                className="block rounded-2xl border border-border bg-surface p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:shadow-md"
              >
                <p className="text-xs text-text-secondary">{card.label}</p>
                <p className="mt-2 text-base font-semibold text-text-primary tabular-nums" dir="ltr">
                  {card.value}
                </p>
                <p className="mt-1 text-xs text-text-secondary">{card.hint}</p>
              </a>
            ))}

            <div className="rounded-2xl border border-border bg-bg-secondary p-5">
              <div className="flex items-center gap-3">
                <Image src="/icon.jpg" alt="" width={40} height={40} className="h-10 w-10 rounded-full object-cover ring-1 ring-border" />
                <div>
                  <p className="text-xs text-text-secondary">آدرس فروشگاه</p>
                  <p className="text-sm font-medium text-text-primary">دیبا گالری</p>
                </div>
              </div>
              <p className="mt-4 text-sm font-medium leading-7 text-text-primary">
                قزوین، مرکز خرید ایرانیان، طبقه سوم، پلاک ۷۹
              </p>
              <div className="mt-4 h-px bg-border" aria-hidden="true" />
              <p className="mt-4 text-xs text-text-secondary">ساعات پاسخ‌گویی</p>
              <p className="mt-2 text-sm leading-7 text-text-primary tabular-nums">
                شنبه تا پنج‌شنبه: ۱۰:۰۰ تا ۲۱:۰۰
                <br />
                جمعه و ایام تعطیل: ۱۶:۰۰ تا ۲۱:۰۰
              </p>
            </div>

            <div className="rounded-2xl border border-dashed border-accent/60 bg-surface/70 p-5">
              <p className="text-sm font-medium text-text-primary">نیاز به راهنمایی سریع دارید؟</p>
              <p className="mt-2 text-xs leading-6 text-text-secondary">
                پیش از مراجعه حضوری، موجودی یا جزئیات محصول موردنظر را بپرسید تا زمان شما ذخیره شود.
              </p>
              <Link href="/products" className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-deep-rose-gold hover:text-text-primary">
                مشاهده محصولات
                <ArrowLeftIcon className="h-3.5 w-3.5" />
              </Link>
            </div>
          </aside>

          <div className="rounded-[2rem] border border-border bg-surface p-6 shadow-sm sm:p-8 lg:col-span-3">
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-text-primary">ارسال پیام</h2>
              <p className="mt-2 text-sm leading-7 text-text-secondary">
                فرم زیر را پر کنید؛ پیام شما دریافت می‌شود و تیم دیبا در اسرع وقت پاسخ خواهد داد.
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}