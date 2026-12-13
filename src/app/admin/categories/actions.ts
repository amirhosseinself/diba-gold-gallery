"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";

function back(params: string): never {
  redirect(`/admin/categories?${params}`);
}

function parseCategory(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const slug = String(formData.get("slug") ?? "").trim().toLowerCase();
  const parentRaw = String(formData.get("parentId") ?? "").trim();
  const parentId = parentRaw || null;
  const sortOrderRaw = Number(formData.get("sortOrder") ?? 0);
  const sortOrder = Number.isFinite(sortOrderRaw) ? Math.trunc(sortOrderRaw) : 0;
  const isActive = formData.get("isActive") === "on";
  return { name, slug, parentId, sortOrder, isActive };
}

function validate({ name, slug }: { name: string; slug: string }): string | null {
  if (!name) return "required";
  if (!slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return "slug";
  return null;
}

function isDuplicate(error: unknown): boolean {
  return Boolean(error && typeof error === "object" && (error as { code?: string }).code === "P2002");
}

function refreshCategoryPaths() {
  revalidatePath("/admin/categories");
  revalidatePath("/admin/products");
  revalidatePath("/products");
  revalidatePath("/");
}

export async function createCategory(formData: FormData) {
  await requireAdmin();
  const data = parseCategory(formData);
  const problem = validate(data);
  if (problem) back(`error=${problem}`);

  try {
    await prisma.category.create({
      data: {
        name: data.name,
        slug: data.slug,
        parentId: data.parentId,
        sortOrder: data.sortOrder,
        isActive: data.isActive,
      },
    });
  } catch (error) {
    if (isDuplicate(error)) back("error=duplicate");
    console.error("createCategory failed", error);
    back("error=unknown");
  }

  refreshCategoryPaths();
  back("saved=created");
}

export async function updateCategory(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const data = parseCategory(formData);
  const problem = validate(data);
  if (problem) back(`error=${problem}`);
  if (data.parentId === id) back("error=self-parent");

  if (data.parentId) {
    let cursor: string | null = data.parentId;
    const seen = new Set<string>();
    while (cursor) {
      if (cursor === id) back("error=self-parent");
      if (seen.has(cursor)) break;
      seen.add(cursor);
      const parent: { parentId: string | null } | null = await prisma.category.findUnique({
        where: { id: cursor },
        select: { parentId: true },
      });
      cursor = parent?.parentId ?? null;
    }
  }

  try {
    await prisma.category.update({
      where: { id },
      data: {
        name: data.name,
        slug: data.slug,
        parentId: data.parentId,
        sortOrder: data.sortOrder,
        isActive: data.isActive,
      },
    });
  } catch (error) {
    if (isDuplicate(error)) back("error=duplicate");
    console.error("updateCategory failed", error);
    back("error=unknown");
  }

  refreshCategoryPaths();
  back("saved=updated");
}

export async function deleteCategory(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) return;

  const [productCount, childCount] = await Promise.all([
    prisma.product.count({ where: { categoryId: id } }),
    prisma.category.count({ where: { parentId: id } }),
  ]);

  if (productCount > 0) back("error=has-products");
  if (childCount > 0) back("error=has-children");

  try {
    await prisma.category.delete({ where: { id } });
  } catch (error) {
    console.error("deleteCategory failed", error);
    back("error=unknown");
  }

  refreshCategoryPaths();
  back("deleted=1");
}
