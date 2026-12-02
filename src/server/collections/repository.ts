import { prisma } from "@/lib/prisma";

export async function getCollections() {
  return prisma.collection.findMany({ where: { isActive: true }, orderBy: { createdAt: "desc" } });
}

export async function getCollectionBySlug(slug: string) {
  return prisma.collection.findUnique({
    where: { slug },
    include: { products: { include: { product: { include: { images: true, category: true } } } } },
  });
}