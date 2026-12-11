import { prisma } from "@/lib/prisma";
import { notFound, redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export const instant = false;

async function finalize(paymentId: string, success: boolean) {
  "use server";
  const payment = await prisma.payment.findUnique({
    where: { id: paymentId },
    include: { order: { include: { items: true } } },
  });
  if (!payment) return;

  if (payment.status === "paid") {
    redirect(`/track-order?orderNumber=${encodeURIComponent(payment.order.orderNumber)}&paid=1`);
  }
  if (payment.status === "failed" || payment.status === "cancelled") {
    redirect(`/gold-trade?payment=failed`);
  }

  if (success) {
    await prisma.$transaction([
      prisma.payment.update({ where: { id: paymentId }, data: { status: "paid" } }),
      prisma.order.update({ where: { id: payment.orderId }, data: { paymentStatus: "paid", status: "processing" } }),
    ]);
    revalidatePath("/admin/orders");
    revalidatePath("/admin/gold-trade");
    redirect(`/track-order?orderNumber=${encodeURIComponent(payment.order.orderNumber)}&paid=1`);
  }

  await prisma.$transaction(async (tx) => {
    const fresh = await tx.payment.findUnique({ where: { id: paymentId }, include: { order: { include: { items: true } } } });
    if (!fresh || fresh.status !== "pending") return;
    await tx.payment.update({ where: { id: paymentId }, data: { status: "failed" } });
    await tx.order.update({ where: { id: fresh.orderId }, data: { paymentStatus: "failed", status: "cancelled" } });
    for (const item of fresh.order.items) {
      if (item.productId) {
        await tx.goldTradeInventory.updateMany({
          where: { productId: item.productId },
          data: { stock: { increment: item.quantity } },
        });
      }
    }
  });
  revalidatePath("/admin/gold-trade");
  redirect(`/gold-trade?payment=failed`);
}

export default async function MockPaymentPage({ params }: { params: Promise<{ paymentId: string }> }) {
  const { paymentId } = await params;
  const payment = await prisma.payment.findUnique({
    where: { id: paymentId },
    include: { order: { include: { items: true } } },
  });
  if (!payment) notFound();

  const fa = new Intl.NumberFormat("fa-IR");
  const item = payment.order.items[0];

  return (
    <div className="mx-auto max-w-xl px-4 py-12">
      <div className="rounded-2xl border border-border bg-surface p-6">
        <p className="text-[11px] tracking-[0.18em] text-text-secondary">MOCK PAYMENT GATEWAY</p>
        <h1 className="mt-2 font-sans text-2xl text-text-primary">درگاه پرداخت آزمایشی</h1>
        <p className="mt-2 text-sm text-text-secondary">این یک درگاه پرداخت آزمایشی است (Plan A). برای اتصال درگاه واقعی بعداً جایگزین می‌شود.</p>

        <div className="mt-6 space-y-2 rounded-xl bg-bg-primary/60 p-4 text-sm">
          <div className="flex justify-between gap-4"><span className="text-text-secondary">شماره سفارش</span><span className="font-medium tabular-nums text-text-primary">{payment.order.orderNumber}</span></div>
          <div className="flex justify-between gap-4"><span className="text-text-secondary">کالا</span><span className="font-medium text-text-primary">{item?.productName ?? "-"}</span></div>
          <div className="flex justify-between gap-4"><span className="text-text-secondary">مبلغ</span><span className="font-semibold tabular-nums text-price">{fa.format(Number(payment.amount))} تومان</span></div>
          <div className="flex justify-between gap-4"><span className="text-text-secondary">وضعیت</span><span className="text-text-primary">{payment.status}</span></div>
        </div>

        {payment.status === "pending" ? (
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <form action={async () => { "use server"; await finalize(paymentId, true); }}>
              <button type="submit" className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-deep-teal px-5 text-sm font-medium text-white hover:bg-deep-rose-gold">پرداخت موفق</button>
            </form>
            <form action={async () => { "use server"; await finalize(paymentId, false); }}>
              <button type="submit" className="inline-flex h-11 w-full items-center justify-center rounded-xl border border-border px-5 text-sm font-medium text-text-primary hover:border-accent">انصراف / ناموفق</button>
            </form>
          </div>
        ) : (
          <p className="mt-6 text-sm text-text-secondary">این پرداخت قبلاً پردازش شده است.</p>
        )}
      </div>
    </div>
  );
}
