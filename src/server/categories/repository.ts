import { prisma } from "@/lib/prisma";
import { decodeSlug } from "@/lib/slug";

export type CategoryRow = {
  id: string;
  name: string;
  slug: string;
  parentId: string | null;
  sortOrder: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export async function getCategories(): Promise<CategoryRow[]> {
  return prisma.category.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
  });
}

export async function getCategoryBySlug(slug: string): Promise<CategoryRow | null> {
  const decoded = decodeSlug(slug);
  return prisma.category.findFirst({
    where: { slug: decoded, isActive: true },
  });
}
