import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ORDER_STATUS_BADGE_CLASS, normalizeOrderStatus, orderStatusLabel } from "@/lib/order-status";

export const instant = false;
export const metadata = { title: "داشبورد" };

export default async function AccountPage() {
  const session = await getSession();
  if (!session?.user) redirect("/login?callbackUrl=/account");
  const user = session.user;
  const dbUserId = user.id;

  const [orderCount, pendingPaymentCount, addressCount, lastOrder] = dbUserId
    ? await Promise.all([
        prisma.order.count({ where: { userId: dbUserId } }),
        prisma.order.count({ where: { userId: dbUserId, paymentStatus: "unpaid", status: { not: "cancelled" } } }),
        prisma.address.count({ where: { userId: dbUserId } }),
        prisma.order.findFirst({
          where: { userId: dbUserId },
          orderBy: { createdAt: "desc" },
          select: { id: true, orderNumber: true, status: true, paymentStatus: true, total: true, createdAt: true },
        }),
      ])
    : [0, 0, 0, null];

  const fa = new Intl.NumberFormat("fa-IR");
  const faDate = new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium" });

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-border bg-surface p-4">
          <p className="text-[11px] text-text-secondary">کل سفارش‌ها</p>
          <p className="mt-2 text-2xl font-semibold text-text-primary tabular-nums">{fa.format(orderCount)}</p>
        </div>
        <div className="rounded-2xl border border-border bg-surface p-4">
          <p className="text-[11px] text-text-secondary">در انتظار پرداخت</p>
          <p className="mt-2 text-2xl font-semibold text-text-primary tabular-nums">{fa.format(pendingPaymentCount)}</p>
        </div>
        <div className="rounded-2xl border border-border bg-surface p-4">
          <p className="text-[11px] text-text-secondary">آدرس‌های ذخیره‌شده</p>
          <p className="mt-2 text-2xl font-semibold text-text-primary tabular-nums">{fa.format(addressCount)}</p>
        </div>
        <div className="rounded-2xl border border-border bg-surface p-4">
          <p className="text-[11px] text-text-secondary">آخرین سفارش</p>
          <p className="mt-2 text-sm font-semibold text-text-primary tabular-nums">{lastOrder ? lastOrder.orderNumber : "—"}</p>
          {lastOrder ? <p className="mt-1 text-[11px] text-text-secondary tabular-nums">{faDate.format(lastOrder.createdAt)}</p> : <p className="mt-1 text-[11px] text-text-secondary">هنوز سفارشی ثبت نشده</p>}
        </div>
      </div>

      {lastOrder ? (
        <section className="rounded-2xl border border-border bg-surface p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-text-primary">آخرین سفارش</h2>
              <p className="mt-1 text-xs text-text-secondary">وضعیت آخرین سفارش ثبت‌شده شما</p>
            </div>
            <Link href={`/account/orders/${lastOrder.id}`} className="text-xs font-medium text-deep-rose-gold hover:text-text-primary">
              مشاهده جزئیات
            </Link>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
            <span className="font-medium text-text-primary tabular-nums">{lastOrder.orderNumber}</span>
            <span className={`rounded-full border px-2.5 py-1 text-[11px] font-medium ${ORDER_STATUS_BADGE_CLASS[normalizeOrderStatus(lastOrder.status)]}`}>
              {orderStatusLabel(lastOrder.status)}
            </span>
            <span className={`rounded-full border px-2.5 py-1 text-[11px] font-medium ${lastOrder.paymentStatus.toLowerCase() === "paid" ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-amber-200 bg-amber-50 text-amber-800"}`}>
              {lastOrder.paymentStatus.toLowerCase() === "paid" ? "پرداخت شده" : "در انتظار پرداخت"}
            </span>
            <span className="text-text-secondary tabular-nums">{fa.format(Math.round(Number(lastOrder.total)))} تومان</span>
          </div>
        </section>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <Link href="/account/orders" className="group rounded-2xl border border-border bg-surface p-5 transition-all hover:-translate-y-0.5 hover:border-accent hover:shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-sm font-semibold text-text-primary">سفارش‌ها</h2>
            <span className="text-text-secondary transition-transform group-hover:-translate-x-1">←</span>
          </div>
          <p className="mt-2 text-xs leading-6 text-text-secondary">مشاهده وضعیت، جزئیات و پرداخت سفارش‌ها.</p>
        </Link>

        <Link href="/account/addresses" className="group rounded-2xl border border-border bg-surface p-5 transition-all hover:-translate-y-0.5 hover:border-accent hover:shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-sm font-semibold text-text-primary">آدرس‌ها</h2>
            <span className="text-text-secondary transition-transform group-hover:-translate-x-1">←</span>
          </div>
          <p className="mt-2 text-xs leading-6 text-text-secondary">ذخیره و مدیریت آدرس‌های تحویل برای خرید سریع‌تر.</p>
        </Link>

        <Link href="/account/profile" className="group rounded-2xl border border-border bg-surface p-5 transition-all hover:-translate-y-0.5 hover:border-accent hover:shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-sm font-semibold text-text-primary">پروفایل</h2>
            <span className="text-text-secondary transition-transform group-hover:-translate-x-1">←</span>
          </div>
          <p className="mt-2 text-xs leading-6 text-text-secondary">ویرایش نام و ایمیل حساب کاربری.</p>
        </Link>

        <Link href="/contact" className="group rounded-2xl border border-border bg-surface p-5 transition-all hover:-translate-y-0.5 hover:border-accent hover:shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-sm font-semibold text-text-primary">پشتیبانی</h2>
            <span className="text-text-secondary transition-transform group-hover:-translate-x-1">←</span>
          </div>
          <p className="mt-2 text-xs leading-6 text-text-secondary">در صورت نیاز به راهنمایی با ما در تماس باشید.</p>
        </Link>
      </div>
    </div>
  );
}
