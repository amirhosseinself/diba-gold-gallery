import { requireAdmin } from "@/lib/auth";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { GOLD_TRADE_ACTIVE_PRODUCT_IDS } from "@/lib/gold-trade-inventory";
import {
  ORDER_STATUS_BADGE_CLASS,
  normalizeOrderStatus,
  orderStatusLabel,
} from "@/lib/order-status";

export const instant = false;

const fa = new Intl.NumberFormat("fa-IR");

type StatTone = "teal" | "gold" | "rose" | "neutral";

function StatIcon({ name }: { name: "pending" | "unpaid" | "orders" | "revenue" | "products" | "users" | "stock" }) {
  const common = "h-5 w-5";
  if (name === "pending")
    return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={common} aria-hidden="true"><circle cx="12" cy="12" r="8" /><path d="M12 7v5l3 2" strokeLinecap="round" /></svg>;
  if (name === "unpaid")
    return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={common} aria-hidden="true"><path d="M12 3v18M16 7.5c0-1.9-1.8-3-4-3s-4 1.1-4 3 1.6 2.5 4 3 4 1.1 4 3-1.8 3-4 3-4-1.1-4-3" strokeLinecap="round" /></svg>;
  if (name === "orders")
    return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={common} aria-hidden="true"><path d="M7 7V5.5A2.5 2.5 0 0 1 9.5 3h5A2.5 2.5 0 0 1 17 5.5V7" strokeLinecap="round" /><path d="M4 7h16l-1 12.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19.5L4 7Z" strokeLinejoin="round" /></svg>;
  if (name === "revenue")
    return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={common} aria-hidden="true"><path d="M4 19h16M7 16V9m5 7V5m5 11v-7" strokeLinecap="round" /></svg>;
  if (name === "products")
    return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={common} aria-hidden="true"><path d="m12 3 7 3.8v7.4L12 18l-7-3.8V6.8L12 3Z" strokeLinejoin="round" /><path d="M12 10.5 19 6.8M12 10.5 5 6.8M12 10.5V18" strokeLinecap="round" /></svg>;
  if (name === "users")
    return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={common} aria-hidden="true"><path d="M16 19v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1" strokeLinecap="round" /><circle cx="9.5" cy="7.5" r="3" /><path d="M20 19v-1a4 4 0 0 0-3-3.9M15.5 4.6a3 3 0 0 1 0 5.8" strokeLinecap="round" /></svg>;
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={common} aria-hidden="true"><path d="M7 8.5 9 5h6l2 3.5-5 9-5-9Z" strokeLinejoin="round" /><path d="M7 8.5h10" strokeLinecap="round" /></svg>;
}

function toneClasses(tone: StatTone) {
  switch (tone) {
    case "teal":
      return { icon: "bg-deep-teal/10 text-deep-teal ring-deep-teal/15", value: "text-deep-teal" };
    case "gold":
      return { icon: "bg-accent/15 text-deep-rose-gold ring-accent/25", value: "text-text-primary" };
    case "rose":
      return { icon: "bg-rose-50 text-rose-700 ring-rose-200/70", value: "text-rose-700" };
    default:
      return { icon: "bg-bg-primary text-text-secondary ring-border", value: "text-text-primary" };
  }
}

