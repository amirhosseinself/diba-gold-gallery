import { NextRequest, NextResponse } from "next/server";
import { getGoldMarketSnapshot } from "@/lib/market-prices";
import { getGoldTradeProductsWithStock } from "@/lib/gold-trade-inventory";
import { checkRateLimit, getClientIp, rateLimitHeaders } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    const rl = checkRateLimit({ key: `gold-trade-quote:${ip}`, limit: 30, windowMs: 5 * 60 * 1000 });
    if (!rl.ok) {
      return NextResponse.json(
        { ok: false, error: "تعداد درخواست‌ها زیاد است. کمی بعد دوباره تلاش کنید.", retryAfterSec: rl.retryAfterSec },
        { status: 429, headers: rateLimitHeaders(rl, 30) }
      );
    }

    const body = await req.json().catch(() => ({}));
    const productId = String(body?.productId ?? "").trim();
    const quantity = Math.min(50, Math.max(1, Math.floor(Number(body?.quantity ?? 1))));

    const market = await getGoldMarketSnapshot();
    const products = await getGoldTradeProductsWithStock(market);
    const product = products.find((p) => p.id === productId);

    if (!product) {
      return NextResponse.json({ ok: false, error: "محصول انتخاب‌شده معتبر نیست." }, { status: 400, headers: rateLimitHeaders(rl, 30) });
    }
    if (!product.isActive) {
      return NextResponse.json({ ok: false, error: "این کالا در حال حاضر قابل خرید نیست." }, { status: 400, headers: rateLimitHeaders(rl, 30) });
    }
    if (!product.unitPrice) {
      return NextResponse.json({ ok: false, error: "قیمت لحظه‌ای در دسترس نیست. کمی بعد دوباره تلاش کنید." }, { status: 503, headers: rateLimitHeaders(rl, 30) });
    }
    if (product.stock < quantity) {
      return NextResponse.json(
        { ok: false, error: `موجودی کافی نیست. موجودی فعلی: ${product.stock} عدد.`, stock: product.stock, available: false },
        { status: 409, headers: rateLimitHeaders(rl, 30) }
      );
    }

    return NextResponse.json({
      ok: true,
      available: true,
      stock: product.stock,
      unitPrice: product.unitPrice,
      total: product.unitPrice * quantity,
      product: { id: product.id, label: product.label, weightGram: product.weightGram, kind: product.kind },
    }, { headers: rateLimitHeaders(rl, 30) });
  } catch (e) {
    console.error("gold-trade quote error", e);
    return NextResponse.json({ ok: false, error: "خطا در دریافت قیمت/موجودی. دوباره تلاش کنید." }, { status: 500 });
  }
}
