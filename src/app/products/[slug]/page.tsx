import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import { getProductBySlug } from "@/server/products/repository";
import { ProductActions } from "@/components/storefront/ProductActions";
import type { Product } from "@/features/products/types";

export const instant = false;

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const dbProduct = await getProductBySlug(slug);
  if (!dbProduct) notFound();
  const product: Product = {
    id: dbProduct.id,
    name: dbProduct.name,
    slug: dbProduct.slug,
    category: "محصول",
    purity: dbProduct.purity,
    grossWeight: Number(dbProduct.grossWeight),
    stoneWeight: dbProduct.stoneWeight ? Number(dbProduct.stoneWeight) : undefined,
    netWeight: Number(dbProduct.netWeight),
    manualPrice: Number(dbProduct.manualPrice),
    currency: "TOMAN",
    imageUrl: dbProduct.images[0]?.url ?? "/placeholder-jewelry.svg",
    isPublished: dbProduct.isPublished,
    isAvailable: dbProduct.isAvailable,
    createdAt: dbProduct.createdAt.toISOString(),
  };

  const formatter = new Intl.NumberFormat("fa-IR");

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 space-y-10">
      <nav className="text-sm text-text-secondary">
        <Link href="/" className="hover:text-accent">خانه</Link> /{" "}
        <Link href="/products" className="hover:text-accent">محصولات</Link> / <span>{product.name}</span>
      </nav>

      <div className="grid gap-8 md:grid-cols-2">
        {/* Gallery */}
        <div className="space-y-3">
          <div className="relative overflow-hidden rounded-2xl bg-bg-secondary aspect-[4/5]">
            <Image
              src={product.imageUrl}
              alt={product.name}
              width={800}
              height={1000}
              className="h-full w-full object-cover transition-transform duration-500"
              loading="eager"
            />
          </div>
          <div className="grid grid-cols-4 gap-3">
            {["1", "2", "3", "4"].map((i) => (
              <div key={i} className="aspect-square rounded-lg bg-bg-secondary overflow-hidden hover:ring-2 hover:ring-accent transition-colors duration-200">
                <Image
                  src="/placeholder-jewelry.svg"
                  alt={product.name}
                  width={120}
                  height={120}
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="space-y-6">
          <h1 className="text-3xl font-semibold text-text-primary">{product.name}</h1>
          <p className="text-lg text-text-secondary">{product.purity} · {product.netWeight} گرم خالص</p>

          <div className="rounded-xl bg-bg-secondary p-6 border border-border space-y-4">
            <div className="grid gap-3 md:grid-cols-2">
              <div className="flex items-center gap-4 border-b pb-2">
                <span className="text-sm text-text-secondary">عیار</span>
                <span className="text-sm font-medium text-text-primary">{product.purity}</span>
              </div>
              <div className="flex items-center gap-4 border-b pb-2">
                <span className="text-sm text-text-secondary">وزن ناخالص</span>
                <span className="text-sm font-medium text-text-primary">{product.grossWeight} گرم</span>
              </div>
              {product.stoneWeight ? (
                <div className="flex items-center gap-4 border-b pb-2">
                  <span className="text-sm text-text-secondary">وزن سنگ</span>
                  <span className="text-sm font-medium text-text-primary">{product.stoneWeight} گرم</span>
                </div>
              ) : null}
              <div className="flex items-center gap-4 border-b pb-2">
                <span className="text-sm text-text-secondary">وزن خالص طلا</span>
                <span className="text-sm font-medium text-text-primary">{product.netWeight} گرم</span>
              </div>
            </div>
            <div className="pt-4 border-t border-border flex justify-between items-center">
              <span className="text-sm font-medium text-text-secondary">قیمت نهایی</span>
              <span className="text-2xl font-bold text-price">
                {formatter.format(product.manualPrice)} تومان
              </span>
            </div>
          </div>

          <p className="text-xs text-text-secondary">
            قیمت‌ها به صورت دستی (MANUAL_FIXED_PRICE) تنظیم شده‌اند و در آینده از طریق Gold Pricing Engine محاسبه خواهند شد.
          </p>

          <ProductActions product={product} />
        </div>
      </div>
    </div>
  );
}