import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const instant = false;

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({ include: { category: true }, orderBy: { createdAt: "desc" } });
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <h1 className="font-serif text-3xl text-text-primary">محصولات</h1>
        <Link href="/admin/products/new" className="rounded-lg bg-deep-teal px-4 py-2 text-sm text-on-dark hover:bg-deep-rose-gold">افزودن محصول</Link>
      </div>
      <div className="space-y-2">
        {products.map((p) => (
          <div key={p.id} className="flex items-center justify-between gap-3 rounded-xl border border-border bg-surface p-3 text-sm">
            <span className="min-w-0 truncate">{p.name} · {p.category.name} · {Number(p.manualPrice).toLocaleString("fa-IR")} تومان</span>
            <Link href={`/admin/products/${p.id}/edit`} className="shrink-0 text-deep-rose-gold hover:underline">ویرایش</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
