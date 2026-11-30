import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategoryBySlug } from "@/server/categories/repository";
import { getCatalogProducts } from "@/server/products/repository";
import { ProductCard } from "@/components/storefront/ProductCard";

export const instant = false;

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) notFound();
  const products = await getCatalogProducts();
  const filtered = products.filter((p) => p.category === category.name);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 space-y-6">
      <nav className="text-sm text-text-secondary">
        <Link href="/" className="hover:text-accent">خانه</Link> / <span>{category.name}</span>
      </nav>
      <h1 className="text-2xl font-semibold">{category.name}</h1>
      <div className="grid grid-cols-2 gap-6 md:grid-cols-3">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}