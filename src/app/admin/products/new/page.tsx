import { requireAdmin } from "@/lib/auth";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { createProduct } from "../actions";
import { ProductForm } from "../ProductForm";
import { getGoldMarketSnapshot } from "@/lib/market-prices";
import { DEFAULT_PROFIT_PERCENT, DEFAULT_TAX_PERCENT } from "@/lib/pricing";

export const instant = false;

export default async function NewProductPage() {
  await requireAdmin();
  const [categories, market] = await Promise.all([
    prisma.category.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true } }),
    getGoldMarketSnapshot(),
  ]);
  const gold18k = market.gold18k?.price;
  const fa = new Intl.NumberFormat("fa-IR");

  return (
    <div className="space-y-4">
      <div>
        <Link href="/admin/products" className="text-xs text-text-secondary transition-colors hover:text-deep-rose-gold">
          ← بازگشت به محصولات
        </Link>
        <h1 className="mt-2 font-sans text-3xl text-text-primary">افزودن محصول</h1>
        <p className="mt-2 text-sm leading-7 text-text-secondary">
          قیمت لحظه‌ای با فرمول: ارزش طلای خام + اجرت ساخت + سود {DEFAULT_PROFIT_PERCENT}% + مالیات {DEFAULT_TAX_PERCENT}% (روی اجرت و سود) محاسبه می‌شود.
        </p>
        {gold18k ? (
          <p className="mt-2 text-xs text-text-secondary">
            قیمت لحظه‌ای طلای ۱۸ عیار: <span className="font-medium text-price tabular-nums">{fa.format(gold18k)}</span> تومان / گرم
          </p>
        ) : (
          <p className="mt-2 text-xs text-amber-700">
            قیمت لحظه‌ای طلا در دسترس نیست؛ در حالت لحظه‌ای، قیمت دستی/پشتیبان استفاده می‌شود.
          </p>
        )}
      </div>

      {categories.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-surface p-8 text-center text-sm text-text-secondary">
          ابتدا برای ثبت محصول یک دسته‌بندی بسازید.{" "}
          <Link href="/admin/categories" className="text-deep-rose-gold underline-offset-4 hover:underline">
            مدیریت دسته‌بندی‌ها
          </Link>
        </div>
      ) : (
        <ProductForm action={createProduct} categories={categories} />
      )}
    </div>
  );
}
