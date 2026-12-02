import {
  RingIcon,
  NecklaceIcon,
  EarringIcon,
  BraceletIcon,
  BangleIcon,
  CharmIcon,
  PearlIcon,
  GoldStyleIcon,
  PiercingIcon,
  MensIcon,
  SolitaireIcon,
  HalfSetIcon,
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
 * ۱۴ دسته‌بندی اصلی محصول (از هایلایت‌های اینستاگرام استخراج شده)
 * ترتیب بر اساس اولویت نمایش در منو
 */
export const productCategories = [
  {
    slug: "ring",
    name: "انگشتر",
    hint: "حلقه و انگشتر ۱۸ عیار",
    icon: RingIcon,
    parent: "main",
  },
  {
    slug: "necklace",
    name: "گردنبند",
    hint: "گردنبند و آویز",
    icon: NecklaceIcon,
    parent: "main",
  },
  {
    slug: "earring",
    name: "گوشواره",
    hint: "گوشواره و میخ",
    icon: EarringIcon,
    parent: "main",
  },
  {
    slug: "bracelet",
    name: "دستبند",
    hint: "دستبند و النگو",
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
    slug: "charm",
    name: "چارم",
    hint: "چارم و آویزهای پرچم",
    icon: CharmIcon,
    parent: "main",
  },
  {
    slug: "pearl",
    name: "مرواریدی",
    hint: "جوهریه‌های مروارید",
    icon: PearlIcon,
    parent: "main",
  },
  {
    slug: "gold-style",
    name: "گلد استایل",
    hint: "طراحی‌های مدرن و منحصر به فرد",
    icon: GoldStyleIcon,
    parent: "main",
  },
  {
    slug: "piercing",
    name: "پیرسینگ",
    hint: "جوهریه بدنه و گوش",
    icon: PiercingIcon,
    parent: "main",
  },
  {
    slug: "mens",
    name: "مردانه",
    hint: "مجموعه‌های اختصاصی آقایان",
    icon: MensIcon,
    parent: "main",
  },
  {
    slug: "solitaire",
    name: "تک نگین",
    hint: "انگشتر و آویز الماس منفرد",
    icon: SolitaireIcon,
    parent: "main",
  },
  {
    slug: "half-set",
    name: "نیم‌ست",
    hint: "ست‌های دو تکه گردنبند و گوشواره",
    icon: HalfSetIcon,
    parent: "main",
  },
  {
    slug: "kids",
    name: "کالکشن کودک",
    hint: "طلا و جواهرات مخصوص کودکان",
    icon: KidsIcon,
    parent: "main",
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

export function getCollectionBySlug(slug: string) {
  return seasonalCollections.find((c) => c.slug === slug);
}

export function getBrandSectionBySlug(slug: string) {
  return brandSections.find((c) => c.slug === slug);
}

// For backward compatibility with existing code
export const legacyCategories = ["انگشتر", "گردنبند", "گوشواره", "دستبند"];

export function getCategoryHint(name: string) {
  const cat = productCategories.find((c) => c.name === name);
  return cat?.hint ?? "";
}