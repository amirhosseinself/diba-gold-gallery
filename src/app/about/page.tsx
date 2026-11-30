import { getContentPage } from "@/server/content/repository";

export const instant = false;

export default async function AboutPage() {
  const page = await getContentPage("about");
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 space-y-4">
      <h1 className="text-2xl font-semibold">{page?.title ?? "درباره ما"}</h1>
      <p className="text-sm text-text-secondary">{page?.content ?? "محتوای درباره ما (قابل ویرایش)."}</p>
    </div>
  );
}