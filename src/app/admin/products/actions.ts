"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getGold18kPricePerGram } from "@/lib/market-prices";
import { calcProductPrice, roundToman } from "@/lib/pricing";

function parseNumber(v: FormDataEntryValue | null): number {
  const n = Number(String(v ?? "").replace(/,/g, "").trim());
  return Number.isFinite(n) ? n : 0;
}

export async function createProduct(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const slug = String(formData.get("slug") ?? "").trim();
  const categoryId = String(formData.get("categoryId") ?? "").trim();
  const grossWeight = parseNumber(formData.get("grossWeight"));
  const netWeight = parseNumber(formData.get("netWeight"));
  const makingPercent = parseNumber(formData.get("makingPercent"));
  const manualPriceInput = parseNumber(formData.get("manualPrice"));

  const goldPerGram = await getGold18kPricePerGram();
  const computed = goldPerGram
    ? calcProductPrice({ goldPerGram, weightGram: netWeight, makingPercent })
    : null;
  const manualPrice = computed ? roundToman(computed.total) : Math.round(manualPriceInput);

  await prisma.product.create({
    data: {
      name,
      slug,
      categoryId,
      purity: "18K",
      grossWeight,
      netWeight,
      makingPercent,
      manualPrice,
      isPublished: false,
      isAvailable: true,
    },
  });

  revalidatePath("/admin/products");
  revalidatePath("/products");
  redirect("/admin/products");
}
