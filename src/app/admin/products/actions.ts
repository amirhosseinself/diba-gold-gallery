"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createProduct(formData: FormData) {
  const name = String(formData.get("name") ?? "");
  const slug = String(formData.get("slug") ?? "");
  const categoryId = String(formData.get("categoryId") ?? "");
  const manualPrice = Number(formData.get("manualPrice") ?? 0);
  const grossWeight = Number(formData.get("grossWeight") ?? 0);
  const netWeight = Number(formData.get("netWeight") ?? 0);

  await prisma.product.create({
    data: {
      name,
      slug,
      categoryId,
      purity: "18K",
      grossWeight,
      netWeight,
      manualPrice,
      isPublished: false,
      isAvailable: true,
    },
  });

  revalidatePath("/admin/products");
  redirect("/admin/products");
}