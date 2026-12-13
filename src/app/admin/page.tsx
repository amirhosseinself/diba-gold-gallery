import Link from "next/link";
import { prisma } from "@/lib/prisma";
import {
  ORDER_STATUS_BADGE_CLASS,
  normalizeOrderStatus,
  orderStatusLabel,
} from "@/lib/order-status";

export const instant = false;

const fa = new Intl.NumberFormat("fa-IR");

export default async function AdminDashboard() {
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
    prisma.goldTradeInventory.count({ where: { stock: { lte: 0 } } }),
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

  const stats = [
    { label: "سفارش‌های جدید", value: pendingOrders, hint: "در انتظار بررسی", href: "/admin/orders?status=pending" },
    { label: "پرداخت‌نشده", value: unpaidOrders, hint: "نیازمند پیگیری", href: "/admin/orders?payment=unpaid" },
    { label: "سفارش‌ها", value: orders, hint: "کل سفارش‌ها", href: "/admin/orders" },
    { label: "درآمد پرداخت‌شده", value: fa.format(Number(paidRevenue._sum.total ?? 0)), hint: "تومان", href: "/admin/orders?payment=paid" },
    { label: "محصولات", value: products, hint: `${fa.format(publishedProducts)} منتشرشده`, href: "/admin/products" },
    { label: "مشتریان", value: customers, hint: "کاربران ثبت‌نام‌شده", href: "/admin/orders" },
    { label: "موجودی صفر", value: lowStock, hint: "شمش و سکه", href: "/admin/gold-trade" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] tracking-[0.18em] text-text-secondary">DIBA ADMIN</p>
        <h1 className="mt-2 font-sans text-3xl text-text-primary">داشبورد مدیریت</h1>
        <p className="mt-2 text-sm text-text-secondary">نمای کلی فروش، سفارش‌ها و موجودی گالری.</p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="rounded-xl border border-border bg-surface p-4 transition-colors hover:border-accent"
          >
            <p className="text-xs text-text-secondary">{stat.label}</p>
            <p className="mt-2 text-2xl font-semibold text-text-primary tabular-nums">{fa.format(Number(stat.value))}</p>
            <p className="mt-1 text-[11px] text-text-secondary">{stat.hint}</p>
          </Link>
        ))}
      </div>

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

        <section className="rounded-xl border border-border bg-surface p-4">
          <h2 className="text-sm font-semibold text-text-primary">دسترسی سریع</h2>
          <div className="mt-3 grid gap-2">
            <Link
              href="/admin/products/new"
              className="rounded-lg bg-deep-teal px-4 py-2.5 text-center text-sm text-on-dark transition-colors hover:bg-deep-rose-gold"
            >
              افزودن محصول
            </Link>
            <Link
              href="/admin/orders?status=pending"
              className="rounded-lg border border-border px-4 py-2.5 text-center text-sm text-text-primary transition-colors hover:border-accent hover:text-deep-rose-gold"
            >
              بررسی سفارش‌های جدید
            </Link>
            <Link
              href="/admin/gold-trade"
              className="rounded-lg border border-border px-4 py-2.5 text-center text-sm text-text-primary transition-colors hover:border-accent hover:text-deep-rose-gold"
            >
              به‌روزرسانی موجودی شمش و سکه
            </Link>
            <Link
              href="/admin/categories"
              className="rounded-lg border border-border px-4 py-2.5 text-center text-sm text-text-primary transition-colors hover:border-accent hover:text-deep-rose-gold"
            >
              مدیریت دسته‌بندی‌ها
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
