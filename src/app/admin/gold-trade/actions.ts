"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { GOLD_TRADE_BASE_PRODUCTS, ensureGoldTradeInventory } from "@/lib/gold-trade-inventory";
import { requireAdmin } from "@/lib/auth";
import { redirect } from "next/navigation";

export async function updateGoldTradeStock(formData: FormData) {
  await requireAdmin();
  await ensureGoldTradeInventory();
  const id = String(formData.get("id") ?? "");
  const stockRaw = Number(formData.get("stock") ?? 0);
  const isActive = formData.get("isActive") === "on";
  const allowed = new Set<string>(GOLD_TRADE_BASE_PRODUCTS.map((p) => p.id));
  if (!id || !allowed.has(id)) return;
  const stock = Number.isFinite(stockRaw) ? Math.max(0, Math.floor(stockRaw)) : 0;
  await prisma.goldTradeInventory.update({
    where: { productId: id },
    data: { stock, isActive },
  });
  revalidatePath("/admin/gold-trade");
  revalidatePath("/gold-trade");
  redirect("/admin/gold-trade?saved=stock");
}
