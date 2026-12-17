import { prisma } from "@/lib/prisma";
import { notFound, redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { notifyOrderPaymentStatus } from "@/lib/telegram";

export const instant = false;

type SP = { returnTo?: string };

function isAccountReturn(returnTo?: string) {
  return returnTo === "account";
}

async function finalize(paymentId: string, success: boolean, returnTo?: string) {
  "use server";
  const payment = await prisma.payment.findUnique({
    where: { id: paymentId },
    include: { order: { include: { items: true } } },
  });
  if (!payment) return;

  const snap = payment.order.addressSnapshot as { type?: string; fullName?: string; phone?: string } | null;
  const isGoldTradeOrder = payment.order.items.some((i) => String(i.productSlug ?? "").startsWith("gold-")) || snap?.type === "gold-trade";
  const customerName = snap?.fullName || undefined;
  const source = isGoldTradeOrder ? "gold-trade" as const : "checkout" as const;
  const notifyBase = {
    orderNumber: payment.order.orderNumber,
    orderId: payment.orderId,
    total: Number(payment.amount),
    customerName,
    city: (snap as { city?: string } | null)?.city || null,
    paymentMethod: "آنلاین (درگاه تست/ماک)",
    source,
  };

  const paidPath = isAccountReturn(returnTo)
    ? `/account/orders/${payment.orderId}?payment=paid`
    : `/track-order?orderNumber=${encodeURIComponent(payment.order.orderNumber)}&paid=1`;
  const failedPath = isAccountReturn(returnTo)
    ? `/account/orders/${payment.orderId}?payment=failed`
    : `/track-order?orderNumber=${encodeURIComponent(payment.order.orderNumber)}&payment=failed`;

  if (payment.status === "paid") {
    redirect(paidPath);
  }
  if (payment.status === "failed" || payment.status === "cancelled") {
    redirect(isGoldTradeOrder && !isAccountReturn(returnTo) ? `/gold-trade?payment=failed` : failedPath);
  }

  if (success) {
    await prisma.$transaction([
      prisma.payment.update({ where: { id: paymentId }, data: { status: "paid" } }),
      prisma.order.update({ where: { id: payment.orderId }, data: { paymentStatus: "paid", status: "processing" } }),
    ]);
    revalidatePath("/admin/orders");
    revalidatePath("/admin/gold-trade");
    revalidatePath("/account/orders");
    revalidatePath(`/account/orders/${payment.orderId}`);
    await notifyOrderPaymentStatus({ ...notifyBase, status: "paid" }).catch((err) =>
      console.error("[telegram] notifyOrderPaymentStatus(paid) failed", err)
    );
    redirect(paidPath);
  }

  let finalStatus: "failed" | "cancelled" = "failed";
  await prisma.$transaction(async (tx) => {
    const fresh = await tx.payment.findUnique({ where: { id: paymentId }, include: { order: { include: { items: true } } } });
    if (!fresh || fresh.status !== "pending") return;
    const isGoldTrade = fresh.order.items.some((item) => item.productId && item.productSlug && String(item.productSlug).startsWith("gold-"))
      || ((fresh.order.addressSnapshot as { type?: string } | null)?.type === "gold-trade");
    await tx.payment.update({ where: { id: paymentId }, data: { status: "failed" } });
    // For gold-trade, reserved stock must be restored and order is cancelled.
    // For normal cart orders, keep order pending/unpaid so user can retry payment.
    await tx.order.update({
      where: { id: fresh.orderId },
      data: { paymentStatus: "unpaid", status: isGoldTrade ? "cancelled" : "pending" },
    });
    finalStatus = isGoldTrade ? "cancelled" : "failed";
    if (isGoldTrade) {
      for (const item of fresh.order.items) {
        if (item.productId && item.productSlug && String(item.productSlug).startsWith("gold-")) {
          await tx.goldTradeInventory.updateMany({
            where: { productId: item.productId },
            data: { stock: { increment: item.quantity } },
          });
        }
      }
    }
  });
  revalidatePath("/admin/gold-trade");
  revalidatePath("/admin/orders");
  revalidatePath("/account/orders");
  revalidatePath(`/account/orders/${payment.orderId}`);
  await notifyOrderPaymentStatus({ ...notifyBase, status: finalStatus }).catch((err) =>
    console.error("[telegram] notifyOrderPaymentStatus(failed/cancelled) failed", err)
  );
  redirect(isGoldTradeOrder && !isAccountReturn(returnTo) ? `/gold-trade?payment=failed` : failedPath);
}

export default async function MockPaymentPage({ params, searchParams }: { params: Promise<{ paymentId: string }>; searchParams: Promise<SP> }) {
  const { paymentId } = await params;
  const sp = await searchParams;
  const payment = await prisma.payment.findUnique({
    where: { id: paymentId },
    include: { order: { include: { items: true } } },
  });
  if (!payment) notFound();

  const fa = new Intl.NumberFormat("fa-IR");
  const firstItem = payment.order.items[0];
  const returnTo = sp.returnTo;
  const backHref = isAccountReturn(returnTo)
    ? `/account/orders/${payment.orderId}`
    : `/track-order?orderNumber=${encodeURIComponent(payment.order.orderNumber)}`;

  return (
    <div className="mx-auto max-w-xl px-4 py-12">
      <div className="rounded-2xl border border-border bg-surface p-6">
        <p className="text-[11px] tracking-[0.18em] text-text-secondary">ONLINE PAYMENT</p>
        <h1 className="mt-2 font-sans text-2xl text-text-primary">پرداخت آنلاین (محیط تست)</h1>
        <p className="mt-2 text-sm leading-7 text-text-secondary">
          در حال حاضر درگاه بانکی واقعی متصل نیست. این صفحه موقتاً پرداخت آنلاین را شبیه‌سازی می‌کند تا مسیر خرید کامل باشد؛ بعداً به درگاه بانکی جایگزین می‌شود.
        </p>

        <div className="mt-6 space-y-2 rounded-xl bg-bg-primary/60 p-4 text-sm">
          <div className="flex justify-between gap-4"><span className="text-text-secondary">شماره سفارش</span><span className="font-medium tabular-nums text-text-primary">{payment.order.orderNumber}</span></div>
          <div className="flex justify-between gap-4"><span className="text-text-secondary">شرح</span><span className="font-medium text-text-primary">{payment.order.items.length > 1 ? `${payment.order.items.length} قلم کالا` : (firstItem?.productName ?? "سفارش")}</span></div>
          <div className="flex justify-between gap-4"><span className="text-text-secondary">مبلغ</span><span className="font-semibold tabular-nums text-price">{fa.format(Number(payment.amount))} تومان</span></div>
          <div className="flex justify-between gap-4"><span className="text-text-secondary">وضعیت پرداخت</span><span className="text-text-primary">{payment.status === "pending" ? "در انتظار پرداخت" : payment.status === "paid" ? "پرداخت شده" : "ناموفق/لغو شده"}</span></div>
        </div>

        {payment.status === "pending" ? (
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <form action={async () => { "use server"; await finalize(paymentId, true, returnTo); }}>
              <button type="submit" className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-deep-teal px-5 text-sm font-medium text-white hover:bg-deep-rose-gold">پرداخت موفق (تست)</button>
            </form>
            <form action={async () => { "use server"; await finalize(paymentId, false, returnTo); }}>
              <button type="submit" className="inline-flex h-11 w-full items-center justify-center rounded-xl border border-border px-5 text-sm font-medium text-text-primary hover:border-accent">انصراف / پرداخت ناموفق</button>
            </form>
          </div>
        ) : (
          <p className="mt-6 text-sm text-text-secondary">این پرداخت قبلاً پردازش شده است.</p>
        )}

        <div className="mt-4">
          <a href={backHref} className="text-xs text-deep-rose-gold hover:text-text-primary">بازگشت به سفارش</a>
        </div>
      </div>
    </div>
  );
}
