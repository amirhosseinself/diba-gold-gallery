"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function resumeOrderPayment(formData: FormData) {
  const session = await getSession();
  if (!session?.user?.id) redirect("/login?callbackUrl=/account/orders");

  const orderId = String(formData.get("orderId") ?? "").trim();
  if (!orderId) redirect("/account/orders");

  const order = await prisma.order.findFirst({
    where: { id: orderId, userId: session.user.id },
    select: { id: true, orderNumber: true, status: true, paymentStatus: true, total: true },
  });
  if (!order) redirect("/account/orders");

  if (order.paymentStatus.toLowerCase() === "paid") {
    redirect(`/account/orders/${order.id}`);
  }
  if (order.status.toLowerCase() === "cancelled") {
    redirect(`/account/orders/${order.id}?payment=cancelled`);
  }

  const existing = await prisma.payment.findFirst({
    where: { orderId: order.id, status: "pending" },
    orderBy: { createdAt: "desc" },
    select: { id: true },
  });

  if (existing) {
    redirect(`/payment/mock/${existing.id}?returnTo=account`);
  }

  const payment = await prisma.payment.create({
    data: {
      orderId: order.id,
      provider: "mock",
      status: "pending",
      amount: order.total,
      idempotencyKey: `resume:${order.id}:${Date.now()}`,
      gatewayRef: `MOCK-RESUME-${Date.now()}`,
    },
    select: { id: true },
  });

  redirect(`/payment/mock/${payment.id}?returnTo=account`);
}
