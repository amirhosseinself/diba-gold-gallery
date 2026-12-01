import { NextResponse } from "next/server";
import { getCatalogProducts } from "@/server/products/repository";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") ?? "").trim().toLowerCase();
  const category = searchParams.get("category") ?? "";
  const limit = Math.min(Number(searchParams.get("limit") ?? "20"), 50);

  const products = await getCatalogProducts();
  let filtered = products.filter((p) => p.isPublished);

  if (category) {
    filtered = filtered.filter((p) => p.category === category);
  }
  if (q) {
    filtered = filtered.filter((p) => {
      const hay = `${p.name} ${p.category} ${p.purity}`.toLowerCase();
      return hay.includes(q);
    });
  }

  return NextResponse.json({
    items: filtered.slice(0, limit).map((p) => ({
      id: p.id,
      name: p.name,
      slug: p.slug,
      category: p.category,
      purity: p.purity,
      netWeight: p.netWeight,
      manualPrice: p.manualPrice,
      imageUrl: p.imageUrl,
      isAvailable: p.isAvailable,
    })),
  });
}