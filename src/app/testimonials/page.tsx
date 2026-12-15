import Link from "next/link";
import { SafeImage } from "@/components/ui/SafeImage";
import { StarIcon } from "@/components/ui/icons";

export const metadata = {
  title: "Ù…Ø´ØªØ±ÛŒâ€ŒÙ‡Ø§",
  description: "Ù†Ø¸Ø±Ø§Øª Ùˆ ØªØ¬Ø±Ø¨ÛŒØ§Øª Ù…Ø´ØªØ±ÛŒØ§Ù† Ø±Ø§Ø¶ÛŒ Ø¯ÛŒØ¨Ø§ Ú¯Ø§Ù„Ø±ÛŒØ› Ø§Ø¹ØªÙ…Ø§Ø¯ØŒ Ú©ÛŒÙÛŒØª Ùˆ Ø±Ø¶Ø§ÛŒØª Ø¯Ø± Ø§Ù†ØªØ®Ø§Ø¨ Ø·Ù„Ø§ Ùˆ Ø¬ÙˆØ§Ù‡Ø±Ø§Øª Û±Û¸ Ø¹ÛŒØ§Ø±.",
};

const testimonials = [
  {
    id: 1,
    name: "Ù…Ø±ÛŒÙ… Ø­Ø³ÛŒÙ†ÛŒ",
    location: "ØªÙ‡Ø±Ø§Ù†",
    date: "Û±Û´Û°Û³/Û°Û¸/Û±Ûµ",
    rating: 5,
    text: "Ø§Ù†Ú¯Ø´ØªØ± Ø§Ù„Ù…Ø§Ø³ÛŒ Ú©Ù‡ Ø§Ø² Ø¯ÛŒØ¨Ø§ Ú¯Ø§Ù„Ø±ÛŒ Ø®Ø±ÛŒØ¯Ø§Ø±ÛŒ Ú©Ø±Ø¯Ù… ÙÙˆÙ‚â€ŒØ§Ù„Ø¹Ø§Ø¯Ù‡ Ø²ÛŒØ¨Ø§ Ùˆ Ø¨Ø§ Ú©ÛŒÙÛŒØª Ø¹Ø§Ù„ÛŒ Ø¨ÙˆØ¯. Ù…Ø´Ø§ÙˆØ±Ù‡ Ø­Ø¶ÙˆØ±ÛŒ Ø¨Ø³ÛŒØ§Ø± ØµØ¨ÙˆØ±Ø§Ù†Ù‡ Ùˆ Ø­Ø±ÙÙ‡â€ŒØ§ÛŒ Ø¨ÙˆØ¯. Ø¨Ø³ØªÙ‡â€ŒØ¨Ù†Ø¯ÛŒ Ù‡Ù… ÙÙˆÙ‚â€ŒØ§Ù„Ø¹Ø§Ø¯Ù‡ Ø´ÛŒÚ© Ùˆ Ù„ÙˆÚ©Ø³. Ù‚Ø·Ø¹Ø§Ù‹ Ø¨Ø±Ø§ÛŒ Ø®Ø±ÛŒØ¯Ù‡Ø§ÛŒ Ø¨Ø¹Ø¯ÛŒ Ù…Ø±Ø§Ø¬Ø¹Ù‡ Ù…ÛŒâ€ŒÚ©Ù†Ù….",
    product: "Ø§Ù†Ú¯Ø´ØªØ± Ø§Ù„Ù…Ø§Ø³ ØªÚ© Ù†Ú¯ÛŒÙ†",
    verified: true,
    avatar: "/images/testimonials/maryam.jpg",
  },
  {
    id: 2,
    name: "Ø§Ø­Ù…Ø¯ Ø±Ø¶Ø§ÛŒÛŒ",
    location: "Ù‚Ø²ÙˆÛŒÙ†",
    date: "Û±Û´Û°Û³/Û°Û·/Û²Û²",
    rating: 5,
    text: "Ø¨Ø±Ø§ÛŒ Ø³Ø§Ù„Ú¯Ø±Ø¯ Ø§Ø²Ø¯ÙˆØ§Ø¬ Ú¯Ø±Ø¯Ù†Ø¨Ù†Ø¯ Ù…Ø±ÙˆØ§Ø±ÛŒØ¯ÛŒ Ø®Ø±ÛŒØ¯Ù…. Ú©ÛŒÙÛŒØª Ù…Ø±ÙˆØ§Ø±ÛŒØ¯Ù‡Ø§ Ùˆ Ø¸Ø±Ø§ÙØª Ú©Ø§Ø± Ø·Ù„Ø§ ÙˆØ§Ù‚Ø¹Ø§Ù‹ Ù‚Ø§Ø¨Ù„ ØªØ­Ø³ÛŒÙ† Ø§Ø³Øª. ØªÛŒÙ… Ø¯ÛŒØ¨Ø§ Ø¯Ø± Ø§Ù†ØªØ®Ø§Ø¨ Ø³Ø§ÛŒØ² Ùˆ Ù…Ø¯Ù„ Ú©Ø§Ù…Ù„ Ø±Ø§Ù‡Ù†Ù…Ø§ÛŒÛŒ Ú©Ø±Ø¯Ù†Ø¯. ØªØ¬Ø±Ø¨Ù‡ Ø®Ø±ÛŒØ¯ ÙÙˆÙ‚â€ŒØ§Ù„Ø¹Ø§Ø¯Ù‡â€ŒØ§ÛŒ Ø¨ÙˆØ¯.",
    product: "Ú¯Ø±Ø¯Ù†Ø¨Ù†Ø¯ Ù…Ø±ÙˆØ§Ø±ÛŒØ¯ Ú©Ø´ÛŒØ¯Ù‡",
    verified: true,
    avatar: "/images/testimonials/ahmad.jpg",
  },
  {
    id: 3,
    name: "ÙØ§Ø·Ù…Ù‡ Ù…Ø­Ù…Ø¯ÛŒ",
    location: "Ù…Ø´Ù‡Ø¯",
    date: "Û±Û´Û°Û³/Û°Û¶/Û±Û°",
    rating: 5,
    text: "Ø³Øª Ú¯ÙˆØ´ÙˆØ§Ø±Ù‡ Ùˆ Ú¯Ø±Ø¯Ù†Ø¨Ù†Ø¯ (Ù†ÛŒÙ…â€ŒØ³Øª) Ø¨Ø±Ø§ÛŒ Ù…Ø§Ø¯Ø±Ù… Ø¯Ø± Ø±ÙˆØ² Ù…Ø§Ø¯Ø± Ø®Ø±ÛŒØ¯Ø§Ø±ÛŒ Ú©Ø±Ø¯Ù…. Ù…Ø§Ø¯Ø±Ù… Ø¹Ø§Ø´Ù‚Ø´ Ø´Ø¯! Ø·Ø±Ø§Ø­ÛŒ klasik Ùˆ Ø¯Ø± Ø¹ÛŒÙ† Ø­Ø§Ù„ Ù…Ø¯Ø±Ù†ØŒ Ø¹ÛŒØ§Ø± Û±Û¸ Ø¨Ø§ Ú¯ÙˆØ§Ù‡ÛŒâ€ŒÙ†Ø§Ù…Ù‡ Ø±Ø³Ù…ÛŒ. Ø§Ø±Ø³Ø§Ù„ Ù‡Ù… Ø¨Ø³ÛŒØ§Ø± Ø³Ø±ÛŒØ¹ Ùˆ Ø§ÛŒÙ…Ù† Ø¨ÙˆØ¯.",
    product: "Ù†ÛŒÙ…â€ŒØ³Øª Ù…Ø±ÙˆØ§Ø±ÛŒØ¯ÛŒ",
    verified: true,
    avatar: "/images/testimonials/fatemeh.jpg",
  },
  {
    id: 4,
    name: "Ø±Ø¶Ø§ Ú©Ø±ÛŒÙ…ÛŒ",
    location: "Ø§ØµÙÙ‡Ø§Ù†",
    date: "Û±Û´Û°Û³/Û°Ûµ/Û²Û¸",
    rating: 5,
    text: "Ø¨Ù‡ Ø¹Ù†ÙˆØ§Ù† ÛŒÚ© Ù…Ø±Ø¯ØŒ Ù‡Ù…ÛŒØ´Ù‡ Ø®Ø±ÛŒØ¯ Ø·Ù„Ø§ Ø¨Ø±Ø§ÛŒÙ… Ú†Ø§Ù„Ø´ Ø¨ÙˆØ¯. Ø¯Ø± Ø¯ÛŒØ¨Ø§ Ù…Ø¬Ù…ÙˆØ¹Ù‡ Ù…Ø±Ø¯Ø§Ù†Ù‡ Ø¨Ø³ÛŒØ§Ø± Ù…ØªÙ†ÙˆØ¹ Ùˆ Ø´ÛŒÚ©ÛŒ Ø¯Ø§Ø±Ù†Ø¯. Ø§Ù†Ú¯Ø´ØªØ± Ù¾Ù‡Ù† Ø·Ù„Ø§ Ú©Ù‡ Ø®Ø±ÛŒØ¯Ø§Ø±ÛŒ Ú©Ø±Ø¯Ù… ÙˆØ²Ù† Ùˆ Ú©ÛŒÙÛŒØªÛŒ Ø¹Ø§Ù„ÛŒ Ø¯Ø§Ø±Ø¯. Ù…Ø´Ø§ÙˆØ±Ù‡ Ú©Ø§Ù…Ù„Ø§Ù‹ Ù…Ø±Ø¯Ø§Ù†Ù‡ Ùˆ Ù…Ø­ØªØ±Ù…Ø§Ù†Ù‡ Ø¨ÙˆØ¯.",
    product: "Ø§Ù†Ú¯Ø´ØªØ± Ù…Ø±Ø¯Ø§Ù†Ù‡ Ù¾Ù‡Ù†",
    verified: true,
    avatar: "/images/testimonials/reza.jpg",
  },
  {
    id: 5,
    name: "Ø³Ø§Ø±Ø§ Ù†Ø¹Ù…ØªÛŒ",
    location: "Ø´ÛŒØ±Ø§Ø²",
    date: "Û±Û´Û°Û³/Û°Û´/Û±Û¸",
    rating: 5,
    text: "Ú†Ø±Ù…â€ŒÙ‡Ø§ÛŒ Ø¢ÙˆÛŒØ² (Ú†Ø§Ø±Ù…) Ù…Ø¬Ù…ÙˆØ¹Ù‡ ÙÙˆÙ‚â€ŒØ§Ù„Ø¹Ø§Ø¯Ù‡â€ŒØ§ÛŒ Ø¯Ø§Ø±Ù†Ø¯. Ø¨Ø±Ø§ÛŒ Ø¨Ø±ÛŒØ³Ù„ÛŒØª Ø®ÙˆØ¯ Ú†Ù†Ø¯ ØªØ§ Ú†Ø§Ø±Ù… Ø®Ø±ÛŒØ¯Ù… Ú©Ù‡ Ù‡Ø± Ú©Ø¯Ø§Ù… Ø¯Ø§Ø³ØªØ§Ù† Ø®Ø§Øµ Ø®ÙˆØ¯ Ø±Ø§ Ø¯Ø§Ø±Ù†Ø¯. Ú©ÛŒÙÛŒØª Ø·Ù„Ø§ Ùˆ Ø¬Ø²Ø¦ÛŒØ§Øª Ú©Ø§Ø± ÙÙˆÙ‚â€ŒØ§Ù„Ø¹Ø§Ø¯Ù‡ Ø§Ø³Øª. Ú©Ø§Ø¯ÙˆÛŒ Ø§ÛŒØ¯Ù‡â€ŒØ¢Ù„ Ø¨Ø±Ø§ÛŒ Ø¯ÙˆØ³ØªØ§Ù†.",
    product: "Ú†Ø§Ø±Ù… Ù‚Ù„Ø¨ Ø·Ù„Ø§ / Ú†Ø§Ø±Ù… Ù¾Ø±Ù†Ø¯Ù‡",
    verified: true,
    avatar: "/images/testimonials/sara.jpg",
  },
  {
    id: 6,
    name: "Ø¹Ù„ÛŒ Ùˆ Ø²Ù‡Ø±Ø§",
    location: "Ú©Ø±Ø¬",
    date: "Û±Û´Û°Û³/Û°Û³/Û°Ûµ",
    rating: 5,
    text: "Ø­Ù„Ù‚Ù‡ Ù†Ø§Ù…Ø²Ø¯ÛŒ Ùˆ Ø§Ø²Ø¯ÙˆØ§Ø¬ Ø±Ø§ Ø§Ø² Ø¯ÛŒØ¨Ø§ Ú¯Ø§Ù„Ø±ÛŒ Ø³ÙØ§Ø±Ø´ Ø¯Ø§Ø¯ÛŒÙ…. ØªÛŒÙ… Ø·Ø±Ø§Ø­ÛŒ Ø¨Ø§ ØµØ¨Ø± Ú©Ø§Ù…Ù„ Ù…Ø¯Ù„â€ŒÙ‡Ø§ Ø±Ø§ Ø¨Ø±Ø±Ø³ÛŒ Ú©Ø±Ø¯Ù†Ø¯ Ùˆ Ù†Ù‡Ø§ÛŒØªØ§Ù‹ ÛŒÚ© Ø·Ø±Ø­ Ù…Ù†Ø­ØµØ± Ø¨Ù‡ ÙØ±Ø¯ Ø¨Ø±Ø§ÛŒ Ù…Ø§ Ø³Ø§Ø®ØªÙ†Ø¯. Ú©ÛŒÙÛŒØª Ø§Ù„Ù…Ø§Ø³ Ùˆ Ø·Ù„Ø§ Ø¨ÛŒâ€ŒÙ†Ø¸ÛŒØ±. Ù…Ù…Ù†ÙˆÙ† Ø§Ø² ØªÛŒÙ… Ø¯ÛŒØ¨Ø§.",
    product: "Ø­Ù„Ù‚Ù‡ Ù†Ø§Ù…Ø²Ø¯ÛŒ Ø³ÙØ§Ø±Ø´ÛŒ",
    verified: true,
    avatar: "/images/testimonials/ali-zahra.jpg",
  },
];

