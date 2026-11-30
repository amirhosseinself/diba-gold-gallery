import Link from "next/link";
import { getCollections } from "@/server/collections/repository";

export const instant = false;

export default async function CollectionsPage() {
  const collections = await getCollections();
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 space-y-6">
      <h1 className="text-2xl font-semibold">کالکشن‌ها</h1>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {collections.map((c) => (
          <Link key={c.id} href={`/collections/${c.slug}`} className="rounded-lg bg-bg-secondary p-6 text-center text-sm font-medium hover:bg-duck-egg/40">
            {c.name}
          </Link>
        ))}
      </div>
    </div>
  );
}