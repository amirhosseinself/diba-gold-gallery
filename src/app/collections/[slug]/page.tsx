import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCollectionBySlug } from "@/server/collections/repository";
import { ProductCard } from "@/components/storefront/ProductCard";
import type { Product } from "@/features/products/types";

export const instant = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const collection = await getCollectionBySlug(slug);
  return { title: collection?.name ?? "کالکشن" };
}

export default async function CollectionDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const collection = await getCollectionBySlug(slug);
  if (!collection) notFound();

  const products: Product[] = collection.products.map((cp) => ({
    id: cp.product.id,
    name: cp.product.name,
    slug: cp.product.slug,
    category: "محصول",
    purity: cp.product.purity,
    grossWeight: Number(cp.product.grossWeight),
    stoneWeight: cp.product.stoneWeight ? Number(cp.product.stoneWeight) : undefined,
    netWeight: Number(cp.product.netWeight),
    manualPrice: Number(cp.product.manualPrice),
    currency: "TOMAN",
    imageUrl: cp.product.images[0]?.url ?? "/icon.jpg",
    isPublished: cp.product.isPublished,
    isAvailable: cp.product.isAvailable,
    createdAt: cp.product.createdAt.toISOString(),
  }));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <nav aria-label="مسیر صفحه" className="mb-6 text-xs text-text-secondary">
        <Link href="/" className="hover:text-deep-rose-gold">خانه</Link>
        <span aria-hidden="true"> / </span>
        <Link href="/collections" className="hover:text-deep-rose-gold">کالکشن‌ها</Link>
        <span aria-hidden="true"> / </span>
        <span className="text-text-primary">{collection.name}</span>
      </nav>
      <h1 className="text-2xl font-semibold text-text-primary sm:text-3xl">{collection.name}</h1>
      {collection.description ? <p className="mt-3 max-w-2xl text-sm leading-7 text-text-secondary">{collection.description}</p> : null}
      <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-bg-primary sm:aspect-[21/9]">
        <Image
          src={collection.image || "/placeholder-jewelry.svg"}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
      {products.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-border bg-surface p-10 text-center text-sm text-text-secondary">
          محصولی در این کالکشن موجود نیست.
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4 lg:gap-5">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}