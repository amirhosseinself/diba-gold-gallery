import Link from "next/link";
import { notFound } from "next/navigation";
import { getCollectionBySlug } from "@/server/collections/repository";
import { ProductCard } from "@/components/storefront/ProductCard";
import type { Product } from "@/features/products/types";

export const instant = false;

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
    imageUrl: cp.product.images[0]?.url ?? "/placeholder-jewelry.svg",
    isPublished: cp.product.isPublished,
    isAvailable: cp.product.isAvailable,
    createdAt: cp.product.createdAt.toISOString(),
  }));

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 space-y-6">
      <nav className="text-sm text-text-secondary">
        <Link href="/" className="hover:text-accent">خانه</Link> / <span>{collection.name}</span>
      </nav>
      <h1 className="text-2xl font-semibold">{collection.name}</h1>
      {collection.description ? <p className="text-sm text-text-secondary">{collection.description}</p> : null}
      <div className="grid grid-cols-2 gap-6 md:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}