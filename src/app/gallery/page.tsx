import Link from "next/link";
import { SafeImage } from "@/components/ui/SafeImage";

export const metadata = {
  title: "Ú¯Ø§Ù„Ø±ÛŒ",
  description: "Ú¯Ø§Ù„Ø±ÛŒ ØªØµØ§ÙˆÛŒØ± Ø¯ÛŒØ¨Ø§ Ú¯Ø§Ù„Ø±ÛŒØ› Ù†Ù…Ø§ÛŒØ´Ú¯Ø§Ù‡ØŒ ÙØ±ÙˆØ´Ú¯Ø§Ù‡ØŒ Ùˆ Ù„Ø­Ø¸Ø§Øª ÙˆÛŒÚ˜Ù‡ Ø§Ø² Ø¯Ù†ÛŒØ§ÛŒ Ø·Ù„Ø§ Ùˆ Ø¬ÙˆØ§Ù‡Ø±Ø§Øª Û±Û¸ Ø¹ÛŒØ§Ø±.",
};

const gallerySections = [
  {
    title: "ÙØ¶Ø§ÛŒ Ù†Ù…Ø§ÛŒØ´Ú¯Ø§Ù‡",
    description: "ØªØµØ§ÙˆÛŒØ± Ø§Ø² ÙØ¶Ø§ÛŒ Ù…Ø¯Ø±Ù† Ùˆ Ø´ÛŒÚ© Ù†Ù…Ø§ÛŒØ´Ú¯Ø§Ù‡ Ø¯ÛŒØ¨Ø§ Ú¯Ø§Ù„Ø±ÛŒ Ø¯Ø± Ù‚Ø²ÙˆÛŒÙ†",
    images: [
      "/images/gallery/showroom-1.jpg",
      "/images/gallery/showroom-2.jpg",
      "/images/gallery/showroom-3.jpg",
      "/images/gallery/showroom-4.jpg",
    ],
  },
  {
    title: "Ù†Ù…Ø§ÛŒØ´Ú¯Ø§Ù‡â€ŒÙ‡Ø§ÛŒ ØªØ®ØµØµÛŒ",
    description: "Ø­Ø¶ÙˆØ± Ø¯ÛŒØ¨Ø§ Ø¯Ø± Ù†Ù…Ø§ÛŒØ´Ú¯Ø§Ù‡â€ŒÙ‡Ø§ÛŒ Ø¬ÙˆØ§Ù‡Ø±Ø§Øª Ùˆ Ø·Ù„Ø§",
    images: [
      "/images/gallery/exhibition-1.jpg",
      "/images/gallery/exhibition-2.jpg",
      "/images/gallery/exhibition-3.jpg",
    ],
  },
  {
    title: "Ø¨Ø³ØªÙ‡â€ŒØ¨Ù†Ø¯ÛŒ Ùˆ Ø§Ù†Ø¨Ø§Ú©Ø³",
    description: "ØªØ¬Ø±Ø¨Ù‡ Ø¨Ø§Ø² Ú©Ø±Ø¯Ù† Ø¨Ø³ØªÙ‡â€ŒÙ‡Ø§ÛŒ Ø®Ø§Øµ Ùˆ Ù„ÙˆÚ©Ø³ Ø¯ÛŒØ¨Ø§",
    images: [
      "/images/gallery/unboxing-1.jpg",
      "/images/gallery/unboxing-2.jpg",
      "/images/gallery/unboxing-3.jpg",
      "/images/gallery/unboxing-4.jpg",
    ],
  },
  {
    title: "Ø¨Ø±Ø±Ø³ÛŒâ€ŒÙ‡Ø§ÛŒ Ù…Ø´ØªØ±ÛŒ",
    description: "Ù„Ø­Ø¸Ø§Øª Ø§Ù†ØªØ®Ø§Ø¨ Ùˆ Ù…Ø´Ø§ÙˆØ±Ù‡ Ø¨Ø§ Ù…Ø´ØªØ±ÛŒØ§Ù† Ø±Ø§Ø¶ÛŒ",
    images: [
      "/images/gallery/customer-1.jpg",
      "/images/gallery/customer-2.jpg",
      "/images/gallery/customer-3.jpg",
    ],
  },
];

