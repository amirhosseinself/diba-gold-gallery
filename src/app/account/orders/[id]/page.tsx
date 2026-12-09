import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export const instant = false;

const statusMap: Record<string, string> = {
  pending: "در انتظار بررسی",
  confirmed: "تایید شده",
  processing: "در حال پردازش",
  shipped: "ارسال شده",
  delivered: "تحویل شده",
  cancelled: "لغو شده",
};

export default async function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session?.user?.id) redirect("/login?callbackUrl=/account/orders");

  const { id } = await params;
  const order = await prisma.order.findFirst({
    where: { id, userId: session.user.id },
    include: { items: true },
  });
  if (!order) notFound();
  const fa = new Intl.NumberFormat("fa-IR");
  const paid = order.paymentStatus.toLowerCase() === "paid";

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <nav aria-label="مسیر صفحه" className="mb-6 text-xs text-text-secondary">
        <Link href="/account" className="hover:text-deep-rose-gold">حساب کاربری</Link>
        <span aria-hidden="true"> / </span>
        <Link href="/account/orders" className="hover:text-deep-rose-gold">سفارش‌ها</Link>
        <span aria-hidden="true"> / </span>
        <span className="text-text-primary tabular-nums">{order.orderNumber}</span>
      </nav>
      <h1 className="font-serif text-3xl text-text-primary">سفارش <span className="tabular-nums">{order.orderNumber}</span></h1>
      <p className="mt-2 text-sm text-text-secondary">
        وضعیت: {statusMap[order.status] ?? order.status} · پرداخت: {paid ? "پرداخت شده" : "در انتظار پرداخت"}
      </p>

      <div className="mt-6 rounded-2xl border border-border bg-surface">
        {order.items.length === 0 ? (
          <p className="p-6 text-center text-sm text-text-secondary">جزئیات اقلام این سفارش هنوز ثبت نشده است.</p>
        ) : (
          <ul className="divide-y divide-border">
            {order.items.map((i) => (
              <li key={i.id} className="flex items-center justify-between gap-4 p-4 text-sm sm:p-5">
                <div>
                  <p className="font-medium text-text-primary">{i.productName}</p>
                  <p className="mt-1 text-xs text-text-secondary tabular-nums">تعداد: {fa.format(i.quantity)}</p>
                </div>
                <p className="shrink-0 font-semibold text-price tabular-nums">{fa.format(Number(i.finalAmount))} <span className="text-xs font-normal text-text-secondary">تومان</span></p>
              </li>
            ))}
          </ul>
        )}
        <div className="flex items-center justify-between border-t border-border p-4 text-sm sm:p-5">
          <span className="text-text-secondary">جمع کل</span>
          <span className="font-bold text-price tabular-nums">{fa.format(Number(order.total))} <span className="text-xs font-normal text-text-secondary">تومان</span></span>
        </div>
      </div>
    </div>
  );
}
