import { prisma } from "@/lib/prisma";
import { createProduct } from "../actions";

export const instant = false;

export default async function NewProductPage() {
  const categories = await prisma.category.findMany({ orderBy: { name: "asc" } });
  return (
    <div className="space-y-4">
      <h1 className="font-serif text-3xl text-text-primary">محصول جدید</h1>
      <form action={createProduct} className="space-y-3 rounded-xl border border-border bg-surface p-5">
        <input name="name" placeholder="نام محصول" className="h-11 w-full rounded-lg border border-border-medium px-3 text-sm" required />
        <input name="slug" placeholder="slug" className="h-11 w-full rounded-lg border border-border-medium px-3 text-sm" dir="ltr" required />
        <select name="categoryId" className="h-11 w-full rounded-lg border border-border-medium px-3 text-sm" required>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        <input name="manualPrice" type="number" placeholder="قیمت (تومان)" className="h-11 w-full rounded-lg border border-border-medium px-3 text-sm" required />
        <input name="grossWeight" type="number" step="0.001" placeholder="وزن ناخالص" className="h-11 w-full rounded-lg border border-border-medium px-3 text-sm" required />
        <input name="netWeight" type="number" step="0.001" placeholder="وزن خالص" className="h-11 w-full rounded-lg border border-border-medium px-3 text-sm" required />
        <button type="submit" className="rounded-lg bg-deep-teal px-5 py-2.5 text-sm text-on-dark hover:bg-deep-rose-gold">ذخیره</button>
      </form>
    </div>
  );
}
