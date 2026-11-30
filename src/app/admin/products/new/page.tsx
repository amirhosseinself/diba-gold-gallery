import { prisma } from "@/lib/prisma";
import { createProduct } from "../actions";

export const instant = false;

export default async function NewProductPage() {
  const categories = await prisma.category.findMany();
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">محصول جدید</h1>
      <form action={createProduct} className="space-y-3">
        <input name="name" placeholder="نام" className="w-full rounded border border-border px-3 py-2 text-sm" required />
        <input name="slug" placeholder="slug" className="w-full rounded border border-border px-3 py-2 text-sm" required />
        <select name="categoryId" className="w-full rounded border border-border px-3 py-2 text-sm" required>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        <input name="manualPrice" type="number" placeholder="قیمت" className="w-full rounded border border-border px-3 py-2 text-sm" required />
        <input name="grossWeight" type="number" step="0.001" placeholder="وزن ناخالص" className="w-full rounded border border-border px-3 py-2 text-sm" required />
        <input name="netWeight" type="number" step="0.001" placeholder="وزن خالص" className="w-full rounded border border-border px-3 py-2 text-sm" required />
        <button type="submit" className="rounded-md bg-text-primary px-5 py-2 text-sm text-bg-secondary">ذخیره</button>
      </form>
    </div>
  );
}