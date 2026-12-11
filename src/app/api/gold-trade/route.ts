import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getGoldMarketSnapshot } from "@/lib/market-prices";
import { getGoldTradeProducts, findGoldTradeProduct } from "@/lib/gold-trade";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const productId = String(body?.productId ?? "").trim();
    const quantity = Math.min(50, Math.max(1, Math.floor(Number(body?.quantity ?? 1))));
    const name = String(body?.name ?? "").trim().slice(0, 120);
    const phone = String(body?.phone ?? "").trim().slice(0, 30);
    const note = String(body?.note ?? "").trim().slice(0, 1000) || null;

    if (!name || !phone) {
      return NextResponse.json({ error: "نام و شماره موبایل الزامی است." }, { status: 400 });
    }

    const market = await getGoldMarketSnapshot();
    const products = getGoldTradeProducts(market);
    const product = findGoldTradeProduct(products, productId);
    if (!product) {
      return NextResponse.json({ error: "کالای انتخاب‌شده معتبر نیست." }, { status: 400 });
    }
    if (!product.unitPrice) {
      return NextResponse.json({ error: "قیمت لحظه‌ای در دسترس نیست. کمی بعد دوباره تلاش کنید." }, { status: 503 });
    }

    const amountToman = product.unitPrice * quantity;
    // Legacy endpoint kept safe: do not create inconsistent requests. Use checkout flow.
    return NextResponse.json({
      ok: false,
      error: "برای خرید از مسیر پرداخت استفاده کنید.",
      quote: { amountToman, productId: product.id, quantity, name, phone, note },
    }, { status: 400 });
  } catch (e) {
    console.error("gold-trade POST error", e);
    return NextResponse.json({ error: "خطا در ثبت درخواست. لطفاً دوباره تلاش کنید." }, { status: 500 });
  }
}
