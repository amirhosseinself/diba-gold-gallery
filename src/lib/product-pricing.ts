import { getGold18kPricePerGram } from "@/lib/market-prices";
import { calcProductPrice, roundToman } from "@/lib/pricing";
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

export async function applyLivePricing(products: Product[]): Promise<{ products: PricedProduct[]; goldPerGram: number | null }> {
  const goldPerGram = await getGold18kPricePerGram();
  if (!goldPerGram) return { products, goldPerGram: null };

  return {
    goldPerGram,
    products: products.map((p) => {
      const makingPercent = p.makingChargePercent ?? 0;
      // Only recalculate when we have weight and a making percent configured (DB products)
      if (!p.netWeight || makingPercent <= 0) return p;
      const b = calcProductPrice({ goldPerGram, weightGram: p.netWeight, makingPercent });
      const total = roundToman(b.total);
      return {
        ...p,
        manualPrice: total,
        makingChargePercent: makingPercent,
        makingCharge: roundToman(b.makingCharge),
        priceBreakdown: {
          goldValue: roundToman(b.goldValue),
          makingCharge: roundToman(b.makingCharge),
          profit: roundToman(b.profit),
          tax: roundToman(b.tax),
          goldPerGram,
        },
      };
    }),
  };
}

export async function applyLivePricingOne(product: Product | null): Promise<{ product: PricedProduct | null; goldPerGram: number | null }> {
  if (!product) return { product: null, goldPerGram: null };
  const { products, goldPerGram } = await applyLivePricing([product]);
  return { product: products[0] ?? null, goldPerGram };
}
