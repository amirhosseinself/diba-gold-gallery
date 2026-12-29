import { requireAdmin } from "@/lib/auth";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { updateProduct } from "../../actions";
import { ProductForm, type ProductFormValues } from "../../ProductForm";
import { getGoldMarketSnapshot } from "@/lib/market-prices";
import { calcProductPrice, roundToman, DEFAULT_PROFIT_PERCENT, DEFAULT_TAX_PERCENT } from "@/lib/pricing";

export const instant = false;

function decimalToInput(value: unknown): string {
  const n = Number(value ?? 0);
  if (!Number.isFinite(n)) return "";
  return String(n);
}

export default async function EditProductPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  await requireAdmin();
  const [{ id }, query] = await Promise.all([params, searchParams]);

  const [product, categories, market] = await Promise.all([
    prisma.product.findUnique({
      where: { id },
      include: { images: { orderBy: { sortOrder: "asc" } }, category: true },
    }),
    prisma.category.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true } }),
    getGoldMarketSnapshot(),
  ]);

  if (!product) notFound();

  const values: ProductFormValues = {
    id: product.id,
    name: product.name,
    slug: product.slug,
    categoryId: product.categoryId,
    purity: product.purity,
    grossWeight: decimalToInput(product.grossWeight),
    netWeight: decimalToInput(product.netWeight),
    stoneWeight: product.stoneWeight == null ? "" : decimalToInput(product.stoneWeight),
    makingPercent: decimalToInput(product.makingPercent),
    profitPercent: decimalToInput((product as { profitPercent?: unknown }).profitPercent ?? DEFAULT_PROFIT_PERCENT),
    taxPercent: decimalToInput((product as { taxPercent?: unknown }).taxPercent ?? DEFAULT_TAX_PERCENT),
    pricingMode: ((product as { pricingMode?: unknown }).pricingMode === "manual" ? "manual" : "live"),
    description: product.description ?? "",
    manualPrice: decimalToInput(product.manualPrice),
    imageUrls: product.images.map((image) => image.url).join("\n"),
    isPublished: product.isPublished,
    isAvailable: product.isAvailable,
  };

  const gold18k = market.gold18k?.price;
  const fa = new Intl.NumberFormat("fa-IR");
  const live = gold18k && Number(product.netWeight) > 0
    ? calcProductPrice({
        goldPerGram: gold18k,
        weightGram: Number(product.netWeight),
        makingPercent: Number(product.makingPercent ?? 0),
        profitPercent: Number((product as { profitPercent?: unknown }).profitPercent ?? DEFAULT_PROFIT_PERCENT),
        taxPercent: Number((product as { taxPercent?: unknown }).taxPercent ?? DEFAULT_TAX_PERCENT),
      })
    : null;

  return (
    <div className="space-y-4">
      <div>
        <Link href="/admin/products" className="text-xs text-text-secondary transition-colors hover:text-deep-rose-gold">
          ← بازگشت به محصولات
        </Link>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h1 className="font-sans text-3xl text-text-primary">ویرایش محصول</h1>
          <span className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${product.isPublished ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-amber-200 bg-amber-50 text-amber-800"}`}>
            {product.isPublished ? "منتشرشده" : "پیش‌نویس"}
          </span>
          <span className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${product.isAvailable ? "border-sky-200 bg-sky-50 text-sky-800" : "border-rose-200 bg-rose-50 text-rose-800"}`}>
            {product.isAvailable ? "موجود" : "ناموجود"}
          </span>
        </div>
        <p className="mt-2 text-sm text-text-secondary">
          {product.name} · {product.category?.name ?? "بدون دسته"}
        </p>
      </div>

      {query.saved ? (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800" role="status">
          تغییرات محصول با موفقیت ذخیره شد.
        </div>
      ) : null}

      <div className="rounded-xl border border-border bg-surface p-4 text-sm">
        <p className="font-medium text-text-primary">پیش‌نمایش قیمت لحظه‌ای</p>
        {gold18k ? (
          <p className="mt-1 text-xs text-text-secondary">قیمت طلای ۱۸ عیار: <span className="tabular-nums font-medium text-price">{fa.format(gold18k)}</span> تومان/گرم</p>
        ) : (
          <p className="mt-1 text-xs text-amber-700">قیمت لحظه‌ای طلا در دسترس نیست.</p>
        )}
        {live ? (
          <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-5 text-xs text-text-secondary">
            <div className="rounded-lg bg-bg-primary px-3 py-2"><div>ارزش طلا</div><div className="mt-1 font-medium text-text-primary tabular-nums">{fa.format(roundToman(live.goldValue))}</div></div>
            <div className="rounded-lg bg-bg-primary px-3 py-2"><div>اجرت</div><div className="mt-1 font-medium text-text-primary tabular-nums">{fa.format(roundToman(live.makingCharge))}</div></div>
            <div className="rounded-lg bg-bg-primary px-3 py-2"><div>سود ({fa.format(live.profitPercent)}٪)</div><div className="mt-1 font-medium text-text-primary tabular-nums">{fa.format(roundToman(live.profit))}</div></div>
            <div className="rounded-lg bg-bg-primary px-3 py-2"><div>مالیات ({fa.format(live.taxPercent)}٪)</div><div className="mt-1 font-medium text-text-primary tabular-nums">{fa.format(roundToman(live.tax))}</div></div>
            <div className="rounded-lg bg-deep-teal/5 px-3 py-2"><div className="text-deep-teal">قیمت نهایی</div><div className="mt-1 font-semibold text-deep-teal tabular-nums">{fa.format(roundToman(live.total))} تومان</div></div>
          </div>
        ) : null}
      </div>

      {categories.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-surface p-8 text-center text-sm text-text-secondary">
          هیچ دسته‌بندی‌ای وجود ندارد.{" "}
          <Link href="/admin/categories" className="text-deep-rose-gold underline-offset-4 hover:underline">
            ساخت دسته‌بندی
          </Link>
        </div>
      ) : (
        <ProductForm
          action={updateProduct.bind(null, product.id)}
          categories={categories}
          values={values}
        />
      )}
    </div>
  );
}
