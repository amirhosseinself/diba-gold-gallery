import Link from "next/link";
import { SafeImage } from "@/components/ui/SafeImage";
import { CalendarIcon, CameraIcon, HeartIcon, SparklesIcon } from "@/components/ui/icons";

export const metadata = {
  title: "Ù„Ø§ÛŒÙâ€ŒØ§Ø³ØªØ§ÛŒÙ„",
  description: "Ù…Ø­ØªÙˆØ§Ù‡Ø§ÛŒ Ø³Ø¨Ú© Ø²Ù†Ø¯Ú¯ÛŒ Ø¯ÛŒØ¨Ø§ Ú¯Ø§Ù„Ø±ÛŒ: Ø¨ÛŒÙ‡Ø§ÛŒÙ†Ø¯ ØµØ­Ù†Ù‡ØŒ Ø±Ø§Ù‡Ù†Ù…Ø§ÛŒ Ø§Ø³ØªØ§ÛŒÙ„ØŒ ØªØ±Ù†Ø¯Ù‡Ø§ÛŒ Ø·Ù„Ø§ØŒ Ùˆ Ø¯Ø§Ø³ØªØ§Ù†â€ŒÙ‡Ø§ÛŒ Ù…Ø´ØªØ±ÛŒØ§Ù†.",
};

const lifestyleCategories = [
  {
    icon: SparklesIcon,
    title: "Ø±Ø§Ù‡Ù†Ù…Ø§ÛŒ Ø§Ø³ØªØ§ÛŒÙ„",
    slug: "style-guide",
    description: "Ù†Ú©Ø§Øª Ú©Ù„ÛŒØ¯ÛŒ Ø¨Ø±Ø§ÛŒ ØªØ±Ú©ÛŒØ¨ Ùˆ Ù…Ø§ØªÚ† Ø·Ù„Ø§ Ø¨Ø§ Ù„Ø¨Ø§Ø³ØŒ Ù…Ù†Ø§Ø³Ø¨Øª Ùˆ Ø³Ù„ÛŒÙ‚Ù‡ Ø´Ø®ØµÛŒ",
    count: 12,
    color: "bg-deep-rose-gold/10 text-deep-rose-gold",
  },
  {
    icon: CameraIcon,
    title: "Ø¨ÛŒÙ‡Ø§ÛŒÙ†Ø¯ ØµØ­Ù†Ù‡",
    slug: "behind-scenes",
    description: "ÙØ±Ø¢ÛŒÙ†Ø¯ Ø·Ø±Ø§Ø­ÛŒØŒ Ø³Ø§Ø®Øª Ùˆ Ú©Ù†ØªØ±Ù„ Ú©ÛŒÙÛŒØª Ø¯Ø± Ú©Ø§Ø±Ú¯Ø§Ù‡â€ŒÙ‡Ø§ÛŒ ØªØ®ØµØµÛŒ Ø¯ÛŒØ¨Ø§",
    count: 8,
    color: "bg-deep-teal/10 text-deep-teal",
  },
  {
    icon: CalendarIcon,
    title: "ØªÙ‚ÙˆÛŒÙ… Ù…Ù†Ø§Ø³Ø¨Øªâ€ŒÙ‡Ø§",
    slug: "occasions",
    description: "Ù¾ÛŒØ´Ù†Ù‡Ø§Ø¯Ù‡Ø§ÛŒ Ø·Ù„Ø§ Ø¨Ø±Ø§ÛŒ Ù‡Ø± Ø§Ù„Ù…Ù†Ø§Ø³Ø¨Ø©: Ø§Ø²Ø¯ÙˆØ§Ø¬ØŒ Ø³Ø§Ù„Ú¯Ø±Ø¯ØŒ ØªÙˆÙ„Ø¯ØŒ Ø±ÙˆØ² Ù…Ø§Ø¯Ø± Ùˆ...",
    count: 15,
    color: "bg-amber-500/10 text-amber-600",
  },
  {
    icon: HeartIcon,
    title: "Ø¯Ø§Ø³ØªØ§Ù† Ù…Ø´ØªØ±ÛŒØ§Ù†",
    slug: "customer-stories",
    description: "Ø±ÙˆØ§ÛŒØªâ€ŒÙ‡Ø§ÛŒ ÙˆØ§Ù‚Ø¹ÛŒ Ø§Ø² Ù„Ø­Ø¸Ø§Øª Ø®Ø§Øµ Ú©Ù‡ Ø¨Ø§ Ø·Ù„Ø§ Ø¯ÛŒØ¨Ø§ Ø¬Ø§ÙˆØ¯Ø§Ù†Ù‡ Ø´Ø¯Ù‡â€ŒØ§Ù†Ø¯",
    count: 10,
    color: "bg-emerald-500/10 text-emerald-600",
  },
];

