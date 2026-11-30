export type Product = {
  id: string;
  name: string;
  slug: string;
  category: string;
  subcategory?: string;
  purity: string;
  grossWeight: number;
  stoneWeight?: number;
  netWeight: number;
  manualPrice: number;
  currency: "TOMAN";
  imageUrl: string;
  isPublished: boolean;
  isAvailable: boolean;
  createdAt: string;
};