import type { GoldTradeInventory } from "@prisma/client";
import type { GoldMarketSnapshot } from "@/lib/market-prices";
import {
  GOLD_TRADE_BASE_PRODUCTS as CATALOG_BASE_PRODUCTS,
  GOLD_TRADE_BULLION_ENABLED,
  getGoldTradeProducts,
  type GoldTradeProduct,
} from "@/lib/gold-trade";
import { prisma } from "@/lib/prisma";

export type GoldTradeProductWithStock = GoldTradeProduct & {
  stock: number;
  isActive: boolean;
};

export const GOLD_TRADE_BASE_PRODUCTS = CATALOG_BASE_PRODUCTS;

export const GOLD_TRADE_ACTIVE_PRODUCT_IDS = new Set<string>(
  GOLD_TRADE_BASE_PRODUCTS.filter((p) => GOLD_TRADE_BULLION_ENABLED || p.kind === "coin").map((p) => p.id)
);

type InventoryDelegate = {
  findMany(args: { select: { productId: true } }): Promise<Array<Pick<GoldTradeInventory, "productId">>>;
  findMany(): Promise<GoldTradeInventory[]>;
  createMany(args: {
    data: Array<{
      productId: string;
      kind: string;
      label: string;
      weightGram: number;
      stock: number;
      isActive: boolean;
    }>;
    skipDuplicates?: boolean;
  }): Promise<{ count: number }>;
};

type InventoryClient = { goldTradeInventory?: InventoryDelegate };

function getInventoryDelegate(): InventoryDelegate {
  const delegate = (prisma as unknown as InventoryClient).goldTradeInventory;
  if (!delegate?.findMany || !delegate.createMany) {
    throw new Error(
      "Prisma client is outdated (goldTradeInventory model missing). Restart dev server after `npx prisma generate`."
    );
  }
  return delegate;
}

export async function ensureGoldTradeInventory() {
  const inventory = getInventoryDelegate();
  const existing = await inventory.findMany({ select: { productId: true } });
  const have = new Set(existing.map((x) => x.productId));
  const missing = GOLD_TRADE_BASE_PRODUCTS.filter(
    (p) => GOLD_TRADE_ACTIVE_PRODUCT_IDS.has(p.id) && !have.has(p.id)
  );
  if (missing.length > 0) {
    await inventory.createMany({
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
  const rows = await getInventoryDelegate().findMany();
  const byId = new Map(rows.map((r) => [r.productId, r]));
  return priced.map((p) => {
    const row = byId.get(p.id);
    return {
      ...p,
      stock: row?.stock ?? 0,
      isActive: row?.isActive ?? false,
    };
  });
}
