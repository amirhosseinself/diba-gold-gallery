import { prisma } from "@/lib/prisma";
import { decodeSlug } from "@/lib/slug";

export async function getCollections() {
  return prisma.collection.findMany({
    where: { isActive: true },
    orderBy: { createdAt: "desc" },
  });
}

export async function getCollectionBySlug(slug: string) {
  const decoded = decodeSlug(slug);
  return prisma.collection.findUnique({
    where: { slug: decoded, isActive: true },
    include: {
      products: {
        orderBy: { sortOrder: "asc" },
        include: { product: { include: { images: true, category: true } } },
      },
    },
  });
}
