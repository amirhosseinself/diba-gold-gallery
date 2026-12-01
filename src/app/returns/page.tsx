import Link from "next/link";

export const metadata = {
  title: "بازگشت و تعویض",
  description: "شرایط بازگشت و تعویض محصولات دیبا گالری.",
};

export default function ReturnsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <nav aria-label="مسیر صفحه" className="mb-6 text-xs text-text-secondary">
        <Link href="/" className="hover:text-deep-rose-gold">خانه</Link>
        <span aria-hidden="true"> / </span>
        <span className="text-text-primary">بازگشت و تعویض</span>
      </nav>
      <h1 className="text-2xl font-semibold text-text-primary sm:text-3xl">بازگشت و تعویض</h1>
      <div className="mt-6 space-y-6 text-sm leading-8 text-text-secondary">
        <section className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="text-base font-semibold text-text-primary">شرایط عمومی</h2>
          <p className="mt-2">
            به دلیل ماهیت محصولات طلا و جواهر و نوسان قیمت، بازگشت یا تعویض کالا تابع شرایط اعلام‌شده در زمان خرید و بررسی سلامت کالا خواهد بود.
          </p>
        </section>
        <section className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="text-base font-semibold text-text-primary">کالای آسیب‌دیده یا مغایر</h2>
          <p className="mt-2">
            در صورت دریافت کالای مغایر یا آسیب‌دیده، لطفاً در کوتاه‌ترین زمان با گالری تماس بگیرید تا موضوع بررسی و راهکار مناسب ارائه شود.
          </p>
        </section>
        <section className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="text-base font-semibold text-text-primary">تماس برای پیگیری</h2>
          <p className="mt-2">
            برای پیگیری درخواست بازگشت یا تعویض، با شماره‌های <span dir="ltr">۰۲۸۳۳۳۵۲۹۰۱</span> یا <span dir="ltr">۰۹۳۵۷۵۱۱۷۳۵</span> تماس بگیرید.
          </p>
        </section>
      </div>
    </div>
  );
}