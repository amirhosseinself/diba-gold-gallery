import { prisma } from "@/lib/prisma";
import { updateOrderStatus } from "./actions";
import { ORDER_STATUS_FLOW, ORDER_STATUS_LABELS, ORDER_STATUS_BADGE_CLASS, normalizeOrderStatus, orderStatusLabel } from "@/lib/order-status";

export const instant = false;

const adminStatusOptions = [...ORDER_STATUS_FLOW, "cancelled"] as const;

export default async function AdminOrdersPage() {
  const orders = await prisma.order.findMany({ orderBy: { createdAt: "desc" }, include: { items: true } });
  const fa = new Intl.NumberFormat("fa-IR");
  return (
    <div className="space-y-4">
      <div>
        <p className="text-[11px] tracking-[0.18em] text-text-secondary">مدیریت</p>
        <h1 className="mt-2 font-serif text-3xl text-text-primary">سفارش‌ها</h1>
        <p className="mt-2 text-sm text-text-secondary">وضعیت‌ها برای پنل مدیریت، حساب کاربری و پیگیری عمومی یکسان هستند.</p>
      </div>
      <div className="space-y-3">
        {orders.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-surface p-8 text-center text-sm text-text-secondary">سفارشی ثبت نشده است.</div>
        ) : (
          orders.map((o) => {
            const status = normalizeOrderStatus(o.status);
            return (
              <div key={o.id} className="rounded-xl border border-border bg-surface p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-semibold text-text-primary tabular-nums">{o.orderNumber}</p>
                      <span className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-medium ${ORDER_STATUS_BADGE_CLASS[status]}`}>{orderStatusLabel(o.status)}</span>
                    </div>
                    <p className="mt-1 text-xs text-text-secondary">{o.guestName || "بدون نام"} • <span dir="ltr">{o.guestPhone || "-"}</span></p>
                    <p className="mt-1 text-xs text-text-secondary tabular-nums">{new Intl.DateTimeFormat("fa-IR").format(o.createdAt)} • {fa.format(Number(o.total))} تومان • {o.items.length} قلم</p>
                  </div>
                  <form action={updateOrderStatus} className="flex items-center gap-2">
                    <input type="hidden" name="id" value={o.id} />
                    <label className="sr-only" htmlFor={`status-${o.id}`}>وضعیت سفارش</label>
                    <select id={`status-${o.id}`} name="status" defaultValue={status} className="h-10 rounded-lg border border-border-medium bg-white px-3 text-sm">
                      {adminStatusOptions.map((value) => (
                        <option key={value} value={value}>{ORDER_STATUS_LABELS[value]}</option>
                      ))}
                    </select>
                    <button type="submit" className="h-10 rounded-lg bg-deep-teal px-4 text-sm text-on-dark transition-colors hover:bg-deep-rose-gold">ذخیره</button>
                  </form>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
