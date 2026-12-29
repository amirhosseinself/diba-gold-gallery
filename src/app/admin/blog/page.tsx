import { requireAdmin } from "@/lib/auth";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { deleteBlogPost, toggleBlogPostStatus } from "./actions";
import { DeleteButton } from "../products/DeleteButton";
import { AdminSubmitButton } from "@/components/admin/AdminSubmitButton";

export const instant = false;

const fieldClass =
  "h-10 rounded-lg border border-border bg-white px-3 text-sm text-text-primary outline-none transition-colors placeholder:text-text-secondary/50 focus:border-accent focus:ring-2 focus:ring-accent/20";

const PAGE_SIZE = 10;

export default async function AdminBlogPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string; page?: string; deleted?: string }>;
}) {
  await requireAdmin();
  const sp = await searchParams;
  const q = (sp.q ?? "").trim();
  const status = sp.status ?? "all";
  const page = Math.max(1, Number(sp.page) || 1);

  const where = {
    ...(q
      ? {
          OR: [
            { title: { contains: q, mode: "insensitive" as const } },
            { slug: { contains: q, mode: "insensitive" as const } },
          ],
        }
      : {}),
    ...(status === "draft" || status === "published" ? { status } : {}),
  };

  const [posts, total] = await Promise.all([
    prisma.blogPost.findMany({
      where,
      orderBy: { createdAt: "desc" },
      include: { category: { select: { name: true } } },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
    prisma.blogPost.count({ where }),
  ]);

  const fa = new Intl.NumberFormat("fa-IR");
  const dateFmt = new Intl.DateTimeFormat("fa-IR");
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const buildUrl = (overrides: Record<string, string | undefined>) => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (status !== "all") params.set("status", status);
    if (page > 1) params.set("page", String(page));
    Object.entries(overrides).forEach(([key, value]) => {
      if (!value || value === "all") params.delete(key);
      else params.set(key, value);
    });
    const query = params.toString();
    return query ? `/admin/blog?${query}` : "/admin/blog";
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-sans text-3xl text-text-primary">بلاگ</h1>
          <p className="mt-1 text-xs text-text-secondary">{fa.format(total)} مقاله</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/admin/blog/categories"
            className="rounded-lg border border-border px-4 py-2 text-sm text-text-secondary transition-colors hover:border-accent hover:text-text-primary"
          >
            دسته‌بندی‌ها
          </Link>
          <Link
            href="/admin/blog/new"
            className="rounded-lg bg-deep-teal px-4 py-2 text-sm text-on-dark transition-colors hover:bg-deep-rose-gold"
          >
            مقاله جدید
          </Link>
        </div>
      </div>

      {sp.deleted ? (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800" role="status">
          مقاله حذف شد.
        </div>
      ) : null}

      <form method="get" action="/admin/blog" className="flex flex-wrap items-center gap-2 rounded-xl border border-border bg-surface p-3">
        <label htmlFor="admin-blog-q" className="sr-only">
          جستجوی مقاله
        </label>
        <input
          id="admin-blog-q"
          name="q"
          defaultValue={q}
          placeholder="عنوان یا اسلاگ…"
          className={`${fieldClass} min-w-52 flex-1`}
        />
        <label htmlFor="admin-blog-status" className="sr-only">
          وضعیت مقاله
        </label>
        <select id="admin-blog-status" name="status" defaultValue={status} className={fieldClass}>
          <option value="all">همه وضعیت‌ها</option>
          <option value="published">منتشرشده</option>
          <option value="draft">پیش‌نویس</option>
        </select>
        <button type="submit" className="h-10 rounded-lg bg-deep-teal px-4 text-sm text-on-dark transition-colors hover:bg-deep-rose-gold">
          فیلتر
        </button>
        {q || status !== "all" ? (
          <Link href="/admin/blog" className="h-10 rounded-lg border border-border px-4 text-sm leading-10 text-text-secondary transition-colors hover:border-accent">
            پاک کردن
          </Link>
        ) : null}
      </form>

      <div className="space-y-2">
        {posts.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-surface p-10 text-center text-sm text-text-secondary">
            مقاله‌ای با این فیلترها پیدا نشد.
          </div>
        ) : (
          posts.map((post) => (
            <div key={post.id} className="rounded-xl border border-border bg-surface p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={`/admin/blog/${post.id}/edit`}
                      className="truncate font-medium text-text-primary transition-colors hover:text-deep-rose-gold"
                    >
                      {post.title}
                    </Link>
                    <span
                      className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-medium ${
                        post.status === "published"
                          ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                          : "border-amber-200 bg-amber-50 text-amber-800"
                      }`}
                    >
                      {post.status === "published" ? "منتشرشده" : "پیش‌نویس"}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-text-secondary">
                    {post.category?.name ? `${post.category.name} · ` : ""}
                    <span dir="ltr">{post.slug}</span> · {dateFmt.format(post.createdAt)}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-3">
                  <Link
                    href={`/admin/blog/${post.id}/edit`}
                    className="text-xs font-medium text-deep-rose-gold underline-offset-4 hover:underline"
                  >
                    ویرایش
                  </Link>
                  <form action={toggleBlogPostStatus}>
                    <input type="hidden" name="id" value={post.id} />
                    <AdminSubmitButton className="text-xs text-text-secondary transition-colors hover:text-text-primary hover:underline disabled:cursor-not-allowed disabled:opacity-60" pendingLabel="...">
                      {post.status === "published" ? "لغو انتشار" : "انتشار"}
                    </AdminSubmitButton>
                  </form>
                  <form action={deleteBlogPost}>
                    <input type="hidden" name="id" value={post.id} />
                    <DeleteButton confirmMessage={`مقاله «${post.title}» حذف شود؟`} />
                  </form>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {totalPages > 1 ? (
        <nav aria-label="صفحه‌بندی مقاله‌ها" className="flex items-center justify-center gap-1.5">
          {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => {
            const active = pageNumber === page;
            return (
              <Link
                key={pageNumber}
                href={buildUrl({ page: String(pageNumber) })}
                aria-current={active ? "page" : undefined}
                className={`inline-flex h-9 min-w-9 items-center justify-center rounded-lg px-3 text-sm tabular-nums transition-colors ${
                  active
                    ? "bg-deep-teal font-medium text-on-dark"
                    : "border border-border text-text-primary hover:bg-bg-primary"
                }`}
              >
                {fa.format(pageNumber)}
              </Link>
            );
          })}
        </nav>
      ) : null}
    </div>
  );
}
