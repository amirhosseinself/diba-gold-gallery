import { requireAdmin } from "@/lib/auth";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { createContentPage, deleteContentPage, updateContentPage } from "./actions";
import { DeleteButton } from "../products/DeleteButton";
import { AdminSubmitButton } from "@/components/admin/AdminSubmitButton";

export const instant = false;

const PAGE_SIZE = 10;

const fieldClass =
  "h-10 w-full rounded-lg border border-border bg-white px-3 text-sm text-text-primary outline-none transition-colors placeholder:text-text-secondary/50 focus:border-accent focus:ring-2 focus:ring-accent/20";
const areaClass =
  "w-full rounded-lg border border-border bg-white px-3 py-2.5 text-sm leading-7 text-text-primary outline-none transition-colors placeholder:text-text-secondary/50 focus:border-accent focus:ring-2 focus:ring-accent/20";

const ERROR_MESSAGES: Record<string, string> = {
  required: "عنوان صفحه الزامی است.",
  slug: "اسلاگ فقط می‌تواند شامل حروف انگلیسی کوچک، عدد و خط تیره باشد.",
  content: "متن صفحه الزامی است.",
  duplicate: "این اسلاگ قبلاً استفاده شده است.",
  unknown: "عملیات ناموفق بود. دوباره تلاش کنید.",
};

const SUCCESS_MESSAGES: Record<string, string> = {
  created: "صفحه ساخته شد.",
  updated: "تغییرات صفحه ذخیره شد.",
};

