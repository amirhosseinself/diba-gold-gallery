import {
  RingIcon,
  NecklaceIcon,
  EarringIcon,
  BraceletIcon,
  BangleIcon,
  CharmIcon,
  PiercingIcon,
  MensIcon,
  HalfSetIcon,
  GemIcon,
  CoinIcon,
  KidsIcon,
  NoMakingChargeIcon,
  OmegaIcon,
  GalleryIcon,
  TestimonialsIcon,
  ServicesIcon,
  AboutIcon,
  LifestyleIcon,
  HeartIcon,
} from "@/components/ui/icons";

/**
 * ۸ دسته‌بندی اصلی محصول (ساختار خلاصه‌شده)
 * ترتیب بر اساس اولویت نمایش در منو
 */
export const productCategories = [
  {
    slug: "set",
    name: "سرویس",
    hint: "نیم‌ست و ست کامل",
    icon: HalfSetIcon,
    parent: "main",
  },
  {
    slug: "half-set",
    name: "نیم‌ست",
    hint: "ست دو تکه گردنبند و گوشواره",
    icon: HalfSetIcon,
    parent: "set",
  },
  {
    slug: "full-set",
    name: "ست کامل",
    hint: "ست کامل گردنبند، گوشواره و انگشتر",
    icon: GemIcon,
    parent: "set",
  },
  {
    slug: "necklace",
    name: "گردنبند",
    hint: "گردنبند ۱۸ عیار",
    icon: NecklaceIcon,
    parent: "main",
  },
  {
    slug: "pendant",
    name: "آویز",
    hint: "آویز، چارم و گوشواره",
    icon: CharmIcon,
    parent: "main",
  },
  {
    slug: "earring",
    name: "گوشواره",
    hint: "گوشواره و میخ",
    icon: EarringIcon,
    parent: "pendant",
  },
  {
    slug: "charm",
    name: "چارم",
    hint: "چارم و آویزهای کوچک",
    icon: CharmIcon,
    parent: "pendant",
  },
  {
    slug: "bracelet",
    name: "دستبند",
    hint: "دستبند، بنگل و بندی",
    icon: BraceletIcon,
    parent: "main",
  },
  {
    slug: "bangle",
    name: "بنگل",
    hint: "بنگل و دستبند کدهای",
    icon: BangleIcon,
    parent: "bracelet",
  },
  {
    slug: "chain-bracelet",
    name: "دستبند بندی",
    hint: "دستبندهای زنجیری و بندی",
    icon: BraceletIcon,
    parent: "bracelet",
  },
  {
    slug: "ring",
    name: "انگشتر",
    hint: "حلقه و انگشتر ۱۸ عیار",
    icon: RingIcon,
    parent: "main",
  },
  {
    slug: "piercing",
    name: "پیرسینگ",
    hint: "جواهر بدنه و گوش",
    icon: PiercingIcon,
    parent: "main",
  },
  {
    slug: "mens",
    name: "مردونه",
    hint: "مجموعه اختصاصی آقایان",
    icon: MensIcon,
    parent: "main",
  },
  {
    slug: "coin",
    name: "سکه",
    hint: "سکه طلا و گرمی",
    icon: CoinIcon,
    parent: "main",
  },
  {
    slug: "coin-full",
    name: "تمام",
    hint: "سکه تمام",
    icon: CoinIcon,
    parent: "coin",
  },
  {
    slug: "coin-half",
    name: "نیم",
    hint: "نیم سکه",
    icon: CoinIcon,
    parent: "coin",
  },
  {
    slug: "coin-quarter",
    name: "ربع",
    hint: "ربع سکه",
    icon: CoinIcon,
    parent: "coin",
  },
  {
    slug: "coin-gram",
    name: "گرمی",
    hint: "سکه گرمی",
    icon: CoinIcon,
    parent: "coin",
  },
];

/**
 * ۷ کالکشن فصلی/پرمو
 */
