import Image from "next/image";
import Link from "next/link";
import { ArrowLeftIcon } from "@/components/ui/icons";
import { getCollections } from "@/server/collections/repository";

export const instant = false;

export const metadata = {
  title: "کالکشن‌ها",
  description: "کالکشن‌های منتخب دیبا گالری با طراحی مدرن و اصالت تضمین‌شده.",
};

export default async function CollectionsPage() {
  const collections = await getCollections();
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <nav aria-label="مسیر صفحه" className="mb-6 text-xs text-text-secondary">
        <Link href="/" className="hover:text-deep-rose-gold">خانه</Link>
        <span aria-hidden="true"> / </span>
        <span className="text-text-primary">کالکشن‌ها</span>
      </nav>
      <h1 className="text-2xl font-semibold text-text-primary sm:text-3xl">کالکشن‌ها</h1>
      <p className="mt-3 text-sm leading-7 text-text-secondary">مجموعه‌های انتخاب‌شده برای سلیقه‌های خاص.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {collections.map((c) => (
          <Link
            key={c.id}
            href={`/collections/${c.slug}`}
            className="group overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:shadow-md"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-bg-primary">
              <Image
                src={c.image || "/placeholder-jewelry.svg"}
                alt=""
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-5">
              <span className="block text-base font-semibold text-text-primary transition-colors group-hover:text-deep-rose-gold">{c.name}</span>
              {c.description ? <span className="mt-2 block text-sm leading-7 text-text-secondary line-clamp-2">{c.description}</span> : null}
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-deep-rose-gold">
                مشاهده کالکشن
                <ArrowLeftIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}