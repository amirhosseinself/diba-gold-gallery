"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { normalizeOrderStatus } from "@/lib/order-status";
import { requireAdmin } from "@/lib/auth";

const allowed = new Set(["pending", "processing", "shipped", "delivered", "cancelled", "confirmed"]);
const allowedPayment = new Set(["unpaid", "paid", "refunded", "failed"]);

function revalidateOrderPaths(id?: string) {
  revalidatePath("/admin/orders");
  if (id) revalidatePath(`/admin/orders/${id}`);
  revalidatePath("/account/orders");
  revalidatePath("/track-order");
  revalidatePath("/admin/gold-trade");
  revalidatePath("/gold-trade");
  revalidatePath("/");
}

export async function updateOrderStatus(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const raw = String(formData.get("status") ?? "");
  if (!id || !allowed.has(raw)) return;

  const order = await prisma.order.findUnique({
    where: { id },
    include: { items: { select: { productId: true, quantity: true } } },
  });
  if (!order) return;

  const status = normalizeOrderStatus(raw);
  const wasCancelled = normalizeOrderStatus(order.status) === "cancelled";
  const nowCancelled = status === "cancelled";

  let insufficientStock = false;

  try {
    await prisma.$transaction(async (tx) => {
      // Only gold-trade items are backed by manual inventory. Regular catalog
      // products do not have per-product stock, so they are skipped.
      const productIds = order.items
        .map((item) => item.productId)
        .filter((value): value is string => Boolean(value));

      const inventoryRows =
        productIds.length > 0
          ? await tx.goldTradeInventory.findMany({
              where: { productId: { in: productIds } },
              select: { productId: true },
            })
          : [];
      const tracked = new Set(inventoryRows.map((row) => row.productId));

      if (nowCancelled && !wasCancelled) {
        // Return reserved gold-trade stock when an order is cancelled.
        for (const item of order.items) {
          if (!item.productId || !tracked.has(item.productId)) continue;
          await tx.goldTradeInventory.updateMany({
            where: { productId: item.productId },
            data: { stock: { increment: item.quantity } },
          });
        }
      } else if (!nowCancelled && wasCancelled) {
        // Re-reserving a previously cancelled order needs available stock.
        for (const item of order.items) {
          if (!item.productId || !tracked.has(item.productId)) continue;
          const updated = await tx.goldTradeInventory.updateMany({
            where: { productId: item.productId, stock: { gte: item.quantity } },
            data: { stock: { decrement: item.quantity } },
          });
          if (updated.count !== 1) {
            throw new Error("INSUFFICIENT_STOCK");
          }
        }
      }

      await tx.order.update({ where: { id }, data: { status } });
    });
  } catch (error) {
    if (error instanceof Error && error.message === "INSUFFICIENT_STOCK") {
      insufficientStock = true;
    } else {
      console.error("updateOrderStatus failed", error);
      throw error;
    }
  }

  revalidateOrderPaths(id);
  if (insufficientStock) {
    redirect(`/admin/orders/${id}?error=stock`);
  }
  redirect(`/admin/orders/${id}?saved=status`);
}

export async function updatePaymentStatus(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const paymentStatus = String(formData.get("paymentStatus") ?? "");
  if (!id || !allowedPayment.has(paymentStatus)) return;

  await prisma.order.update({ where: { id }, data: { paymentStatus } });
  revalidateOrderPaths(id);
  redirect(`/admin/orders/${id}?saved=1`);
}
