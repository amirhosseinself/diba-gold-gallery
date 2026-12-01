import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategoryBySlug } from "@/server/categories/repository";
import { getCatalogProducts } from "@/server/products/repository";
import { ProductCard } from "@/components/storefront/ProductCard";

export const instant = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = await getCategoryBySlug(decodeURIComponent(slug));
  return { title: category?.name ?? "دسته‌بندی" };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = await getCategoryBySlug(decodeURIComponent(slug));
  if (!category) notFound();
  const products = await getCatalogProducts();
  const filtered = products.filter((p) => p.category === category.name);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <nav aria-label="مسیر صفحه" className="mb-6 text-xs text-text-secondary">
        <Link href="/" className="hover:text-deep-rose-gold">خانه</Link>
        <span aria-hidden="true"> / </span>
        <Link href="/categories" className="hover:text-deep-rose-gold">دسته‌بندی‌ها</Link>
        <span aria-hidden="true"> / </span>
        <span className="text-text-primary">{category.name}</span>
      </nav>
      <h1 className="text-2xl font-semibold text-text-primary sm:text-3xl">{category.name}</h1>
      <p className="mt-2 text-sm text-text-secondary tabular-nums">{new Intl.NumberFormat("fa-IR").format(filtered.length)} محصول</p>
      {filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-border bg-surface p-10 text-center text-sm text-text-secondary">
          محصولی در این دسته‌بندی موجود نیست.
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4 lg:gap-5">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}