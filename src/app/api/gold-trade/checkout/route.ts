import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getGoldMarketSnapshot } from "@/lib/market-prices";
import { getGoldTradeProducts } from "@/lib/gold-trade";
import { ensureGoldTradeInventory } from "@/lib/gold-trade-inventory";
import { notifyNewOrder } from "@/lib/telegram";
import { checkRateLimit, getClientIp, rateLimitHeaders } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    const rl = checkRateLimit({ key: `gold-trade-checkout:${ip}`, limit: 8, windowMs: 10 * 60 * 1000 });
    if (!rl.ok) {
      return NextResponse.json(
        { error: "تعداد درخواست‌های شما زیاد است. کمی بعد دوباره تلاش کنید.", retryAfterSec: rl.retryAfterSec },
        { status: 429, headers: rateLimitHeaders(rl, 8) }
      );
    }
    const body = await req.json().catch(() => ({}));
    const productId = String(body?.productId ?? "").trim();
    const quantity = Math.min(50, Math.max(1, Math.floor(Number(body?.quantity ?? 1))));
    const name = String(body?.name ?? "").trim().slice(0, 120);
    const phone = String(body?.phone ?? "").trim().slice(0, 30);
    const note = String(body?.note ?? "").trim().slice(0, 1000) || null;

    if (!name || !phone) {
      return NextResponse.json({ error: "نام و شماره تماس الزامی است." }, { status: 400 });
    }

    const market = await getGoldMarketSnapshot();
    const priced = getGoldTradeProducts(market);
    const product = priced.find((p) => p.id === productId);
    if (!product) return NextResponse.json({ error: "کالای انتخاب‌شده معتبر نیست." }, { status: 400 });
    if (!product.unitPrice) return NextResponse.json({ error: "قیمت لحظه‌ای در دسترس نیست. کمی بعد دوباره تلاش کنید." }, { status: 503 });

    await ensureGoldTradeInventory();

    const result = await prisma.$transaction(async (tx) => {
      const inv = await tx.goldTradeInventory.findUnique({ where: { productId } });
      if (!inv || !inv.isActive) throw new Error("NOT_AVAILABLE");
      if (inv.stock < quantity) throw new Error("OUT_OF_STOCK:" + inv.stock);

      const updated = await tx.goldTradeInventory.updateMany({
        where: { productId, isActive: true, stock: { gte: quantity } },
        data: { stock: { decrement: quantity } },
      });
      if (updated.count !== 1) throw new Error("OUT_OF_STOCK_RACE");

      const total = product.unitPrice! * quantity;
      const orderNumber = `DIBA-GT-${Date.now()}`;
      const order = await tx.order.create({
        data: {
          orderNumber,
          guestName: name,
          guestPhone: phone,
          status: "pending",
          paymentStatus: "unpaid",
          subtotal: total,
          total,
          shippingCost: 0,
          currency: "TOMAN",
          addressSnapshot: { type: "gold-trade", note },
          items: {
            create: [{
              productId: product.id,
              productName: `${product.label} (${product.weightGram} گرم)`,
              productSlug: product.id,
              quantity,
              unitPrice: product.unitPrice!,
              weightGram: product.weightGram,
              finalAmount: total,
            }],
          },
        },
        select: { id: true, orderNumber: true },
      });

      const payment = await tx.payment.create({
        data: {
          orderId: order.id,
          provider: "mock",
          status: "pending",
          amount: total,
          idempotencyKey: `goldtrade:${order.id}:${Date.now()}`,
          gatewayRef: `MOCK-${Date.now()}`,
        },
        select: { id: true },
      });

      return { order, payment, total };
    });

    // Best-effort notification; never block the checkout response.
    void notifyNewOrder({
      orderNumber: result.order.orderNumber,
      customerName: name,
      customerPhone: phone,
      total: result.total,
      paymentMethod: "آنلاین (درگاه تست/ماک)",
      source: "gold-trade",
      items: [{ name: `${product.label} (${product.weightGram} گرم)`, quantity, unitPrice: product.unitPrice ?? undefined }],
    }).catch((err) => console.error("[telegram] notifyNewOrder failed", err));

    const origin = new URL(req.url).origin;
    return NextResponse.json({
      ok: true,
      redirectUrl: `${origin}/payment/mock/${result.payment.id}`,
      orderNumber: result.order.orderNumber,
      amount: result.total,
    });
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : String(e ?? "");
    if (msg.startsWith("OUT_OF_STOCK")) {
      const stock = msg.split(":")[1];
      return NextResponse.json({ error: `موجودی کافی نیست.${stock ? ` موجودی فعلی: ${stock} عدد.` : ""}` }, { status: 409 });
    }
    if (msg === "NOT_AVAILABLE") {
      return NextResponse.json({ error: "این کالا در حال حاضر قابل خرید نیست." }, { status: 400 });
    }
    console.error("gold-trade checkout error", e);
    return NextResponse.json({ error: "خطا در ایجاد سفارش. لطفاً دوباره تلاش کنید." }, { status: 500 });
  }
}
