import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import {
  ORDER_STATUS_BADGE_CLASS,
  normalizeOrderStatus,
  orderStatusLabel,
  orderStatusSteps,
} from "@/lib/order-status";

export const instant = false;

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
  const status = normalizeOrderStatus(order.status);
  const steps = orderStatusSteps(order.status);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <nav aria-label="مسیر صفحه" className="mb-6 text-xs text-text-secondary">
        <Link href="/account" className="hover:text-deep-rose-gold">حساب کاربری</Link>
        <span aria-hidden="true"> / </span>
        <Link href="/account/orders" className="hover:text-deep-rose-gold">سفارش‌ها</Link>
        <span aria-hidden="true"> / </span>
        <span className="text-text-primary tabular-nums">{order.orderNumber}</span>
      </nav>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-[11px] tracking-[0.18em] text-text-secondary">جزئیات سفارش</p>
          <h1 className="mt-2 font-serif text-3xl text-text-primary">
            سفارش <span className="tabular-nums">{order.orderNumber}</span>
          </h1>
          <p className="mt-2 text-sm text-text-secondary tabular-nums">
            ثبت شده در {new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium", timeStyle: "short" }).format(order.createdAt)}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className={`inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-medium ${ORDER_STATUS_BADGE_CLASS[status]}`}>
            {orderStatusLabel(order.status)}
          </span>
          <span className={`inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-medium ${paid ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-border bg-bg-primary text-text-secondary"}`}>
            {paid ? "پرداخت شده" : "در انتظار پرداخت"}
          </span>
        </div>
      </div>

      <section className="mt-6 rounded-2xl border border-border bg-surface p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-sm font-semibold text-text-primary">وضعیت سفارش</h2>
          <Link href={`/track-order?orderNumber=${encodeURIComponent(order.orderNumber)}`} className="text-xs text-deep-rose-gold hover:text-text-primary">
            پیگیری عمومی سفارش
          </Link>
        </div>
        <ol className="mt-5 space-y-4">
          {steps.map((step, index) => {
            const done = step.state === "done";
            const current = step.state === "current";
            const cancelled = step.state === "cancelled";
            return (
              <li key={step.key} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <span
                    className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold ${
                      cancelled
                        ? "border-rose-300 bg-rose-50 text-rose-700"
                        : done
                          ? "border-emerald-300 bg-emerald-50 text-emerald-700"
                          : current
                            ? "border-deep-rose-gold bg-deep-rose-gold text-white"
                            : "border-border bg-bg-primary text-text-secondary"
                    }`}
                    aria-hidden="true"
                  >
                    {done ? "✓" : cancelled ? "×" : fa.format(index + 1)}
                  </span>
                  {index < steps.length - 1 ? <span className={`mt-1 h-full min-h-6 w-px ${done ? "bg-emerald-200" : "bg-border"}`} /> : null}
                </div>
                <div className="pb-1">
                  <p className={`text-sm font-medium ${current || done || cancelled ? "text-text-primary" : "text-text-secondary"}`}>
                    {step.label}
                    {current ? <span className="mr-2 text-[11px] font-normal text-deep-rose-gold">(وضعیت فعلی)</span> : null}
                  </p>
                  <p className="mt-1 text-xs leading-6 text-text-secondary">{step.description}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <div className="mt-6 rounded-2xl border border-border bg-surface">
        <div className="border-b border-border px-5 py-4">
          <h2 className="text-sm font-semibold text-text-primary">اقلام سفارش</h2>
        </div>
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
        <div className="space-y-2 border-t border-border p-4 text-sm sm:p-5">
          <div className="flex items-center justify-between text-text-secondary">
            <span>جمع کالا</span>
            <span className="tabular-nums">{fa.format(Number(order.subtotal))} تومان</span>
          </div>
          {Number(order.shippingCost) > 0 ? (
            <div className="flex items-center justify-between text-text-secondary">
              <span>ارسال</span>
              <span className="tabular-nums">{fa.format(Number(order.shippingCost))} تومان</span>
            </div>
          ) : null}
          <div className="flex items-center justify-between border-t border-border pt-2 font-semibold text-text-primary">
            <span>جمع کل</span>
            <span className="text-price tabular-nums">{fa.format(Number(order.total))} <span className="text-xs font-normal text-text-secondary">تومان</span></span>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/account/orders" className="inline-flex h-11 items-center justify-center rounded-xl border border-border px-5 text-sm font-medium text-text-primary transition-colors hover:border-accent hover:text-deep-rose-gold">
          بازگشت به سفارش‌ها
        </Link>
        <Link href="/contact" className="inline-flex h-11 items-center justify-center rounded-xl bg-deep-teal px-5 text-sm font-medium text-white transition-colors hover:bg-deep-rose-gold">
          نیاز به کمک دارم
        </Link>
      </div>
    </div>
  );
}
