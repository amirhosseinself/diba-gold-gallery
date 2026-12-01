import Link from "next/link";

export const metadata = {
  title: "سوالات متداول",
  description: "پاسخ به پرسش‌های رایج درباره خرید طلا از دیبا گالری، اصالت، ارسال و هماهنگی خرید.",
};

const faqs = [
  {
    q: "آیا طلاهای دیبا گالری ۱۸ عیار هستند؟",
    a: "بله. تمرکز مجموعه بر طلا و جواهرات ۱۸ عیار است و اطلاعات عیار/وزن در توضیحات محصول درج می‌شود.",
  },
  {
    q: "قیمت‌ها چگونه تعیین می‌شوند؟",
    a: "قیمت‌ها به‌صورت پویا و بر اساس معیارهای روز طلا و جزئیات هر قطعه محاسبه و نمایش داده می‌شوند.",
  },
  {
    q: "چطور سفارش خود را ثبت کنم؟",
    a: "محصول موردنظر را به سبد خرید اضافه کنید، سپس از صفحه تسویه حساب اطلاعات تماس را تکمیل کنید. پس از ثبت، همکاران گالری برای هماهنگی نهایی با شما تماس می‌گیرند.",
  },
  {
    q: "آیا امکان خرید آنلاین و پرداخت اینترنتی فعال است؟",
    a: "در این نسخه، ثبت سفارش به‌صورت «در انتظار هماهنگی» انجام می‌شود و پرداخت آنلاین پس از راه‌اندازی درگاه پرداخت فعال خواهد شد. تا آن زمان هماهنگی از طریق تماس انجام می‌شود.",
  },
  {
    q: "آدرس فروشگاه کجاست؟",
    a: "قزوین، مرکز خرید ایرانیان، طبقه سوم، پلاک ۷۹. برای اطمینان از موجودی قبل از مراجعه می‌توانید تماس بگیرید.",
  },
];

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <nav aria-label="مسیر صفحه" className="mb-6 text-xs text-text-secondary">
        <Link href="/" className="hover:text-deep-rose-gold">خانه</Link>
        <span aria-hidden="true"> / </span>
        <span className="text-text-primary">سوالات متداول</span>
      </nav>
      <h1 className="text-2xl font-semibold text-text-primary sm:text-3xl">سوالات متداول</h1>
      <p className="mt-3 text-sm leading-7 text-text-secondary">
        اگر پاسخ پرسش خود را اینجا پیدا نکردید، از طریق صفحه تماس با ما در ارتباط باشید.
      </p>
      <div className="mt-8 space-y-3">
        {faqs.map((item) => (
          <details key={item.q} className="group rounded-2xl border border-border bg-surface px-5 py-4">
            <summary className="cursor-pointer list-none text-sm font-medium text-text-primary marker:hidden">
              {item.q}
            </summary>
            <p className="mt-3 text-sm leading-7 text-text-secondary">{item.a}</p>
          </details>
        ))}
      </div>
      <div className="mt-10 rounded-2xl border border-dashed border-accent/60 bg-surface/60 p-5">
        <p className="text-sm font-medium text-text-primary">هنوز سوالی دارید؟</p>
        <p className="mt-2 text-sm text-text-secondary">با ما تماس بگیرید یا پیام بگذارید.</p>
        <Link href="/contact" className="mt-3 inline-flex text-sm font-medium text-deep-rose-gold hover:text-text-primary">
          رفتن به صفحه تماس →
        </Link>
      </div>
    </div>
  );
}