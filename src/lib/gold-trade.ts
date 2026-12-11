import type { GoldMarketSnapshot } from "@/lib/market-prices";

export type GoldTradeProduct = {
  id: string;
  kind: "coin" | "bullion";
  label: string;
  weightGram: number;
  unitPrice?: number; // toman, computed from live market when available
  priceSource: "market-coin" | "weight-gold18k";
};

const COINS: Array<Omit<GoldTradeProduct, "unitPrice"> & { marketKey: keyof GoldMarketSnapshot }> = [
  { id: "coin-full-bahar", kind: "coin", label: "سکه تمام بهار آزادی", weightGram: 8.133, marketKey: "coinBahar", priceSource: "market-coin" },
  { id: "coin-full-emami", kind: "coin", label: "سکه تمام امامی", weightGram: 8.133, marketKey: "coinEmami", priceSource: "market-coin" },
  { id: "coin-half", kind: "coin", label: "نیم سکه", weightGram: 4.066, marketKey: "coinHalf", priceSource: "market-coin" },
  { id: "coin-quarter", kind: "coin", label: "ربع سکه", weightGram: 2.033, marketKey: "coinQuarter", priceSource: "market-coin" },
  { id: "coin-gram", kind: "coin", label: "سکه گرمی", weightGram: 1, marketKey: "coinGram", priceSource: "market-coin" },
];

const BULLION_WEIGHTS = [1, 2, 5, 10, 20, 50, 100] as const;

export function getGoldTradeProducts(market: GoldMarketSnapshot): GoldTradeProduct[] {
  const gold18k = market.gold18k?.price;
  const coins: GoldTradeProduct[] = COINS.map((c) => {
    const v = market[c.marketKey];
    const unitPrice = v && typeof v === "object" && "price" in v ? v.price : undefined;
    return {
      id: c.id,
      kind: c.kind,
      label: c.label,
      weightGram: c.weightGram,
      unitPrice,
      priceSource: c.priceSource,
    };
  });

  const bars: GoldTradeProduct[] = BULLION_WEIGHTS.map((w) => ({
    id: `bullion-${w}g`,
    kind: "bullion",
    label: `شمش طلا ${w} گرمی`,
    weightGram: w,
    unitPrice: gold18k ? Math.round(gold18k * w) : undefined,
    priceSource: "weight-gold18k",
  }));

  return [...coins, ...bars];
}

export function findGoldTradeProduct(products: GoldTradeProduct[], id: string): GoldTradeProduct | undefined {
  return products.find((p) => p.id === id);
}
