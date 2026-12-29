import { requireAdmin } from "@/lib/auth";
import Link from "next/link";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import {
  ORDER_STATUS_FLOW,
  ORDER_STATUS_LABELS,
  ORDER_STATUS_BADGE_CLASS,
  normalizeOrderStatus,
  orderStatusLabel,
} from "@/lib/order-status";

export const instant = false;

const PAGE_SIZE = 20;
const fieldClass =
  "h-10 rounded-lg border border-border bg-white px-3 text-sm text-text-primary outline-none transition-colors placeholder:text-text-secondary/50 focus:border-accent focus:ring-2 focus:ring-accent/20";

const PAYMENT_LABELS: Record<string, string> = {
  unpaid: "پرداخت‌نشده",
  paid: "پرداخت‌شده",
  refunded: "بازپرداخت‌شده",
  failed: "ناموفق",
};

const PAYMENT_BADGE: Record<string, string> = {
  unpaid: "bg-amber-50 text-amber-800 border-amber-200",
  paid: "bg-emerald-50 text-emerald-800 border-emerald-200",
  refunded: "bg-slate-50 text-slate-700 border-slate-200",
  failed: "bg-rose-50 text-rose-800 border-rose-200",
};

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string; payment?: string; page?: string }>;
}) {
  await requireAdmin();
  const sp = await searchParams;
  const q = (sp.q ?? "").trim();
  const status = sp.status ?? "all";
  const payment = sp.payment ?? "all";
  const page = Math.max(1, Number(sp.page) || 1);

  const where: Prisma.OrderWhereInput = {};
  if (q) {
    where.OR = [
      { orderNumber: { contains: q, mode: "insensitive" } },
      { guestName: { contains: q, mode: "insensitive" } },
      { guestPhone: { contains: q } },
    ];
  }
  if (status !== "all") where.status = status;
  if (payment !== "all") where.paymentStatus = payment;

  const [orders, total] = await Promise.all([
    prisma.order.findMany({
      where,
      orderBy: { createdAt: "desc" },
      include: { items: { select: { quantity: true } } },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
    prisma.order.count({ where }),
  ]);

  const fa = new Intl.NumberFormat("fa-IR");
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const buildUrl = (overrides: Record<string, string | undefined>) => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (status !== "all") params.set("status", status);
    if (payment !== "all") params.set("payment", payment);
    if (page > 1) params.set("page", String(page));
    Object.entries(overrides).forEach(([key, value]) => {
      if (!value || value === "all") params.delete(key);
      else params.set(key, value);
    });
    const query = params.toString();
    return query ? `/admin/orders?${query}` : "/admin/orders";
  };

  const exportParams = new URLSearchParams();
  if (q) exportParams.set("q", q);
  if (status !== "all") exportParams.set("status", status);
  if (payment !== "all") exportParams.set("payment", payment);
  const exportQuery = exportParams.toString();

  return (
    <div className="space-y-4">
      <div>
        <p className="text-[11px] tracking-[0.18em] text-text-secondary">مدیریت</p>
        <h1 className="mt-2 font-sans text-3xl text-text-primary">سفارش‌ها</h1>
        <p className="mt-2 text-sm text-text-secondary">
          {fa.format(total)} سفارش · وضعیت‌ها برای پنل مدیریت، حساب کاربری و پیگیری عمومی یکسان هستند.
        </p>
      </div>

      <form method="get" action="/admin/orders" className="flex flex-wrap items-center gap-2 rounded-xl border border-border bg-surface p-3">
        <label htmlFor="admin-order-q" className="sr-only">
          جستجوی سفارش
        </label>
        <input
          id="admin-order-q"
          name="q"
          defaultValue={q}
          placeholder="شماره سفارش، نام یا موبایل…"
          className={`${fieldClass} min-w-52 flex-1`}
        />
        <label htmlFor="admin-order-status" className="sr-only">
          وضعیت سفارش
        </label>
        <select id="admin-order-status" name="status" defaultValue={status} className={fieldClass}>
          <option value="all">همه وضعیت‌ها</option>
          {ORDER_STATUS_FLOW.map((value) => (
            <option key={value} value={value}>
              {ORDER_STATUS_LABELS[value]}
            </option>
          ))}
          <option value="cancelled">{ORDER_STATUS_LABELS.cancelled}</option>
        </select>
        <label htmlFor="admin-order-payment" className="sr-only">
          وضعیت پرداخت
        </label>
        <select id="admin-order-payment" name="payment" defaultValue={payment} className={fieldClass}>
          <option value="all">همه پرداخت‌ها</option>
          {Object.entries(PAYMENT_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <button type="submit" className="h-10 rounded-lg bg-deep-teal px-4 text-sm text-on-dark transition-colors hover:bg-deep-rose-gold">
          فیلتر
        </button>
        {q || status !== "all" || payment !== "all" ? (
          <Link href="/admin/orders" className="h-10 rounded-lg border border-border px-4 text-sm leading-10 text-text-secondary transition-colors hover:border-accent">
            پاک کردن
          </Link>
        ) : null}
        <a
          href={`/api/admin/orders/export${exportQuery ? `?${exportQuery}` : ""}`}
          className="h-10 rounded-lg border border-border px-4 text-sm leading-10 text-text-secondary transition-colors hover:border-accent hover:text-text-primary"
        >
          خروجی CSV
        </a>
      </form>

      <div className="space-y-2">
        {orders.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-surface p-10 text-center text-sm text-text-secondary">
            سفارشی با این فیلترها پیدا نشد.
          </div>
        ) : (
          orders.map((order) => {
            const normalized = normalizeOrderStatus(order.status);
            const paymentStatus = String(order.paymentStatus).toLowerCase();
            const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);
            return (
              <Link
                key={order.id}
                href={`/admin/orders/${order.id}`}
                className="block rounded-xl border border-border bg-surface p-4 transition-colors hover:border-accent"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-semibold text-text-primary tabular-nums">{order.orderNumber}</p>
                      <span className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-medium ${ORDER_STATUS_BADGE_CLASS[normalized]}`}>
                        {orderStatusLabel(order.status)}
                      </span>
                      <span
                        className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-medium ${
                          PAYMENT_BADGE[paymentStatus] ?? "border-border bg-bg-primary text-text-secondary"
                        }`}
                      >
                        {PAYMENT_LABELS[paymentStatus] ?? order.paymentStatus}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-text-secondary">
                      {order.guestName || "بدون نام"} • <span dir="ltr">{order.guestPhone || "-"}</span>
                    </p>
                    <p className="mt-1 text-xs text-text-secondary tabular-nums">
                      {new Intl.DateTimeFormat("fa-IR").format(order.createdAt)} • {fa.format(Number(order.total))} تومان •{" "}
                      {fa.format(itemCount)} قلم
                    </p>
                  </div>
                  <span className="text-xs font-medium text-deep-rose-gold">جزئیات سفارش ←</span>
                </div>
              </Link>
            );
          })
        )}
      </div>

      {totalPages > 1 ? (
        <nav aria-label="صفحه‌بندی سفارش‌ها" className="flex items-center justify-center gap-1.5">
          {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => {
            const active = pageNumber === page;
            return (
              <Link
                key={pageNumber}
                href={buildUrl({ page: String(pageNumber) })}
                aria-current={active ? "page" : undefined}
                className={`inline-flex h-9 min-w-9 items-center justify-center rounded-lg px-3 text-sm tabular-nums transition-colors ${
                  active
                    ? "bg-deep-teal font-medium text-on-dark"
                    : "border border-border text-text-primary hover:bg-bg-primary"
                }`}
              >
                {fa.format(pageNumber)}
              </Link>
            );
          })}
        </nav>
      ) : null}
    </div>
  );
}