export default async function AdminContentPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; page?: string; error?: string; saved?: string; deleted?: string }>;
}) {
  await requireAdmin();
  const sp = await searchParams;
  const q = (sp.q ?? "").trim();
  const page = Math.max(1, Number(sp.page) || 1);

  const where = q
    ? {
        OR: [
          { title: { contains: q, mode: "insensitive" as const } },
          { slug: { contains: q, mode: "insensitive" as const } },
        ],
      }
    : {};

  const [pages, total] = await Promise.all([
    prisma.contentPage.findMany({
      where,
      orderBy: { slug: "asc" },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
    prisma.contentPage.count({ where }),
  ]);

  const fa = new Intl.NumberFormat("fa-IR");
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const buildUrl = (overrides: Record<string, string | undefined>) => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (page > 1) params.set("page", String(page));
    Object.entries(overrides).forEach(([key, value]) => {
      if (!value) params.delete(key);
      else params.set(key, value);
    });
    const query = params.toString();
    return query ? `/admin/content?${query}` : "/admin/content";
  };

  const errorMessage = sp.error ? ERROR_MESSAGES[sp.error] ?? ERROR_MESSAGES.unknown : null;
  const successMessage = sp.saved
    ? SUCCESS_MESSAGES[sp.saved] ?? "ذخیره شد."
    : sp.deleted
      ? "صفحه حذف شد."
      : null;

  return (
    <div className="space-y-4">
      <div>
        <h1 className="font-sans text-3xl text-text-primary">محتوا</h1>
        <p className="mt-2 text-sm text-text-secondary">
          صفحات ثابت سایت (مثل درباره ما، شرایط و قوانین) را از این‌جا مدیریت کنید.{" "}
          {fa.format(total)} صفحه ثبت شده است.
        </p>
      </div>

      <form method="get" action="/admin/content" className="flex flex-wrap items-center gap-2 rounded-xl border border-border bg-surface p-3">
        <label htmlFor="admin-content-q" className="sr-only">
          جستجوی صفحه
        </label>
        <input
          id="admin-content-q"
          name="q"
          defaultValue={q}
          placeholder="عنوان یا اسلاگ صفحه…"
          className={`${fieldClass} min-w-52 flex-1`}
        />
        <button type="submit" className="h-10 rounded-lg bg-deep-teal px-4 text-sm text-on-dark transition-colors hover:bg-deep-rose-gold">
          جستجو
        </button>
        {q ? (
          <Link href="/admin/content" className="h-10 rounded-lg border border-border px-4 text-sm leading-10 text-text-secondary transition-colors hover:border-accent">
            پاک کردن
          </Link>
        ) : null}
      </form>

      {errorMessage ? (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700" role="alert">
          {errorMessage}
        </div>
      ) : null}
      {successMessage ? (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800" role="status">
          {successMessage}
        </div>
      ) : null}

      <form action={createContentPage} className="rounded-xl border border-border bg-surface p-4">
        <h2 className="text-sm font-semibold text-text-primary">صفحه جدید</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block text-xs text-text-secondary">عنوان</span>
            <input name="title" placeholder="مثلاً درباره ما" className={fieldClass} required />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs text-text-secondary">اسلاگ</span>
            <input name="slug" placeholder="about" className={fieldClass} dir="ltr" required />
          </label>
        </div>
        <label className="mt-3 block">
          <span className="mb-1.5 block text-xs text-text-secondary">متن صفحه</span>
          <textarea name="content" rows={3} placeholder="متن صفحه…" className={areaClass} required />
        </label>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block text-xs text-text-secondary">عنوان سئو</span>
            <input name="seoTitle" className={fieldClass} />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs text-text-secondary">توضیح سئو</span>
            <input name="seoDescription" className={fieldClass} />
          </label>
        </div>
        <AdminSubmitButton className="mt-3 h-10 rounded-lg bg-deep-teal px-5 text-sm text-on-dark transition-colors hover:bg-deep-rose-gold disabled:cursor-not-allowed disabled:opacity-60" pendingLabel="در حال افزودن...">
          افزودن صفحه
        </AdminSubmitButton>
      </form>

      <div className="space-y-2">
        {pages.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-surface p-10 text-center text-sm text-text-secondary">
            {q ? "صفحه‌ای با این جستجو پیدا نشد." : "هنوز صفحه‌ای ثبت نشده است."}
          </div>
        ) : (
          pages.map((page) => (
            <div key={page.id} className="rounded-xl border border-border bg-surface p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-medium text-text-primary">
                  {page.title}
                  <span className="ms-2 text-xs font-normal text-text-secondary" dir="ltr">
                    ({page.slug})
                  </span>
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <p className="text-xs text-text-secondary tabular-nums">
                    آخرین ویرایش: {new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium" }).format(page.updatedAt)}
                  </p>
                  <Link
                    href={`/p/${page.slug}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-medium text-deep-rose-gold underline-offset-4 hover:underline"
                  >
                    مشاهده صفحه
                  </Link>
                </div>
              </div>

              <form action={updateContentPage} className="mt-3 space-y-2">
                <input type="hidden" name="id" value={page.id} />
                <div className="grid gap-2 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1 block text-[11px] text-text-secondary">عنوان</span>
                    <input name="title" defaultValue={page.title} className={fieldClass} required />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-[11px] text-text-secondary">اسلاگ</span>
                    <input name="slug" defaultValue={page.slug} className={fieldClass} dir="ltr" required />
                  </label>
                </div>
                <label className="block">
                  <span className="mb-1 block text-[11px] text-text-secondary">متن صفحه</span>
                  <textarea name="content" rows={5} defaultValue={page.content} className={areaClass} required />
                </label>
                <div className="grid gap-2 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1 block text-[11px] text-text-secondary">عنوان سئو</span>
                    <input name="seoTitle" defaultValue={page.seoTitle ?? ""} className={fieldClass} />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-[11px] text-text-secondary">توضیح سئو</span>
                    <input name="seoDescription" defaultValue={page.seoDescription ?? ""} className={fieldClass} />
                  </label>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <AdminSubmitButton className="h-9 rounded-lg bg-deep-teal px-4 text-xs font-medium text-on-dark transition-colors hover:bg-deep-rose-gold disabled:cursor-not-allowed disabled:opacity-60" pendingLabel="در حال ذخیره...">
                    ذخیره
                  </AdminSubmitButton>
                </div>
              </form>

              <form action={deleteContentPage} className="mt-2">
                <input type="hidden" name="id" value={page.id} />
                <DeleteButton confirmMessage={`صفحه «${page.title}» حذف شود؟`}>حذف صفحه</DeleteButton>
              </form>
            </div>
          ))
        )}
      </div>

      {totalPages > 1 ? (
        <nav aria-label="صفحه‌بندی صفحات محتوا" className="flex items-center justify-center gap-1.5">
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
