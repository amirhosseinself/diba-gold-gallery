import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL ?? "" });
const prisma = new PrismaClient({ adapter });

type SeedCategory = { name: string; slug: string; parent?: string };

const categories: SeedCategory[] = [
  { name: "سرویس", slug: "set" },
  { name: "نیم‌ست", slug: "half-set", parent: "set" },
  { name: "ست کامل", slug: "full-set", parent: "set" },
  { name: "گردنبند", slug: "necklace" },
  { name: "آویز", slug: "pendant" },
  { name: "گوشواره", slug: "earring", parent: "pendant" },
  { name: "چارم", slug: "charm", parent: "pendant" },
  { name: "دستبند", slug: "bracelet" },
  { name: "بنگل", slug: "bangle", parent: "bracelet" },
  { name: "دستبند بندی", slug: "chain-bracelet", parent: "bracelet" },
  { name: "انگشتر", slug: "ring" },
  { name: "پیرسینگ", slug: "piercing" },
  { name: "مردونه", slug: "mens" },
  { name: "سکه", slug: "coin" },
  { name: "تمام", slug: "coin-full", parent: "coin" },
  { name: "نیم", slug: "coin-half", parent: "coin" },
  { name: "ربع", slug: "coin-quarter", parent: "coin" },
  { name: "گرمی", slug: "coin-gram", parent: "coin" },
];

const legacyCategorySlugs = ["انگشتر", "گردنبند", "گوشواره", "دستبند"];
const legacyCollectionSlugs = ["modern-gold", "bridal", "heritage"];
const legacyToSlug: Record<string, string> = {
  انگشتر: "ring",
  گردنبند: "necklace",
  گوشواره: "earring",
  دستبند: "bracelet",
};

type SeedProduct = {
  name: string;
  slug: string;
  category: string;
  description: string;
  grossWeight: number;
  stoneWeight?: number;
  netWeight: number;
  manualPrice: number;
  createdAt: string;
  isAvailable?: boolean;
  image: string;
};

