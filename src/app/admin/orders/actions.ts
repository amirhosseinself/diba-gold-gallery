"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { normalizeOrderStatus } from "@/lib/order-status";

const allowed = new Set(["pending", "processing", "shipped", "delivered", "cancelled", "confirmed"]);

export async function updateOrderStatus(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  const raw = String(formData.get("status") ?? "");
  if (!id || !allowed.has(raw)) return;
  const status = normalizeOrderStatus(raw);

  await prisma.order.update({ where: { id }, data: { status } });
  revalidatePath("/admin/orders");
  revalidatePath("/account/orders");
  revalidatePath("/track-order");
}
