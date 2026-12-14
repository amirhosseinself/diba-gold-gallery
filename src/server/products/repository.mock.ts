import type { Product } from "@/features/products/types";
import { isDatabaseConnectionError } from "@/lib/db-error";
import { decodeSlug, matchesSlug } from "@/lib/slug";
import { applyLivePricing, applyLivePricingOne } from "@/lib/product-pricing";

function isMockMode(): boolean {
  return process.env.USE_MOCK_DATA === "true";
}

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

    const mapped: Product[] = products.map((p) => ({
      id: p.id,
      name: p.name,
      slug: p.slug,
      description: p.description ?? undefined,
      category: p.category?.name ?? "محصول",
      purity: p.purity,
      grossWeight: Number(p.grossWeight),
      stoneWeight: p.stoneWeight ? Number(p.stoneWeight) : undefined,
      netWeight: Number(p.netWeight),
      makingChargePercent: p.makingPercent == null ? undefined : Number(p.makingPercent),
      manualPrice: Number(p.manualPrice),
      pricingMode: asPricingMode((p as { pricingMode?: unknown }).pricingMode),
      profitPercent: (p as { profitPercent?: unknown }).profitPercent == null ? undefined : Number((p as { profitPercent?: unknown }).profitPercent),
      taxPercent: (p as { taxPercent?: unknown }).taxPercent == null ? undefined : Number((p as { taxPercent?: unknown }).taxPercent),
      computedPrice: (p as { lastComputedPrice?: unknown }).lastComputedPrice == null ? undefined : Number((p as { lastComputedPrice?: unknown }).lastComputedPrice),
      currency: "TOMAN",
      imageUrl: p.images[0]?.url ?? "/placeholder-jewelry.svg",
      images: mapImages(p.images),
      isPublished: p.isPublished,
      isAvailable: p.isAvailable,
      createdAt: p.createdAt.toISOString(),
    }));
    return (await applyLivePricing(mapped)).products;
  } catch (error) {
    if (isDatabaseConnectionError(error)) {
      console.error("Database connection failed, falling back to mock products:", error);
      // Fallback to mock data in case of DB connection issues
      const { mockProducts } = await import("@/features/products/mock");
      return mockProducts;
    }
    throw error;
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  // Route params can arrive percent-encoded. Compare the decoded value so
  // Persian slugs resolve correctly instead of producing a false 404.
  const decoded = decodeSlug(slug);

  if (isMockMode()) {
    const { mockProducts } = await import("@/features/products/mock");
    return mockProducts.find((p) => matchesSlug(p.slug, decoded)) ?? null;
  }

  try {
    const { prisma } = await import("@/lib/prisma");

    const p =
      (await prisma.product.findFirst({
        where: { slug: decoded, isPublished: true },
        include: { images: true, category: true },
      })) ??
      // Tolerate legacy/encoded values stored in the database.
      (await prisma.product.findFirst({
        where: { slug: { in: [slug, decoded] }, isPublished: true },
        include: { images: true, category: true },
      }));

    if (!p) return null;

    const mapped: Product = {
      id: p.id,
      name: p.name,
      slug: p.slug,
      description: p.description ?? undefined,
      category: p.category?.name ?? "محصول",
      purity: p.purity,
      grossWeight: Number(p.grossWeight),
      stoneWeight: p.stoneWeight ? Number(p.stoneWeight) : undefined,
      netWeight: Number(p.netWeight),
      makingChargePercent: p.makingPercent == null ? undefined : Number(p.makingPercent),
      manualPrice: Number(p.manualPrice),
      pricingMode: asPricingMode((p as { pricingMode?: unknown }).pricingMode),
      profitPercent: (p as { profitPercent?: unknown }).profitPercent == null ? undefined : Number((p as { profitPercent?: unknown }).profitPercent),
      taxPercent: (p as { taxPercent?: unknown }).taxPercent == null ? undefined : Number((p as { taxPercent?: unknown }).taxPercent),
      computedPrice: (p as { lastComputedPrice?: unknown }).lastComputedPrice == null ? undefined : Number((p as { lastComputedPrice?: unknown }).lastComputedPrice),
      currency: "TOMAN",
      imageUrl: p.images[0]?.url ?? "/placeholder-jewelry.svg",
      images: mapImages(p.images),
      isPublished: p.isPublished,
      isAvailable: p.isAvailable,
      createdAt: p.createdAt.toISOString(),
    };
    return (await applyLivePricingOne(mapped)).product;
  } catch (error) {
    if (isDatabaseConnectionError(error)) {
      console.error("Database connection failed, falling back to mock:", error);
      const { mockProducts } = await import("@/features/products/mock");
      return mockProducts.find((p) => matchesSlug(p.slug, decoded)) ?? null;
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
