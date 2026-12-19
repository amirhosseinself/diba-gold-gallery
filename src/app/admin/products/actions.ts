"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getGold18kPricePerGram } from "@/lib/market-prices";
import { calcProductPrice, roundToman, DEFAULT_PROFIT_PERCENT, DEFAULT_TAX_PERCENT } from "@/lib/pricing";
import { requireAdmin } from "@/lib/auth";

export type ProductActionState = { error?: string };

type ParsedProduct = {
  name: string;
  slug: string;
  categoryId: string;
  purity: string;
  grossWeight: number;
  netWeight: number;
  stoneWeight: number | null;
  makingPercent: number;
  profitPercent: number;
  taxPercent: number;
  pricingMode: "live" | "manual";
  description: string | null;
  manualPriceInput: number;
  imageUrls: string[];
  isPublished: boolean;
  isAvailable: boolean;
};

function parseNumber(v: FormDataEntryValue | null): number {
  const n = Number(String(v ?? "").replace(/,/g, "").trim());
  return Number.isFinite(n) ? n : 0;
}

function parseImages(v: FormDataEntryValue | null): string[] {
  return String(v ?? "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .slice(0, 12);
}

function validateSlug(slug: string): boolean {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);
}

function parseProduct(formData: FormData): { data?: ParsedProduct; error?: string } {
  const name = String(formData.get("name") ?? "").trim();
  const slug = String(formData.get("slug") ?? "").trim().toLowerCase();
  const categoryId = String(formData.get("categoryId") ?? "").trim();
  const purity = String(formData.get("purity") ?? "18K").trim() || "18K";
  const description = String(formData.get("description") ?? "").trim() || null;
  const grossWeight = parseNumber(formData.get("grossWeight"));
  const netWeight = parseNumber(formData.get("netWeight"));
  const stoneWeightRaw = String(formData.get("stoneWeight") ?? "").trim();
  const stoneWeight = stoneWeightRaw === "" ? null : parseNumber(formData.get("stoneWeight"));
  const makingPercent = parseNumber(formData.get("makingPercent"));
  const profitPercentRaw = String(formData.get("profitPercent") ?? "").trim();
  const taxPercentRaw = String(formData.get("taxPercent") ?? "").trim();
  const profitPercent = profitPercentRaw === "" ? DEFAULT_PROFIT_PERCENT : parseNumber(formData.get("profitPercent"));
  const taxPercent = taxPercentRaw === "" ? DEFAULT_TAX_PERCENT : parseNumber(formData.get("taxPercent"));
  const pricingMode = String(formData.get("pricingMode") ?? "live") === "manual" ? "manual" : "live";
  const manualPriceInput = parseNumber(formData.get("manualPrice"));
  const imageUrls = parseImages(formData.get("imageUrls"));
  const isPublished = formData.get("isPublished") === "on";
  const isAvailable = formData.get("isAvailable") === "on";

  if (!name) return { error: "نام محصول الزامی است." };
  if (!slug) return { error: "اسلاگ الزامی است." };
  if (!validateSlug(slug)) {
    return { error: "اسلاگ فقط باید شامل حروف انگلیسی کوچک، عدد و خط تیره باشد (مثال: gold-necklace)." };
  }
  if (!categoryId) return { error: "دسته‌بندی را انتخاب کنید." };
  if (netWeight <= 0) return { error: "وزن خالص باید بزرگ‌تر از صفر باشد." };
  if (grossWeight <= 0) return { error: "وزن ناخالص باید بزرگ‌تر از صفر باشد." };
  if (grossWeight < netWeight) return { error: "وزن ناخالص نمی‌تواند کمتر از وزن خالص باشد." };
  if (makingPercent < 0) return { error: "درصد اجرت نمی‌تواند منفی باشد." };
  if (profitPercent < 0 || taxPercent < 0) return { error: "درصد سود یا مالیات نمی‌تواند منفی باشد." };
  if (pricingMode === "manual" && manualPriceInput <= 0) {
    return { error: "در حالت قیمت دستی، مبلغ قیمت دستی را وارد کنید." };
  }
  if (pricingMode === "live" && netWeight <= 0) {
    return { error: "برای قیمت‌گذاری لحظه‌ای وزن خالص الزامی است." };
  }

  return {
    data: {
      name,
      slug,
      categoryId,
      purity,
      grossWeight,
      netWeight,
      stoneWeight,
      makingPercent,
      profitPercent,
      taxPercent,
      pricingMode,
      description,
      manualPriceInput,
      imageUrls,
      isPublished,
      isAvailable,
    },
  };
}

async function resolvePrice(data: ParsedProduct): Promise<{ manualPrice: number; lastComputedPrice: number | null; lastPricedAt: Date | null }> {
  const goldPerGram = await getGold18kPricePerGram();

  if (data.pricingMode === "live" && goldPerGram && data.netWeight > 0) {
    const computed = calcProductPrice({
      goldPerGram,
      weightGram: data.netWeight,
      makingPercent: data.makingPercent,
      profitPercent: data.profitPercent,
      taxPercent: data.taxPercent,
    });
    const total = roundToman(computed.total);
    return { manualPrice: total, lastComputedPrice: total, lastPricedAt: new Date() };
  }

  // Fallback: keep manual price (or previous manual input)
  const manual = Math.round(data.manualPriceInput);
  if (data.pricingMode === "live" && manual > 0) {
    // Live mode but gold price unavailable now; keep manual as fallback display price.
    return { manualPrice: manual, lastComputedPrice: null, lastPricedAt: null };
  }

  return { manualPrice: manual, lastComputedPrice: null, lastPricedAt: null };
}

