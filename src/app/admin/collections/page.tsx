import { prisma } from "@/lib/prisma";

export const instant = false;

export default async function AdminCollectionsPage() {
  const collections = await prisma.collection.findMany();
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">کالکشن‌ها</h1>
      <ul className="space-y-2">
        {collections.map((c) => (
          <li key={c.id} className="rounded-lg bg-bg-secondary p-3 text-sm">{c.name} ({c.slug})</li>
        ))}
      </ul>
    </div>
  );
}