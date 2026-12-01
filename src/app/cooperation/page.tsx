import Link from "next/link";

export const metadata = {
  title: "همکاری با ما",
  description: "فرصت‌های همکاری با دیبا گالری.",
};

export default function CooperationPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <nav aria-label="مسیر صفحه" className="mb-6 text-xs text-text-secondary">
        <Link href="/" className="hover:text-deep-rose-gold">خانه</Link>
        <span aria-hidden="true"> / </span>
        <span className="text-text-primary">همکاری با ما</span>
      </nav>
      <h1 className="text-2xl font-semibold text-text-primary sm:text-3xl">همکاری با ما</h1>
      <div className="mt-6 rounded-2xl border border-border bg-surface p-6 text-sm leading-8 text-text-secondary">
        <p>
          برای همکاری در زمینه تأمین محصولات، تولید محتوا، عکاسی یا پیشنهادهای تجاری، از طریق صفحه تماس با ما پیام بگذارید یا با شماره‌های گالری تماس بگیرید.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/contact" className="inline-flex h-11 items-center justify-center rounded-xl bg-deep-teal px-6 text-sm font-medium text-on-dark transition-colors hover:bg-deep-rose-gold">
            ارسال پیام همکاری
          </Link>
          <a href="https://instagram.com/diba_gold_gallery" target="_blank" rel="noreferrer noopener" className="inline-flex h-11 items-center justify-center rounded-xl border border-border px-6 text-sm font-medium text-text-primary transition-colors hover:border-accent hover:text-deep-rose-gold">
            اینستاگرام دیبا
          </a>
        </div>
      </div>
    </div>
  );
}