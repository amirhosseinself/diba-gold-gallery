import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";

export const instant = false;

export default async function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const order = await prisma.order.findUnique({ where: { id }, include: { items: true } });
  if (!order) notFound();
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 space-y-4">
      <h1 className="text-2xl font-semibold">سفارش {order.orderNumber}</h1>
      <p className="text-sm text-text-secondary">وضعیت: {order.status} · پرداخت: {order.paymentStatus}</p>
      <ul className="space-y-2">
        {order.items.map((i) => (
          <li key={i.id} className="rounded-lg bg-bg-secondary p-3 text-sm">
            {i.productName} × {i.quantity} — {Number(i.finalAmount).toLocaleString("fa-IR")} تومان
          </li>
        ))}
      </ul>
    </div>
  );
}