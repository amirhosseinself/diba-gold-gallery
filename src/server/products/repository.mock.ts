import type { Product } from "@/features/products/types";
import { isDatabaseConnectionError } from "@/lib/db-error";

function isMockMode(): boolean {
  return process.env.USE_MOCK_DATA === "true";
}

export async function getCatalogProducts(): Promise<Product[]> {
  if (isMockMode()) {
    const { mockProducts } = await import("@/features/products/mock");
    return mockProducts;
  }

  try {
    const { prisma } = await import("@/lib/prisma");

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
  } catch (error) {
    if (isDatabaseConnectionError(error)) {
      console.error("Database connection failed, falling back to empty products:", error);
      // Fallback to mock data in case of DB connection issues
      const { mockProducts } = await import("@/features/products/mock");
      return mockProducts;
    }
    throw error;
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (isMockMode()) {
    const { mockProducts } = await import("@/features/products/mock");
    return mockProducts.find((p) => p.slug === slug) || null;
  }

  try {
    const { prisma } = await import("@/lib/prisma");

    const p = await prisma.product.findUnique({
      where: { slug },
      include: { images: true, category: true },
    });

    if (!p) return null;

    return {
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
    };
  } catch (error) {
    if (isDatabaseConnectionError(error)) {
      console.error("Database connection failed, falling back to mock:", error);
      const { mockProducts } = await import("@/features/products/mock");
      return mockProducts.find((p) => p.slug === slug) || null;
    }
    throw error;
  }
}

export async function getCategories() {
  if (isMockMode()) {
    const { categories } = await import("@/features/products/mock");
    return categories.map((name) => ({ name, id: name, parentId: null, slug: name, sortOrder: 0, isActive: true, createdAt: new Date(), updatedAt: new Date() }));
  }

  try {
    const { prisma } = await import("@/lib/prisma");
    return prisma.category.findMany({ orderBy: { sortOrder: "asc" } });
  } catch (error) {
    if (isDatabaseConnectionError(error)) {
      console.error("Database connection failed, falling back to mock categories:", error);
      const { categories } = await import("@/features/products/mock");
      return categories.map((name) => ({ name, id: name, parentId: null, slug: name, sortOrder: 0, isActive: true, createdAt: new Date(), updatedAt: new Date() }));
    }
    throw error;
  }
}