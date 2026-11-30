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
      <h1 className="text-2xl font-semibold">داشبورد ادمین</h1>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <div className="rounded-lg bg-bg-secondary p-4 text-center">
          <p className="text-sm text-text-secondary">محصولات</p>
          <p className="text-2xl font-semibold">{products}</p>
        </div>
        <div className="rounded-lg bg-bg-secondary p-4 text-center">
          <p className="text-sm text-text-secondary">دسته‌بندی‌ها</p>
          <p className="text-2xl font-semibold">{categories}</p>
        </div>
        <div className="rounded-lg bg-bg-secondary p-4 text-center">
          <p className="text-sm text-text-secondary">سفارش‌ها</p>
          <p className="text-2xl font-semibold">{orders}</p>
        </div>
        <div className="rounded-lg bg-bg-secondary p-4 text-center">
          <p className="text-sm text-text-secondary">کاربران</p>
          <p className="text-2xl font-semibold">{customers}</p>
        </div>
      </div>
    </div>
  );
}