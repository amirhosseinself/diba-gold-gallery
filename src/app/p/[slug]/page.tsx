import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";

export const instant = false;

async function getContentPage(slug: string) {
  return prisma.contentPage.findUnique({ where: { slug } });
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = await getContentPage(slug);
  if (!page) return { title: "صفحه" };
  return {
    title: page.seoTitle ?? page.title,
    description: page.seoDescription ?? undefined,
  };
}

export default async function DynamicContentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = await getContentPage(slug);
  if (!page) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <nav aria-label="مسیر صفحه" className="mb-6 text-xs text-text-secondary">
        <Link href="/" className="hover:text-deep-rose-gold">
          خانه
        </Link>
        <span aria-hidden="true"> / </span>
        <span className="text-text-primary">{page.title}</span>
      </nav>
      <h1 className="text-2xl font-semibold leading-tight text-text-primary sm:text-3xl">{page.title}</h1>
      <div className="mt-6 whitespace-pre-line text-sm leading-8 text-text-secondary">{page.content}</div>
    </article>
  );
}
