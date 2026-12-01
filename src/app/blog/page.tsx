import Link from "next/link";
import Image from "next/image";
import { ArrowLeftIcon } from "@/components/ui/icons";
import { getBlogPosts } from "@/server/blog/repository";

export const instant = false;

export const metadata = {
  title: "بلاگ",
  description: "مقالات و نکات انتخاب، نگهداری و شناخت طلا و جواهر از دیبا گالری.",
};

export default async function BlogPage() {
  const posts = await getBlogPosts();
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <nav aria-label="مسیر صفحه" className="mb-6 text-xs text-text-secondary">
        <Link href="/" className="hover:text-deep-rose-gold">خانه</Link>
        <span aria-hidden="true"> / </span>
        <span className="text-text-primary">بلاگ</span>
      </nav>
      <div className="max-w-2xl">
        <p className="text-[11px] font-medium tracking-[0.28em] text-deep-rose-gold">JOURNAL</p>
        <h1 className="mt-4 text-2xl font-semibold text-text-primary sm:text-3xl">بلاگ دیبا</h1>
        <p className="mt-3 text-sm leading-7 text-text-secondary">نکات انتخاب، نگهداری و الهام از دنیای طلا و جواهر.</p>
      </div>

      {posts.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-border bg-surface p-10 text-center">
          <p className="text-sm text-text-secondary">هنوز مقاله‌ای منتشر نشده است.</p>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article key={post.id} className="group overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition-shadow hover:shadow-md">
              <Link href={`/blog/${post.slug}`} className="block">
                <div className="relative aspect-[16/10] overflow-hidden bg-bg-primary">
                  <Image
                    src={post.coverImage || "/icon.jpg"}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5">
                  <h2 className="text-base font-semibold leading-7 text-text-primary transition-colors group-hover:text-deep-rose-gold">
                    {post.title}
                  </h2>
                  {post.excerpt ? <p className="mt-2 line-clamp-2 text-sm leading-7 text-text-secondary">{post.excerpt}</p> : null}
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-deep-rose-gold">
                    ادامه مطلب
                    <ArrowLeftIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}