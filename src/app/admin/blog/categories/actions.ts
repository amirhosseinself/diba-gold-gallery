"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";

function parse(formData: FormData) {
  return {
    id: String(formData.get("id") ?? "").trim(),
    name: String(formData.get("name") ?? "").trim(),
    slug: String(formData.get("slug") ?? "").trim().toLowerCase(),
  };
}

function duplicate(error: unknown): boolean {
  return Boolean(error && typeof error === "object" && (error as { code?: string }).code === "P2002");
}

function refresh() {
  revalidatePath("/admin/blog");
  revalidatePath("/admin/blog/categories");
  revalidatePath("/blog");
}

export async function createBlogCategory(formData: FormData) {
  await requireAdmin();
  const { name, slug } = parse(formData);
  if (!name) redirect("/admin/blog/categories?error=required");
  if (!slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    redirect("/admin/blog/categories?error=slug");
  }

  try {
    await prisma.blogCategory.create({ data: { name, slug } });
  } catch (error) {
    if (duplicate(error)) redirect("/admin/blog/categories?error=duplicate");
    console.error("createBlogCategory failed", error);
    redirect("/admin/blog/categories?error=unknown");
  }

  refresh();
  redirect("/admin/blog/categories?saved=created");
}

export async function updateBlogCategory(formData: FormData) {
  await requireAdmin();
  const { id, name, slug } = parse(formData);
  if (!id) redirect("/admin/blog/categories?error=unknown");
  if (!name) redirect("/admin/blog/categories?error=required");
  if (!slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    redirect("/admin/blog/categories?error=slug");
  }

  try {
    await prisma.blogCategory.update({ where: { id }, data: { name, slug } });
  } catch (error) {
    if (duplicate(error)) redirect("/admin/blog/categories?error=duplicate");
    console.error("updateBlogCategory failed", error);
    redirect("/admin/blog/categories?error=unknown");
  }

  refresh();
  redirect("/admin/blog/categories?saved=updated");
}

export async function deleteBlogCategory(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) redirect("/admin/blog/categories?error=unknown");

  const posts = await prisma.blogPost.count({ where: { categoryId: id } });
  if (posts > 0) redirect("/admin/blog/categories?error=in-use");

  try {
    await prisma.blogCategory.delete({ where: { id } });
  } catch (error) {
    console.error("deleteBlogCategory failed", error);
    redirect("/admin/blog/categories?error=unknown");
  }

  refresh();
  redirect("/admin/blog/categories?deleted=1");
}
