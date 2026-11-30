import Link from "next/link";
import { notFound } from "next/navigation";

export const instant = false;
import Image from "next/image";
import { getProductBySlug } from "@/server/products/repository";
import { ProductActions } from "@/components/storefront/ProductActions";
import type { Product } from "@/features/products/types";

type Params = { slug: string };

// generateStaticParams removed; products are fetched at request time

export default async function ProductDetailPage({ params }: { params: Promise<Params> }) {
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
    <div className="mx-auto max-w-7xl px-4 py-8 space-y-8">
      <nav className="text-sm text-text-secondary">
        <Link href="/" className="hover:text-accent">خانه</Link> /{" "}
        <Link href="/products" className="hover:text-accent">محصولات</Link> / <span>{product.name}</span>
      </nav>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="overflow-hidden rounded-2xl bg-bg-secondary">
          <Image
            src={product.imageUrl}
            alt={product.name}
            width={800}
            height={800}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="space-y-4">
          <h1 className="text-2xl font-semibold">{product.name}</h1>
          <p className="text-sm text-text-secondary">{product.purity} · {product.netWeight} گرم خالص</p>

          <div className="rounded-lg bg-bg-secondary p-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span>عیار</span>
              <span>{product.purity}</span>
            </div>
            <div className="flex justify-between">
              <span>وزن ناخالص</span>
              <span>{product.grossWeight} گرم</span>
            </div>
            {product.stoneWeight ? (
              <div className="flex justify-between">
                <span>وزن سنگ</span>
                <span>{product.stoneWeight} گرم</span>
              </div>
            ) : null}
            <div className="flex justify-between">
              <span>وزن خالص طلا</span>
              <span>{product.netWeight} گرم</span>
            </div>
            <div className="flex justify-between font-semibold text-price">
              <span>قیمت نهایی</span>
              <span>{formatter.format(product.manualPrice)} تومان</span>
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