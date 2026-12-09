import Link from "next/link";
import { getCategories } from "@/server/categories/repository";

export const instant = false;

export const metadata = {
  title: "دسته‌بندی‌ها",
  description: "دسته‌بندی محصولات دیبا گالری؛ سرویس، گردنبند، آویز، دستبند، انگشتر، پیرسینگ، مردونه و سکه.",
};

export default async function CategoriesPage() {
  const categories = await getCategories();
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <nav aria-label="مسیر صفحه" className="mb-6 text-xs text-text-secondary">
        <Link href="/" className="hover:text-deep-rose-gold">خانه</Link>
        <span aria-hidden="true"> / </span>
        <span className="text-text-primary">دسته‌بندی‌ها</span>
      </nav>
      <h1 className="text-2xl font-semibold text-text-primary sm:text-3xl">دسته‌بندی‌ها</h1>
      <p className="mt-3 text-sm leading-7 text-text-secondary">مسیر خود را به‌سرعت پیدا کنید و مجموعه موردنظر را ببینید.</p>
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {categories.map((c) => (
          <Link
            key={c.id}
            href={`/categories/${c.slug}`}
            className="group rounded-2xl border border-border bg-surface p-6 text-center shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:shadow-md"
          >
            <span className="block text-sm font-semibold text-text-primary transition-colors group-hover:text-deep-rose-gold">{c.name}</span>
            <span className="mt-2 block text-xs text-text-secondary">مشاهده محصولات</span>
          </Link>
        ))}
      </div>
    </div>
  );
}