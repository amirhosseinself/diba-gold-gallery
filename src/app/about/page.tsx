import Image from "next/image";
import Link from "next/link";

export const instant = false;

export const metadata = {
  title: "Ø¯Ø±Ø¨Ø§Ø±Ù‡ Ù…Ø§",
  description: "Ø¯Ø§Ø³ØªØ§Ù† Ø¯ÛŒØ¨Ø§ Ú¯Ø§Ù„Ø±ÛŒØŒ ØªØ¹Ù‡Ø¯ Ø¨Ù‡ Ø§ØµØ§Ù„ØªØŒ Ø¸Ø±Ø§ÙØª Ø¯Ø± Ø·Ø±Ø§Ø­ÛŒ Ùˆ Ù‡Ù…Ø±Ø§Ù‡ÛŒ Ù…Ø·Ù…Ø¦Ù† Ø¯Ø± Ø§Ù†ØªØ®Ø§Ø¨ Ø·Ù„Ø§ÛŒ Û±Û¸ Ø¹ÛŒØ§Ø±.",
};

const aboutContent = {
  title: "Ø¯Ø±Ø¨Ø§Ø±Ù‡ Ø¯ÛŒØ¨Ø§ Ú¯Ø§Ù„Ø±ÛŒ",
  intro:
    "Ø¯ÛŒØ¨Ø§ Ú¯Ø§Ù„Ø±ÛŒ Ø¨Ø§ ØªÙ…Ø±Ú©Ø² Ø¨Ø± Ø·Ù„Ø§ Ùˆ Ø¬ÙˆØ§Ù‡Ø±Ø§Øª Û±Û¸ Ø¹ÛŒØ§Ø±ØŒ ØªØ±Ú©ÛŒØ¨ÛŒ Ø§Ø² Ø·Ø±Ø§Ø­ÛŒ Ù…Ø¯Ø±Ù†ØŒ Ø§ØµØ§Ù„Øª Ùˆ ØªØ¬Ø±Ø¨Ù‡â€ŒØ§ÛŒ Ù…Ø·Ù…Ø¦Ù† Ø±Ø§ Ø¨Ø±Ø§ÛŒ Ø§Ù†ØªØ®Ø§Ø¨â€ŒÙ‡Ø§ÛŒ Ø®Ø§Øµ Ø´Ù…Ø§ Ø®Ù„Ù‚ Ù…ÛŒâ€ŒÚ©Ù†Ø¯. Ù‡Ø± Ù‚Ø·Ø¹Ù‡ Ù¾ÛŒØ´ Ø§Ø² Ø±Ø³ÛŒØ¯Ù† Ø¨Ù‡ ÙˆÛŒØªØ±ÛŒÙ†ØŒ Ø§Ø² Ù…Ø±Ø§Ø­Ù„ Ø¯Ù‚ÛŒÙ‚ Ø·Ø±Ø§Ø­ÛŒØŒ Ø³Ø§Ø®Øª Ùˆ Ú©Ù†ØªØ±Ù„ Ú©ÛŒÙÛŒØª Ø¹Ø¨ÙˆØ± Ù…ÛŒâ€ŒÚ©Ù†Ø¯ ØªØ§ Ø²ÛŒØ¨Ø§ÛŒÛŒ Ùˆ Ø¯ÙˆØ§Ù… Ø¢Ù† Ø¯Ø± Ú©Ù†Ø§Ø± Ù‡Ù… Ø¯ÛŒØ¯Ù‡ Ø´ÙˆØ¯.",
  story:
    "Ø§Ø² ÛŒÚ© Ø§Ù†ØªØ®Ø§Ø¨ Ø³Ø§Ø¯Ù‡ ØªØ§ Ø³Ø§Ø®ØªÙ† Ù…Ø¬Ù…ÙˆØ¹Ù‡â€ŒØ§ÛŒ Ú©Ù‡ Ø§Ù…Ø±ÙˆØ² Ø¯Ø± Ú©Ù†Ø§Ø± Ø´Ù…Ø§Ø³ØªØŒ Ù…Ø³ÛŒØ± Ø¯ÛŒØ¨Ø§ Ø¨Ø± Ù¾Ø§ÛŒÙ‡ Ø§Ø­ØªØ±Ø§Ù… Ø¨Ù‡ Ø³Ù„ÛŒÙ‚Ù‡ØŒ Ø´ÙØ§ÙÛŒØª Ø¯Ø± Ø§Ø·Ù„Ø§Ø¹Ø§Øª Ùˆ Ù‡Ù…Ø±Ø§Ù‡ÛŒ ØµØ§Ø¯Ù‚Ø§Ù†Ù‡ Ø´Ú©Ù„ Ú¯Ø±ÙØªÙ‡ Ø§Ø³Øª. Ù…Ø§ Ø¨Ø§ÙˆØ± Ø¯Ø§Ø±ÛŒÙ… Ø®Ø±ÛŒØ¯ Ø·Ù„Ø§ Ø¨Ø§ÛŒØ¯ Ø¢Ø±Ø§Ù…ØŒ Ø±ÙˆØ´Ù† Ùˆ Ø®Ø§Ø·Ø±Ù‡â€ŒØ§Ù†Ú¯ÛŒØ² Ø¨Ø§Ø´Ø¯Ø› Ú†Ù‡ Ø¯Ø± Ú¯Ø§Ù„Ø±ÛŒ Ùˆ Ú†Ù‡ Ø¯Ø± ØªØ¬Ø±Ø¨Ù‡ Ø®Ø±ÛŒØ¯ Ø¢Ù†Ù„Ø§ÛŒÙ†.",
};

