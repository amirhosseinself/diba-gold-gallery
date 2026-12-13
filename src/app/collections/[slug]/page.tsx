import Link from "next/link";
import { notFound } from "next/navigation";
import { getCollectionBySlug } from "@/server/collections/repository";
import { ProductCard } from "@/components/storefront/ProductCard";
import { SafeImage } from "@/components/ui/SafeImage";
import type { Product } from "@/features/products/types";
import { seasonalCollections } from "@/lib/categories";
import { decodeSlug } from "@/lib/slug";
import {
  RingIcon,
  NecklaceIcon,
  HeartIcon,
  LifestyleIcon,
  KidsIcon,
  NoMakingChargeIcon,
  OmegaIcon,
} from "@/components/ui/icons";

export const instant = false;

const seasonalCollectionIcons: Record<string, React.FC<React.SVGProps<SVGSVGElement>>> = {
  "roz-madar": RingIcon,
  "yalda": NecklaceIcon,
  "valentine": HeartIcon,
  "summer": LifestyleIcon,
  "kids": KidsIcon,
  "no-making-charge": NoMakingChargeIcon,
  "omega": OmegaIcon,
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug: rawSlug } = await params;
  const slug = decodeSlug(rawSlug);
  const collection = await getCollectionBySlug(slug);
  const seasonal = seasonalCollections.find((c) => c.slug === slug);
  const target = collection ?? seasonal;
  return {
    title: target?.name ?? "کالکشن",
    description: target?.description ?? "مشاهده کالکشن دیبا گالری",
  };
}

export default async function CollectionDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug: rawSlug } = await params;
  const slug = decodeSlug(rawSlug);
  const dbCollection = await getCollectionBySlug(slug);
  const seasonalCollection = seasonalCollections.find((c) => c.slug === slug);

  if (!dbCollection && !seasonalCollection) notFound();

  const isSeasonal = !dbCollection && !!seasonalCollection;
  const collection = dbCollection ?? {
    id: `seasonal-${slug}`,
    name: seasonalCollection!.name,
    slug: seasonalCollection!.slug,
    description: seasonalCollection!.description,
    image: `/images/collections/${slug}.jpg`,
    products: [],
  };

  let products: Product[] = [];
  if (dbCollection) {
    products = dbCollection.products
      .filter((cp) => cp.product.isPublished)
      .map((cp) => ({
      id: cp.product.id,
      name: cp.product.name,
      slug: cp.product.slug,
      category: cp.product.category?.name ?? "محصول",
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
  }

  const Icon = seasonalCollectionIcons[slug];
  const hasIcon = slug in seasonalCollectionIcons;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <nav aria-label="مسیر صفحه" className="mb-6 text-xs text-text-secondary">
        <Link href="/" className="hover:text-deep-rose-gold">خانه</Link>
        <span aria-hidden="true"> / </span>
        <Link href="/collections" className="hover:text-deep-rose-gold">کالکشن‌ها</Link>
        <span aria-hidden="true"> / </span>
        <span className="text-text-primary">{collection.name}</span>
      </nav>

      <header className="mb-8">
        <div className="flex items-start gap-4">
          {Icon && (
            <div className="mt-1 flex-shrink-0 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-deep-rose-gold/10 text-deep-rose-gold">
              <Icon className="h-7 w-7" aria-hidden="true" />
            </div>
          )}
          <div>
            {isSeasonal && (
              <span className="inline-flex items-center gap-1 rounded-full bg-deep-rose-gold/10 px-2.5 py-1 text-xs font-medium text-deep-rose-gold mb-2">
                <span className="h-1.5 w-1.5 rounded-full bg-deep-rose-gold" aria-hidden="true" />
                کالکشن فصلی
              </span>
            )}
            <h1 className="text-2xl font-semibold text-text-primary sm:text-3xl lg:text-4xl">{collection.name}</h1>
          </div>
        </div>
        {collection.description ? <p className="mt-3 max-w-2xl text-sm leading-7 text-text-secondary">{collection.description}</p> : null}
      </header>

      {(collection.image || hasIcon) && (
        <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-bg-primary sm:aspect-[21/9]">
          {hasIcon && !collection.image && (
            <div className="absolute inset-0 flex items-center justify-center text-deep-rose-gold/20">
              <Icon className="h-24 w-24" aria-hidden="true" />
            </div>
          )}
          <SafeImage
            src={collection.image || "/placeholder-jewelry.svg"}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
      )}

      {products.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-border bg-surface p-10 text-center text-sm text-text-secondary">
          {isSeasonal
            ? "این کالکشن فصلی است. محصولات به زودی اضافه خواهد شد."
            : "محصولی در این کالکشن موجود نیست."}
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