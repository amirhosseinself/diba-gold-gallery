import { prisma } from "@/lib/prisma";
import { createCategory } from "./actions";

export const instant = false;

export default async function AdminCategoriesPage() {
  const categories = await prisma.category.findMany();
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">دسته‌بندی‌ها</h1>
      <form action={createCategory} className="flex gap-2">
        <input name="name" placeholder="نام" className="rounded border border-border px-3 py-2 text-sm" required />
        <input name="slug" placeholder="slug" className="rounded border border-border px-3 py-2 text-sm" required />
        <button type="submit" className="rounded-md bg-text-primary px-4 py-2 text-sm text-bg-secondary">افزودن</button>
      </form>
      <ul className="space-y-2">
        {categories.map((c) => (
          <li key={c.id} className="rounded-lg bg-bg-secondary p-3 text-sm">{c.name} ({c.slug})</li>
        ))}
      </ul>
    </div>
  );
}