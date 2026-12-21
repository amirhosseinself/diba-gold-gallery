import type { GoldMarketSnapshot } from "@/lib/market-prices";

// Temporarily disabled: removed from storefront, quotes and checkout while kept in the catalog for a future re-enable.
export const GOLD_TRADE_BULLION_ENABLED = false;
export const PARSIAN_COIN_FEE_TOMAN = 200_000;

export type GoldTradeProduct = {
  id: string;
  kind: "coin" | "bullion";
  label: string;
  weightGram: number;
  unitPrice?: number; // toman, computed from live market when available
  priceSource: "market-coin" | "weight-gold18k" | "coin-weight-plus-fee";
  group: "market" | "parsian" | "bullion";
};

const faWeight = new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 1 });

export const MARKET_COINS = [
  { id: "coin-full-bahar", kind: "coin", label: "سکه تمام بهار آزادی", weightGram: 8.133, marketKey: "coinBahar" },
  { id: "coin-full-emami", kind: "coin", label: "سکه تمام امامی", weightGram: 8.133, marketKey: "coinEmami" },
  { id: "coin-half", kind: "coin", label: "نیم سکه", weightGram: 4.066, marketKey: "coinHalf" },
  { id: "coin-quarter", kind: "coin", label: "ربع سکه", weightGram: 2.033, marketKey: "coinQuarter" },
  { id: "coin-gram", kind: "coin", label: "سکه گرمی", weightGram: 1, marketKey: "coinGram" },
] as const satisfies ReadonlyArray<{
  id: string;
  kind: "coin";
  label: string;
  weightGram: number;
  marketKey: keyof GoldMarketSnapshot;
}>;

export const PARSIAN_COINS = [
  { id: "coin-parsian-0-1g", weightGram: 0.1 },
  { id: "coin-parsian-0-2g", weightGram: 0.2 },
  { id: "coin-parsian-0-5g", weightGram: 0.5 },
  { id: "coin-parsian-1g", weightGram: 1 },
  { id: "coin-parsian-2g", weightGram: 2 },
  { id: "coin-parsian-5g", weightGram: 5 },
  { id: "coin-parsian-10g", weightGram: 10 },
] as const;

export const BULLION_WEIGHTS = [1, 2, 5, 10, 20, 50, 100] as const;

export function parsianCoinLabel(weightGram: number): string {
  return `سکه پارسیان ${faWeight.format(weightGram)} گرمی`;
}

function bullionLabel(weightGram: number): string {
  return `شمش طلا ${faWeight.format(weightGram)} گرمی`;
}

type BaseProduct = {
  id: string;
  kind: GoldTradeProduct["kind"];
  label: string;
  weightGram: number;
};

export const GOLD_TRADE_BASE_PRODUCTS: BaseProduct[] = [
  ...MARKET_COINS.map(({ id, kind, label, weightGram }) => ({ id, kind, label, weightGram })),
  ...PARSIAN_COINS.map(({ id, weightGram }) => ({
    id,
    kind: "coin" as const,
    label: parsianCoinLabel(weightGram),
    weightGram,
  })),
  ...BULLION_WEIGHTS.map((weightGram) => ({
    id: `bullion-${weightGram}g`,
    kind: "bullion" as const,
    label: bullionLabel(weightGram),
    weightGram,
  })),
];

export function getGoldTradeProducts(market: GoldMarketSnapshot): GoldTradeProduct[] {
  const gold18k = market.gold18k?.price;

  const marketProducts: GoldTradeProduct[] = MARKET_COINS.map((c) => {
    const marketPrice = market[c.marketKey];
    const unitPrice = marketPrice && typeof marketPrice === "object" && "price" in marketPrice ? marketPrice.price : undefined;
    return {
      id: c.id,
      kind: c.kind,
      label: c.label,
      weightGram: c.weightGram,
      unitPrice,
      priceSource: "market-coin",
      group: "market",
    };
  });

  const parsianProducts: GoldTradeProduct[] = PARSIAN_COINS.map((c) => ({
    id: c.id,
    kind: "coin",
    label: parsianCoinLabel(c.weightGram),
    weightGram: c.weightGram,
    unitPrice: gold18k ? Math.round(gold18k * c.weightGram + PARSIAN_COIN_FEE_TOMAN) : undefined,
    priceSource: "coin-weight-plus-fee",
    group: "parsian",
  }));

  const bullionProducts: GoldTradeProduct[] = GOLD_TRADE_BULLION_ENABLED
    ? BULLION_WEIGHTS.map((w) => ({
        id: `bullion-${w}g`,
        kind: "bullion",
        label: bullionLabel(w),
        weightGram: w,
        unitPrice: gold18k ? Math.round(gold18k * w) : undefined,
        priceSource: "weight-gold18k",
        group: "bullion",
      }))
    : [];

  return [...marketProducts, ...parsianProducts, ...bullionProducts];
}

export function findGoldTradeProduct(products: GoldTradeProduct[], id: string): GoldTradeProduct | undefined {
  return products.find((p) => p.id === id);
}
