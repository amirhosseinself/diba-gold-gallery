import { prisma } from "@/lib/prisma";

export const instant = false;

export default async function OrdersPage() {
  const orders = await prisma.order.findMany({ orderBy: { createdAt: "desc" }, take: 20 });
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 space-y-4">
      <h1 className="text-2xl font-semibold">سفارش‌ها</h1>
      {orders.length === 0 ? (
        <p className="text-sm text-text-secondary">سفارشی ثبت نشده است.</p>
      ) : (
        <ul className="space-y-2">
          {orders.map((o) => (
            <li key={o.id} className="rounded-lg bg-bg-secondary p-3 text-sm">
              {o.orderNumber} — {o.status} — {o.paymentStatus}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}