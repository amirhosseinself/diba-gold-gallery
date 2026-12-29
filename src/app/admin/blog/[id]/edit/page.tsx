import { requireAdmin } from "@/lib/auth";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { updateBlogPost } from "../../actions";
import { BlogPostForm, type BlogFormValues } from "../../BlogPostForm";

export const instant = false;

export default async function EditBlogPostPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  await requireAdmin();
  const [{ id }, query] = await Promise.all([params, searchParams]);

  const [post, categories] = await Promise.all([
    prisma.blogPost.findUnique({ where: { id } }),
    prisma.blogCategory.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true } }),
  ]);

  if (!post) notFound();

  const values: BlogFormValues = {
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt ?? "",
    content: post.content,
    coverImage: post.coverImage ?? "",
    categoryId: post.categoryId ?? "",
    status: post.status,
    seoTitle: post.seoTitle ?? "",
    seoDescription: post.seoDescription ?? "",
  };

  return (
    <div className="space-y-4">
      <div>
        <Link href="/admin/blog" className="text-xs text-text-secondary transition-colors hover:text-deep-rose-gold">
          ← بازگشت به بلاگ
        </Link>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h1 className="font-sans text-3xl text-text-primary">ویرایش مقاله</h1>
          <span
            className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
              post.status === "published"
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : "border-amber-200 bg-amber-50 text-amber-800"
            }`}
          >
            {post.status === "published" ? "منتشرشده" : "پیش‌نویس"}
          </span>
        </div>
        <p className="mt-2 text-sm text-text-secondary">{post.title}</p>
      </div>

      {query.saved ? (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800" role="status">
          تغییرات مقاله ذخیره شد.
        </div>
      ) : null}

      <BlogPostForm action={updateBlogPost.bind(null, post.id)} categories={categories} values={values} />
    </div>
  );
}
