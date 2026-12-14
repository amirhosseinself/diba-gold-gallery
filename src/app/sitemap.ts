import type { MetadataRoute } from "next";
import { getCatalogProducts } from "@/server/products/repository";
import { getCategories } from "@/server/categories/repository";
import { getCollections } from "@/server/collections/repository";
import { getBlogPosts } from "@/server/blog/repository";

async function getPublishedContentPages() {
  // ContentPage model may be unavailable in mock mode or older prisma clients.
  try {
    const { prisma } = await import("@/lib/prisma");
    const rows = await (prisma as unknown as { contentPage: { findMany: (args: unknown) => Promise<unknown[]> } }).contentPage.findMany({
      where: { published: true },
      select: { slug: true, updatedAt: true },
    });
    return rows as { slug: string; updatedAt: Date }[];
  } catch {
    return [];
  }
}

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://diba-gold-gallery.example";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, categories, collections, posts, contentPages] = await Promise.all([
    getCatalogProducts(),
    getCategories(),
    getCollections(),
    getBlogPosts(),
    getPublishedContentPages(),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/products",
    "/categories",
    "/collections",
    "/gold-trade",
    "/about",
    "/contact",
    "/faq",
    "/stores",
    "/blog",
    "/shipping",
    "/returns",
    "/terms",
    "/privacy",
    "/size-guide",
    "/cooperation",
    "/track-order",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" || path === "/products" ? "daily" : "monthly",
    priority: path === "" ? 1 : path === "/products" ? 0.9 : 0.6,
  }));

  return [
    ...staticRoutes,
    ...products
      .filter((product) => product.isPublished)
      .map((product) => ({
        url: `${baseUrl}/products/${product.slug}`,
        lastModified: new Date(product.createdAt),
        changeFrequency: "weekly" as const,
        priority: 0.8,
      })),
    ...categories.map((category) => ({
      url: `${baseUrl}/categories/${category.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    ...collections.map((collection) => ({
      url: `${baseUrl}/collections/${collection.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    ...posts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: post.publishedAt ?? undefined,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    ...contentPages.map((page) => ({
      url: `${baseUrl}/p/${page.slug}`,
      lastModified: page.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.4,
    })),
  ];
}
