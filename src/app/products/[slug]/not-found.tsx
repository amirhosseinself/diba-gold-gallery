import Link from "next/link";
import { ArrowLeftIcon, GemIcon, SearchIcon } from "@/components/ui/icons";

export default function ProductNotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="rounded-[2rem] border border-border bg-surface p-8 text-center shadow-[0_24px_80px_-52px_rgba(64,84,84,0.5)] sm:p-12">
        <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-bg-primary text-deep-rose-gold">
          <GemIcon className="h-8 w-8" />
        </span>
        <p className="mt-6 text-[11px] font-medium tracking-[0.28em] text-deep-rose-gold">
          DIBA GOLD GALLERY
        </p>
        <h1 className="mt-3 text-2xl font-semibold text-text-primary sm:text-3xl">
          محصول مورد نظر پیدا نشد
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-text-secondary">
          ممکن است این محصول حذف شده یا آدرس آن تغییر کرده باشد. می‌توانید از میان
          مجموعه کامل محصولات دیبا انتخاب کنید یا نام محصول را جستجو کنید.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/products"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-deep-teal px-6 text-sm font-medium text-on-dark transition-colors duration-200 hover:bg-deep-rose-gold"
          >
            <ArrowLeftIcon className="h-4 w-4 rotate-180" />
            مشاهده همه محصولات
          </Link>
          <Link
            href="/products#product-search"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border bg-bg-secondary px-6 text-sm font-medium text-text-primary transition-colors duration-200 hover:border-accent hover:text-deep-rose-gold"
          >
            <SearchIcon className="h-4 w-4" />
            جستجوی محصول
          </Link>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-text-secondary">
          <Link href="/categories" className="transition-colors hover:text-deep-rose-gold">
            دسته‌بندی‌ها
          </Link>
          <Link href="/collections" className="transition-colors hover:text-deep-rose-gold">
            کالکشن‌ها
          </Link>
          <Link href="/contact" className="transition-colors hover:text-deep-rose-gold">
            تماس با گالری
          </Link>
        </div>
      </div>
    </div>
  );
}