const products: SeedProduct[] = [
  {
    name: "انگشتر طلا یورمن",
    slug: "ring-yurman",
    category: "انگشتر",
    description:
      "انگشتر ۱۸ عیار با رینگ ساده و نگین ظریف؛ ترکیبی متعادل از سادگی و درخشش برای استفاده روزمره و مجالس.",
    grossWeight: 4.5,
    stoneWeight: 0.42,
    netWeight: 4.08,
    manualPrice: 45200000,
    createdAt: "2026-11-27",
    image: "/images/products/ring-yurman.jpg",
  },
  {
    name: "گردنبند طلا ظریف",
    slug: "necklace-delicate",
    category: "گردنبند",
    description:
      "گردنبند سبک و ظریف ۱۸ عیار با زنجیر نامحسوس؛ مناسب لایه‌بندی با گردنبندهای کوتاه‌تر.",
    grossWeight: 3.2,
    netWeight: 3.2,
    manualPrice: 32100000,
    createdAt: "2026-11-14",
    image: "/images/products/necklace-delicate.jpg",
  },
  {
    name: "گوشواره میخی کلاسیک",
    slug: "earring-stud",
    category: "گوشواره",
    description:
      "گوشواره میخی ۱۸ عیار با طراحی کلاسیک و سطح پرداخت‌شده؛ انتخابی همیشگی برای استفاده روزانه.",
    grossWeight: 1.8,
    netWeight: 1.8,
    manualPrice: 18900000,
    createdAt: "2026-11-01",
    isAvailable: false,
    image: "/images/products/earring-stud.jpg",
  },
  {
    name: "دستبند طلا مدرن",
    slug: "bracelet-modern",
    category: "دستبند",
    description:
      "دستبند ۱۸ عیار با فرم مدرن و بست مطمئن؛ طراحی مینیمال برای استایل‌های امروزی.",
    grossWeight: 5.1,
    netWeight: 5.1,
    manualPrice: 51200000,
    createdAt: "2026-10-25",
    image: "/images/products/bracelet-modern.jpg",
  },
  {
    name: "انگشتر طلا مینیمال",
    slug: "ring-minimal",
    category: "انگشتر",
    description:
      "انگشتر ۱۸ عیار با خطوط ساده و فرم ارگونومیک؛ سبک و راحت برای استفاده مداوم.",
    grossWeight: 3.8,
    stoneWeight: 0.1,
    netWeight: 3.7,
    manualPrice: 42500000,
    createdAt: "2026-11-29",
    image: "/images/products/ring-minimal.jpg",
  },
  {
    name: "انگشتر طلا رزگلد",
    slug: "ring-rose",
    category: "انگشتر",
    description:
      "انگشتر ۱۸ عیار با نگین رنگی و پرداخت رزگلد؛ گرمای رنگ طلا در کنار طراحی امروزی.",
    grossWeight: 4.2,
    stoneWeight: 0.15,
    netWeight: 4.05,
    manualPrice: 46800000,
    createdAt: "2026-11-24",
    image: "/images/products/ring-rose.jpg",
  },
  {
    name: "گردنبند طلا آویز ماه",
    slug: "necklace-moon",
    category: "گردنبند",
    description:
      "گردنبند ۱۸ عیار با آویز هلال‌شکل و زنجیر ظریف؛ هدیه‌ای ماندگار با طراحی الهام‌گرفته از آسمان شب.",
    grossWeight: 2.9,
    stoneWeight: 0.05,
    netWeight: 2.85,
    manualPrice: 33200000,
    createdAt: "2026-11-21",
    image: "/images/products/necklace-moon.jpg",
  },
  {
    name: "گردنبند طلا زنجیر ونیز",
    slug: "necklace-venetian",
    category: "گردنبند",
    description:
      "گردنبند ۱۸ عیار با زنجیر ونیزی و درخشش یکدست؛ گزینه‌ای ساده و شیک برای هر روز.",
    grossWeight: 3.6,
    netWeight: 3.6,
    manualPrice: 39800000,
    createdAt: "2026-11-18",
    image: "/images/products/necklace-venetian.jpg",
  },
  {
    name: "گوشواره طلا حلقه‌ای",
    slug: "earring-hoop",
    category: "گوشواره",
    description:
      "گوشواره حلقه‌ای ۱۸ عیار با قطر متعادل و بست ایمن؛ سبک و چشم‌نواز برای استفاده روزمره.",
    grossWeight: 2.4,
    netWeight: 2.4,
    manualPrice: 26900000,
    createdAt: "2026-11-16",
    image: "/images/products/earring-hoop.jpg",
  },
  {
    name: "گوشواره طلا آویز مروارید",
    slug: "earring-pearl",
    category: "گوشواره",
    description:
      "گوشواره ۱۸ عیار با آویز مروارید؛ درخشش طلا و آرامش مروارید در یک طراحی ظریف.",
    grossWeight: 2.1,
    stoneWeight: 0.3,
    netWeight: 1.8,
    manualPrice: 24700000,
    createdAt: "2026-11-11",
    image: "/images/products/earring-pearl.jpg",
  },
  {
    name: "دستبند طلا زنجیری",
    slug: "bracelet-chain",
    category: "دستبند",
    description:
      "دستبند ۱۸ عیار با زنجیر ظریف و قفل مطمئن؛ سبک، منعطف و مناسب استفاده روزانه.",
    grossWeight: 4.8,
    netWeight: 4.8,
    manualPrice: 52400000,
    createdAt: "2026-11-08",
    image: "/images/products/bracelet-chain.jpg",
  },
  {
    name: "دستبند طلا سنگ‌نشان",
    slug: "bracelet-gemstone",
    category: "دستبند",
    description:
      "دستبند ۱۸ عیار با سنگ رنگی و رینگ پرداخت‌شده؛ قطعه‌ای شاخص برای تکمیل استایل.",
    grossWeight: 5.4,
    stoneWeight: 0.6,
    netWeight: 4.8,
    manualPrice: 58900000,
    createdAt: "2026-11-05",
    image: "/images/products/bracelet-gemstone.jpg",
  },
  {
    name: "انگشتر طلا کلاسیک",
    slug: "ring-classic",
    category: "انگشتر",
    description:
      "انگشتر ۱۸ عیار با فرم کلاسیک و نگین برجسته؛ طراحی ماندگار برای مناسبت‌های خاص.",
    grossWeight: 5,
    stoneWeight: 0.2,
    netWeight: 4.8,
    manualPrice: 55600000,
    createdAt: "2026-10-30",
    image: "/images/products/ring-classic.jpg",
  },
  {
    name: "گردنبند طلا مینیمال",
    slug: "necklace-minimal",
    category: "گردنبند",
    description:
      "گردنبند ۱۸ عیار با زنجیر ساده و آویز کوچک؛ انتخابی سبک برای استایل‌های مینیمال.",
    grossWeight: 2.6,
    netWeight: 2.6,
    manualPrice: 29400000,
    createdAt: "2026-10-22",
    image: "/images/products/necklace-minimal.jpg",
  },
];

