import type { Product } from "./types";
import { legacyCategories } from "@/lib/categories";

// Re-export for backward compatibility
export const categories = legacyCategories;

// Helper to generate placeholder images
const placeholderImages = [
  "/images/products/ring-classic.jpg",
  "/images/products/necklace-delicate.jpg",
  "/images/products/earring-stud.jpg",
  "/images/products/bracelet-modern.jpg",
  "/images/products/ring-yurman.jpg",
  "/images/products/necklace-venetian.jpg",
  "/images/products/earring-hoop.jpg",
  "/images/products/bracelet-chain.jpg",
  "/images/products/ring-solitaire.jpg",
  "/images/products/necklace-pearl.jpg",
  "/images/products/earring-drop.jpg",
  "/images/products/bracelet-bangle.jpg",
  "/images/products/ring-gold-style.jpg",
  "/images/products/necklace-charm.jpg",
  "/images/products/earring-piercing.jpg",
  "/images/products/bracelet-mens.jpg",
  "/images/products/ring-kids.jpg",
  "/images/products/necklace-half-set.jpg",
];

function getRandomImage(index: number) {
  return placeholderImages[index % placeholderImages.length];
}

// Generate mock products for all 14 categories
function generateMockProducts(): Product[] {
  const products: Product[] = [];
  let id = 1;

  // Category-specific product templates
  const categoryProducts: Record<string, Array<{ name: string; purity: string; grossWeight: number; stoneWeight?: number; netWeight: number; manualPrice: number; available: boolean }>> = {
    "انگشتر": [
      { name: "انگشتر طلا کلاسیک", purity: "18K", grossWeight: 4.2, stoneWeight: 0.3, netWeight: 3.9, manualPrice: 42500000, available: true },
      { name: "انگشتر طلا یورمن", purity: "18K", grossWeight: 4.5, stoneWeight: 0.42, netWeight: 4.08, manualPrice: 45200000, available: true },
      { name: "انگشتر رزگلد الماس", purity: "18K", grossWeight: 3.8, stoneWeight: 0.5, netWeight: 3.3, manualPrice: 58900000, available: true },
      { name: "انگشتر مینیمال", purity: "18K", grossWeight: 2.9, netWeight: 2.9, manualPrice: 28500000, available: true },
    ],
    "گردنبند": [
      { name: "گردنبند طلا ظریف", purity: "18K", grossWeight: 3.2, netWeight: 3.2, manualPrice: 32100000, available: true },
      { name: "گردنبند طلا آویز الماس", purity: "18K", grossWeight: 4.8, stoneWeight: 0.6, netWeight: 4.2, manualPrice: 65400000, available: true },
      { name: "گردنبند مرواریدی", purity: "18K", grossWeight: 5.5, stoneWeight: 2.1, netWeight: 3.4, manualPrice: 78200000, available: true },
      { name: "گردنبند ونیسی", purity: "18K", grossWeight: 6.2, netWeight: 6.2, manualPrice: 58900000, available: false },
    ],
    "گوشواره": [
      { name: "گوشواره میخی کلاسیک", purity: "18K", grossWeight: 1.8, netWeight: 1.8, manualPrice: 18900000, available: false },
      { name: "گوشواره طلا هال", purity: "18K", grossWeight: 3.5, netWeight: 3.5, manualPrice: 34200000, available: true },
      { name: "گوشواره آویز زانویی", purity: "18K", grossWeight: 2.8, stoneWeight: 0.3, netWeight: 2.5, manualPrice: 38500000, available: true },
      { name: "گوشواره مروارید", purity: "18K", grossWeight: 2.2, stoneWeight: 0.8, netWeight: 1.4, manualPrice: 29800000, available: true },
    ],
    "دستبند": [
      { name: "دستبند طلا مدرن", purity: "18K", grossWeight: 5.1, netWeight: 5.1, manualPrice: 51200000, available: true },
      { name: "دستبند زنجیری", purity: "18K", grossWeight: 4.8, netWeight: 4.8, manualPrice: 48500000, available: true },
      { name: "دستبند باند", purity: "18K", grossWeight: 7.2, netWeight: 7.2, manualPrice: 72000000, available: true },
      { name: "دستبند چرم و طلا", purity: "18K", grossWeight: 3.5, netWeight: 3.5, manualPrice: 35600000, available: true },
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
    "چارم": [
      { name: "چارم قلب طلا", purity: "18K", grossWeight: 1.2, netWeight: 1.2, manualPrice: 12500000, available: true },
      { name: "چارم ستاره", purity: "18K", grossWeight: 1.0, netWeight: 1.0, manualPrice: 10800000, available: true },
      { name: "چارم حروف الفبا", purity: "18K", grossWeight: 0.9, netWeight: 0.9, manualPrice: 9800000, available: true },
      { name: "چارم پرنده", purity: "18K", grossWeight: 1.5, netWeight: 1.5, manualPrice: 15500000, available: true },
    ],
    "مرواریدی": [
      { name: "انگشتر مروارید بحری", purity: "18K", grossWeight: 4.0, stoneWeight: 1.5, netWeight: 2.5, manualPrice: 65000000, available: true },
      { name: "گردنبند مروارید کشیده", purity: "18K", grossWeight: 6.8, stoneWeight: 3.2, netWeight: 3.6, manualPrice: 89000000, available: true },
      { name: "گوشواره مروارید قطره", purity: "18K", grossWeight: 2.5, stoneWeight: 1.2, netWeight: 1.3, manualPrice: 35000000, available: true },
    ],
    "گلد استایل": [
      { name: "انگشتر مدرن هندسی", purity: "18K", grossWeight: 3.8, netWeight: 3.8, manualPrice: 38500000, available: true },
      { name: "گردنبند لایه لایه", purity: "18K", grossWeight: 5.5, netWeight: 5.5, manualPrice: 55000000, available: true },
      { name: "دستبند彎曲", purity: "18K", grossWeight: 4.2, netWeight: 4.2, manualPrice: 42000000, available: true },
    ],
    "پیرسینگ": [
      { name: "پیرسینگ میخی طلا", purity: "18K", grossWeight: 0.5, netWeight: 0.5, manualPrice: 5500000, available: true },
      { name: "پیرسینگ هال نوکتی", purity: "18K", grossWeight: 0.8, netWeight: 0.8, manualPrice: 8200000, available: true },
      { name: "پیرسینگ الماس", purity: "18K", grossWeight: 0.4, stoneWeight: 0.05, netWeight: 0.35, manualPrice: 12500000, available: true },
    ],
    "مردانه": [
      { name: "انگشتر مردانه پهن", purity: "18K", grossWeight: 12.5, netWeight: 12.5, manualPrice: 125000000, available: true },
      { name: "گردنبند مردانه زنجیر", purity: "18K", grossWeight: 15.2, netWeight: 15.2, manualPrice: 152000000, available: true },
      { name: "دستبند مردانه باند", purity: "18K", grossWeight: 18.5, netWeight: 18.5, manualPrice: 185000000, available: false },
    ],
    "تک نگین": [
      { name: "انگشتر الماس تک نگین ۱ قیراط", purity: "18K", grossWeight: 3.5, stoneWeight: 0.2, netWeight: 3.3, manualPrice: 250000000, available: true },
      { name: "آویز الماس تک نگین", purity: "18K", grossWeight: 2.8, stoneWeight: 0.2, netWeight: 2.6, manualPrice: 180000000, available: true },
      { name: "گوشواره الماس تک نگین", purity: "18K", grossWeight: 1.5, stoneWeight: 0.1, netWeight: 1.4, manualPrice: 95000000, available: true },
    ],
    "نیم‌ست": [
      { name: "نیم‌ست گردنبند و گوشواره الماس", purity: "18K", grossWeight: 6.2, stoneWeight: 0.8, netWeight: 5.4, manualPrice: 120000000, available: true },
      { name: "نیم‌ست مرواریدی", purity: "18K", grossWeight: 5.8, stoneWeight: 2.5, netWeight: 3.3, manualPrice: 95000000, available: true },
      { name: "نیم‌ست رزگلد کلاسیک", purity: "18K", grossWeight: 5.5, netWeight: 5.5, manualPrice: 85000000, available: true },
    ],
    "کالکشن کودک": [
      { name: "انگشتر کودک پروانه", purity: "18K", grossWeight: 1.5, netWeight: 1.5, manualPrice: 15500000, available: true },
      { name: "گردنبند کودک قلب", purity: "18K", grossWeight: 2.0, netWeight: 2.0, manualPrice: 20500000, available: true },
      { name: "گوشواره کودک ستاره", purity: "18K", grossWeight: 1.2, netWeight: 1.2, manualPrice: 12800000, available: true },
    ],
  };

  const mainCategories = Object.keys(categoryProducts);

  mainCategories.forEach((categoryName) => {
    const templates = categoryProducts[categoryName];
    templates.forEach((template) => {
      const slug = `${categoryName}-${template.name}-${id}`
        .toLowerCase()
        .replace(/\s+/g, "-")
        .replace(/[ء-ي]/g, (c) => {
          const map: Record<string, string> = {
            "ا": "a", "ب": "b", "پ": "p", "ت": "t", "ث": "s",
            "ج": "j", "چ": "ch", "ح": "h", "خ": "kh", "د": "d",
            "ذ": "z", "ر": "r", "ز": "z", "ژ": "zh", "س": "s",
            "ش": "sh", "ص": "s", "ض": "d", "ط": "t", "ظ": "z",
            "ع": "a", "غ": "gh", "ف": "f", "ق": "gh", "ک": "k",
            "گ": "g", "ل": "l", "م": "m", "ن": "n", "و": "v",
            "ه": "h", "ی": "y", "ء": ""
          };
          return map[c] || c;
        });

      products.push({
        id: String(id++),
        name: template.name,
        slug,
        category: categoryName,
        purity: template.purity,
        grossWeight: template.grossWeight,
        stoneWeight: template.stoneWeight,
        netWeight: template.netWeight,
        manualPrice: template.manualPrice,
        currency: "TOMAN",
        imageUrl: getRandomImage(products.length),
        isPublished: true,
        isAvailable: template.available,
        createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
      });
    });
  });

  return products;
}

export const mockProducts = generateMockProducts();