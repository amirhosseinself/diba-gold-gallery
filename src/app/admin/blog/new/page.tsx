import { requireAdmin } from "@/lib/auth";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { createBlogPost } from "../actions";
import { BlogPostForm } from "../BlogPostForm";

export const instant = false;

export default async function NewBlogPostPage() {
  await requireAdmin();
  const categories = await prisma.blogCategory.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true } });

  return (
    <div className="space-y-4">
      <div>
        <Link href="/admin/blog" className="text-xs text-text-secondary transition-colors hover:text-deep-rose-gold">
          ← بازگشت به بلاگ
        </Link>
        <h1 className="mt-2 font-sans text-3xl text-text-primary">مقاله جدید</h1>
      </div>
      <BlogPostForm action={createBlogPost} categories={categories} />
    </div>
  );
}
