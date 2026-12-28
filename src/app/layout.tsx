import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Suspense } from "react";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { RouteProgress } from "@/components/layout/RouteProgress";
import { Providers } from "@/components/providers/Providers";

// Site brand font: Vazir (self-hosted local file, no Google Fonts dependency).
const vazir = localFont({
  src: "./fonts/Vazir-Variable.woff2",
  variable: "--font-vazir",
  display: "swap",
  weight: "100 900",
  preload: true,
  fallback: ["Tahoma", "Arial", "sans-serif"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://diba-gold-gallery.example";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "35589002",
    template: "%s | گالری طلای دیبا",
  },
  description:
    "گالری طلای دیبا؛ مجموعه‌ای منتخب از جواهرات ظریف با طراحی مدرن و اصالت ماندگار. خرید آنلاین، مشاهده کالکشن‌ها و مشاوره تخصصی.",
  applicationName: "Diba Gold Gallery",
  other: {
    enamad: "35589002",
  },
  icons: {
    icon: [{ url: "/ico.jpg", type: "image/jpeg", sizes: "150x150" }],
    shortcut: ["/ico.jpg"],
    apple: [{ url: "/icon.jpg", type: "image/jpeg", sizes: "1080x1080" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#f4f0ea",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className={vazir.variable} data-font="vazir">
      <body className="flex min-h-screen flex-col bg-bg-primary font-sans text-text-primary antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-text-primary focus:shadow-lg"
        >
          پرش به محتوای اصلی
        </a>
        <Providers>
          <Suspense fallback={null}>
            <RouteProgress />
          </Suspense>
          <Header />
          <main
            id="main-content"
            tabIndex={-1}
            className="flex-1 focus:outline-none"
          >
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
