import Link from "next/link";
import { redirect } from "next/navigation";
import { ShieldCheckIcon } from "@/components/ui/icons";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ORDER_STATUS_BADGE_CLASS, normalizeOrderStatus, orderStatusLabel } from "@/lib/order-status";

export const instant = false;
export const metadata = { title: "داشبورد" };

function StatIcon({ name }: { name: "orders" | "unpaid" | "addresses" | "last" }) {
  const common = "h-5 w-5";
  if (name === "orders")
    return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={common} aria-hidden="true"><path d="M7 7V5.5A2.5 2.5 0 0 1 9.5 3h5A2.5 2.5 0 0 1 17 5.5V7" strokeLinecap="round" /><path d="M4 7h16l-1 12.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19.5L4 7Z" strokeLinejoin="round" /></svg>;
  if (name === "unpaid")
    return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={common} aria-hidden="true"><circle cx="12" cy="12" r="8" /><path d="M12 7v5l3 2" strokeLinecap="round" /></svg>;
  if (name === "addresses")
    return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={common} aria-hidden="true"><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" strokeLinejoin="round" /><circle cx="12" cy="10" r="2.5" /></svg>;
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={common} aria-hidden="true"><path d="M7 4h10a2 2 0 0 1 2 2v14l-4-2-3 2-3-2-4 2V6a2 2 0 0 1 2-2Z" strokeLinejoin="round" /><path d="M9 9h6M9 13h4" strokeLinecap="round" /></svg>;
}

function QuickIcon({ name }: { name: "orders" | "addresses" | "profile" | "support" }) {
  const common = "h-5 w-5";
  if (name === "orders")
    return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={common} aria-hidden="true"><path d="M4 7h16l-1 12.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19.5L4 7Z" strokeLinejoin="round" /><path d="M8 4h8l1 3H7l1-3Z" strokeLinejoin="round" /></svg>;
  if (name === "addresses")
    return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={common} aria-hidden="true"><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" strokeLinejoin="round" /><circle cx="12" cy="10" r="2.5" /></svg>;
  if (name === "profile")
    return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={common} aria-hidden="true"><circle cx="12" cy="8" r="3.5" /><path d="M5 20v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1" strokeLinecap="round" /></svg>;
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={common} aria-hidden="true"><path d="M4 13a8 8 0 1 1 16 0v5a2 2 0 0 1-2 2h-3v-6h4" strokeLinecap="round" strokeLinejoin="round" /><path d="M4 13v5a2 2 0 0 0 2 2h3v-6H4Z" strokeLinejoin="round" /></svg>;
}

export default async function AccountPage() {
  const session = await getSession();
  if (!session?.user) redirect("/login?callbackUrl=/account");
  const user = session.user;
  const dbUserId = user.id;
  const isAdmin = (user as { role?: string | null }).role === "admin";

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
        <div className="rounded-2xl border border-border bg-surface p-4 shadow-[0_16px_40px_-34px_rgba(64,84,84,0.6)]">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-text-secondary">کل سفارش‌ها</p>
              <p className="mt-2 text-2xl font-semibold text-text-primary tabular-nums">{fa.format(orderCount)}</p>
            </div>
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-deep-teal/10 text-deep-teal ring-1 ring-deep-teal/15">
              <StatIcon name="orders" />
            </span>
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-surface p-4 shadow-[0_16px_40px_-34px_rgba(64,84,84,0.6)]">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-text-secondary">در انتظار پرداخت</p>
              <p className={`mt-2 text-2xl font-semibold tabular-nums ${pendingPaymentCount > 0 ? "text-rose-700" : "text-text-primary"}`}>{fa.format(pendingPaymentCount)}</p>
            </div>
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-700 ring-1 ring-rose-200/70">
              <StatIcon name="unpaid" />
            </span>
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-surface p-4 shadow-[0_16px_40px_-34px_rgba(64,84,84,0.6)]">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-text-secondary">آدرس‌های ذخیره‌شده</p>
              <p className="mt-2 text-2xl font-semibold text-text-primary tabular-nums">{fa.format(addressCount)}</p>
            </div>
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-deep-rose-gold ring-1 ring-accent/25">
              <StatIcon name="addresses" />
            </span>
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-surface p-4 shadow-[0_16px_40px_-34px_rgba(64,84,84,0.6)]">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-text-secondary">آخرین سفارش</p>
              <p className="mt-2 truncate text-sm font-semibold text-text-primary tabular-nums">{lastOrder ? lastOrder.orderNumber : "—"}</p>
              {lastOrder ? <p className="mt-1 text-[11px] text-text-secondary tabular-nums">{faDate.format(lastOrder.createdAt)}</p> : <p className="mt-1 text-[11px] text-text-secondary">هنوز سفارشی ثبت نشده</p>}
            </div>
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-bg-primary text-text-secondary ring-1 ring-border">
              <StatIcon name="last" />
            </span>
          </div>
        </div>
      </div>

      {isAdmin ? (
        <Link
          href="/admin"
          className="group flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-deep-teal px-5 py-4 text-white shadow-[0_18px_40px_-24px_rgba(64,84,84,0.9)] transition-colors hover:bg-deep-rose-gold"
        >
          <div className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15">
              <ShieldCheckIcon className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold">داشبورد ادمین</p>
              <p className="mt-1 text-xs text-white/75">مدیریت محصولات، سفارشها و محتوای گالری</p>
            </div>
          </div>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5 transition-transform group-hover:-translate-x-1" aria-hidden="true">
            <path d="M19 12H5" strokeLinecap="round" />
            <path d="m11 6-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      ) : null}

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

      <div className="grid gap-3 sm:grid-cols-2">
        {[
          { href: "/account/orders", label: "سفارش‌ها", desc: "مشاهده وضعیت، جزئیات و پرداخت سفارش‌ها.", icon: "orders" as const, tone: "teal" },
          { href: "/account/addresses", label: "آدرس‌ها", desc: "ذخیره و مدیریت آدرس‌های تحویل برای خرید سریعتر.", icon: "addresses" as const, tone: "gold" },
          { href: "/account/profile", label: "پروفایل", desc: "ویرایش نام و ایمیل حساب کاربری.", icon: "profile" as const, tone: "neutral" },
          { href: "/contact", label: "پشتیبانی", desc: "در صورت نیاز به راهنمایی با ما در تماس باشید.", icon: "support" as const, tone: "neutral" },
        ].map((item) => {
          const iconTone =
            item.tone === "teal"
              ? "bg-deep-teal/10 text-deep-teal ring-deep-teal/15"
              : item.tone === "gold"
                ? "bg-accent/15 text-deep-rose-gold ring-accent/25"
                : "bg-bg-primary text-text-secondary ring-border";
          return (
            <Link
              key={item.href}
              href={item.href}
              className="group rounded-2xl border border-border bg-surface p-5 shadow-[0_16px_40px_-34px_rgba(64,84,84,0.6)] transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/70 hover:shadow-[0_18px_40px_-28px_rgba(64,84,84,0.55)]"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 ${iconTone}`}>
                    <QuickIcon name={item.icon} />
                  </span>
                  <h2 className="text-sm font-semibold text-text-primary">{item.label}</h2>
                </div>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-4 w-4 shrink-0 text-text-secondary transition-transform group-hover:-translate-x-1 group-hover:text-deep-rose-gold" aria-hidden="true">
                  <path d="M19 12H5" strokeLinecap="round" />
                  <path d="m11 6-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <p className="mt-3 text-xs leading-6 text-text-secondary">{item.desc}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
