import { prisma } from "@/lib/prisma";

export async function getBlogPosts(categorySlug?: string) {
  return prisma.blogPost.findMany({
    where: {
      status: "published",
      ...(categorySlug ? { category: { slug: categorySlug } } : {}),
    },
    orderBy: { publishedAt: "desc" },
    include: { category: { select: { name: true, slug: true } } },
  });
}

export async function getBlogPostBySlug(slug: string) {
  return prisma.blogPost.findFirst({
    where: { slug, status: "published" },
    include: { category: true },
  });
}

export async function getBlogCategories() {
  return prisma.blogCategory.findMany({
    orderBy: { name: "asc" },
    include: { _count: { select: { posts: { where: { status: "published" } } } } },
  });
}
