import Link from "next/link";
import { ArrowLeftIcon, SparklesIcon } from "@/components/ui/icons";
import { SafeImage } from "@/components/ui/SafeImage";
import { getCollections } from "@/server/collections/repository";
import { seasonalCollections } from "@/lib/categories";
import {
  RingIcon,
  NecklaceIcon,
  HeartIcon,
  LifestyleIcon,
  KidsIcon,
  NoMakingChargeIcon,
  OmegaIcon,
} from "@/components/ui/icons";

export const instant = false;

export const metadata = {
  title: "کالکشن‌ها",
  description: "کالکشن‌های منتخب دیبا گالری: روز مادر، یلدا، ولنتاین، تابستانی، کودک، بدون اجرت، امگا و مجموعه‌های فصلی.",
};

const seasonalCollectionIcons: Record<string, React.FC<React.SVGProps<SVGSVGElement>>> = {
  "roz-madar": RingIcon,
  "yalda": NecklaceIcon,
  "valentine": HeartIcon,
  "summer": LifestyleIcon,
  "kids": KidsIcon,
  "no-making-charge": NoMakingChargeIcon,
  "omega": OmegaIcon,
};

export default async function CollectionsPage() {
  const dbCollections = await getCollections();

  // Merge seasonal collections with DB collections
  const allCollections = [
    ...seasonalCollections.map((sc) => ({
      id: `seasonal-${sc.slug}`,
      slug: sc.slug,
      name: sc.name,
      description: sc.description,
      image: `/images/collections/${sc.slug}.jpg`,
      isSeasonal: true,
      icon: seasonalCollectionIcons[sc.slug],
    })),
    ...dbCollections.map((c) => ({
      id: c.id,
      slug: c.slug,
      name: c.name,
      description: c.description,
      image: c.image,
      isSeasonal: false,
      icon: null,
    })),
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <nav aria-label="مسیر صفحه" className="mb-6 text-xs text-text-secondary">
        <Link href="/" className="hover:text-deep-rose-gold">خانه</Link>
        <span aria-hidden="true"> / </span>
        <span className="text-text-primary">کالکشن‌ها</span>
      </nav>
      <header className="mb-8">
        <h1 className="text-2xl font-semibold text-text-primary sm:text-3xl">کالکشن‌ها</h1>
        <p className="mt-3 text-sm leading-7 text-text-secondary">مجموعه‌های انتخاب‌شده برای سلیقه‌ها و مناسبت‌های خاص.</p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {allCollections.map((c) => (
          <Link
            key={c.id}
            href={`/collections/${c.slug}`}
            className="group overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:shadow-md"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-bg-primary">
              {c.icon && (
                <div className="absolute inset-0 flex items-center justify-center text-deep-rose-gold/20 group-hover:text-deep-rose-gold/40 transition-colors duration-300">
                  <c.icon className="h-20 w-20" aria-hidden="true" />
                </div>
              )}
              <SafeImage
                src={c.image || "/placeholder-jewelry.svg"}
                alt=""
                fill
                sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              {c.isSeasonal && (
                <span className="absolute top-3 start-3 inline-flex items-center gap-1 rounded-full bg-deep-rose-gold/90 px-2.5 py-1 text-[10px] font-medium text-on-dark backdrop-blur-sm">
                  <SparklesIcon className="h-3 w-3" aria-hidden="true" />
                  فصلی
                </span>
              )}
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