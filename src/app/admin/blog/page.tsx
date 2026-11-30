import { prisma } from "@/lib/prisma";

export const instant = false;

export default async function AdminBlogPage() {
  const posts = await prisma.blogPost.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">بلاگ</h1>
      <ul className="space-y-2">
        {posts.map((p) => (
          <li key={p.id} className="rounded-lg bg-bg-secondary p-3 text-sm">{p.title} ({p.status})</li>
        ))}
      </ul>
    </div>
  );
}