const featuredArticles = [
  {
    slug: "how-to-stack-rings",
    title: "Ù‡Ù†Ø± Ø§Ø³ØªÚ© Ú©Ø±Ø¯Ù† Ø§Ù†Ú¯Ø´ØªØ±Ù‡Ø§: Ø±Ø§Ù‡Ù†Ù…Ø§ÛŒ Ú©Ø§Ù…Ù„",
    excerpt: "Ø§Ø² ØªØ±Ú©ÛŒØ¨ Ù…ØªØ§Ù„â€ŒÙ‡Ø§ ØªØ§ ØªÙˆØ§Ø²Ù† Ø¨ØµØ±ÛŒØ› Ù‡Ù…Ù‡ Ú†ÛŒØ² Ø¨Ø±Ø§ÛŒ Ø§ÛŒØ¬Ø§Ø¯ ÛŒÚ© Ø§Ø³ØªÚ© Ø§Ù†Ú¯Ø´ØªØ± Ù…Ù†Ø­ØµØ± Ø¨Ù‡ ÙØ±Ø¯ Ùˆ Ø²ÛŒØ¨Ø§.",
    category: "Ø±Ø§Ù‡Ù†Ù…Ø§ÛŒ Ø§Ø³ØªØ§ÛŒÙ„",
    date: "Û±Û´Û°Û³/Û°Û¸/Û²Û°",
    readTime: "Ûµ Ø¯Ù‚ÛŒÙ‚Ù‡",
    image: "/images/lifestyle/ring-stacking.jpg",
    featured: true,
  },
  {
    slug: "bridal-jewelry-guide-1403",
    title: "Ø±Ø§Ù‡Ù†Ù…Ø§ÛŒ Ú©Ø§Ù…Ù„ Ø¬ÙˆØ§Ù‡Ø±Ø§Øª Ø¹Ø±ÙˆØ³ Û±Û´Û°Û³: ØªØ±Ù†Ø¯Ù‡Ø§ Ùˆ Ú©Ù„Ø§Ø³ÛŒÚ©â€ŒÙ‡Ø§",
    excerpt: "Ù…Ø¬Ù…ÙˆØ¹Ù‡ Ø¹Ø±ÙˆØ³ Ù…Ø¯Ø±Ù†ØŒ Ù…ÛŒÙ†ÛŒÙ…Ø§Ù„ØŒ ÛŒØ§ Ú©Ù„Ø§Ø³ÛŒÚ©ØŸ Ø¨Ø±Ø±Ø³ÛŒ ØªØ±Ù†Ø¯Ù‡Ø§ÛŒ Ø³Ø§Ù„ Ùˆ Ù†Ú©Ø§Øª Ø§Ù†ØªØ®Ø§Ø¨ Ø³Øª Ø·Ù„Ø§ÛŒ Ø¹Ø±ÙˆØ³.",
    category: "ØªÙ‚ÙˆÛŒÙ… Ù…Ù†Ø§Ø³Ø¨Øªâ€ŒÙ‡Ø§",
    date: "Û±Û´Û°Û³/Û°Û¸/Û±Û°",
    readTime: "Û¸ Ø¯Ù‚ÛŒÙ‚Ù‡",
    image: "/images/lifestyle/bridal-guide.jpg",
    featured: true,
  },
  {
    slug: "gold-care-guide",
    title: "Ù…Ø±Ø§Ù‚Ø¨Øª Ø§Ø² Ø·Ù„Ø§: Û· Ù†Ú©ØªÙ‡ Ø·Ù„Ø§ÛŒÛŒ Ø¨Ø±Ø§ÛŒ Ø­ÙØ¸ Ø¯Ø±Ø®Ø´Ø´ Ù…Ø¯Ø§Ù…â€ŒØ§Ù„Ø¹Ù…Ø±",
    excerpt: "ØªÙ…ÛŒØ²Ú©Ø§Ø±ÛŒØŒ Ù†Ú¯Ù‡Ø¯Ø§Ø±ÛŒØŒ Ùˆ Ø¬Ù„ÙˆÚ¯ÛŒØ±ÛŒ Ø§Ø² Ø¢Ø³ÛŒØ¨Ø› Ø±Ø§Ù‡Ú©Ø§Ø±Ù‡Ø§ÛŒ Ø³Ø§Ø¯Ù‡ Ø¨Ø±Ø§ÛŒ Ø§ÛŒÙ†Ú©Ù‡ Ø·Ù„Ø§Ù‡Ø§ÛŒØªØ§Ù† Ù‡Ù…ÛŒØ´Ù‡ Ø¯Ø±Ø®Ø´Ø§Ù† Ø¨Ù…Ø§Ù†Ù†Ø¯.",
    category: "Ø±Ø§Ù‡Ù†Ù…Ø§ÛŒ Ø§Ø³ØªØ§ÛŒÙ„",
    date: "Û±Û´Û°Û³/Û°Û·/Û²Ûµ",
    readTime: "Û´ Ø¯Ù‚ÛŒÙ‚Ù‡",
    image: "/images/lifestyle/gold-care.jpg",
  },
  {
    slug: "behind-scenes-omega-collection",
    title: "Ø¨ÛŒÙ‡Ø§ÛŒÙ†Ø¯ ØµØ­Ù†Ù‡: Ú©Ø§Ù„Ú©Ø´Ù† Ø§Ù…Ú¯Ø§ - Ø§Ø² Ø·Ø±Ø§Ø­ÛŒ ØªØ§ ØªÙˆÙ„ÛŒØ¯",
    excerpt: "Ø³ÙØ± Ø¨Ù‡ Ù‚Ù„Ø¨ Ú©Ø§Ø±Ú¯Ø§Ù‡ Ø¯ÛŒØ¨Ø§ Ø¨Ø±Ø§ÛŒ Ø´Ù†Ø§Ø®Øª ÙØ±Ø¢ÛŒÙ†Ø¯ Ø®Ù„Ù‚ Ú©Ø§Ù„Ú©Ø´Ù† Ø§Ù…Ú¯Ø§Ø› Ø¯Ù‚ØªØŒ ÙÙ†â€ŒØ¢ÙˆØ±ÛŒ Ùˆ Ù‡Ù†Ø± Ø·Ù„Ø§Ú©Ø§Ø±ÛŒ.",
    category: "Ø¨ÛŒÙ‡Ø§ÛŒÙ†Ø¯ ØµØ­Ù†Ù‡",
    date: "Û±Û´Û°Û³/Û°Û·/Û±Û²",
    readTime: "Û¶ Ø¯Ù‚ÛŒÙ‚Ù‡",
    image: "/images/lifestyle/omega-behind.jpg",
  },
  {
    slug: "pearl-jewelry-trends",
    title: "Ù…Ø±ÙˆØ§Ø±ÛŒØ¯ Ø¯Ø± Ù…Ø¯ Û±Û´Û°Û³: Ú©Ù„Ø§Ø³ÛŒÚ©ÛŒØª Ø¨Ø§ Ù„Ù…Ø³Ù‡ Ù…Ø¯Ø±Ù†",
    excerpt: "Ú†Ø±Ø§ Ù…Ø±ÙˆØ§Ø±ÛŒØ¯ Ù‡Ù…ÛŒØ´Ù‡ Ø¯Ø± ØªØ±Ù†Ø¯ Ø§Ø³ØªØŸ Ø¨Ø±Ø±Ø³ÛŒ Ù…Ø¯Ù„â€ŒÙ‡Ø§ÛŒ Ø±ÙˆØ²ØŒ Ø§Ø² ÛŒÙ‚Ù‡â€ŒÚ©Ø´ÛŒ í´ëž˜ì‹ ØªØ§ Ø·Ø±Ø§Ø­ÛŒâ€ŒÙ‡Ø§ÛŒ Ù…Ø¹Ù…Ø§Ø±ÛŒ.",
    category: "Ø±Ø§Ù‡Ù†Ù…Ø§ÛŒ Ø§Ø³ØªØ§ÛŒÙ„",
    date: "Û±Û´Û°Û³/Û°Û¶/Û³Û°",
    readTime: "Ûµ Ø¯Ù‚ÛŒÙ‚Ù‡",
    image: "/images/lifestyle/pearl-trends.jpg",
  },
  {
    slug: "customer-story-wedding-anniversary",
    title: "Ø¯Ø§Ø³ØªØ§Ù† Ù…Ø±ÛŒÙ… Ùˆ Ø¢Ø±Ø´: Ø³Ø§Ù„Ú¯Ø±Ø¯ Ø¯Ù‡Ù… Ø¨Ø§ Ù†ÛŒÙ…â€ŒØ³Øª Ù…Ø±ÙˆØ§Ø±ÛŒØ¯ÛŒ",
    excerpt: "Ú†Ú¯ÙˆÙ†Ú¯ÛŒ Ø§Ù†ØªØ®Ø§Ø¨ Ú©Ø§Ø¯ÙˆÛŒ Ø§ÛŒØ¯Ù‡â€ŒØ¢Ù„ Ø¨Ø±Ø§ÛŒ Ø³Ø§Ù„Ú¯Ø±Ø¯ Ø§Ø²Ø¯ÙˆØ§Ø¬Ø› Ø§Ø² Ù…Ø´Ø§ÙˆØ±Ù‡ ØªØ§ Ù„Ø­Ø¸Ù‡ ØªØ­ÙˆÛŒÙ„ Ùˆ ÙˆØ§Ú©Ù†Ø´ Ø¹Ø±ÙˆØ³.",
    category: "Ø¯Ø§Ø³ØªØ§Ù† Ù…Ø´ØªØ±ÛŒØ§Ù†",
    date: "Û±Û´Û°Û³/Û°Û¶/Û±Ûµ",
    readTime: "Û´ Ø¯Ù‚ÛŒÙ‚Ù‡",
    image: "/images/lifestyle/customer-anniversary.jpg",
  },
];

