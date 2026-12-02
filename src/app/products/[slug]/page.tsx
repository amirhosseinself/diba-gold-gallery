import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug } from "@/server/products/repository";
import { ProductActions } from "@/components/storefront/ProductActions";
import { ProductGallery } from "@/components/storefront/ProductGallery";
import { ArrowLeftIcon, CheckIcon } from "@/components/ui/icons";

export const instant = false;

const faNumber = new Intl.NumberFormat("fa-IR");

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
  const product = await getProductBySlug(slug);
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
    { label: "دسته‌بندی", value: category },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <nav aria-label="مسیر صفحه" className="text-xs text-text-secondary">
        <Link
          href="/"
          className="inline-block py-1 transition-colors duration-200 hover:text-deep-rose-gold"
        >
          خانه
        </Link>
        <span aria-hidden="true"> / </span>
        <Link
          href="/products"
          className="inline-block py-1 transition-colors duration-200 hover:text-deep-rose-gold"
        >
          محصولات
        </Link>
        <span aria-hidden="true"> / </span>
        <span className="text-text-primary">{product.name}</span>
      </nav>

      <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-12">
        <ProductGallery
          key={product.slug}
          images={galleryImages}
          name={product.name}
          purity={product.purity}
        />

        <div className="flex flex-col gap-5">
          <div className="space-y-3">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-deep-rose-gold">
              {category}
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <h1 className="text-2xl font-semibold leading-snug text-text-primary sm:text-3xl">
                {product.name}
              </h1>
              {product.noMakingCharge ? (
                <span className="inline-flex items-center rounded-full bg-deep-rose-gold px-3 py-1 text-[11px] font-medium text-on-dark">
                  بدون اجرت
                </span>
              ) : null}
            </div>
            <p className="flex flex-wrap items-center gap-2 text-sm text-text-secondary">
              <CheckIcon className="h-4 w-4 text-accent" />
              عیار {product.purity}
              <span aria-hidden="true">·</span>
              {faNumber.format(product.netWeight)} گرم خالص
            </p>

            {/* Kept right under the title so the making-charge information is
                visible on mobile without scrolling past the full gallery. */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full border border-accent/40 bg-duck-egg/50 px-3 py-1.5 text-xs text-text-primary">
                <span className="text-text-secondary">اجرت ساخت:</span>
                <span className="ms-1.5 font-medium tabular-nums" data-testid="product-making-charge">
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
          </div>

          <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
            <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-center justify-between gap-3 border-b border-border/70 pb-2"
                >
                  <dt className="text-xs text-text-secondary">{spec.label}</dt>
                  <dd className="text-sm font-medium text-text-primary tabular-nums">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-5 flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-sm font-medium text-text-secondary">
                قیمت نهایی
                {hasMakingCharge ? (
                  <span className="mt-0.5 block text-[11px] font-normal text-text-secondary/80">
                    شامل اجرت ساخت
                  </span>
                ) : null}
              </span>
              <span className="flex items-baseline gap-1.5 text-price">
                <span className="text-2xl font-bold tabular-nums">
                  {faNumber.format(product.manualPrice)}
                </span>
                <span className="text-xs font-medium text-text-secondary">تومان</span>
              </span>
            </div>
          </div>

          <ProductActions product={product} />

          {product.description ? (
            <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
              <h2 className="text-sm font-semibold text-text-primary">درباره این قطعه</h2>
              <p className="mt-2 text-sm leading-8 text-text-secondary">
                {product.description}
              </p>
            </div>
          ) : null}

          <ul className="space-y-2.5 rounded-2xl border border-accent/25 bg-duck-egg/40 p-5 text-sm text-text-primary">
            {[
              "اصالت و عیار محصول تضمین‌شده است.",
              "برای مشاوره پیش از خرید با گالری تماس بگیرید.",
              "امکان بازدید حضوری در گالری دیبا وجود دارد.",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-deep-rose-gold" />
                {item}
              </li>
            ))}
          </ul>

          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-deep-rose-gold transition-colors duration-200 hover:text-text-primary"
          >
            <ArrowLeftIcon className="h-4 w-4 rotate-180" />
            بازگشت به محصولات
          </Link>
        </div>
      </div>
    </div>
  );
}