export default function GalleryPage() {
  return (
    <div className="bg-bg-primary">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <nav aria-label="Ù…Ø³ÛŒØ± ØµÙØ­Ù‡" className="mb-6 text-xs text-text-secondary">
          <Link href="/" className="hover:text-deep-rose-gold">Ø®Ø§Ù†Ù‡</Link>
          <span aria-hidden="true"> / </span>
          <span className="text-text-primary">Ú¯Ø§Ù„Ø±ÛŒ</span>
        </nav>
        <div className="max-w-3xl">
          <p className="text-[11px] font-medium tracking-[0.28em] text-deep-rose-gold">DIBA GOLD GALLERY</p>
          <h1 className="mt-4 font-[family-name:var(--font-vazir)] text-3xl font-semibold leading-tight text-text-primary sm:text-4xl lg:text-5xl">
            Ú¯Ø§Ù„Ø±ÛŒ ØªØµØ§ÙˆÛŒØ±
          </h1>
          <p className="mt-5 text-sm leading-8 text-text-secondary sm:text-base">
            Ù„Ø­Ø¸Ø§Øª Ø²ÛŒØ¨Ø§ Ø§Ø² Ø¯Ù†ÛŒØ§ÛŒ Ø·Ù„Ø§ Ùˆ Ø¬ÙˆØ§Ù‡Ø±Ø§Øª Û±Û¸ Ø¹ÛŒØ§Ø± Ø¯ÛŒØ¨Ø§Ø› Ø§Ø² ÙØ¶Ø§ÛŒ Ù†Ù…Ø§ÛŒØ´Ú¯Ø§Ù‡ ØªØ§ Ø¨Ø³ØªÙ‡â€ŒØ¨Ù†Ø¯ÛŒâ€ŒÙ‡Ø§ÛŒ Ø®Ø§Øµ Ùˆ ØªØ¬Ø±Ø¨Ù‡â€ŒÙ‡Ø§ÛŒ Ù…Ø´ØªØ±ÛŒ.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 sm:pb-14 lg:px-8">
        {gallerySections.map((section) => (
          <article key={section.title} className="mb-12">
            <header className="mb-6">
              <h2 className="text-xl font-semibold text-text-primary sm:text-2xl">{section.title}</h2>
              <p className="mt-2 text-sm text-text-secondary">{section.description}</p>
            </header>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {section.images.map((imageSrc, imageIndex) => (
                <div
                  key={`${section.title}-${imageIndex}`}
                  className="group relative aspect-square overflow-hidden rounded-2xl border border-border bg-bg-primary shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                >
                  <SafeImage
                    src={imageSrc}
                    alt={`${section.title} - ØªØµÙˆÛŒØ± ${imageIndex + 1}`}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-text-primary/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-end p-4">
                    <span className="text-white text-sm font-medium">{section.title}</span>
                  </div>
                </div>
              ))}
            </div>
          </article>
        ))}

        <div className="mt-12 rounded-2xl border border-border bg-surface p-8 text-center">
          <p className="text-sm text-text-secondary">
            Ù…ÛŒâ€ŒØ®ÙˆØ§Ù‡ÛŒØ¯ ØªØ¬Ø±Ø¨Ù‡ Ø®ÙˆØ¯ Ø±Ø§ Ø¨Ù‡ Ø§Ø´ØªØ±Ø§Ú© Ø¨Ú¯Ø°Ø§Ø±ÛŒØ¯ØŸ
          </p>
          <Link
            href="/contact"
            className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-deep-teal px-6 py-3 text-sm font-medium text-on-dark transition-colors duration-200 hover:bg-deep-rose-gold"
          >
            ØªÙ…Ø§Ø³ Ø¨Ø§ Ù…Ø§
          </Link>
        </div>
      </section>
    </div>
  );
}