const values = [
  {
    title: "Ø§ØµØ§Ù„Øª ØªØ¶Ù…ÛŒÙ†â€ŒØ´Ø¯Ù‡",
    description: "Ù‡Ø± Ù‚Ø·Ø¹Ù‡ Ø¨Ø§ ØªÙ…Ø±Ú©Ø² Ø¨Ø± Ú©ÛŒÙÛŒØªØŒ Ø¹ÛŒØ§Ø± Ùˆ Ø´ÙØ§ÙÛŒØª Ø§Ø·Ù„Ø§Ø¹Ø§Øª Ø§Ø±Ø§Ø¦Ù‡ Ù…ÛŒâ€ŒØ´ÙˆØ¯ ØªØ§ Ø§Ù†ØªØ®Ø§Ø¨ Ø´Ù…Ø§ Ø¨Ø§ Ø§Ø·Ù…ÛŒÙ†Ø§Ù† Ù‡Ù…Ø±Ø§Ù‡ Ø¨Ø§Ø´Ø¯.",
  },
  {
    title: "Ø·Ø±Ø§Ø­ÛŒ Ù…Ø§Ù†Ø¯Ú¯Ø§Ø±",
    description: "Ø¯Ø± Ø¯ÛŒØ¨Ø§ØŒ Ø²ÛŒØ¨Ø§ÛŒÛŒ ØµØ±ÙØ§Ù‹ Ø¸Ø§Ù‡Ø±ÛŒ Ù†ÛŒØ³ØªØ› ÙØ±Ù…ØŒ Ø¬Ø²Ø¦ÛŒØ§Øª Ùˆ ØªÙ†Ø§Ø³Ø¨ Ù‡Ø± Ù‚Ø·Ø¹Ù‡ Ø¨Ø±Ø§ÛŒ Ø§Ø³ØªÙØ§Ø¯Ù‡â€ŒÛŒ Ù…Ø§Ù†Ø¯Ú¯Ø§Ø± Ø·Ø±Ø§Ø­ÛŒ Ù…ÛŒâ€ŒØ´ÙˆØ¯.",
  },
  {
    title: "Ù‡Ù…Ø±Ø§Ù‡ÛŒ Ù…Ø­ØªØ±Ù…Ø§Ù†Ù‡",
    description: "Ø§Ø² Ù…Ø´Ø§Ù‡Ø¯Ù‡ ØªØ§ Ø§Ù†ØªØ®Ø§Ø¨ØŒ ØªØ¬Ø±Ø¨Ù‡â€ŒØ§ÛŒ Ø¢Ø±Ø§Ù…ØŒ Ø±ÙˆØ´Ù† Ùˆ Ø­Ø±ÙÙ‡â€ŒØ§ÛŒ Ø¨Ø±Ø§ÛŒ Ø´Ù…Ø§ Ù…ÛŒâ€ŒØ³Ø§Ø²ÛŒÙ…Ø› Ø¢Ù†Ù„Ø§ÛŒÙ† Ùˆ Ø¯Ø± ÙØ±ÙˆØ´Ú¯Ø§Ù‡.",
  },
];

