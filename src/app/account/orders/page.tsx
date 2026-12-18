import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { ClearCartOnSuccess } from "@/components/cart/ClearCartOnSuccess";
import { ORDER_STATUS_BADGE_CLASS, normalizeOrderStatus, orderStatusLabel } from "@/lib/order-status";
import { AccountNotice } from "../_components/AccountNotice";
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
    <div className="mx-auto max-w-4xl space-y-5">
      {sp.placed === "1" ? <ClearCartOnSuccess /> : null}

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-medium tracking-[0.18em] text-deep-rose-gold">حساب کاربری</p>
          <h2 className="mt-2 text-2xl font-semibold text-text-primary sm:text-3xl">سفارش‌ها</h2>
          <p className="mt-2 text-sm text-text-secondary">وضعیت و جزئیات سفارش‌های خود را اینجا ببینید.</p>
        </div>
        <Link href="/track-order" className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-4 text-sm font-medium text-text-primary transition-colors hover:border-accent hover:text-deep-rose-gold">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-4 w-4 text-deep-rose-gold" aria-hidden="true">
            <circle cx="12" cy="12" r="8" />
            <path d="M12 7v5l3 2" strokeLinecap="round" />
          </svg>
          پیگیری سفارش مهمان
        </Link>
      </div>

      {sp.placed === "1" ? <AccountNotice tone="success">سفارش شما ثبت شد. وضعیت آن در همین صفحه قابل پیگیری است.</AccountNotice> : null}
      {sp.payment === "paid" ? <AccountNotice tone="success">پرداخت با موفقیت انجام شد.</AccountNotice> : null}
      {sp.payment === "failed" ? <AccountNotice tone="warning">پرداخت انجام نشد یا لغو شد. در صورت نیاز می‌توانید دوباره اقدام کنید.</AccountNotice> : null}

      {orders.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-surface p-8 text-center">
          <p className="text-sm text-text-secondary">هنوز سفارشی ثبت نکرده‌اید.</p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <Link href="/products" className="inline-flex h-10 items-center justify-center rounded-xl bg-deep-teal px-4 text-sm font-medium text-white transition-colors hover:bg-deep-rose-gold">مشاهده محصولات</Link>
            <Link href="/track-order" className="inline-flex h-10 items-center justify-center rounded-xl border border-border px-4 text-sm font-medium text-text-primary transition-colors hover:border-accent">پیگیری سفارش با شماره</Link>
          </div>
        </div>
      ) : (
        <ul className="space-y-3">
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
