import Link from "next/link";
import { getBlogPosts } from "@/server/blog/repository";

export const instant = false;

export default async function BlogPage() {
  const posts = await getBlogPosts();
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 space-y-6">
      <h1 className="text-2xl font-semibold">بلاگ</h1>
      <div className="space-y-4">
        {posts.map((post) => (
          <article key={post.id} className="rounded-lg bg-bg-secondary p-4">
            <h2 className="text-lg font-semibold">
              <Link href={`/blog/${post.slug}`} className="hover:text-accent">{post.title}</Link>
            </h2>
            {post.excerpt ? <p className="text-sm text-text-secondary">{post.excerpt}</p> : null}
          </article>
        ))}
      </div>
    </div>
  );
}