import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlogPostBySlug } from "@/server/blog/repository";

export const instant = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return { title: "مقاله" };
  return { title: post.title, description: post.excerpt ?? undefined };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <nav aria-label="مسیر صفحه" className="mb-6 text-xs text-text-secondary">
        <Link href="/" className="hover:text-deep-rose-gold">خانه</Link>
        <span aria-hidden="true"> / </span>
        <Link href="/blog" className="hover:text-deep-rose-gold">بلاگ</Link>
        <span aria-hidden="true"> / </span>
        <span className="text-text-primary">{post.title}</span>
      </nav>
      <h1 className="text-2xl font-semibold leading-tight text-text-primary sm:text-3xl">{post.title}</h1>
      {post.excerpt ? <p className="mt-4 text-sm leading-7 text-text-secondary">{post.excerpt}</p> : null}
      <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-bg-primary">
        <Image src={post.coverImage || "/icon.jpg"} alt="" fill sizes="(min-width: 768px) 768px, 100vw" className="object-cover" priority />
      </div>
      <div className="mt-8 whitespace-pre-line text-sm leading-8 text-text-secondary">{post.content}</div>
    </article>
  );
}