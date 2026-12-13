import { prisma } from "@/lib/prisma";

export async function getBlogPosts() {
  return prisma.blogPost.findMany({ where: { status: "published" }, orderBy: { publishedAt: "desc" } });
}

export async function getBlogPostBySlug(slug: string) {
  return prisma.blogPost.findFirst({
    where: { slug, status: "published" },
    include: { category: true },
  });
}