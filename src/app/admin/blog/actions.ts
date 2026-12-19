"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";

export type BlogActionState = { error?: string };

function parse(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const slug = String(formData.get("slug") ?? "").trim().toLowerCase();
  const excerpt = String(formData.get("excerpt") ?? "").trim() || null;
  const content = String(formData.get("content") ?? "").trim();
  const coverImage = String(formData.get("coverImage") ?? "").trim() || null;
  const categoryId = String(formData.get("categoryId") ?? "").trim() || null;
  const status = formData.get("status") === "published" ? "published" : "draft";
  const seoTitle = String(formData.get("seoTitle") ?? "").trim() || null;
  const seoDescription = String(formData.get("seoDescription") ?? "").trim() || null;
  return { title, slug, excerpt, content, coverImage, categoryId, status, seoTitle, seoDescription };
}

function validate(data: { title: string; slug: string; content: string }): string | null {
  if (!data.title) return "عنوان مقاله الزامی است.";
  if (!data.slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(data.slug)) {
    return "اسلاگ فقط می‌تواند شامل حروف انگلیسی کوچک، عدد و خط تیره باشد.";
  }
  if (!data.content) return "متن مقاله الزامی است.";
  return null;
}

function duplicate(error: unknown): boolean {
  return Boolean(error && typeof error === "object" && (error as { code?: string }).code === "P2002");
}

function refresh(slug?: string) {
  revalidatePath("/admin/blog");
  revalidatePath("/blog");
  if (slug) revalidatePath(`/blog/${slug}`);
}

export async function createBlogPost(
  _prev: BlogActionState,
  formData: FormData
): Promise<BlogActionState> {
  await requireAdmin();
  const data = parse(formData);
  const problem = validate(data);
  if (problem) return { error: problem };

  let id: string | null = null;
  try {
    const post = await prisma.blogPost.create({
      data: {
        ...data,
        publishedAt: data.status === "published" ? new Date() : null,
      },
      select: { id: true },
    });
    id = post.id;
  } catch (error) {
    if (duplicate(error)) return { error: "این اسلاگ قبلاً استفاده شده است." };
    console.error("createBlogPost failed", error);
    return { error: "ذخیره مقاله ناموفق بود." };
  }

  refresh(data.slug);
  redirect(`/admin/blog/${id}/edit?saved=1`);
}

export async function updateBlogPost(
  id: string,
  _prev: BlogActionState,
  formData: FormData
): Promise<BlogActionState> {
  await requireAdmin();
  const data = parse(formData);
  const problem = validate(data);
  if (problem) return { error: problem };

  try {
    const current = await prisma.blogPost.findUnique({ where: { id }, select: { publishedAt: true, status: true } });
    if (!current) return { error: "مقاله پیدا نشد." };

    const publishedAt =
      data.status === "published"
        ? current.publishedAt ?? new Date()
        : current.status === "published"
          ? current.publishedAt
          : null;

    await prisma.blogPost.update({
      where: { id },
      data: { ...data, publishedAt },
    });
  } catch (error) {
    if (duplicate(error)) return { error: "این اسلاگ قبلاً استفاده شده است." };
    console.error("updateBlogPost failed", error);
    return { error: "ذخیره تغییرات ناموفق بود." };
  }

  refresh(data.slug);
  redirect(`/admin/blog/${id}/edit?saved=1`);
}

export async function toggleBlogPostStatus(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const post = await prisma.blogPost.findUnique({ where: { id }, select: { status: true, slug: true } });
  if (!post) return;

  const nextStatus = post.status === "published" ? "draft" : "published";
  await prisma.blogPost.update({
    where: { id },
    data: {
      status: nextStatus,
      publishedAt: nextStatus === "published" ? new Date() : null,
    },
  });

  refresh(post.slug);
  redirect("/admin/blog?saved=status");
}

export async function deleteBlogPost(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const post = await prisma.blogPost.findUnique({ where: { id }, select: { slug: true } });
  await prisma.blogPost.delete({ where: { id } });
  refresh(post?.slug);
  redirect("/admin/blog?deleted=1");
}