export default function AboutPage() {
  const title = aboutContent.title;
  const content = aboutContent.intro;
  const story = aboutContent.story;

  return (
    <div className="bg-bg-primary">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] border border-border bg-surface shadow-[0_24px_80px_-48px_rgba(64,84,84,0.45)]">
          <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-2 lg:items-center lg:p-12">
            <div className="max-w-xl">
              <p className="text-[11px] font-medium tracking-[0.28em] text-deep-rose-gold">DIBA GOLD GALLERY</p>
              <h1 className="mt-4 font-[family-name:var(--font-vazir)] text-3xl font-semibold leading-tight text-text-primary sm:text-4xl lg:text-5xl">
                {title}
              </h1>
              <p className="mt-5 text-sm leading-8 text-text-secondary sm:text-base">
                {content}
              </p>
              <p className="mt-4 text-sm leading-8 text-text-secondary sm:text-base">
                {story}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/products"
                  className="inline-flex h-11 items-center justify-center rounded-xl bg-deep-teal px-6 text-sm font-medium text-on-dark transition-colors duration-200 hover:bg-deep-rose-gold"
                >
                  Ù…Ø´Ø§Ù‡Ø¯Ù‡ Ù…Ø­ØµÙˆÙ„Ø§Øª
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-border bg-bg-secondary px-6 text-sm font-medium text-text-primary transition-colors duration-200 hover:border-accent hover:text-deep-rose-gold"
                >
                  ØªÙ…Ø§Ø³ Ø¨Ø§ Ù…Ø§
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 rounded-[2rem] bg-accent/20 blur-2xl" aria-hidden="true" />
              <div className="relative overflow-hidden rounded-[1.75rem] border border-border bg-bg-primary">
                <Image
                  src="/images/editorial/about.jpg"
                  alt="Ø¬ÙˆØ§Ù‡Ø±Ø§Øª Ø¯Ø³Øªâ€ŒØ³Ø§Ø² Ú¯Ø§Ù„Ø±ÛŒ Ø¯ÛŒØ¨Ø§"
                  width={1600}
                  height={1600}
                  priority
                  className="h-full w-full object-cover"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-text-primary/55 via-text-primary/0 to-transparent p-5 sm:p-6">
                  <p className="text-sm font-medium text-white">Ø¸Ø±Ø§ÙØª Ø¯Ø± Ø¬Ø²Ø¦ÛŒØ§ØªØŒ Ø§Ø·Ù…ÛŒÙ†Ø§Ù† Ø¯Ø± Ø§Ù†ØªØ®Ø§Ø¨</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 sm:pb-14 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {values.map((value, index) => (
            <article
              key={value.title}
              className="rounded-2xl border border-border bg-surface p-6 shadow-sm transition-shadow duration-200 hover:shadow-md"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-bg-primary text-sm font-semibold text-deep-rose-gold tabular-nums">
                {new Intl.NumberFormat("fa-IR").format(index + 1)}
              </div>
              <h2 className="mt-4 text-base font-semibold text-text-primary">{value.title}</h2>
              <p className="mt-3 text-sm leading-7 text-text-secondary">{value.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="grid gap-6 rounded-[2rem] border border-border bg-bg-secondary p-6 sm:p-8 lg:grid-cols-[1.2fr_0.8fr] lg:p-10">
          <div>
            <p className="text-[11px] font-medium tracking-[0.24em] text-text-secondary">OUR PROMISE</p>
            <h2 className="mt-3 text-2xl font-semibold text-text-primary sm:text-3xl">ØªØ¬Ø±Ø¨Ù‡â€ŒØ§ÛŒ Ú©Ù‡ Ø¨Ù‡ Ø¢Ø±Ø§Ù…Ø´ Ø´Ù…Ø§ Ø§Ø­ØªØ±Ø§Ù… Ù…ÛŒâ€ŒÚ¯Ø°Ø§Ø±Ø¯</h2>
            <p className="mt-4 max-w-2xl text-sm leading-8 text-text-secondary sm:text-base">
              Ù…Ø§ Ø¨Ø§ÙˆØ± Ø¯Ø§Ø±ÛŒÙ… Ø®Ø±ÛŒØ¯ Ø·Ù„Ø§ Ø¨Ø§ÛŒØ¯ Ø´ÙØ§ÙØŒ Ø²ÛŒØ¨Ø§ Ùˆ Ù…Ø·Ù…Ø¦Ù† Ø¨Ø§Ø´Ø¯. Ø§Ø² Ø§Ø±Ø§Ø¦Ù‡ Ø§Ø·Ù„Ø§Ø¹Ø§Øª Ù…Ø­ØµÙˆÙ„ ØªØ§ Ù¾Ø´ØªÛŒØ¨Ø§Ù†ÛŒ Ø¯Ø± Ù…Ø³ÛŒØ± Ø§Ù†ØªØ®Ø§Ø¨ØŒ Ù‡Ø¯Ù Ø¯ÛŒØ¨Ø§ Ú¯Ø§Ù„Ø±ÛŒ
              Ø³Ø§Ø®ØªÙ† ØªØ¬Ø±Ø¨Ù‡â€ŒØ§ÛŒ Ø§Ø³Øª Ú©Ù‡ Ø¯Ø± Ø¢Ù† Ú©ÛŒÙÛŒØª Ø¯ÛŒØ¯Ù‡ Ø´ÙˆØ¯ Ùˆ Ø§Ø¹ØªÙ…Ø§Ø¯ Ø§Ø­Ø³Ø§Ø³ Ø´ÙˆØ¯.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <div className="rounded-2xl border border-border bg-surface p-5">
              <p className="text-xs text-text-secondary">Ù…Ú©Ø§Ù†</p>
              <p className="mt-2 text-sm font-medium leading-7 text-text-primary">Ù‚Ø²ÙˆÛŒÙ†ØŒ Ù…Ø±Ú©Ø² Ø®Ø±ÛŒØ¯ Ø§ÛŒØ±Ø§Ù†ÛŒØ§Ù†ØŒ Ø·Ø¨Ù‚Ù‡ Ø³ÙˆÙ…ØŒ Ù¾Ù„Ø§Ú© Û·Û¹</p>
            </div>
            <div className="rounded-2xl border border-border bg-surface p-5">
              <p className="text-xs text-text-secondary">ØªÙ…Ø±Ú©Ø²</p>
              <p className="mt-2 text-sm font-medium text-text-primary">Ø·Ù„Ø§ Ùˆ Ø¬ÙˆØ§Ù‡Ø±Ø§Øª Û±Û¸ Ø¹ÛŒØ§Ø± Ø¨Ø§ Ø·Ø±Ø§Ø­ÛŒ Ù…Ø¯Ø±Ù†</p>
            </div>
            <div className="rounded-2xl border border-border bg-surface p-5 sm:col-span-2 lg:col-span-1">
              <p className="text-xs text-text-secondary">Ù¾Ø´ØªÛŒØ¨Ø§Ù†ÛŒ</p>
              <p className="mt-2 text-sm font-medium text-text-primary">Ù‡Ù…Ø±Ø§Ù‡ÛŒ Ù‚Ø¨Ù„ Ùˆ Ø¨Ø¹Ø¯ Ø§Ø² Ø§Ù†ØªØ®Ø§Ø¨ Ù…Ø­ØµÙˆÙ„</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}