import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlogPostBySlug } from "@/server/blog/repository";

export const instant = false;

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 space-y-4">
      <nav className="text-sm text-text-secondary">
        <Link href="/" className="hover:text-accent">خانه</Link> / <Link href="/blog" className="hover:text-accent">بلاگ</Link> / <span>{post.title}</span>
      </nav>
      <h1 className="text-2xl font-semibold">{post.title}</h1>
      <p className="text-sm text-text-secondary">{post.content}</p>
    </div>
  );
}