const posts = [
  {
    title: "به دیبا خوش آمدید",
    slug: "welcome",
    excerpt: "معرفی گالری طلای دیبا و مجموعه‌ای که با دقت انتخاب شده است.",
    content:
      "گالری طلای دیبا با تمرکز بر طلای ۱۸ عیار و طراحی مدرن، مجموعه‌ای منتخب از جواهرات را برای لحظه‌های ماندگار شما گرد آورده است.\n\nهر قطعه پیش از عرضه بررسی می‌شود تا عیار، وزن و کیفیت ساخت آن مشخص و قابل اعتماد باشد. برای انتخاب دقیق‌تر می‌توانید از راهنمای سایز و اطلاعات محصولات استفاده کنید یا برای مشاوره با ما تماس بگیرید.",
    coverImage: "/images/editorial/blog-1.jpg",
  },
  {
    title: "راهنمای انتخاب انگشتر طلا",
    slug: "gold-ring-guide",
    excerpt: "اندازه، فرم و وزن؛ سه نکته کلیدی برای انتخاب انگشتری که سال‌ها همراه شما می‌ماند.",
    content:
      "انتخاب انگشتر طلا فقط به زیبایی ظاهری محدود نمی‌شود. اندازه صحیح، فرم مناسب انگشت و وزن متعادل، سه عاملی هستند که تجربه استفاده روزمره را تعیین می‌کنند.\n\nبرای اندازه‌گیری دقیق، محیط انگشت را در انتهای روز اندازه بگیرید و از راهنمای سایز کمک بگیرید. اگر بین دو اندازه قرار دارید، اندازه بزرگ‌تر را انتخاب کنید. انگشترهای پهن معمولاً نیم شماره بزرگ‌تر نیاز دارند.\n\nدر نهایت، سبک زندگی خود را در نظر بگیرید: برای استفاده روزانه، فرم‌های ساده و بدون لبه‌های برجسته انتخاب مطمئن‌تری هستند.",
    coverImage: "/images/editorial/blog-3.jpg",
  },
  {
    title: "نگهداری از طلا و جواهرات",
    slug: "gold-care",
    excerpt: "چند عادت ساده برای حفظ درخشش طلا و افزایش عمر جواهرات محبوب شما.",
    content:
      "طلا فلزی مقاوم است، اما عادت‌های روزمره می‌توانند بر درخشش آن اثر بگذارند. بهترین روش، نگهداری جداگانه قطعات در جعبه یا کیسه پارچه‌ای است تا از برخورد و خط‌افتادگی جلوگیری شود.\n\nهنگام استفاده از عطر، کرم یا مواد شوینده، اجازه دهید محصول جذب شود و سپس جواهر را به کار ببرید. برای تمیز کردن، از آب ولرم و صابون ملایم و یک برس نرم استفاده کنید و پس از شست‌وشو با پارچه نرم خشک کنید.\n\nبرای قطعات دارای سنگ، از مواد شوینده قوی و فراصوت بدون مشورت با گالری استفاده نکنید.",
    coverImage: "/images/editorial/blog-2.jpg",
  },
];

async function main() {
  for (const [index, c] of categories.entries()) {
    const parent = c.parent ? await prisma.category.findUnique({ where: { slug: c.parent } }) : null;
    await prisma.category.upsert({
      where: { slug: c.slug },
      update: { name: c.name, parentId: parent?.id ?? null, sortOrder: index, isActive: true },
      create: { name: c.name, slug: c.slug, parentId: parent?.id ?? null, sortOrder: index },
    });
  }

  for (const p of products) {
    const category = await prisma.category.findUnique({ where: { slug: legacyToSlug[p.category] ?? p.category } });
    if (!category) continue;

    const product = await prisma.product.upsert({
      where: { slug: p.slug },
      update: {
        name: p.name,
        categoryId: category.id,
        description: p.description,
        grossWeight: p.grossWeight,
        stoneWeight: p.stoneWeight ?? null,
        netWeight: p.netWeight,
        manualPrice: p.manualPrice,
        isPublished: true,
        isAvailable: p.isAvailable ?? true,
      },
      create: {
        name: p.name,
        slug: p.slug,
        categoryId: category.id,
        description: p.description,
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

    const imageCount = await prisma.productImage.count({ where: { productId: product.id } });
    if (imageCount === 0) {
      await prisma.productImage.create({
        data: {
          productId: product.id,
          url: p.image,
          alt: p.name,
          sortOrder: 0,
        },
      });
    }
  }

  for (const legacySlug of legacyCategorySlugs) {
    const legacy = await prisma.category.findUnique({ where: { slug: legacySlug }, include: { products: { select: { id: true } } } });
    if (legacy && legacy.products.length === 0 && legacy.slug !== legacyToSlug[legacySlug]) {
      await prisma.category.delete({ where: { id: legacy.id } });
    }
  }

  await prisma.collection.deleteMany({ where: { slug: { in: legacyCollectionSlugs } } });
  await prisma.blogCategory.deleteMany({ where: { slug: "news" } });

  for (const post of posts) {
    await prisma.blogPost.upsert({
      where: { slug: post.slug },
      update: {
        title: post.title,
        excerpt: post.excerpt,
        content: post.content,
        coverImage: post.coverImage,
        status: "published",
      },
      create: {
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        content: post.content,
        coverImage: post.coverImage,
        status: "published",
        publishedAt: new Date(),
      },
    });
  }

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
