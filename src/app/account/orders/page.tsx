import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { ClearCartOnSuccess } from "@/components/cart/ClearCartOnSuccess";
import { ORDER_STATUS_BADGE_CLASS, normalizeOrderStatus, orderStatusLabel } from "@/lib/order-status";

export const instant = false;
export const metadata = { title: "سفارش‌ها" };

export default async function OrdersPage({ searchParams }: { searchParams: Promise<{ placed?: string }> }) {
  const session = await getSession();
  const sp = await searchParams;
  if (!session?.user?.id) redirect("/login?callbackUrl=/account/orders");

  const orders = await prisma.order.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    take: 20,
  });
  const faDate = new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium" });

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
          <h1 className="mt-2 font-serif text-3xl text-text-primary">سفارش‌ها</h1>
          <p className="mt-2 text-sm text-text-secondary">وضعیت و جزئیات سفارش‌های خود را اینجا ببینید.</p>
        </div>
        <Link href="/track-order" className="inline-flex h-10 items-center justify-center rounded-xl border border-border px-4 text-sm font-medium text-text-primary transition-colors hover:border-accent hover:text-deep-rose-gold">
          پیگیری سفارش مهمان
        </Link>
      </div>

      {sp.placed === "1" ? (
        <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          سفارش شما ثبت شد. وضعیت آن را در همین صفحه پیگیری کنید.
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
            return (
              <li key={o.id}>
                <Link href={`/account/orders/${o.id}`} className="block rounded-2xl border border-border bg-surface p-4 transition-colors hover:border-accent sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-sm font-semibold text-text-primary tabular-nums">{o.orderNumber}</span>
                      <p className="mt-1 text-xs text-text-secondary tabular-nums">{faDate.format(o.createdAt)}</p>
                    </div>
                    <span className={`rounded-full border px-2.5 py-1 text-[11px] font-medium ${ORDER_STATUS_BADGE_CLASS[status]}`}>
                      {orderStatusLabel(o.status)}
                    </span>
                  </div>
                  <p className="mt-3 text-xs text-text-secondary">برای مشاهده روند و جزئیات سفارش کلیک کنید.</p>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
