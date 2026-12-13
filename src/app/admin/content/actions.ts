"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";

function back(params: string): never {
  redirect(`/admin/content?${params}`);
}

function parseContentPage(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const slug = String(formData.get("slug") ?? "").trim().toLowerCase();
  const content = String(formData.get("content") ?? "").trim();
  const seoTitle = String(formData.get("seoTitle") ?? "").trim() || null;
  const seoDescription = String(formData.get("seoDescription") ?? "").trim() || null;
  return { title, slug, content, seoTitle, seoDescription };
}

function validate(data: { title: string; slug: string; content: string }): string | null {
  if (!data.title) return "required";
  if (!data.slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(data.slug)) return "slug";
  if (!data.content) return "content";
  return null;
}

function isDuplicate(error: unknown): boolean {
  return Boolean(error && typeof error === "object" && (error as { code?: string }).code === "P2002");
}

function refresh(...slugs: (string | null | undefined)[]) {
  revalidatePath("/admin/content");
  for (const slug of slugs) {
    if (slug) revalidatePath(`/p/${slug}`);
  }
}

export async function createContentPage(formData: FormData) {
  await requireAdmin();
  const data = parseContentPage(formData);
  const problem = validate(data);
  if (problem) back(`error=${problem}`);

  try {
    await prisma.contentPage.create({ data });
  } catch (error) {
    if (isDuplicate(error)) back("error=duplicate");
    console.error("createContentPage failed", error);
    back("error=unknown");
  }

  refresh(data.slug);
  back("saved=created");
}

export async function updateContentPage(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const data = parseContentPage(formData);
  const problem = validate(data);
  if (problem) back(`error=${problem}`);

  try {
    const current = await prisma.contentPage.update({
      where: { id },
      data,
      select: { slug: true },
    });
    refresh(current.slug, data.slug);
  } catch (error) {
    if (isDuplicate(error)) back("error=duplicate");
    console.error("updateContentPage failed", error);
    back("error=unknown");
  }

  back("saved=updated");
}

export async function deleteContentPage(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) return;

  try {
    const removed = await prisma.contentPage.delete({ where: { id }, select: { slug: true } });
    refresh(removed.slug);
  } catch (error) {
    console.error("deleteContentPage failed", error);
    back("error=unknown");
  }

  back("deleted=1");
}
