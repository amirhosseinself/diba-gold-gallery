"use client";

import Link from "next/link";
import { isDatabaseConnectionError } from "@/lib/db-error";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  // Never surface raw error messages (Prisma/DB details) to visitors.
  const description = isDatabaseConnectionError(error)
    ? "ارتباط با پایگاه داده برقرار نیست. لطفاً کمی بعد دوباره تلاش کنید."
    : "متأسفانه خطایی در سیستم رخ داده است. لطفاً صفحه را رفرش کنید.";

  return (
    <html lang="fa" dir="rtl">
      <body className="bg-bg-primary text-text-primary">
        <div className="flex min-h-screen flex-col items-center justify-center px-4 py-16 text-center">
          <div className="max-w-md">
            <p className="text-[11px] font-medium tracking-[0.28em] text-deep-rose-gold">DIBA GOLD GALLERY</p>
            <h1 className="mt-4 text-2xl font-semibold text-text-primary sm:text-3xl">
              خطای سیستمی
            </h1>
            <p className="mt-4 text-sm leading-7 text-text-secondary">{description}</p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <button
                onClick={reset}
                className="inline-flex h-11 items-center justify-center rounded-xl bg-deep-teal px-6 text-sm font-medium text-white transition-colors duration-200 hover:bg-deep-rose-gold"
              >
                تلاش مجدد
              </button>
              <Link
                href="/"
                className="inline-flex h-11 items-center justify-center rounded-xl border border-border bg-bg-secondary px-6 text-sm font-medium text-text-primary transition-colors duration-200 hover:border-accent hover:text-deep-rose-gold"
              >
                بازگشت به خانه
              </Link>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
