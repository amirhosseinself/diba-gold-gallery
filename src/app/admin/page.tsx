import { prisma } from "@/lib/prisma";

export const instant = false;

export default async function AdminDashboard() {
  const [products, categories, orders, customers] = await Promise.all([
    prisma.product.count(),
    prisma.category.count(),
    prisma.order.count(),
    prisma.user.count(),
  ]);
  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] tracking-[0.18em] text-text-secondary">DIBA ADMIN</p>
        <h1 className="mt-2 font-serif text-3xl text-text-primary">داشبورد مدیریت</h1>
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <div className="rounded-xl border border-border bg-surface p-4 text-center">
          <p className="text-sm text-text-secondary">محصولات</p>
          <p className="mt-2 text-2xl font-semibold text-text-primary">{products}</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-4 text-center">
          <p className="text-sm text-text-secondary">دسته‌بندی‌ها</p>
          <p className="mt-2 text-2xl font-semibold text-text-primary">{categories}</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-4 text-center">
          <p className="text-sm text-text-secondary">سفارش‌ها</p>
          <p className="mt-2 text-2xl font-semibold text-text-primary">{orders}</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-4 text-center">
          <p className="text-sm text-text-secondary">مشتریان</p>
          <p className="mt-2 text-2xl font-semibold text-text-primary">{customers}</p>
        </div>
      </div>
    </div>
  );
}