export const seasonalCollections = [
  {
    slug: "roz-madar",
    name: "روز مادر",
    description: "هدیه‌های ویژه برای مادران محترم",
    icon: RingIcon,
  },
  {
    slug: "yalda",
    name: "یلدا",
    description: "مجموعه اختصاصی شب یلدا",
    icon: NecklaceIcon,
  },
  {
    slug: "valentine",
    name: "ولنتاین",
    description: "عاشقانه‌ترین طراحی‌ها برای روز عشق",
    icon: HeartIcon,
  },
  {
    slug: "summer",
    name: "تابستانی",
    description: "طراحی‌های سبک و رنگارنگ برای فصل گرما",
    icon: LifestyleIcon,
  },
  {
    slug: "kids",
    name: "کالکشن کودک",
    description: "طلاهای ایمن و شیک برای کودکان",
    icon: KidsIcon,
  },
  {
    slug: "no-making-charge",
    name: "بدون اجرت",
    description: "خرید طلا بدون هزینه کارمزد",
    icon: NoMakingChargeIcon,
  },
  {
    slug: "omega",
    name: "امگا",
    description: "خط تولید امگا - کیفیت برتر",
    icon: OmegaIcon,
  },
];

/**
 * ۵ بخش برندینگ و اعتماد (برای فوتر، منو، و صفحات اختصاصی)
 */
export const brandSections = [
  {
    slug: "gallery",
    name: "گالری",
    description: "تصاویر واقعی نمایشگاه و فروشگاه",
    icon: GalleryIcon,
    href: "/gallery",
  },
  {
    slug: "testimonials",
    name: "مشتری‌ها",
    description: "نظرات و تجربیات مشتریان راضی",
    icon: TestimonialsIcon,
    href: "/testimonials",
  },
  {
    slug: "services",
    name: "سرویس‌ها",
    description: "تعمیر، سایزینگ، بسته‌بندی کادو، گارانتی",
    icon: ServicesIcon,
    href: "/services",
  },
  {
    slug: "about",
    name: "من",
    description: "داستان برند، تاسیس‌کننده، فلسفه",
    icon: AboutIcon,
    href: "/about",
  },
  {
    slug: "lifestyle",
    name: "لایف‌استایل",
    description: "محتواهای سبک زندگی و بیهایند صحنه",
    icon: LifestyleIcon,
    href: "/lifestyle",
  },
];

// Helper functions
export function getCategoryBySlug(slug: string) {
  return productCategories.find((c) => c.slug === slug);
}

export function getMainCategories() {
  return productCategories.filter((c) => c.parent === "main");
}

export function getSubCategories(parentSlug: string) {
  return productCategories.filter((c) => c.parent === parentSlug);
}

/**
 * همهٔ نام‌های محصولی که زیر یک دسته (خودش + زیرمجموعه‌ها) قرار می‌گیرند.
 * برای فیلتر کردن محصولات وقتی کاربر روی دستهٔ مادر کلیک می‌کند.
 */
export function getCategoryFamilyNames(nameOrSlug: string): string[] {
  const category = productCategories.find(
    (item) => item.name === nameOrSlug || item.slug === nameOrSlug,
  );
  if (!category) return [nameOrSlug];

  const children = productCategories.filter((item) => item.parent === category.slug);
  return [category.name, ...children.flatMap((child) => getCategoryFamilyNames(child.name))];
}

export function getCollectionBySlug(slug: string) {
  return seasonalCollections.find((c) => c.slug === slug);
}

export function getBrandSectionBySlug(slug: string) {
  return brandSections.find((c) => c.slug === slug);
}

// For backward compatibility with existing code
export const legacyCategories = productCategories
  .filter((category) => category.parent === "main")
  .map((category) => category.name);

export function getCategoryHint(name: string) {
  const cat = productCategories.find((c) => c.name === name);
  return cat?.hint ?? "";
}
