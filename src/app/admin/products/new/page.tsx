import { prisma } from "@/lib/prisma";
import { createProduct } from "../actions";
import { getGoldMarketSnapshot } from "@/lib/market-prices";
import { PROFIT_PERCENT, TAX_PERCENT } from "@/lib/pricing";

export const instant = false;

export default async function NewProductPage() {
  const categories = await prisma.category.findMany({ orderBy: { name: "asc" } });
  const market = await getGoldMarketSnapshot();
  const gold18k = market.gold18k?.price;
  const fa = new Intl.NumberFormat("fa-IR");

  return (
    <div className="space-y-4">
      <div>
        <h1 className="font-serif text-3xl text-text-primary">محصول جدید</h1>
        <p className="mt-2 text-sm text-text-secondary">
          قیمت نهایی به‌صورت خودکار با فرمول محاسبه می‌شود: قیمت لحظه‌ای طلا + اجرت ساخت + سود {PROFIT_PERCENT}٪ + مالیات {TAX_PERCENT}٪ (روی اجرت و سود).
        </p>
        {gold18k ? (
          <p className="mt-2 text-xs text-text-secondary">
            قیمت لحظه‌ای طلای ۱۸ عیار: <span className="font-medium text-price tabular-nums">{fa.format(gold18k)}</span> تومان / گرم
          </p>
        ) : (
          <p className="mt-2 text-xs text-amber-700">قیمت لحظه‌ای الان در دسترس نیست؛ در صورت نیاز قیمت دستی وارد کنید.</p>
        )}
      </div>

      <form action={createProduct} className="space-y-4 rounded-xl border border-border bg-surface p-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-text-primary">نام محصول</span>
            <input name="name" placeholder="مثلاً گردنبند طلا" className="h-11 w-full rounded-lg border border-border-medium bg-white px-3 text-sm" required />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-text-primary">اسلاگ (slug)</span>
            <input name="slug" placeholder="gold-necklace" className="h-11 w-full rounded-lg border border-border-medium bg-white px-3 text-sm" dir="ltr" required />
          </label>
        </div>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-text-primary">دسته‌بندی</span>
          <select name="categoryId" className="h-11 w-full rounded-lg border border-border-medium bg-white px-3 text-sm" required>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </label>

        <div className="grid gap-4 sm:grid-cols-3">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-text-primary">وزن ناخالص (گرم)</span>
            <input name="grossWeight" type="number" step="0.001" min="0" placeholder="0.000" className="h-11 w-full rounded-lg border border-border-medium bg-white px-3 text-sm" required />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-text-primary">وزن خالص طلا (گرم)</span>
            <input name="netWeight" type="number" step="0.001" min="0" placeholder="0.000" className="h-11 w-full rounded-lg border border-border-medium bg-white px-3 text-sm" required />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-text-primary">درصد اجرت ساخت (%)</span>
            <input name="makingPercent" type="number" step="0.01" min="0" placeholder="مثلاً 15" className="h-11 w-full rounded-lg border border-border-medium bg-white px-3 text-sm" required />
          </label>
        </div>

        <div className="rounded-xl border border-border bg-bg-primary/60 p-4 text-xs leading-6 text-text-secondary">
          <p className="font-medium text-text-primary">فرمول محاسبه</p>
          <p className="mt-1">ارزش طلا = قیمت لحظه‌ای ۱۸ عیار × وزن خالص</p>
          <p>اجرت = ارزش طلا × درصد اجرت</p>
          <p>سود = ارزش طلا × {PROFIT_PERCENT}٪</p>
          <p>مالیات = (اجرت + سود) × {TAX_PERCENT}٪</p>
          <p className="mt-1 font-medium text-text-primary">قیمت نهایی = ارزش طلا + اجرت + سود + مالیات</p>
        </div>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-text-primary">قیمت دستی (تومان) — فقط وقتی قیمت لحظه‌ای در دسترس نیست</span>
          <input name="manualPrice" type="number" min="0" placeholder="فقط در صورت خطا/عدم دسترسی" className="h-11 w-full rounded-lg border border-border-medium bg-white px-3 text-sm" />
        </label>

        <button type="submit" className="rounded-lg bg-deep-teal px-5 py-2.5 text-sm text-on-dark transition-colors hover:bg-deep-rose-gold">ذخیره محصول</button>
      </form>
    </div>
  );
}
