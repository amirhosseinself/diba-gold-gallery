import { redirect } from "next/navigation";

export const instant = false;

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const sp = await searchParams;
  const q = sp.q ?? "";
  redirect(`/products?q=${encodeURIComponent(q)}`);
}