"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

const allowed = new Set(["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"]);

export async function updateOrderStatus(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!id || !allowed.has(status)) return;

  await prisma.order.update({ where: { id }, data: { status } });
  revalidatePath("/admin/orders");
  revalidatePath("/account/orders");
}
