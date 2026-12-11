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
    const item = await prisma.tradeRequest.create({
      data: {
        type: "buy", // only sell-to-customer flow on this page
        assetType: product.kind,
        assetName: `${product.label} (${product.weightGram}g x ${quantity})`,
        quantity: String(quantity),
        amountToman,
        name,
        phone,
        note,
        status: "new",
      },
      select: { id: true },
    });

    return NextResponse.json({ ok: true, id: item.id, amountToman });
  } catch (e) {
    console.error("gold-trade POST", e);
    return NextResponse.json({ error: "خطای سرور." }, { status: 500 });
  }
}
