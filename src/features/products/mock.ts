import type { Product, ProductImage } from "./types";
import { legacyCategories } from "@/lib/categories";

// Re-export for backward compatibility
export const categories = legacyCategories;

/**
 * Real files that exist under `public/images/products`. Keeping this list in
 * sync avoids 404 image requests; anything still missing is caught by
 * `SafeImage` and replaced with the branded placeholder.
 */
const productImages = {
  ring: [
    "/images/products/ring-classic.jpg",
    "/images/products/ring-minimal.jpg",
    "/images/products/ring-rose.jpg",
    "/images/products/ring-yurman.jpg",
  ],
  necklace: [
    "/images/products/necklace-delicate.jpg",
    "/images/products/necklace-minimal.jpg",
    "/images/products/necklace-moon.jpg",
    "/images/products/necklace-venetian.jpg",
  ],
  earring: [
    "/images/products/earring-hoop.jpg",
    "/images/products/earring-pearl.jpg",
    "/images/products/earring-stud.jpg",
  ],
  bracelet: [
    "/images/products/bracelet-chain.jpg",
    "/images/products/bracelet-gemstone.jpg",
    "/images/products/bracelet-modern.jpg",
  ],
} as const;

const allProductImages = Object.values(productImages).flat();

const persianToLatin: Record<string, string> = {
  آ: "a", ا: "a", أ: "a", إ: "a", ء: "",
  ب: "b", پ: "p", ت: "t", ث: "s",
  ج: "j", چ: "ch", ح: "h", خ: "kh",
  د: "d", ذ: "z", ر: "r", ز: "z", ژ: "zh",
  س: "s", ش: "sh", ص: "s", ض: "z",
  ط: "t", ظ: "z", ع: "a", غ: "gh",
  ف: "f", ق: "gh", ک: "k", ك: "k", گ: "g",
  ل: "l", م: "m", ن: "n", و: "v",
  ه: "h", ی: "y", ي: "y", ئ: "y", ة: "h",
};

/**
 * Produce a clean, ASCII, URL-safe slug from Persian/Latin input. This keeps
 * product URLs stable and avoids percent-encoding round-trip issues entirely.
 */
function slugify(input: string): string {
  let output = "";
  for (const char of input.trim().toLowerCase()) {
    if (/[a-z0-9]/.test(char)) {
      output += char;
      continue;
    }
    if (persianToLatin[char] !== undefined) {
      output += persianToLatin[char];
      continue;
    }
    if (/[\s\-_،,.]/.test(char)) {
      output += "-";
    }
  }
  return output.replace(/-+/g, "-").replace(/^-|-$/g, "");
}

function pickImageGroup(categoryName: string, productName: string): readonly string[] {
  if (/سکه/.test(productName)) return productImages.ring;
  if (/گردنبند|آویز|ست کامل/.test(productName)) return productImages.necklace;
  if (/گوشواره/.test(productName)) return productImages.earring;
  if (/دستبند|بنگل|بند|چارم/.test(productName)) return productImages.bracelet;
  if (/انگشتر|حلقه|پیرسینگ/.test(productName)) return productImages.ring;

  switch (categoryName) {
    case "گردنبند":
    case "نیم‌ست":
    case "ست کامل":
    case "آویز":
      return productImages.necklace;
    case "گوشواره":
      return productImages.earring;
    case "دستبند":
    case "بنگل":
    case "دستبند بندی":
    case "چارم":
      return productImages.bracelet;
    default:
      return productImages.ring;
  }
}

function buildImages(categoryName: string, productName: string, id: number, slug: string): ProductImage[] {
  const group = pickImageGroup(categoryName, productName);
  const start = id % group.length;
  const picked = [0, 1, 2].map((offset) => group[(start + offset) % group.length]);
  // De-duplicate when a group has fewer than three entries.
  const unique = Array.from(new Set(picked));
  while (unique.length < 3) {
    unique.push(allProductImages[(id + unique.length) % allProductImages.length]);
  }
  return unique.slice(0, 3).map((url, index) => ({
    id: `${slug}-${index + 1}`,
    url,
    alt: `${productName} — تصویر ${index + 1}`,
  }));
}

