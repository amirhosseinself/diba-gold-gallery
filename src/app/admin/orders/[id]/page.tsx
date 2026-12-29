import { requireAdmin } from "@/lib/auth";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { updateOrderStatus, updatePaymentStatus } from "../actions";
import {
  ORDER_STATUS_FLOW,
  ORDER_STATUS_LABELS,
  ORDER_STATUS_BADGE_CLASS,
  ORDER_STATUS_DESCRIPTIONS,
  normalizeOrderStatus,
  orderStatusLabel,
} from "@/lib/order-status";
import { AdminSubmitButton } from "@/components/admin/AdminSubmitButton";

export const instant = false;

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

const fieldClass =
  "h-10 rounded-lg border border-border bg-white px-3 text-sm text-text-primary outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20";

function text(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

export default async function AdminOrderDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string; saved?: string }>;
}) {
  await requireAdmin();
  const [{ id }, query] = await Promise.all([params, searchParams]);

  const order = await prisma.order.findUnique({
    where: { id },
    include: {
      items: true,
      payments: { orderBy: { createdAt: "desc" } },
      user: { select: { name: true, phone: true, email: true } },
    },
  });

  if (!order) notFound();

  const fa = new Intl.NumberFormat("fa-IR");
  const dateFmt = new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium", timeStyle: "short" });
  const status = normalizeOrderStatus(order.status);
  const paymentStatus = String(order.paymentStatus).toLowerCase();
  const address = (order.addressSnapshot ?? {}) as Record<string, unknown>;
  const isGoldTrade = text(address.type) === "gold-trade";
  const city = text(address.city);
  const addressText = text(address.address);
  const note = text(address.note);
  const customerName = order.guestName || order.user?.name || "بدون نام";
  const customerPhone = order.guestPhone || order.user?.phone || null;
  const customerEmail = order.guestEmail || order.user?.email || null;

  return (
    <div className="space-y-5">
      <div>
        <Link href="/admin/orders" className="text-xs text-text-secondary transition-colors hover:text-deep-rose-gold">
          ← بازگشت به سفارش‌ها
        </Link>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <h1 className="font-sans text-3xl text-text-primary tabular-nums">{order.orderNumber}</h1>
          <span className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${ORDER_STATUS_BADGE_CLASS[status]}`}>
            {orderStatusLabel(order.status)}
          </span>
          <span className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${PAYMENT_BADGE[paymentStatus] ?? "border-border bg-bg-primary text-text-secondary"}`}>
            {PAYMENT_LABELS[paymentStatus] ?? order.paymentStatus}
          </span>
          {isGoldTrade ? (
            <span className="inline-flex rounded-full border border-violet-200 bg-violet-50 px-2.5 py-0.5 text-[11px] font-medium text-violet-800">
              خرید شمش/سکه
            </span>
          ) : null}
        </div>
        <p className="mt-2 text-xs text-text-secondary tabular-nums">
          ثبت: {dateFmt.format(order.createdAt)} · آخرین تغییر: {dateFmt.format(order.updatedAt)}
        </p>
        <p className="mt-1 text-xs leading-6 text-text-secondary">{ORDER_STATUS_DESCRIPTIONS[status]}</p>
      </div>

      {query.error === "stock" ? (
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900" role="alert">
          موجودی کافی برای فعال‌سازی مجدد این سفارش وجود ندارد. ابتدا موجودی شمش/سکه را افزایش دهید.
        </div>
      ) : null}
      {query.saved ? (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800" role="status">
          تغییرات ذخیره شد.
        </div>
      ) : null}

      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4">
          <section className="rounded-xl border border-border bg-surface p-4">
            <h2 className="text-sm font-semibold text-text-primary">اقلام سفارش</h2>
            <div className="mt-3 overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead className="text-right text-xs text-text-secondary">
                  <tr>
                    <th className="pb-2 font-medium">کالا</th>
                    <th className="pb-2 font-medium">تعداد</th>
                    <th className="pb-2 font-medium">وزن</th>
                    <th className="pb-2 font-medium">قیمت واحد</th>
                    <th className="pb-2 font-medium">جمع</th>
                  </tr>
                </thead>
                <tbody>
                  {order.items.map((item) => (
                    <tr key={item.id} className="border-t border-border text-text-primary">
                      <td className="py-2.5 pe-2">
                        {item.productSlug && !isGoldTrade ? (
                          <Link
                            href={`/products/${item.productSlug}`}
                            target="_blank"
                            className="underline-offset-4 hover:text-deep-rose-gold hover:underline"
                          >
                            {item.productName}
                          </Link>
                        ) : (
                          item.productName
                        )}
                      </td>
                      <td className="py-2.5 pe-2 tabular-nums">{fa.format(item.quantity)}</td>
                      <td className="py-2.5 pe-2 tabular-nums text-text-secondary">
                        {item.weightGram == null ? "-" : `${fa.format(Number(item.weightGram))} گ`}
                      </td>
                      <td className="py-2.5 pe-2 tabular-nums">{fa.format(Number(item.unitPrice))}</td>
                      <td className="py-2.5 tabular-nums">{fa.format(Number(item.finalAmount))}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 space-y-1.5 border-t border-border pt-3 text-sm">
              <div className="flex justify-between gap-4 text-text-secondary">
                <span>جمع کالاها</span>
                <span className="tabular-nums">{fa.format(Number(order.subtotal))} تومان</span>
              </div>
              <div className="flex justify-between gap-4 text-text-secondary">
                <span>هزینه ارسال</span>
                <span className="tabular-nums">{fa.format(Number(order.shippingCost))} تومان</span>
              </div>
              <div className="flex justify-between gap-4 font-semibold text-text-primary">
                <span>مبلغ کل</span>
                <span className="tabular-nums text-price">{fa.format(Number(order.total))} تومان</span>
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-border bg-surface p-4">
            <h2 className="text-sm font-semibold text-text-primary">اطلاعات مشتری</h2>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex flex-wrap justify-between gap-2">
                <dt className="text-text-secondary">نام</dt>
                <dd className="text-text-primary">{customerName}</dd>
              </div>
              <div className="flex flex-wrap justify-between gap-2">
                <dt className="text-text-secondary">موبایل</dt>
                <dd className="text-text-primary" dir="ltr">
                  {customerPhone ? (
                    <a href={`tel:${customerPhone}`} className="underline-offset-4 hover:text-deep-rose-gold hover:underline">
                      {customerPhone}
                    </a>
                  ) : (
                    "-"
                  )}
                </dd>
              </div>
              <div className="flex flex-wrap justify-between gap-2">
                <dt className="text-text-secondary">ایمیل</dt>
                <dd className="text-text-primary" dir="ltr">
                  {customerEmail ?? "-"}
                </dd>
              </div>
              <div className="flex flex-wrap justify-between gap-2">
                <dt className="text-text-secondary">شهر</dt>
                <dd className="text-text-primary">{city ?? "-"}</dd>
              </div>
              <div className="flex flex-wrap justify-between gap-2">
                <dt className="text-text-secondary">آدرس</dt>
                <dd className="max-w-[70%] text-end text-text-primary">{addressText ?? "-"}</dd>
              </div>
              {note ? (
                <div className="flex flex-wrap justify-between gap-2">
                  <dt className="text-text-secondary">یادداشت مشتری</dt>
                  <dd className="max-w-[70%] text-end text-text-primary">{note}</dd>
                </div>
              ) : null}
            </dl>
          </section>

          <section className="rounded-xl border border-border bg-surface p-4">
            <h2 className="text-sm font-semibold text-text-primary">پرداخت‌ها</h2>
            {order.payments.length === 0 ? (
              <p className="mt-3 text-sm text-text-secondary">برای این سفارش تراکنشی ثبت نشده است.</p>
            ) : (
              <ul className="mt-3 space-y-2 text-sm">
                {order.payments.map((payment) => (
                  <li key={payment.id} className="rounded-lg border border-border bg-bg-primary/40 px-3 py-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-text-primary">
                        {payment.provider} · {payment.status}
                      </span>
                      <span className="tabular-nums text-text-primary">{fa.format(Number(payment.amount))} تومان</span>
                    </div>
                    <p className="mt-1 text-xs text-text-secondary tabular-nums" dir="ltr">
                      {payment.gatewayRef ?? payment.id} · {dateFmt.format(payment.createdAt)}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        <aside className="space-y-4">
          <section className="rounded-xl border border-border bg-surface p-4">
            <h2 className="text-sm font-semibold text-text-primary">تغییر وضعیت سفارش</h2>
            <form action={updateOrderStatus} className="mt-3 space-y-3">
              <input type="hidden" name="id" value={order.id} />
              <label htmlFor="admin-order-detail-status" className="block text-xs text-text-secondary">
                وضعیت جدید
              </label>
              <select
                id="admin-order-detail-status"
                name="status"
                defaultValue={status}
                className={`${fieldClass} w-full`}
              >
                {ORDER_STATUS_FLOW.map((value) => (
                  <option key={value} value={value}>
                    {ORDER_STATUS_LABELS[value]}
                  </option>
                ))}
                <option value="cancelled">{ORDER_STATUS_LABELS.cancelled}</option>
              </select>
              <p className="text-[11px] leading-5 text-text-secondary">
                لغو سفارش شمش/سکه، موجودی رزروشده را برمی‌گرداند.
              </p>
              <button
                type="submit"
                className="h-10 w-full rounded-lg bg-deep-teal px-4 text-sm text-on-dark transition-colors hover:bg-deep-rose-gold"
              >
                ذخیره وضعیت
              </button>
            </form>
          </section>

          <section className="rounded-xl border border-border bg-surface p-4">
            <h2 className="text-sm font-semibold text-text-primary">وضعیت پرداخت</h2>
            <form action={updatePaymentStatus} className="mt-3 space-y-3">
              <input type="hidden" name="id" value={order.id} />
              <label htmlFor="admin-order-payment-status" className="block text-xs text-text-secondary">
                وضعیت پرداخت
              </label>
              <select
                id="admin-order-payment-status"
                name="paymentStatus"
                defaultValue={paymentStatus}
                className={`${fieldClass} w-full`}
              >
                {Object.entries(PAYMENT_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="h-10 w-full rounded-lg border border-border px-4 text-sm text-text-primary transition-colors hover:border-accent hover:text-deep-rose-gold"
              >
                ذخیره پرداخت
              </button>
            </form>
          </section>

          {customerPhone ? (
            <a
              href={`tel:${customerPhone}`}
              className="block rounded-xl border border-border bg-surface p-4 text-center text-sm text-text-primary transition-colors hover:border-accent hover:text-deep-rose-gold"
            >
              تماس با مشتری
            </a>
          ) : null}
        </aside>
      </div>
    </div>
  );
}