const stats = [
  { value: "Û²ÛµÛ°Û°+", label: "Ù…Ø´ØªØ±ÛŒ Ø±Ø§Ø¶ÛŒ" },
  { value: "Û´.Û¹/Ûµ", label: "Ù…ÛŒØ§Ù†Ú¯ÛŒÙ† Ø§Ù…ØªÛŒØ§Ø²" },
  { value: "Û¹Û¸Ùª", label: "Ù†Ø±Ø® Ø±Ø¶Ø§ÛŒØª" },
  { value: "Û±Û°+ Ø³Ø§Ù„", label: "ØªØ¬Ø±Ø¨Ù‡ Ùˆ Ø§Ø¹ØªÙ…Ø§Ø¯" },
];

export default function TestimonialsPage() {
  return (
    <div className="bg-bg-primary">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <nav aria-label="Ù…Ø³ÛŒØ± ØµÙØ­Ù‡" className="mb-6 text-xs text-text-secondary">
          <Link href="/" className="hover:text-deep-rose-gold">Ø®Ø§Ù†Ù‡</Link>
          <span aria-hidden="true"> / </span>
          <span className="text-text-primary">Ù…Ø´ØªØ±ÛŒâ€ŒÙ‡Ø§</span>
        </nav>
        <div className="max-w-3xl">
          <p className="text-[11px] font-medium tracking-[0.28em] text-deep-rose-gold">DIBA GOLD GALLERY</p>
          <h1 className="mt-4 font-[family-name:var(--font-vazir)] text-3xl font-semibold leading-tight text-text-primary sm:text-4xl lg:text-5xl">
            Ø¨Ø§Ø²Ø®ÙˆØ±Ø¯ Ù…Ø´ØªØ±ÛŒØ§Ù†
          </h1>
          <p className="mt-5 text-sm leading-8 text-text-secondary sm:text-base">
            Ø§Ø¹ØªÙ…Ø§Ø¯ Ø´Ù…Ø§ØŒ Ø¨Ø²Ø±Ú¯ØªØ±ÛŒÙ† Ø³Ø±Ù…Ø§ÛŒÙ‡ Ù…Ø§Ø³Øª. ØªØ¬Ø±Ø¨Ù‡â€ŒÙ‡Ø§ÛŒ ÙˆØ§Ù‚Ø¹ÛŒ Ø§Ø² Ú©Ø³Ø§Ù†ÛŒ Ú©Ù‡ Ø¯ÛŒØ¨Ø§ Ø±Ø§ Ø¨Ø±Ø§ÛŒ Ù„Ø­Ø¸Ø§Øª Ø®Ø§Øµ Ø®ÙˆØ¯ Ø§Ù†ØªØ®Ø§Ø¨ Ú©Ø±Ø¯Ù‡â€ŒØ§Ù†Ø¯.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8" aria-label="Ø¢Ù…Ø§Ø± Ø§Ø¹ØªÙ…Ø§Ø¯">
        <div className="grid gap-4 md:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-border bg-surface p-6 text-center shadow-sm transition-shadow duration-200 hover:shadow-md"
            >
              <p className="font-[family-name:var(--font-vazir)] text-3xl font-bold text-text-primary sm:text-4xl lg:text-5xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-text-secondary">{stat.label}</p>
              {index < stats.length - 1 && (
                <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 h-8 w-px bg-border" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 sm:pb-14 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.id}
              className="relative rounded-2xl border border-border bg-surface p-6 shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon
                    key={i}
                    className={`h-4 w-4 ${i < testimonial.rating ? "fill-current text-amber-500" : "text-border"}`}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <blockquote className="mt-4 text-sm leading-7 text-text-secondary">
                &ldquo;{testimonial.text}&rdquo;
              </blockquote>
              <footer className="mt-6 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-bg-primary overflow-hidden ring-1 ring-border flex-shrink-0">
                  <SafeImage
                    src={testimonial.avatar}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="40px"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-text-primary truncate">{testimonial.name}</p>
                  <p className="text-[11px] text-text-secondary">
                    {testimonial.location} Â· {testimonial.date}
                  </p>
                </div>
                {testimonial.verified && (
                  <span className="ms-auto inline-flex h-5 items-center rounded-full bg-emerald-100 px-2 text-[10px] font-medium text-emerald-700">
                    ØªØ§ÛŒÛŒØ¯ Ø´Ø¯Ù‡
                  </span>
                )}
              </footer>
              <div className="mt-4 pt-4 border-t border-border">
                <span className="inline-flex items-center gap-1 rounded-full bg-bg-primary px-2.5 py-1 text-[11px] text-text-secondary">
                  Ø®Ø±ÛŒØ¯: <span className="font-medium text-text-primary">{testimonial.product}</span>
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-border bg-bg-secondary p-8 text-center">
          <p className="text-sm text-text-secondary">
            Ø´Ù…Ø§ Ù‡Ù… ØªØ¬Ø±Ø¨Ù‡ Ø®Ø±ÛŒØ¯ Ø®ÙˆØ¯ Ø±Ø§ Ø¨Ù‡ Ø§Ø´ØªØ±Ø§Ú© Ø¨Ú¯Ø°Ø§Ø±ÛŒØ¯
          </p>
          <Link
            href="/contact"
            className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-deep-teal px-6 py-3 text-sm font-medium text-on-dark transition-colors duration-200 hover:bg-deep-rose-gold"
          >
            Ø§Ø±Ø³Ø§Ù„ Ù†Ø¸Ø±
          </Link>
        </div>
      </section>
    </div>
  );
}