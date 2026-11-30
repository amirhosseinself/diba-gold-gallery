import { prisma } from "@/lib/prisma";

export async function getContentPage(slug: string) {
  return prisma.contentPage.findUnique({ where: { slug } });
}