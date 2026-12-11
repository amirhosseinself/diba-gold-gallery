import type { GoldMarketSnapshot } from "@/lib/market-prices";
import { getGoldTradeProducts, type GoldTradeProduct } from "@/lib/gold-trade";
import { prisma } from "@/lib/prisma";

export type GoldTradeProductWithStock = GoldTradeProduct & {
  stock: number;
  isActive: boolean;
};

export const GOLD_TRADE_BASE_PRODUCTS = [
  { id: "coin-full-bahar", kind: "coin", label: "سکه تمام بهار آزادی", weightGram: 8.133 },
  { id: "coin-full-emami", kind: "coin", label: "سکه تمام امامی", weightGram: 8.133 },
  { id: "coin-half", kind: "coin", label: "نیم سکه", weightGram: 4.066 },
  { id: "coin-quarter", kind: "coin", label: "ربع سکه", weightGram: 2.033 },
  { id: "coin-gram", kind: "coin", label: "سکه گرمی", weightGram: 1 },
  { id: "bullion-1g", kind: "bullion", label: "شمش طلا ۱ گرمی", weightGram: 1 },
  { id: "bullion-2g", kind: "bullion", label: "شمش طلا ۲ گرمی", weightGram: 2 },
  { id: "bullion-5g", kind: "bullion", label: "شمش طلا ۵ گرمی", weightGram: 5 },
  { id: "bullion-10g", kind: "bullion", label: "شمش طلا ۱۰ گرمی", weightGram: 10 },
  { id: "bullion-20g", kind: "bullion", label: "شمش طلا ۲۰ گرمی", weightGram: 20 },
  { id: "bullion-50g", kind: "bullion", label: "شمش طلا ۵۰ گرمی", weightGram: 50 },
  { id: "bullion-100g", kind: "bullion", label: "شمش طلا ۱۰۰ گرمی", weightGram: 100 },
] as const;

export async function ensureGoldTradeInventory() {
  const client = prisma as any;
  if (!client.goldTradeInventory?.findMany) {
    throw new Error(
      "Prisma client is outdated (goldTradeInventory model missing). Restart dev server after `npx prisma generate`."
    );
  }
  const existing = await client.goldTradeInventory.findMany({ select: { productId: true } });
  const have = new Set(existing.map((x: any) => x.productId));
  const missing = GOLD_TRADE_BASE_PRODUCTS.filter((p) => !have.has(p.id));
  if (missing.length > 0) {
    await client.goldTradeInventory.createMany({
      data: missing.map((p) => ({
        productId: p.id,
        kind: p.kind,
        label: p.label,
        weightGram: p.weightGram,
        stock: 0,
        isActive: true,
      })),
      skipDuplicates: true,
    });
  }
}

export async function getGoldTradeProductsWithStock(
  market: GoldMarketSnapshot
): Promise<GoldTradeProductWithStock[]> {
  await ensureGoldTradeInventory();
  const priced = getGoldTradeProducts(market);
  const rows = await (prisma as any).goldTradeInventory.findMany();
  const byId = new Map(rows.map((r: any) => [r.productId, r]));
  return priced.map((p) => {
    const row = byId.get(p.id) as any;
    return {
      ...p,
      stock: row?.stock ?? 0,
      isActive: row?.isActive ?? false,
    };
  });
}
