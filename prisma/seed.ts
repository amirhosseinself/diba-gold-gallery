import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL ?? "" });
const prisma = new PrismaClient({ adapter });

const categories = ["انگشتر", "گردنبند", "گوشواره", "دستبند"];

const products = [
  { name: "انگشتر طلا یورمن", slug: "ring-yurman", category: "انگشتر", grossWeight: 4.5, stoneWeight: 0.42, netWeight: 4.08, manualPrice: 45200000, createdAt: "2026-11-27" },
  { name: "گردنبند طلا ظریف", slug: "necklace-delicate", category: "گردنبند", grossWeight: 3.2, netWeight: 3.2, manualPrice: 32100000, createdAt: "2026-11-14" },
  { name: "گوشواره میخی کلاسیک", slug: "earring-stud", category: "گوشواره", grossWeight: 1.8, netWeight: 1.8, manualPrice: 18900000, createdAt: "2026-11-01", isAvailable: false },
  { name: "دستبند طلا مدرن", slug: "bracelet-modern", category: "دستبند", grossWeight: 5.1, netWeight: 5.1, manualPrice: 51200000, createdAt: "2026-10-25" },
];

async function main() {
  for (const name of categories) {
    await prisma.category.upsert({
      where: { slug: name },
      update: {},
      create: { name, slug: name, sortOrder: categories.indexOf(name) },
    });
  }

  for (const p of products) {
    const category = await prisma.category.findUnique({ where: { slug: p.category } });
    await prisma.product.upsert({
      where: { slug: p.slug },
      update: {},
      create: {
        name: p.name,
        slug: p.slug,
        categoryId: category!.id,
        purity: "18K",
        grossWeight: p.grossWeight,
        stoneWeight: p.stoneWeight ?? null,
        netWeight: p.netWeight,
        manualPrice: p.manualPrice,
        isPublished: true,
        isAvailable: p.isAvailable ?? true,
        createdAt: new Date(p.createdAt),
      },
    });
  }
  // Collections
  const collection = await prisma.collection.upsert({
    where: { slug: "modern-gold" },
    update: {},
    create: { name: "طلاهای مدرن", slug: "modern-gold", description: "مجموعه طلاهای مدرن", isActive: true },
  });
  const product = await prisma.product.findUnique({ where: { slug: "ring-yurman" } });
  if (product) {
    await prisma.collectionProduct.upsert({
      where: { collectionId_productId: { collectionId: collection.id, productId: product.id } },
      update: {},
      create: { collectionId: collection.id, productId: product.id, sortOrder: 0 },
    });
  }

  // Blog
  const blogCat = await prisma.blogCategory.upsert({
    where: { slug: "news" },
    update: {},
    create: { name: "اخبار", slug: "news" },
  });
  await prisma.blogPost.upsert({
    where: { slug: "welcome" },
    update: {},
    create: {
      categoryId: blogCat.id,
      title: "به دیبا خوش آمدید",
      slug: "welcome",
      excerpt: "معرفی گالری طلای دیبا",
      content: "محتوای نمونه برای بلاگ.",
      status: "published",
      publishedAt: new Date(),
    },
  });

  // Content pages
  await prisma.contentPage.upsert({
    where: { slug: "about" },
    update: {},
    create: { slug: "about", title: "درباره ما", content: "محتوای درباره ما (قابل ویرایش)." },
  });

  console.log("Seed completed");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });