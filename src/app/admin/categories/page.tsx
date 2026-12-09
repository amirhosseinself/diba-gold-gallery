import { prisma } from "@/lib/prisma";
import { createCategory } from "./actions";

export const instant = false;

export default async function AdminCategoriesPage() {
  const categories = await prisma.category.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div className="space-y-4">
      <h1 className="font-serif text-3xl text-text-primary">دسته‌بندی‌ها</h1>
      <form action={createCategory} className="flex flex-wrap gap-2 rounded-xl border border-border bg-surface p-4">
        <input name="name" placeholder="نام دسته‌بندی" className="h-10 rounded-lg border border-border-medium px-3 text-sm" required />
        <input name="slug" placeholder="slug" className="h-10 rounded-lg border border-border-medium px-3 text-sm" dir="ltr" required />
        <button type="submit" className="h-10 rounded-lg bg-deep-teal px-4 text-sm text-on-dark hover:bg-deep-rose-gold">افزودن</button>
      </form>
      <ul className="space-y-2">
        {categories.map((c) => (
          <li key={c.id} className="rounded-lg border border-border bg-surface p-3 text-sm">
            {c.name} <span className="text-text-secondary" dir="ltr">({c.slug})</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
