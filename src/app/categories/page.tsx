import Link from "next/link";
import { getCategories } from "@/server/categories/repository";

export const instant = false;

export default async function CategoriesPage() {
  const categories = await getCategories();
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 space-y-6">
      <h1 className="text-2xl font-semibold">دسته‌بندی‌ها</h1>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {categories.map((c) => (
          <Link key={c.id} href={`/categories/${c.slug}`} className="rounded-lg bg-bg-secondary p-6 text-center text-sm font-medium hover:bg-duck-egg/40">
            {c.name}
          </Link>
        ))}
      </div>
    </div>
  );
}