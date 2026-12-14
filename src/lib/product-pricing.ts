import { getGold18kPricePerGram } from "@/lib/market-prices";
import { calcProductPrice, roundToman, DEFAULT_PROFIT_PERCENT, DEFAULT_TAX_PERCENT } from "@/lib/pricing";
import type { Product } from "@/features/products/types";

export type PricedProduct = Product & {
  priceBreakdown?: {
    goldValue: number;
    makingCharge: number;
    profit: number;
    tax: number;
    goldPerGram: number;
  };
};

function canLivePrice(p: Product) {
  const mode = p.pricingMode ?? "live";
  return mode === "live" && Number(p.netWeight) > 0;
}

export function computeLiveProductPrice(product: Product, goldPerGram: number): PricedProduct {
  const makingPercent = product.makingChargePercent ?? 0;
  const profitPercent = product.profitPercent ?? DEFAULT_PROFIT_PERCENT;
  const taxPercent = product.taxPercent ?? DEFAULT_TAX_PERCENT;

  if (!canLivePrice(product)) return product;

  const b = calcProductPrice({
    goldPerGram,
    weightGram: Number(product.netWeight),
    makingPercent,
    profitPercent,
    taxPercent,
  });
  const total = roundToman(b.total);
  return {
    ...product,
    manualPrice: total,
    computedPrice: total,
    makingChargePercent: makingPercent,
    makingCharge: roundToman(b.makingCharge),
    noMakingCharge: makingPercent === 0,
    profitPercent,
    taxPercent,
    priceBreakdown: {
      goldValue: roundToman(b.goldValue),
      makingCharge: roundToman(b.makingCharge),
      profit: roundToman(b.profit),
      tax: roundToman(b.tax),
      goldPerGram,
    },
  };
}

export async function applyLivePricing(products: Product[]): Promise<{ products: PricedProduct[]; goldPerGram: number | null }> {
  const goldPerGram = await getGold18kPricePerGram();
  if (!goldPerGram) return { products, goldPerGram: null };
  return {
    goldPerGram,
    products: products.map((p) => computeLiveProductPrice(p, goldPerGram)),
  };
}

export async function applyLivePricingOne(product: Product | null): Promise<{ product: PricedProduct | null; goldPerGram: number | null }> {
  if (!product) return { product: null, goldPerGram: null };
  const { products, goldPerGram } = await applyLivePricing([product]);
  return { product: products[0] ?? null, goldPerGram };
}
