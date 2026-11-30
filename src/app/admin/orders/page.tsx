import { prisma } from "@/lib/prisma";

export const instant = false;

export default async function AdminOrdersPage() {
  const orders = await prisma.order.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">سفارش‌ها</h1>
      <ul className="space-y-2">
        {orders.map((o) => (
          <li key={o.id} className="rounded-lg bg-bg-secondary p-3 text-sm">
            {o.orderNumber} — {o.status} — {o.paymentStatus}
          </li>
        ))}
      </ul>
    </div>
  );
}