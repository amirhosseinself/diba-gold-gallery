import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug } from "@/server/products/repository";
import { ProductActions } from "@/components/storefront/ProductActions";
import { ProductGallery } from "@/components/storefront/ProductGallery";
import {
  ArrowLeftIcon,
  CheckIcon,
  ChevronDownIcon,
} from "@/components/ui/icons";

export const instant = false;

const faNumber = new Intl.NumberFormat("fa-IR");

const summaryClass =
  "flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3.5 text-start text-sm font-semibold text-text-primary transition-colors duration-200 hover:text-deep-rose-gold sm:px-5 [&::-webkit-details-marker]:hidden";
const summaryIconClass =
  "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border text-text-secondary transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-open:rotate-180 group-open:border-deep-rose-gold group-open:bg-deep-rose-gold group-open:text-on-dark";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "محصول" };

  const description =
    product.description ??
    `${product.name} با عیار ${product.purity} از دیبا گالری؛ طراحی مدرن و اصالت تضمین‌شده.`;

  return {
    title: product.name,
    description,
    openGraph: {
      title: product.name,
      description,
      type: "website",
      images: product.imageUrl ? [{ url: product.imageUrl }] : undefined,
    },
    alternates: { canonical: `/products/${product.slug}` },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { applyLivePricingOne } = await import("@/lib/product-pricing");
  const rawProduct = await getProductBySlug(slug);
  const { product } = await applyLivePricingOne(rawProduct);
  if (!product) notFound();

  const category = product.category;
  const galleryImages =
    product.images && product.images.length > 0
      ? product.images.map((image, index) => ({
          id: image.id,
          url: image.url,
          alt: `${product.name} — تصویر ${faNumber.format(index + 1)}`,
        }))
      : [{ id: "placeholder", url: product.imageUrl || "/placeholder-jewelry.svg", alt: product.name }];

  const hasMakingCharge =
    !product.noMakingCharge &&
    product.makingChargePercent != null &&
    product.makingChargePercent > 0;

  const makingChargeLabel = product.noMakingCharge || product.makingChargePercent === 0
    ? "بدون اجرت"
    : product.makingChargePercent != null
      ? product.makingCharge != null
        ? `${faNumber.format(product.makingChargePercent)}٪ · ${faNumber.format(product.makingCharge)} تومان`
        : `${faNumber.format(product.makingChargePercent)}٪ · مبلغ در فاکتور`
      : "استعلام با گالری";

  const specs = [
    { label: "عیار", value: product.purity },
    { label: "وزن ناخالص", value: `${faNumber.format(product.grossWeight)} گرم` },
    ...(product.stoneWeight
      ? [{ label: "وزن سنگ", value: `${faNumber.format(product.stoneWeight)} گرم` }]
      : []),
    { label: "وزن خالص طلا", value: `${faNumber.format(product.netWeight)} گرم` },
    { label: "اجرت ساخت", value: makingChargeLabel },
    { label: "دسته‌بندی", value: category },
  ];

  const trustItems = [
    "اصالت و عیار محصول تضمین‌شده است.",
    "برای مشاوره پیش از خرید با گالری تماس بگیرید.",
    "امکان بازدید حضوری در گالری دیبا وجود دارد.",
  ];

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pb-28 pt-4 sm:px-6 sm:pt-6 md:pb-10 lg:px-8 lg:pt-8">
      <nav
        aria-label="مسیر صفحه"
        className="type-caption flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-1 text-text-secondary"
      >
        <Link
          href="/"
          className="inline-flex min-h-8 items-center transition-colors duration-200 hover:text-deep-rose-gold"
        >
          خانه
        </Link>
        <span aria-hidden="true">/</span>
        <Link
          href="/products"
          className="inline-flex min-h-8 items-center transition-colors duration-200 hover:text-deep-rose-gold"
        >
          محصولات
        </Link>
        <span aria-hidden="true">/</span>
        <span className="line-clamp-1 max-w-[15rem] text-text-primary sm:max-w-none">
          {product.name}
        </span>
      </nav>

      <div className="mt-4 grid min-w-0 gap-6 sm:mt-6 lg:grid-cols-2 lg:items-start lg:gap-12">
        <div className="min-w-0">
          <ProductGallery
            key={product.slug}
            images={galleryImages}
            name={product.name}
            purity={product.purity}
          />
        </div>

        <div className="flex min-w-0 flex-col gap-4 sm:gap-5">
          <header className="space-y-2.5">
            <p className="type-eyebrow text-deep-rose-gold">{category}</p>
            <div className="flex flex-wrap items-start gap-x-3 gap-y-2">
              <h1 className="type-h1 min-w-0 text-text-primary">{product.name}</h1>
              {product.noMakingCharge ? (
                <span className="inline-flex items-center rounded-full bg-deep-rose-gold px-2.5 py-1 text-[11px] font-medium text-on-dark">
                  بدون اجرت
                </span>
              ) : null}
            </div>
            <p className="type-meta flex flex-wrap items-center gap-x-2 gap-y-1 text-text-secondary">
              <CheckIcon className="h-4 w-4 shrink-0 text-accent" />
              <span>عیار {product.purity}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {faNumber.format(product.netWeight)} گرم خالص
              </span>
            </p>
          </header>

          {/* Price sits directly under the name so image → name → price → CTA
              all land before the fold on phones. */}
          <section
            aria-labelledby="product-price-heading"
            className="rounded-2xl border border-border bg-surface p-4 sm:p-5"
          >
            <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
              <div>
                <h2
                  id="product-price-heading"
                  className="type-meta font-medium text-text-secondary"
                >
                  قیمت نهایی
                </h2>
                {hasMakingCharge ? (
                  <p className="type-caption text-text-secondary/80">
                    شامل اجرت ساخت
                  </p>
                ) : null}
              </div>
              <p className="type-price-lg flex items-baseline gap-1.5 text-price">
                <span>{faNumber.format(product.manualPrice)}</span>
                <span className="type-caption font-medium text-text-secondary">
                  تومان
                </span>
              </p>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex max-w-full items-center rounded-full border border-accent/40 bg-duck-egg/50 px-3 py-1.5 text-xs text-text-primary">
                <span className="shrink-0 text-text-secondary">اجرت ساخت:</span>
                <span
                  className="ms-1.5 truncate font-medium tabular-nums"
                  data-testid="product-making-charge"
                >
                  {makingChargeLabel}
                </span>
              </span>
              <span
                className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs font-medium ${
                  product.isAvailable
                    ? "bg-success/10 text-success"
                    : "bg-border/40 text-text-secondary"
                }`}
              >
                {product.isAvailable ? "موجود در گالری" : "ناموجود"}
              </span>
            </div>
          </section>

          <ProductActions product={product} />

          {/* Secondary information is collapsed on every viewport so the
              purchase path stays short; native <details> keeps it accessible
              without extra client JavaScript. */}
          <div className="space-y-2.5 sm:space-y-3">
            <details className="group overflow-hidden rounded-2xl border border-border bg-surface transition-colors duration-200 open:border-accent/60">
              <summary className={summaryClass}>
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span>مشخصات قطعه</span>
                  <span className="type-caption font-normal text-text-secondary">
                    عیار، وزن و اجرت ساخت
                  </span>
                </span>
                <span className={summaryIconClass} aria-hidden="true">
                  <ChevronDownIcon className="h-4 w-4" />
                </span>
              </summary>
              <div className="border-t border-border/70 px-4 pb-4 pt-2 sm:px-5">
                <dl className="grid gap-x-6 sm:grid-cols-2">
                  {specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-center justify-between gap-3 border-b border-border/60 py-2 last:border-b-0"
                    >
                      <dt className="type-meta text-text-secondary">{spec.label}</dt>
                      <dd className="type-body-sm text-end font-medium text-text-primary tabular-nums">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </details>

            {product.description ? (
              <details className="group overflow-hidden rounded-2xl border border-border bg-surface transition-colors duration-200 open:border-accent/60">
                <summary className={summaryClass}>
                  <span className="flex min-w-0 flex-col gap-0.5">
                    <span>درباره این قطعه</span>
                    <span className="type-caption font-normal text-text-secondary">
                      طراحی، جنس و جزئیات
                    </span>
                  </span>
                  <span className={summaryIconClass} aria-hidden="true">
                    <ChevronDownIcon className="h-4 w-4" />
                  </span>
                </summary>
                <div className="border-t border-border/70 px-4 pb-4 pt-3 sm:px-5">
                  <p className="type-body-sm text-text-secondary">
                    {product.description}
                  </p>
                </div>
              </details>
            ) : null}

            <details className="group overflow-hidden rounded-2xl border border-border bg-surface transition-colors duration-200 open:border-accent/60">
              <summary className={summaryClass}>
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span>خرید و اصالت</span>
                  <span className="type-caption font-normal text-text-secondary">
                    تضمین، مشاوره و بازدید حضوری
                  </span>
                </span>
                <span className={summaryIconClass} aria-hidden="true">
                  <ChevronDownIcon className="h-4 w-4" />
                </span>
              </summary>
              <ul className="space-y-2.5 border-t border-border/70 px-4 pb-4 pt-3 sm:px-5">
                {trustItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-deep-rose-gold" />
                    <span className="type-body-sm text-text-primary">{item}</span>
                  </li>
                ))}
              </ul>
            </details>
          </div>

          <Link
            href="/products"
            className="inline-flex min-h-11 items-center gap-1.5 self-start text-sm font-medium text-deep-rose-gold transition-colors duration-200 hover:text-text-primary"
          >
            <ArrowLeftIcon className="h-4 w-4 rotate-180" />
            بازگشت به محصولات
          </Link>
        </div>
      </div>
    </div>
  );
}