function duplicateSlugError(error: unknown): boolean {
  return Boolean(error && typeof error === "object" && (error as { code?: string }).code === "P2002");
}

export async function createProduct(
  _prev: ProductActionState,
  formData: FormData
): Promise<ProductActionState> {
  await requireAdmin();
  const { data, error } = parseProduct(formData);
  if (!data) return { error: error ?? "اطلاعات محصول معتبر نیست." };

  const price = await resolvePrice(data);
  let createdId: string | null = null;

  try {
    const product = await prisma.product.create({
      data: {
        name: data.name,
        slug: data.slug,
        categoryId: data.categoryId,
        description: data.description,
        purity: data.purity,
        grossWeight: data.grossWeight,
        netWeight: data.netWeight,
        stoneWeight: data.stoneWeight,
        makingPercent: data.makingPercent,
        profitPercent: data.profitPercent,
        taxPercent: data.taxPercent,
        pricingMode: data.pricingMode,
        manualPrice: price.manualPrice,
        lastComputedPrice: price.lastComputedPrice,
        lastPricedAt: price.lastPricedAt,
        isPublished: data.isPublished,
        isAvailable: data.isAvailable,
        images: {
          create: data.imageUrls.map((url, index) => ({
            url,
            alt: data.name,
            sortOrder: index,
          })),
        },
      },
      select: { id: true },
    });
    createdId = product.id;
  } catch (e) {
    if (duplicateSlugError(e)) return { error: "این اسلاگ قبلاً برای محصول دیگری استفاده شده است." };
    console.error("createProduct failed", e);
    return { error: "خطا در ایجاد محصول. لطفاً دوباره تلاش کنید." };
  }

  if (!createdId) return { error: "خطا در ایجاد محصول. لطفاً دوباره تلاش کنید." };

  revalidatePath("/admin/products");
  revalidatePath("/products");
  revalidatePath("/");
  redirect(`/admin/products/${createdId}/edit?saved=1`);
}

export async function updateProduct(
  id: string,
  _prev: ProductActionState,
  formData: FormData
): Promise<ProductActionState> {
  await requireAdmin();
  const { data, error } = parseProduct(formData);
  if (!data) return { error: error ?? "اطلاعات محصول معتبر نیست." };

  const price = await resolvePrice(data);

  try {
    const current = await prisma.product.findUnique({
      where: { id },
      include: { images: true },
    });
    if (!current) return { error: "محصول پیدا نشد." };

    await prisma.$transaction(async (tx) => {
      await tx.product.update({
        where: { id },
        data: {
          name: data.name,
          slug: data.slug,
          categoryId: data.categoryId,
          description: data.description,
          purity: data.purity,
          grossWeight: data.grossWeight,
          netWeight: data.netWeight,
          stoneWeight: data.stoneWeight,
          makingPercent: data.makingPercent,
          profitPercent: data.profitPercent,
          taxPercent: data.taxPercent,
          pricingMode: data.pricingMode,
          manualPrice: price.manualPrice,
          lastComputedPrice: price.lastComputedPrice,
          lastPricedAt: price.lastPricedAt,
          isPublished: data.isPublished,
          isAvailable: data.isAvailable,
        },
      });

      const existingUrls = current.images.map((image) => image.url);
      const sameImages =
        existingUrls.length === data.imageUrls.length &&
        existingUrls.every((url, index) => url === data.imageUrls[index]);

      if (!sameImages) {
        await tx.productImage.deleteMany({ where: { productId: id } });
        if (data.imageUrls.length > 0) {
          await tx.productImage.createMany({
            data: data.imageUrls.map((url, index) => ({
              productId: id,
              url,
              alt: data.name,
              sortOrder: index,
            })),
          });
        }
      }
    });

    revalidatePath("/admin/products");
    revalidatePath(`/admin/products/${id}/edit`);
    revalidatePath("/products");
    revalidatePath(`/products/${data.slug}`);
    revalidatePath("/");
  } catch (e) {
    if (duplicateSlugError(e)) return { error: "این اسلاگ قبلاً برای محصول دیگری استفاده شده است." };
    console.error("updateProduct failed", e);
    return { error: "خطا در ویرایش محصول. لطفاً دوباره تلاش کنید." };
  }

  redirect(`/admin/products/${id}/edit?saved=1`);
}

export async function toggleProductPublished(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const product = await prisma.product.findUnique({
    where: { id },
    select: { isPublished: true, slug: true },
  });
  if (!product) return;
  await prisma.product.update({ where: { id }, data: { isPublished: !product.isPublished } });
  revalidatePath("/admin/products");
  revalidatePath("/products");
  revalidatePath(`/products/${product.slug}`);
  revalidatePath("/");
  redirect("/admin/products?saved=status");
}

export async function deleteProduct(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const product = await prisma.product.findUnique({ where: { id }, select: { slug: true } });
  await prisma.product.delete({ where: { id } });
  revalidatePath("/admin/products");
  revalidatePath("/products");
  if (product) revalidatePath(`/products/${product.slug}`);
  revalidatePath("/");
  redirect("/admin/products?deleted=1");
}
