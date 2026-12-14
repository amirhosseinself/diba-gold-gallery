export type ProductImage = {
  id: string;
  url: string;
  alt?: string;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  description?: string;
  category: string;
  subcategory?: string;
  purity: string;
  grossWeight: number;
  stoneWeight?: number;
  netWeight: number;
  /** Handcraft/making charge rate, shown next to the gold price. */
  makingChargePercent?: number;
  /** Fixed handcraft/making charge amount in Toman. */
  makingCharge?: number;
  /** Explicit flag for the "بدون اجرت" collection. */
  noMakingCharge?: boolean;
  manualPrice: number;
  pricingMode?: "live" | "manual";
  profitPercent?: number;
  taxPercent?: number;
  computedPrice?: number;
  currency: "TOMAN";
  imageUrl: string;
  images?: ProductImage[];
  isPublished: boolean;
  isAvailable: boolean;
  createdAt: string;
};
