import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const instant = false;

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({ include: { category: true }, orderBy: { createdAt: "desc" } });
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">محصولات</h1>
        <Link href="/admin/products/new" className="rounded-md bg-text-primary px-4 py-2 text-sm text-bg-secondary">افزودن</Link>
      </div>
      <div className="space-y-2">
        {products.map((p) => (
          <div key={p.id} className="flex items-center justify-between rounded-lg bg-bg-secondary p-3 text-sm">
            <span>{p.name} — {p.category.name} — {Number(p.manualPrice).toLocaleString("fa-IR")} تومان</span>
            <Link href={`/admin/products/${p.id}/edit`} className="text-accent">ویرایش</Link>
          </div>
        ))}
      </div>
    </div>
  );
}