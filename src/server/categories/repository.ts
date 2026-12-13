import { prisma } from "@/lib/prisma";
import { isDatabaseConnectionError } from "@/lib/db-error";
import { productCategories } from "@/lib/categories";
import { decodeSlug } from "@/lib/slug";

type CategoryRow = {
  id: string;
  name: string;
  slug: string;
  parentId: string | null;
  sortOrder: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
};

function isMockMode(): boolean {
  return process.env.USE_MOCK_DATA === "true";
}

/** Mirror the catalog taxonomy so category pages keep working without a DB. */
function mockCategories(): CategoryRow[] {
  return productCategories.map((category, index) => ({
    id: category.slug,
    name: category.name,
    slug: category.slug,
    parentId: category.parent === "main" ? null : category.parent,
    sortOrder: index,
    isActive: true,
    createdAt: new Date(0),
    updatedAt: new Date(0),
  }));
}

export async function getCategories(): Promise<CategoryRow[]> {
  if (isMockMode()) {
    return mockCategories();
  }

  try {
    return await prisma.category.findMany({ where: { isActive: true }, orderBy: { sortOrder: "asc" } });
  } catch (error) {
    if (isDatabaseConnectionError(error)) {
      console.error("Database connection failed, falling back to mock categories:", error);
      return mockCategories();
    }
    throw error;
  }
}

export async function getCategoryBySlug(slug: string): Promise<CategoryRow | null> {
  const decoded = decodeSlug(slug);

  if (isMockMode()) {
    return mockCategories().find((category) => category.slug === decoded) ?? null;
  }

  try {
    return await prisma.category.findFirst({ where: { slug: decoded, isActive: true } });
  } catch (error) {
    if (isDatabaseConnectionError(error)) {
      console.error("Database connection failed, falling back to mock category:", error);
      return mockCategories().find((category) => category.slug === decoded) ?? null;
    }
    throw error;
  }
}
