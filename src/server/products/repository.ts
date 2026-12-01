import { prisma } from "@/lib/prisma";
import type { Product } from "@/features/products/types";

export async function getCatalogProducts(): Promise<Product[]> {
  const products = await prisma.product.findMany({
    where: { isPublished: true },
    include: { images: true, category: true },
    orderBy: { createdAt: "desc" },
  });

  return products.map((p) => ({
    id: p.id,
    name: p.name,
    slug: p.slug,
    category: p.category?.name ?? "محصول",
    purity: p.purity,
    grossWeight: Number(p.grossWeight),
    stoneWeight: p.stoneWeight ? Number(p.stoneWeight) : undefined,
    netWeight: Number(p.netWeight),
    manualPrice: Number(p.manualPrice),
    currency: "TOMAN",
    imageUrl: p.images[0]?.url ?? "/placeholder-jewelry.svg",
    isPublished: p.isPublished,
    isAvailable: p.isAvailable,
    createdAt: p.createdAt.toISOString(),
  }));
}

export async function getProductBySlug(slug: string) {
  return prisma.product.findUnique({
    where: { slug },
    include: { images: true, category: true },
  });
}

export async function getCategories() {
  return prisma.category.findMany({ orderBy: { sortOrder: "asc" } });
}