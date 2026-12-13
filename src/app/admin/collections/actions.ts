"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";

function back(params: string): never {
  redirect(`/admin/collections?${params}`);
}

function parseCollection(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const slug = String(formData.get("slug") ?? "").trim().toLowerCase();
  const description = String(formData.get("description") ?? "").trim() || null;
  const image = String(formData.get("image") ?? "").trim() || null;
  const isActive = formData.get("isActive") === "on";
  return { name, slug, description, image, isActive };
}

function validate({ name, slug }: { name: string; slug: string }): string | null {
  if (!name) return "required";
  if (!slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return "slug";
  return null;
}

function isDuplicate(error: unknown): boolean {
  return Boolean(error && typeof error === "object" && (error as { code?: string }).code === "P2002");
}

function refresh() {
  revalidatePath("/admin/collections");
  revalidatePath("/collections");
  revalidatePath("/");
}

export async function createCollection(formData: FormData) {
  await requireAdmin();
  const data = parseCollection(formData);
  const problem = validate(data);
  if (problem) back(`error=${problem}`);

  try {
    await prisma.collection.create({ data });
  } catch (error) {
    if (isDuplicate(error)) back("error=duplicate");
    console.error("createCollection failed", error);
    back("error=unknown");
  }

  refresh();
  back("saved=created");
}

export async function updateCollection(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const data = parseCollection(formData);
  const problem = validate(data);
  if (problem) back(`error=${problem}`);

  try {
    await prisma.collection.update({ where: { id }, data });
  } catch (error) {
    if (isDuplicate(error)) back("error=duplicate");
    console.error("updateCollection failed", error);
    back("error=unknown");
  }

  refresh();
  back("saved=updated");
}

export async function deleteCollection(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) return;

  try {
    await prisma.collection.delete({ where: { id } });
  } catch (error) {
    console.error("deleteCollection failed", error);
    back("error=unknown");
  }

  refresh();
  back("deleted=1");
}

export async function addProductToCollection(formData: FormData) {
  await requireAdmin();
  const collectionId = String(formData.get("collectionId") ?? "");
  const productId = String(formData.get("productId") ?? "");
  if (!collectionId || !productId) back("error=unknown");

  try {
    const existing = await prisma.collectionProduct.count({ where: { collectionId } });
    await prisma.collectionProduct.create({
      data: { collectionId, productId, sortOrder: existing },
    });
  } catch (error) {
    if (isDuplicate(error)) back("error=already-in-collection");
    console.error("addProductToCollection failed", error);
    back("error=unknown");
  }

  refresh();
  back("saved=products");
}

export async function removeProductFromCollection(formData: FormData) {
  await requireAdmin();
  const collectionId = String(formData.get("collectionId") ?? "");
  const productId = String(formData.get("productId") ?? "");
  if (!collectionId || !productId) return;

  try {
    await prisma.collectionProduct.delete({
      where: { collectionId_productId: { collectionId, productId } },
    });
  } catch (error) {
    console.error("removeProductFromCollection failed", error);
    back("error=unknown");
  }

  refresh();
  back("saved=products");
}
