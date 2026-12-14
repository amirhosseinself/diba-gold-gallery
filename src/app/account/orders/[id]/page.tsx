import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import {
  ORDER_STATUS_BADGE_CLASS,
  normalizeOrderStatus,
  orderStatusLabel,
  orderStatusSteps,
} from "@/lib/order-status";
import { resumeOrderPayment } from "../payment-actions";

export const instant = false;
export const metadata = { title: "جزئیات سفارش" };

function asText(value: unknown): string {
  if (typeof value === "string") return value;
  if (value == null) return "";
  return String(value);
}

export default async function OrderDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ payment?: string }>;
}) {
  const session = await getSession();
  if (!session?.user?.id) redirect("/login?callbackUrl=/account/orders");

  const { id } = await params;
  const sp = await searchParams;
  const order = await prisma.order.findFirst({
    where: { id, userId: session.user.id },
    include: { items: true },
  });
  if (!order) notFound();
  const fa = new Intl.NumberFormat("fa-IR");
  const paid = order.paymentStatus.toLowerCase() === "paid";
  const status = normalizeOrderStatus(order.status);
  const steps = orderStatusSteps(order.status);
  const canPay = !paid && status !== "cancelled" && status !== "delivered";

  const snap = (order.addressSnapshot ?? {}) as Record<string, unknown>;
  const shippingCity = asText(snap.city).trim();
  const shippingAddress = asText(snap.address).trim();
  const postalCode = asText(snap.postalCode).trim();
  const note = asText(snap.note).trim();
  const hasShipping = Boolean(shippingCity || shippingAddress || postalCode || note);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <nav aria-label="مسیر صفحه" className="mb-6 text-xs text-text-secondary">
        <Link href="/account" className="hover:text-deep-rose-gold">حساب کاربری</Link>
        <span aria-hidden="true"> / </span>
        <Link href="/account/orders" className="hover:text-deep-rose-gold">سفارش‌ها</Link>
        <span aria-hidden="true"> / </span>
        <span className="text-text-primary tabular-nums">{order.orderNumber}</span>
      </nav>

      {sp.payment === "paid" ? (
        <div className="mb-4 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          پرداخت با موفقیت انجام شد. وضعیت سفارش به‌روزرسانی شد.
        </div>
      ) : null}
      {sp.payment === "failed" ? (
        <div className="mb-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          پرداخت انجام نشد یا لغو شد. اگر مبلغی کسر شده باشد، بر اساس قوانین درگاه بانکی بازگردانده می‌شود.
        </div>
      ) : null}

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-[11px] tracking-[0.18em] text-text-secondary">جزئیات سفارش</p>
          <h1 className="mt-2 font-sans text-3xl text-text-primary">
            سفارش <span className="tabular-nums">{order.orderNumber}</span>
          </h1>
          <p className="mt-2 text-sm text-text-secondary tabular-nums">
            ثبت شده در {new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium", timeStyle: "short" }).format(order.createdAt)}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className={`inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-medium ${ORDER_STATUS_BADGE_CLASS[status]}`}>
            {orderStatusLabel(order.status)}
          </span>
          <span className={`inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-medium ${paid ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-amber-200 bg-amber-50 text-amber-800"}`}>
            {paid ? "پرداخت شده" : "در انتظار پرداخت"}
          </span>
        </div>
      </div>

      {canPay ? (
        <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50/60 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-amber-900">پرداخت این سفارش هنوز انجام نشده است.</p>
              <p className="mt-1 text-xs leading-6 text-amber-800">برای ادامه، پرداخت آنلاین (در حال حاضر محیط تست) را انجام دهید.</p>
            </div>
            <form action={resumeOrderPayment}>
              <input type="hidden" name="orderId" value={order.id} />
              <button type="submit" className="inline-flex h-10 items-center justify-center rounded-xl bg-deep-teal px-4 text-sm font-medium text-white transition-colors hover:bg-deep-rose-gold">
                ادامه پرداخت
              </button>
            </form>
          </div>
        </div>
      ) : null}

      <section className="mt-6 rounded-2xl border border-border bg-surface p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-sm font-semibold text-text-primary">وضعیت سفارش</h2>
          <Link href={`/track-order?orderNumber=${encodeURIComponent(order.orderNumber)}`} className="text-xs text-deep-rose-gold hover:text-text-primary">
            پیگیری عمومی سفارش
          </Link>
        </div>
        <ol className="mt-5 space-y-4">
          {steps.map((step, index) => {
            const done = step.state === "done";
            const current = step.state === "current";
            const cancelled = step.state === "cancelled";
            return (
              <li key={step.key} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <span
                    className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold ${
                      cancelled
                        ? "border-rose-300 bg-rose-50 text-rose-700"
                        : done
                          ? "border-emerald-300 bg-emerald-50 text-emerald-700"
                          : current
                            ? "border-deep-rose-gold bg-deep-rose-gold text-white"
                            : "border-border bg-bg-primary text-text-secondary"
                    }`}
                    aria-hidden="true"
                  >
                    {done ? "✓" : cancelled ? "×" : fa.format(index + 1)}
                  </span>
                  {index < steps.length - 1 ? <span className={`mt-1 h-full min-h-6 w-px ${done ? "bg-emerald-200" : "bg-border"}`} /> : null}
                </div>
                <div className="pb-1">
                  <p className={`text-sm font-medium ${current || done || cancelled ? "text-text-primary" : "text-text-secondary"}`}>
                    {step.label}
                    {current ? <span className="mr-2 text-[11px] font-normal text-deep-rose-gold">(وضعیت فعلی)</span> : null}
                  </p>
                  <p className="mt-1 text-xs leading-6 text-text-secondary">{step.description}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-2xl border border-border bg-surface">
          <div className="border-b border-border px-5 py-4">
            <h2 className="text-sm font-semibold text-text-primary">اقلام سفارش</h2>
          </div>
          {order.items.length === 0 ? (
            <p className="p-6 text-center text-sm text-text-secondary">جزئیات اقلام این سفارش هنوز ثبت نشده است.</p>
          ) : (
            <ul className="divide-y divide-border">
              {order.items.map((i) => (
                <li key={i.id} className="flex items-center justify-between gap-4 p-4 text-sm sm:p-5">
                  <div>
                    <p className="font-medium text-text-primary">{i.productName}</p>
                    <p className="mt-1 text-xs text-text-secondary tabular-nums">تعداد: {fa.format(i.quantity)}</p>
                  </div>
                  <p className="shrink-0 font-semibold text-price tabular-nums">{fa.format(Number(i.finalAmount))} <span className="text-xs font-normal text-text-secondary">تومان</span></p>
                </li>
              ))}
            </ul>
          )}
          <div className="space-y-2 border-t border-border p-4 text-sm sm:p-5">
            <div className="flex items-center justify-between text-text-secondary">
              <span>جمع کالا</span>
              <span className="tabular-nums">{fa.format(Number(order.subtotal))} تومان</span>
            </div>
            {Number(order.shippingCost) > 0 ? (
              <div className="flex items-center justify-between text-text-secondary">
                <span>ارسال</span>
                <span className="tabular-nums">{fa.format(Number(order.shippingCost))} تومان</span>
              </div>
            ) : null}
            <div className="flex items-center justify-between border-t border-border pt-2 font-semibold text-text-primary">
              <span>جمع کل</span>
              <span className="text-price tabular-nums">{fa.format(Number(order.total))} <span className="text-xs font-normal text-text-secondary">تومان</span></span>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-5">
          <h2 className="text-sm font-semibold text-text-primary">اطلاعات تحویل و تماس</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div>
              <dt className="text-[11px] text-text-secondary">گیرنده</dt>
              <dd className="mt-1 text-text-primary">{order.guestName || "—"}</dd>
            </div>
            <div>
              <dt className="text-[11px] text-text-secondary">شماره تماس</dt>
              <dd className="mt-1 text-text-primary tabular-nums" dir="ltr">{order.guestPhone || "—"}</dd>
            </div>
            <div>
              <dt className="text-[11px] text-text-secondary">شهر</dt>
              <dd className="mt-1 text-text-primary">{shippingCity || "—"}</dd>
            </div>
            <div>
              <dt className="text-[11px] text-text-secondary">آدرس</dt>
              <dd className="mt-1 leading-6 text-text-primary">{shippingAddress || "—"}</dd>
            </div>
            <div>
              <dt className="text-[11px] text-text-secondary">کد پستی</dt>
              <dd className="mt-1 text-text-primary tabular-nums" dir="ltr">{postalCode || "—"}</dd>
            </div>
            {note ? (
              <div>
                <dt className="text-[11px] text-text-secondary">توضیحات</dt>
                <dd className="mt-1 leading-6 text-text-primary">{note}</dd>
              </div>
            ) : null}
          </dl>
          {!hasShipping ? (
            <p className="mt-4 text-xs leading-6 text-text-secondary">اطلاعات ارسال برای این سفارش ثبت نشده است.</p>
          ) : null}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/account/orders" className="inline-flex h-11 items-center justify-center rounded-xl border border-border px-5 text-sm font-medium text-text-primary transition-colors hover:border-accent hover:text-deep-rose-gold">
          بازگشت به سفارش‌ها
        </Link>
        <Link href="/contact" className="inline-flex h-11 items-center justify-center rounded-xl bg-deep-teal px-5 text-sm font-medium text-white transition-colors hover:bg-deep-rose-gold">
          نیاز به کمک دارم
        </Link>
      </div>
    </div>
  );
}
