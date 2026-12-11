import { NextRequest, NextResponse } from "next/server";
import { getGoldMarketSnapshot } from "@/lib/market-prices";
import { getGoldTradeProductsWithStock } from "@/lib/gold-trade-inventory";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const productId = String(body?.productId ?? "").trim();
    const quantity = Math.min(50, Math.max(1, Math.floor(Number(body?.quantity ?? 1))));

    const market = await getGoldMarketSnapshot();
    const products = await getGoldTradeProductsWithStock(market);
    const product = products.find((p) => p.id === productId);

    if (!product) {
      return NextResponse.json({ ok: false, error: "کالای انتخاب‌شده معتبر نیست." }, { status: 400 });
    }
    if (!product.isActive) {
      return NextResponse.json({ ok: false, error: "این کالا در حال حاضر فعال نیست." }, { status: 400 });
    }
    if (!product.unitPrice) {
      return NextResponse.json({ ok: false, error: "قیمت لحظه‌ای در دسترس نیست. کمی بعد دوباره تلاش کنید." }, { status: 503 });
    }
    if (product.stock < quantity) {
      return NextResponse.json(
        { ok: false, error: `موجودی کافی نیست. موجودی فعلی: ${product.stock} عدد.`, stock: product.stock, available: false },
        { status: 409 }
      );
    }

    return NextResponse.json({
      ok: true,
      available: true,
      stock: product.stock,
      unitPrice: product.unitPrice,
      total: product.unitPrice * quantity,
      product: { id: product.id, label: product.label, weightGram: product.weightGram, kind: product.kind },
    });
  } catch (e) {
    console.error("gold-trade quote error", e);
    return NextResponse.json({ ok: false, error: "خطا در بررسی موجودی/قیمت. لطفاً دوباره تلاش کنید." }, { status: 500 });
  }
}
