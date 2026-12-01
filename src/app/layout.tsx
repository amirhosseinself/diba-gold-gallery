import type { Metadata, Viewport } from "next";
import { Vazirmatn, Inter } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { RouteProgress } from "@/components/layout/RouteProgress";
import { Providers } from "@/components/providers/Providers";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazirmatn",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "دیبا گالری | طلای خاص و مدرن",
    template: "%s | دیبا گالری",
  },
  description:
    "گالری طلای دیبا؛ مجموعه‌ای منتخب از جواهرات ۱۸ عیار با طراحی مدرن و اصالت تضمین‌شده. قزوین، مرکز خرید ایرانیان.",
  applicationName: "Diba Gold Gallery",
  icons: {
    // Real dimensions verified from the files in /public.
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
    <html lang="fa" dir="rtl" className={`${vazirmatn.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col bg-bg-primary text-text-primary">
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
          <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
