import { prisma } from "@/lib/prisma";
import { isDatabaseConnectionError } from "@/lib/db-error";
import { decodeSlug } from "@/lib/slug";

function isMockMode(): boolean {
  return process.env.USE_MOCK_DATA === "true";
}

export async function getCollections() {
  if (isMockMode()) return [];

  try {
    return await prisma.collection.findMany({ where: { isActive: true }, orderBy: { createdAt: "desc" } });
  } catch (error) {
    if (isDatabaseConnectionError(error)) {
      console.error("Database connection failed, falling back to seasonal collections only:", error);
      return [];
    }
    throw error;
  }
}

export async function getCollectionBySlug(slug: string) {
  if (isMockMode()) return null;

  const decoded = decodeSlug(slug);
  try {
    return await prisma.collection.findUnique({
      where: { slug: decoded, isActive: true },
      include: {
        products: {
          orderBy: { sortOrder: "asc" },
          include: { product: { include: { images: true, category: true } } },
        },
      },
    });
  } catch (error) {
    if (isDatabaseConnectionError(error)) {
      console.error("Database connection failed, falling back to seasonal collection:", error);
      return null;
    }
    throw error;
  }
}
