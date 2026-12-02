import Link from "next/link";
import { SafeImage } from "@/components/ui/SafeImage";

export const metadata = {
  title: "گالری",
  description: "گالری تصاویر دیبا گالری؛ نمایشگاه، فروشگاه، و لحظات ویژه از دنیای طلا و جواهرات ۱۸ عیار.",
};

const gallerySections = [
  {
    title: "فضای نمایشگاه",
    description: "تصاویر از فضای مدرن و شیک نمایشگاه دیبا گالری در قزوین",
    images: [
      "/images/gallery/showroom-1.jpg",
      "/images/gallery/showroom-2.jpg",
      "/images/gallery/showroom-3.jpg",
      "/images/gallery/showroom-4.jpg",
    ],
  },
  {
    title: "نمایشگاه‌های تخصصی",
    description: "حضور دیبا در نمایشگاه‌های جواهرات و طلا",
    images: [
      "/images/gallery/exhibition-1.jpg",
      "/images/gallery/exhibition-2.jpg",
      "/images/gallery/exhibition-3.jpg",
    ],
  },
  {
    title: "بسته‌بندی و انباکس",
    description: "تجربه باز کردن بسته‌های خاص و لوکس دیبا",
    images: [
      "/images/gallery/unboxing-1.jpg",
      "/images/gallery/unboxing-2.jpg",
      "/images/gallery/unboxing-3.jpg",
      "/images/gallery/unboxing-4.jpg",
    ],
  },
  {
    title: "بررسی‌های مشتری",
    description: "لحظات انتخاب و مشاوره با مشتریان راضی",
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
        <nav aria-label="مسیر صفحه" className="mb-6 text-xs text-text-secondary">
          <Link href="/" className="hover:text-deep-rose-gold">خانه</Link>
          <span aria-hidden="true"> / </span>
          <span className="text-text-primary">گالری</span>
        </nav>
        <div className="max-w-3xl">
          <p className="text-[11px] font-medium tracking-[0.28em] text-deep-rose-gold">DIBA GOLD GALLERY</p>
          <h1 className="mt-4 font-[family-name:var(--font-vazirmatn)] text-3xl font-semibold leading-tight text-text-primary sm:text-4xl lg:text-5xl">
            گالری تصاویر
          </h1>
          <p className="mt-5 text-sm leading-8 text-text-secondary sm:text-base">
            لحظات زیبا از دنیای طلا و جواهرات ۱۸ عیار دیبا؛ از فضای نمایشگاه تا بسته‌بندی‌های خاص و تجربه‌های مشتری.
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
                    alt={`${section.title} - تصویر ${imageIndex + 1}`}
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
            می‌خواهید تجربه خود را به اشتراک بگذارید؟
          </p>
          <Link
            href="/contact"
            className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-deep-teal px-6 py-3 text-sm font-medium text-on-dark transition-colors duration-200 hover:bg-deep-rose-gold"
          >
            تماس با ما
          </Link>
        </div>
      </section>
    </div>
  );
}