export default async function AdminDashboard() {
  await requireAdmin();
  const [
    products,
    publishedProducts,
    orders,
    pendingOrders,
    unpaidOrders,
    customers,
    lowStock,
    paidRevenue,
    recentOrders,
  ] = await Promise.all([
    prisma.product.count(),
    prisma.product.count({ where: { isPublished: true } }),
    prisma.order.count(),
    prisma.order.count({ where: { status: "pending" } }),
    prisma.order.count({ where: { paymentStatus: "unpaid" } }),
    prisma.user.count(),
    prisma.goldTradeInventory.count({
      where: { productId: { in: [...GOLD_TRADE_ACTIVE_PRODUCT_IDS] }, stock: { lte: 0 } },
    }),
    prisma.order.aggregate({ _sum: { total: true }, where: { paymentStatus: "paid" } }),
    prisma.order.findMany({
      orderBy: { createdAt: "desc" },
      take: 6,
      select: {
        id: true,
        orderNumber: true,
        guestName: true,
        status: true,
        paymentStatus: true,
        total: true,
        createdAt: true,
      },
    }),
  ]);

  const stats: Array<{
    label: string;
    value: number | string;
    hint: string;
    href: string;
    icon: "pending" | "unpaid" | "orders" | "revenue" | "products" | "users" | "stock";
    tone: StatTone;
  }> = [
    { label: "سفارش‌های جدید", value: pendingOrders, hint: "در انتظار بررسی", href: "/admin/orders?status=pending", icon: "pending", tone: "gold" },
    { label: "پرداخت‌نشده", value: unpaidOrders, hint: "نیازمند پیگیری", href: "/admin/orders?payment=unpaid", icon: "unpaid", tone: "rose" },
    { label: "سفارش‌ها", value: orders, hint: "کل سفارش‌ها", href: "/admin/orders", icon: "orders", tone: "teal" },
    { label: "درآمد پرداخت‌شده", value: fa.format(Number(paidRevenue._sum.total ?? 0)), hint: "تومان", href: "/admin/orders?payment=paid", icon: "revenue", tone: "teal" },
    { label: "محصولات", value: products, hint: `${fa.format(publishedProducts)} منتشرشده`, href: "/admin/products", icon: "products", tone: "neutral" },
    { label: "مشتریان", value: customers, hint: "کاربران ثبت‌نام‌شده", href: "/admin/orders", icon: "users", tone: "neutral" },
    { label: "موجودی صفر", value: lowStock, hint: "سکه", href: "/admin/gold-trade", icon: "stock", tone: lowStock > 0 ? "rose" : "neutral" },
  ];

  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_18px_50px_-36px_rgba(64,84,84,0.45)]">
        <div className="flex flex-col gap-4 border-b border-border/70 bg-linear-to-br from-accent-secondary/45 via-bg-primary/35 to-surface px-5 py-5 sm:flex-row sm:items-end sm:justify-between sm:px-6">
          <div>
            <p className="text-[11px] font-medium tracking-[0.22em] text-deep-rose-gold">DIBA ADMIN</p>
            <h1 className="mt-2 text-2xl font-semibold text-text-primary sm:text-3xl">داشبورد مدیریت</h1>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-text-secondary">
              نمای کلی فروش، سفارش‌ها و موجودی گالری. وضعیت‌های مهم همین بالا قابل پیگیری است.
            </p>
          </div>
          <Link
            href="/admin/products/new"
            className="inline-flex h-11 items-center justify-center gap-2 self-start rounded-xl bg-deep-teal px-4 text-sm font-medium text-white transition-colors hover:bg-deep-rose-gold"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
              <path d="M12 5v14M5 12h14" strokeLinecap="round" />
            </svg>
            افزودن محصول جدید
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2 sm:p-5 xl:grid-cols-4">
          {stats.map((stat) => {
            const tone = toneClasses(stat.tone);
            return (
              <Link
                key={stat.label}
                href={stat.href}
                className="group rounded-2xl border border-border bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/70 hover:shadow-[0_18px_40px_-28px_rgba(64,84,84,0.55)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-text-secondary">{stat.label}</p>
                    <p className={`mt-3 text-2xl font-semibold tabular-nums ${tone.value}`}>{fa.format(Number(stat.value))}</p>
                    <p className="mt-1.5 text-[11px] text-text-secondary">{stat.hint}</p>
                  </div>
                  <span className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 ${tone.icon}`}>
                    <StatIcon name={stat.icon} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <section className="rounded-xl border border-border bg-surface">
          <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
            <h2 className="text-sm font-semibold text-text-primary">آخرین سفارش‌ها</h2>
            <Link href="/admin/orders" className="text-xs text-deep-rose-gold underline-offset-4 hover:underline">
              مشاهده همه
            </Link>
          </div>
          {recentOrders.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-text-secondary">سفارشی ثبت نشده است.</p>
          ) : (
            <ul className="divide-y divide-border">
              {recentOrders.map((order) => {
                const status = normalizeOrderStatus(order.status);
                return (
                  <li key={order.id}>
                    <Link
                      href={`/admin/orders/${order.id}`}
                      className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 transition-colors hover:bg-bg-primary/60"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-text-primary tabular-nums">{order.orderNumber}</p>
                        <p className="mt-0.5 text-xs text-text-secondary">
                          {order.guestName || "بدون نام"} ·{" "}
                          {new Intl.DateTimeFormat("fa-IR").format(order.createdAt)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-medium ${ORDER_STATUS_BADGE_CLASS[status]}`}>
                          {orderStatusLabel(order.status)}
                        </span>
                        <span className="text-xs tabular-nums text-text-primary">
                          {fa.format(Number(order.total))} تومان
                        </span>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-accent/15 text-deep-rose-gold">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-4 w-4" aria-hidden="true">
                <path d="M13 3 5 14h6l-1 7 8-11h-6l1-7Z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <h2 className="text-sm font-semibold text-text-primary">دسترسی سریع</h2>
          </div>
          <p className="mt-2 text-xs leading-6 text-text-secondary">رایجترین اقدامات پنل را یکجا انجام دهید.</p>
          <div className="mt-4 grid gap-2">
            {[
              { href: "/admin/products/new", label: "افزودن محصول", icon: "products" as const, primary: true },
              { href: "/admin/orders?status=pending", label: "بررسی سفارش‌های جدید", icon: "pending" as const },
              { href: "/admin/gold-trade", label: "بهروزرسانی موجودی سکه", icon: "stock" as const },
              { href: "/admin/categories", label: "مدیریت دسته بندیها", icon: "orders" as const },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex h-11 items-center gap-3 rounded-xl px-3 text-sm transition-colors ${
                  item.primary
                    ? "bg-deep-teal font-medium text-white hover:bg-deep-rose-gold"
                    : "border border-border bg-white font-medium text-text-primary hover:border-accent hover:bg-bg-primary"
                }`}
              >
                <span className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${item.primary ? "bg-white/15" : "bg-bg-primary text-deep-rose-gold"}`}>
                  <StatIcon name={item.icon} />
                </span>
                <span className="min-w-0 truncate">{item.label}</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