const newsletterData = {
  title: "Ù‡Ù…ÛŒØ´Ù‡ Ø¯Ø± Ø¬Ø±ÛŒØ§Ù† Ø¨Ù…Ø§Ù†ÛŒØ¯",
  description: "Ø¬Ø¯ÛŒØ¯ØªØ±ÛŒÙ† Ù…Ù‚Ø§Ù„Ø§ØªØŒ ØªØ±Ù†Ø¯Ù‡Ø§ Ùˆ Ù¾ÛŒØ´Ù†Ù‡Ø§Ø¯Ù‡Ø§ÛŒ Ø§Ø®ØªØµØ§ØµÛŒ Ù…Ø³ØªÙ‚ÛŒÙ…Ø§Ù‹ Ø¯Ø± Ø§ÛŒÙ†Ø¨Ø§Ú©Ø³ Ø´Ù…Ø§. Ø¨Ø¯ÙˆÙ† Ø§Ø³Ù¾Ù…ØŒ ÙÙ‚Ø· Ù…Ø­ØªÙˆØ§ÛŒ Ø¨Ø§Ø§Ø±Ø²Ø´.",
};

export default function LifestylePage() {
  return (
    <div className="bg-bg-primary">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <nav aria-label="Ù…Ø³ÛŒØ± ØµÙØ­Ù‡" className="mb-6 text-xs text-text-secondary">
          <Link href="/" className="hover:text-deep-rose-gold">Ø®Ø§Ù†Ù‡</Link>
          <span aria-hidden="true"> / </span>
          <span className="text-text-primary">Ù„Ø§ÛŒÙâ€ŒØ§Ø³ØªØ§ÛŒÙ„</span>
        </nav>
        <div className="max-w-3xl">
          <p className="text-[11px] font-medium tracking-[0.28em] text-deep-rose-gold">DIBA GOLD GALLERY</p>
          <h1 className="mt-4 font-[family-name:var(--font-vazir)] text-3xl font-semibold leading-tight text-text-primary sm:text-4xl lg:text-5xl">
            Ù„Ø§ÛŒÙâ€ŒØ§Ø³ØªØ§ÛŒÙ„ Ø¯ÛŒØ¨Ø§
          </h1>
          <p className="mt-5 text-sm leading-8 text-text-secondary sm:text-base">
            ÙØ±Ø§ØªØ± Ø§Ø² Ø¬ÙˆØ§Ù‡Ø±Ø§Øª: Ø§Ù„Ù‡Ø§Ù…â€ŒØ¨Ø®Ø´ÛŒØŒ Ø±Ø§Ù‡Ù†Ù…Ø§ÛŒÛŒ Ùˆ Ø±ÙˆØ§ÛŒØª Ø²ÛŒØ¨Ø§ÛŒÛŒ Ø¨Ø±Ø§ÛŒ Ù„Ø­Ø¸Ø§Øª Ø®Ø§Øµ Ø²Ù†Ø¯Ú¯ÛŒ Ø´Ù…Ø§.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8" aria-label="Ø¯Ø³ØªÙ‡â€ŒØ¨Ù†Ø¯ÛŒ Ù…Ø­ØªÙˆØ§">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {lifestyleCategories.map((cat) => (
            <Link
              key={cat.slug}
              href="/blog"
              className="group relative rounded-2xl border border-border bg-surface p-6 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1 hover:border-accent/50"
            >
              <div
                className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${cat.color}`}
              >
                <cat.icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-lg font-semibold text-text-primary group-hover:text-deep-rose-gold transition-colors">
                {cat.title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-text-secondary line-clamp-2">{cat.description}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs font-medium text-deep-rose-gold">{cat.count} Ù…Ø·Ù„Ø¨</span>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-deep-rose-gold group-hover:translate-x-1 transition-transform">
                  Ù…Ø·Ø§Ù„Ø¹Ù‡
                  <span aria-hidden="true">â†</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 sm:pb-14 lg:px-8" aria-label="Ù…Ù‚Ø§Ù„Ø§Øª ÙˆÛŒÚ˜Ù‡">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-semibold text-text-primary">Ù…Ù‚Ø§Ù„Ø§Øª ÙˆÛŒÚ˜Ù‡</h2>
            <p className="mt-1 text-sm text-text-secondary">Ø§Ù†ØªØ®Ø§Ø¨â€ŒÙ‡Ø§ÛŒç·¨é›† ØªÛŒÙ… Ø¯ÛŒØ¨Ø§ Ø¨Ø±Ø§ÛŒ Ø´Ù…Ø§</p>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-deep-rose-gold hover:text-text-primary transition-colors"
          >
            Ù‡Ù…Ù‡ Ù…Ù‚Ø§Ù„Ø§Øª
            <span aria-hidden="true">â†</span>
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredArticles.map((article, index) => (
            <article
              key={article.slug}
              className={`relative rounded-2xl border border-border bg-surface overflow-hidden shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${article.featured ? "lg:col-span-2" : ""}`}
            >
              {article.featured && index === 0 ? (
                <>
                  <div className="absolute top-3 start-3 z-10">
                    <span className="inline-flex items-center gap-1 rounded-full bg-deep-rose-gold px-2.5 py-1 text-[10px] font-medium text-on-dark">
                      <SparklesIcon className="h-3 w-3" aria-hidden="true" />
                      ÙˆÛŒÚ˜Ù‡
                    </span>
                  </div>
                  <div className="relative aspect-[16/9] lg:aspect-[4/3]">
                    <SafeImage
                      src={article.image}
                      alt={article.title}
                      fill
                      priority
                      sizes="(min-width: 1024px) 66vw, 100vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-text-primary/70 via-transparent to-transparent" />
                  </div>
                  <div className="absolute inset-0 p-6 flex flex-col justify-end">
                    <span className="text-xs font-medium text-white/80 uppercase tracking-[0.15em]">{article.category}</span>
                    <h3 className="mt-2 text-xl font-semibold text-white sm:text-2xl lg:text-3xl line-clamp-2">{article.title}</h3>
                    <p className="mt-3 text-sm text-white/80 line-clamp-2">{article.excerpt}</p>
                    <div className="mt-4 flex items-center gap-4 text-xs text-white/70">
                      <time dateTime={article.date.replace(/\//g, "-")}>{article.date}</time>
                      <span>{article.readTime}</span>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <SafeImage
                      src={article.image}
                      alt={article.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-xs font-medium text-deep-rose-gold uppercase tracking-[0.15em]">{article.category}</span>
                    <h3 className="mt-2 text-base font-semibold text-text-primary line-clamp-2 group-hover:text-deep-rose-gold transition-colors">
                      {article.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-text-secondary line-clamp-2">{article.excerpt}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center gap-3 text-xs text-text-secondary">
                        <time dateTime={article.date.replace(/\//g, "-")}>{article.date}</time>
                        <span>{article.readTime}</span>
                      </div>
                      <Link
                        href={`/blog/${article.slug}`}
                        className="inline-flex items-center gap-1 text-sm font-medium text-deep-rose-gold hover:text-text-primary transition-colors"
                      >
                        Ù…Ø·Ø§Ù„Ø¹Ù‡
                        <span aria-hidden="true">â†</span>
                      </Link>
                    </div>
                  </div>
                </>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8" aria-label="Ø®Ø¨Ø±Ù†Ø§Ù…Ù‡">
        <div className="rounded-2xl border border-border bg-gradient-to-br from-deep-teal/10 to-deep-rose-gold/10 p-6 sm:p-8 lg:p-10 text-center">
          <h2 className="text-2xl font-semibold text-text-primary sm:text-3xl">{newsletterData.title}</h2>
          <p className="mt-3 max-w-2xl mx-auto text-sm leading-8 text-text-secondary">{newsletterData.description}</p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/blog"
              className="inline-flex h-11 items-center justify-center rounded-xl bg-deep-teal px-6 text-sm font-medium text-on-dark transition-colors duration-200 hover:bg-deep-rose-gold"
            >
              Ù…Ø´Ø§Ù‡Ø¯Ù‡ Ù…Ù‚Ø§Ù„Ø§Øª Ø¨Ù„Ø§Ú¯
            </Link>
            <a
              href="https://instagram.com/diba_gold_gallery"
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-border bg-surface px-6 text-sm font-medium text-text-primary transition-colors duration-200 hover:border-accent hover:bg-bg-primary"
            >
              Ø¯Ù†Ø¨Ø§Ù„ Ú©Ø±Ø¯Ù† Ø¯Ø± Ø§ÛŒÙ†Ø³ØªØ§Ú¯Ø±Ø§Ù…
            </a>
          </div>
          <p className="mt-4 text-[11px] text-text-secondary">Ø¨Ø§ Ø«Ø¨Øªâ€ŒÙ†Ø§Ù…ØŒ Ø´Ù…Ø§ Ø¨Ø§ <Link href="/privacy" className="underline hover:text-deep-rose-gold">Ù‚ÙˆØ§Ù†ÛŒÙ† Ø­ÙØ¸ Ø­Ø±ÛŒÙ… Ø®ØµÙˆØµÛŒ</Link> Ù…ÙˆØ§ÙÙ‚Øª Ù…ÛŒâ€ŒÚ©Ù†ÛŒØ¯.</p>
        </div>
      </section>
    </div>
  );
}