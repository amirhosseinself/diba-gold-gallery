import type { Product } from "@/features/products/types";
import { prisma } from "@/lib/prisma";
import { decodeSlug } from "@/lib/slug";
import { applyLivePricing, applyLivePricingOne } from "@/lib/product-pricing";

function mapImages(images: Array<{ id: string; url: string; alt: string | null }>) {
  return images.map((image) => ({
    id: image.id,
    url: image.url,
    alt: image.alt ?? undefined,
  }));
}

function asPricingMode(value: unknown): "live" | "manual" {
  return value === "manual" ? "manual" : "live";
}

function mapProduct(p: {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  purity: string;
  grossWeight: unknown;
  stoneWeight: unknown;
  netWeight: unknown;
  makingPercent: unknown;
  manualPrice: unknown;
  isPublished: boolean;
  isAvailable: boolean;
  createdAt: Date;
  images: Array<{ id: string; url: string; alt: string | null }>;
  category: { name: string } | null;
  pricingMode?: unknown;
  profitPercent?: unknown;
  taxPercent?: unknown;
  lastComputedPrice?: unknown;
}): Product {
  return {
    id: p.id,
    name: p.name,
    slug: p.slug,
    description: p.description ?? undefined,
    category: p.category?.name ?? "محصول",
    purity: p.purity,
    grossWeight: Number(p.grossWeight),
    stoneWeight: p.stoneWeight == null ? undefined : Number(p.stoneWeight),
    netWeight: Number(p.netWeight),
    makingChargePercent: p.makingPercent == null ? undefined : Number(p.makingPercent),
    manualPrice: Number(p.manualPrice),
    pricingMode: asPricingMode(p.pricingMode),
    profitPercent: p.profitPercent == null ? undefined : Number(p.profitPercent),
    taxPercent: p.taxPercent == null ? undefined : Number(p.taxPercent),
    computedPrice: p.lastComputedPrice == null ? undefined : Number(p.lastComputedPrice),
    currency: "TOMAN",
    imageUrl: p.images[0]?.url ?? "/placeholder-jewelry.svg",
    images: mapImages(p.images),
    isPublished: p.isPublished,
    isAvailable: p.isAvailable,
    createdAt: p.createdAt.toISOString(),
  };
}

const productInclude = { images: { orderBy: { sortOrder: "asc" as const } }, category: true } as const;

export async function getCatalogProducts(): Promise<Product[]> {
  const products = await prisma.product.findMany({
    where: { isPublished: true },
    include: productInclude,
    orderBy: { createdAt: "desc" },
  });

  const mapped = products.map(mapProduct);
  return (await applyLivePricing(mapped)).products;
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const decoded = decodeSlug(slug);

  const p =
    (await prisma.product.findFirst({
      where: { slug: decoded, isPublished: true },
      include: productInclude,
    })) ??
    (await prisma.product.findFirst({
      where: { slug: { in: [slug, decoded] }, isPublished: true },
      include: productInclude,
    }));

  if (!p) return null;
  return (await applyLivePricingOne(mapProduct(p))).product;
}

export async function getProductCategories() {
  return prisma.category.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
  });
}