const makingChargeRate: Record<string, number> = {
  "انگشتر": 12,
  "گردنبند": 11,
  "گوشواره": 14,
  "دستبند": 10,
  "بنگل": 8,
  "دستبند بندی": 9,
  "چارم": 18,
  "پیرسینگ": 20,
  "مردونه": 10,
  "نیم‌ست": 12,
  "ست کامل": 12,
  "آویز": 14,
  "تمام": 2,
  "نیم": 2,
  "ربع": 2,
  "گرمی": 2,
};

const descriptionStyles = [
  "طراحی مینیمال با پرداخت دست‌ساز و درخشش ماندگار",
  "جزئیات ظریف و تناسب مدرن برای استفاده روزمره",
  "ترکیب طراحی کلاسیک و ظرافت معاصر در یک قطعه",
  "ساخته‌شده با دقت در جزئیات و کنترل کیفیت گالری دیبا",
];

// Generate mock products for all product categories and their subcategories
function generateMockProducts(): Product[] {
  const products: Product[] = [];
  let id = 1;

  // Category-specific product templates
  const categoryProducts: Record<string, Array<{ name: string; purity: string; grossWeight: number; stoneWeight?: number; netWeight: number; manualPrice: number; available: boolean }>> = {
    "نیم‌ست": [
      { name: "نیم‌ست گردنبند و گوشواره الماس", purity: "18K", grossWeight: 6.2, stoneWeight: 0.8, netWeight: 5.4, manualPrice: 120000000, available: true },
      { name: "نیم‌ست مرواریدی", purity: "18K", grossWeight: 5.8, stoneWeight: 2.5, netWeight: 3.3, manualPrice: 95000000, available: true },
      { name: "نیم‌ست رزگلد کلاسیک", purity: "18K", grossWeight: 5.5, netWeight: 5.5, manualPrice: 85000000, available: true },
    ],
    "ست کامل": [
      { name: "ست کامل گردنبند و گوشواره الماس", purity: "18K", grossWeight: 8.5, stoneWeight: 1.2, netWeight: 7.3, manualPrice: 165000000, available: true },
      { name: "ست کامل رزگلد کلاسیک", purity: "18K", grossWeight: 9.2, netWeight: 9.2, manualPrice: 138000000, available: true },
      { name: "ست کامل مرواریدی", purity: "18K", grossWeight: 7.4, stoneWeight: 2.8, netWeight: 4.6, manualPrice: 128000000, available: true },
    ],
    "گردنبند": [
      { name: "گردنبند طلا ظریف", purity: "18K", grossWeight: 3.2, netWeight: 3.2, manualPrice: 32100000, available: true },
      { name: "گردنبند طلا آویز الماس", purity: "18K", grossWeight: 4.8, stoneWeight: 0.6, netWeight: 4.2, manualPrice: 65400000, available: true },
      { name: "گردنبند مرواریدی", purity: "18K", grossWeight: 5.5, stoneWeight: 2.1, netWeight: 3.4, manualPrice: 78200000, available: true },
      { name: "گردنبند ونیسی", purity: "18K", grossWeight: 6.2, netWeight: 6.2, manualPrice: 58900000, available: false },
      { name: "گردنبند مروارید کشیده", purity: "18K", grossWeight: 6.8, stoneWeight: 3.2, netWeight: 3.6, manualPrice: 89000000, available: true },
      { name: "گردنبند لایه لایه", purity: "18K", grossWeight: 5.5, netWeight: 5.5, manualPrice: 55000000, available: true },
      { name: "گردنبند کودک قلب", purity: "18K", grossWeight: 2.0, netWeight: 2.0, manualPrice: 20500000, available: true },
    ],
    "آویز": [
      { name: "آویز ماه طلا", purity: "18K", grossWeight: 1.8, netWeight: 1.8, manualPrice: 18500000, available: true },
      { name: "آویز قلب رزگلد", purity: "18K", grossWeight: 1.4, netWeight: 1.4, manualPrice: 14500000, available: true },
      { name: "آویز الماس تک نگین", purity: "18K", grossWeight: 2.8, stoneWeight: 0.2, netWeight: 2.6, manualPrice: 180000000, available: true },
      { name: "آویز ستاره", purity: "18K", grossWeight: 1.2, stoneWeight: 0.05, netWeight: 1.15, manualPrice: 16500000, available: true },
    ],
    "گوشواره": [
      { name: "گوشواره میخی کلاسیک", purity: "18K", grossWeight: 1.8, netWeight: 1.8, manualPrice: 18900000, available: false },
      { name: "گوشواره طلا هال", purity: "18K", grossWeight: 3.5, netWeight: 3.5, manualPrice: 34200000, available: true },
      { name: "گوشواره آویز زانویی", purity: "18K", grossWeight: 2.8, stoneWeight: 0.3, netWeight: 2.5, manualPrice: 38500000, available: true },
      { name: "گوشواره مروارید", purity: "18K", grossWeight: 2.2, stoneWeight: 0.8, netWeight: 1.4, manualPrice: 29800000, available: true },
      { name: "گوشواره مروارید قطره", purity: "18K", grossWeight: 2.5, stoneWeight: 1.2, netWeight: 1.3, manualPrice: 35000000, available: true },
      { name: "گوشواره الماس تک نگین", purity: "18K", grossWeight: 1.5, stoneWeight: 0.1, netWeight: 1.4, manualPrice: 95000000, available: true },
      { name: "گوشواره کودک ستاره", purity: "18K", grossWeight: 1.2, netWeight: 1.2, manualPrice: 12800000, available: true },
    ],
    "چارم": [
      { name: "چارم قلب طلا", purity: "18K", grossWeight: 1.2, netWeight: 1.2, manualPrice: 12500000, available: true },
      { name: "چارم ستاره", purity: "18K", grossWeight: 1.0, netWeight: 1.0, manualPrice: 10800000, available: true },
      { name: "چارم حروف الفبا", purity: "18K", grossWeight: 0.9, netWeight: 0.9, manualPrice: 9800000, available: true },
      { name: "چارم پرنده", purity: "18K", grossWeight: 1.5, netWeight: 1.5, manualPrice: 15500000, available: true },
    ],
    "دستبند": [
      { name: "دستبند طلا مدرن", purity: "18K", grossWeight: 5.1, netWeight: 5.1, manualPrice: 51200000, available: true },
      { name: "دستبند زنجیری", purity: "18K", grossWeight: 4.8, netWeight: 4.8, manualPrice: 48500000, available: true },
      { name: "دستبند باند", purity: "18K", grossWeight: 7.2, netWeight: 7.2, manualPrice: 72000000, available: true },
      { name: "دستبند چرم و طلا", purity: "18K", grossWeight: 3.5, netWeight: 3.5, manualPrice: 35600000, available: true },
      { name: "دستبند مدرن", purity: "18K", grossWeight: 4.2, netWeight: 4.2, manualPrice: 42000000, available: true },
    ],
    "بنگل": [
      { name: "بنگل طلا ساده", purity: "18K", grossWeight: 12.5, netWeight: 12.5, manualPrice: 125000000, available: true },
      { name: "بنگل الماس", purity: "18K", grossWeight: 15.2, stoneWeight: 1.2, netWeight: 14.0, manualPrice: 185000000, available: true },
      { name: "بنگل رزگلد", purity: "18K", grossWeight: 10.8, netWeight: 10.8, manualPrice: 108000000, available: false },
    ],
    "دستبند بندی": [
      { name: "دستبند بندی کلاسیک", purity: "18K", grossWeight: 8.5, netWeight: 8.5, manualPrice: 85000000, available: true },
      { name: "دستبند بندی الماس", purity: "18K", grossWeight: 9.2, stoneWeight: 0.8, netWeight: 8.4, manualPrice: 112000000, available: true },
    ],
    "انگشتر": [
      { name: "انگشتر طلا کلاسیک", purity: "18K", grossWeight: 4.2, stoneWeight: 0.3, netWeight: 3.9, manualPrice: 42500000, available: true },
      { name: "انگشتر طلا یورمن", purity: "18K", grossWeight: 4.5, stoneWeight: 0.42, netWeight: 4.08, manualPrice: 45200000, available: true },
      { name: "انگشتر رزگلد الماس", purity: "18K", grossWeight: 3.8, stoneWeight: 0.5, netWeight: 3.3, manualPrice: 58900000, available: true },
      { name: "انگشتر مینیمال", purity: "18K", grossWeight: 2.9, netWeight: 2.9, manualPrice: 28500000, available: true },
      { name: "انگشتر مروارید بحری", purity: "18K", grossWeight: 4.0, stoneWeight: 1.5, netWeight: 2.5, manualPrice: 65000000, available: true },
      { name: "انگشتر مدرن هندسی", purity: "18K", grossWeight: 3.8, netWeight: 3.8, manualPrice: 38500000, available: true },
      { name: "انگشتر الماس تک نگین ۱ قیراط", purity: "18K", grossWeight: 3.5, stoneWeight: 0.2, netWeight: 3.3, manualPrice: 250000000, available: true },
      { name: "انگشتر کودک پروانه", purity: "18K", grossWeight: 1.5, netWeight: 1.5, manualPrice: 15500000, available: true },
    ],
    "پیرسینگ": [
      { name: "پیرسینگ میخی طلا", purity: "18K", grossWeight: 0.5, netWeight: 0.5, manualPrice: 5500000, available: true },
      { name: "پیرسینگ هال نوکتی", purity: "18K", grossWeight: 0.8, netWeight: 0.8, manualPrice: 8200000, available: true },
      { name: "پیرسینگ الماس", purity: "18K", grossWeight: 0.4, stoneWeight: 0.05, netWeight: 0.35, manualPrice: 12500000, available: true },
    ],
    "مردونه": [
      { name: "انگشتر مردانه پهن", purity: "18K", grossWeight: 12.5, netWeight: 12.5, manualPrice: 125000000, available: true },
      { name: "گردنبند مردانه زنجیر", purity: "18K", grossWeight: 15.2, netWeight: 15.2, manualPrice: 152000000, available: true },
      { name: "دستبند مردانه باند", purity: "18K", grossWeight: 18.5, netWeight: 18.5, manualPrice: 185000000, available: false },
    ],
    "تمام": [
      { name: "سکه تمام طلا", purity: "24K", grossWeight: 8.133, netWeight: 8.133, manualPrice: 85000000, available: true },
    ],
    "نیم": [
      { name: "نیم سکه طلا", purity: "24K", grossWeight: 4.066, netWeight: 4.066, manualPrice: 44000000, available: true },
    ],
    "ربع": [
      { name: "ربع سکه طلا", purity: "24K", grossWeight: 2.033, netWeight: 2.033, manualPrice: 23000000, available: true },
    ],
    "گرمی": [
      { name: "سکه گرمی طلا", purity: "24K", grossWeight: 1.0, netWeight: 1.0, manualPrice: 12000000, available: true },
    ],
  };

  const mainCategories = Object.keys(categoryProducts);

  mainCategories.forEach((categoryName) => {
    const templates = categoryProducts[categoryName];
    templates.forEach((template) => {
      const slug = slugify(`${categoryName}-${template.name}-${id}`);
      const images = buildImages(categoryName, template.name, id, slug);
      const noMakingCharge = id % 7 === 0;
      const makingChargePercent = noMakingCharge ? 0 : makingChargeRate[categoryName] ?? 12;
      const makingCharge = noMakingCharge
        ? 0
        : Math.round((template.manualPrice * makingChargePercent) / 100 / 100_000) * 100_000;
      const style = descriptionStyles[id % descriptionStyles.length];

      products.push({
        id: String(id++),
        name: template.name,
        slug,
        description: `${template.name} با عیار ${template.purity} و وزن خالص ${template.netWeight} گرم؛ ${style}. این قطعه در گالری دیبا با کنترل کیفیت و ضمانت اصالت عرضه می‌شود.`,
        category: categoryName,
        purity: template.purity,
        grossWeight: template.grossWeight,
        stoneWeight: template.stoneWeight,
        netWeight: template.netWeight,
        makingChargePercent,
        makingCharge,
        noMakingCharge,
        manualPrice: template.manualPrice,
        currency: "TOMAN",
        imageUrl: images[0]?.url ?? "/placeholder-jewelry.svg",
        images,
        isPublished: true,
        isAvailable: template.available,
        createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
      });
    });
  });

  return products;
}

export const mockProducts = generateMockProducts();
