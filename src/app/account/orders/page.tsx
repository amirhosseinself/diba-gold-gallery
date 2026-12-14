import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { ClearCartOnSuccess } from "@/components/cart/ClearCartOnSuccess";
import { ORDER_STATUS_BADGE_CLASS, normalizeOrderStatus, orderStatusLabel } from "@/lib/order-status";
import { resumeOrderPayment } from "./payment-actions";

export const instant = false;
export const metadata = { title: "سفارش‌ها" };

export default async function OrdersPage({ searchParams }: { searchParams: Promise<{ placed?: string; payment?: string }> }) {
  const session = await getSession();
  if (!session?.user?.id) redirect("/login?callbackUrl=/account/orders");
  const sp = await searchParams;

  const orders = await prisma.order.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    take: 20,
    include: { _count: { select: { items: true } } },
  });
  const faDate = new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium" });
  const fa = new Intl.NumberFormat("fa-IR");

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      {sp.placed === "1" ? <ClearCartOnSuccess /> : null}
      <nav aria-label="مسیر صفحه" className="mb-6 text-xs text-text-secondary">
        <Link href="/account" className="hover:text-deep-rose-gold">حساب کاربری</Link>
        <span aria-hidden="true"> / </span>
        <span className="text-text-primary">سفارش‌ها</span>
      </nav>

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] tracking-[0.18em] text-text-secondary">حساب کاربری</p>
          <h1 className="mt-2 font-sans text-3xl text-text-primary">سفارش‌ها</h1>
          <p className="mt-2 text-sm text-text-secondary">وضعیت و جزئیات سفارش‌های خود را اینجا ببینید.</p>
        </div>
        <Link href="/track-order" className="inline-flex h-10 items-center justify-center rounded-xl border border-border px-4 text-sm font-medium text-text-primary transition-colors hover:border-accent hover:text-deep-rose-gold">
          پیگیری سفارش مهمان
        </Link>
      </div>

      {sp.placed === "1" ? (
        <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          سفارش شما ثبت شد. وضعیت آن در همین صفحه قابل پیگیری است.
        </div>
      ) : null}
      {sp.payment === "paid" ? (
        <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          پرداخت با موفقیت انجام شد.
        </div>
      ) : null}
      {sp.payment === "failed" ? (
        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          پرداخت انجام نشد یا لغو شد. در صورت نیاز می‌توانید دوباره اقدام کنید.
        </div>
      ) : null}

      {orders.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-border bg-surface p-8 text-center">
          <p className="text-sm text-text-secondary">هنوز سفارشی ثبت نکرده‌اید.</p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <Link href="/products" className="inline-flex h-10 items-center justify-center rounded-xl bg-deep-teal px-4 text-sm font-medium text-white transition-colors hover:bg-deep-rose-gold">مشاهده محصولات</Link>
            <Link href="/track-order" className="inline-flex h-10 items-center justify-center rounded-xl border border-border px-4 text-sm font-medium text-text-primary transition-colors hover:border-accent">پیگیری سفارش با شماره</Link>
          </div>
        </div>
      ) : (
        <ul className="mt-6 space-y-3">
          {orders.map((o) => {
            const status = normalizeOrderStatus(o.status);
            const paid = o.paymentStatus.toLowerCase() === "paid";
            const canPay = !paid && status !== "cancelled" && status !== "delivered";
            return (
              <li key={o.id} className="rounded-2xl border border-border bg-surface p-4 sm:p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <Link href={`/account/orders/${o.id}`} className="text-sm font-semibold text-text-primary tabular-nums hover:text-deep-rose-gold">
                      {o.orderNumber}
                    </Link>
                    <p className="mt-1 text-xs text-text-secondary tabular-nums">{faDate.format(o.createdAt)}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className={`rounded-full border px-2.5 py-1 text-[11px] font-medium ${ORDER_STATUS_BADGE_CLASS[status]}`}>
                      {orderStatusLabel(o.status)}
                    </span>
                    <span className={`rounded-full border px-2.5 py-1 text-[11px] font-medium ${paid ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-amber-200 bg-amber-50 text-amber-800"}`}>
                      {paid ? "پرداخت شده" : "در انتظار پرداخت"}
                    </span>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-text-secondary">
                  <span className="tabular-nums">{fa.format(o._count.items)} قلم</span>
                  <span className="tabular-nums">مبلغ: <span className="font-medium text-text-primary">{fa.format(Math.round(Number(o.total)))} تومان</span></span>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <Link href={`/account/orders/${o.id}`} className="inline-flex h-9 items-center justify-center rounded-lg border border-border px-3 text-xs font-medium text-text-primary transition-colors hover:border-accent hover:text-deep-rose-gold">
                    جزئیات سفارش
                  </Link>
                  {canPay ? (
                    <form action={resumeOrderPayment}>
                      <input type="hidden" name="orderId" value={o.id} />
                      <button type="submit" className="inline-flex h-9 items-center justify-center rounded-lg bg-deep-teal px-3 text-xs font-medium text-white transition-colors hover:bg-deep-rose-gold">
                        ادامه پرداخت
                      </button>
                    </form>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
