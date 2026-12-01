import Link from "next/link";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { ArrowLeftIcon } from "@/components/ui/icons";
import { faqs } from "@/features/content/faq";

export const metadata = {
  title: "سوالات متداول",
  description: "پاسخ به پرسش‌های رایج درباره خرید طلا از دیبا گالری، اصالت، ارسال و هماهنگی خرید.",
};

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
      <FaqAccordion items={faqs} className="mt-8" />
      <div className="mt-10 rounded-2xl border border-dashed border-accent/60 bg-surface/60 p-5">
        <p className="text-sm font-medium text-text-primary">هنوز سوالی دارید؟</p>
        <p className="mt-2 text-sm text-text-secondary">با ما تماس بگیرید یا پیام بگذارید.</p>
        <Link href="/contact" className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-deep-rose-gold hover:text-text-primary">
          رفتن به صفحه تماس
          <ArrowLeftIcon className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
