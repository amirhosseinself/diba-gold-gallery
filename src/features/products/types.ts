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
  manualPrice: number;
  currency: "TOMAN";
  imageUrl: string;
  images?: ProductImage[];
  isPublished: boolean;
  isAvailable: boolean;
  createdAt: string;
};