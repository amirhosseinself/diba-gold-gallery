"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getGold18kPricePerGram } from "@/lib/market-prices";
import { calcProductPrice, roundToman, DEFAULT_PROFIT_PERCENT, DEFAULT_TAX_PERCENT } from "@/lib/pricing";
import { notifyNewOrder } from "@/lib/telegram";
import { headers } from "next/headers";
import { checkRateLimit } from "@/lib/rate-limit";

type CartItemInput = {
  productId: string;
  quantity: number;
};

function parseItems(raw: FormDataEntryValue | null): CartItemInput[] {
  if (typeof raw !== "string" || !raw.trim()) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((x) => ({
        productId: typeof x?.productId === "string" ? x.productId : (typeof x?.id === "string" ? x.id : ""),
        quantity: Number(x?.quantity),
      }))
      .filter((x) => x.productId && Number.isFinite(x.quantity) && x.quantity > 0)
      .map((x) => ({ ...x, quantity: Math.min(99, Math.floor(x.quantity)) }));
  } catch {
    return [];
  }
}

function cleanText(value: FormDataEntryValue | null, max = 200) {
  return String(value ?? "").trim().slice(0, max);
}

export async function placeOrder(formData: FormData) {
  const h = await headers();
  const ip = (h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown");
  const rl = checkRateLimit({ key: `checkout:${ip}`, limit: 10, windowMs: 10 * 60 * 1000 });
  if (!rl.ok) {
    redirect("/checkout?error=rate");
  }

  const session = await getServerSession(authOptions);
  const sessionPhone = session?.user?.phone ?? "";

  const guestName = cleanText(formData.get("guestName"), 120);
  const guestPhone = cleanText(formData.get("guestPhone") ?? sessionPhone, 30);
  const shippingCity = cleanText(formData.get("shippingCity"), 80);
  const shippingAddress = cleanText(formData.get("shippingAddress"), 500);
  const postalCode = cleanText(formData.get("postalCode"), 20);
  const note = cleanText(formData.get("note"), 500);
  const requested = parseItems(formData.get("cartItems"));

  if (!guestName || !guestPhone || !shippingCity || !shippingAddress) {
    redirect("/checkout?error=missing");
  }
  if (requested.length === 0) {
    redirect("/cart");
  }

  const ids = [...new Set(requested.map((i) => i.productId))];
  const products = await prisma.product.findMany({
    where: { id: { in: ids }, isPublished: true, isAvailable: true },
    select: {
      id: true,
      name: true,
      slug: true,
      manualPrice: true,
      netWeight: true,
      makingPercent: true,
      pricingMode: true,
      profitPercent: true,
      taxPercent: true,
    },
  });
  const byId = new Map(products.map((p) => [p.id, p]));

  const goldPerGram = await getGold18kPricePerGram();

  const items = requested
    .map((i) => {
      const p = byId.get(i.productId);
      if (!p) return null;
      const pricingMode = (p as { pricingMode?: string }).pricingMode === "manual" ? "manual" : "live";
      const makingPercent = Number(p.makingPercent ?? 0);
      const profitPercent = Number((p as { profitPercent?: unknown }).profitPercent ?? DEFAULT_PROFIT_PERCENT);
      const taxPercent = Number((p as { taxPercent?: unknown }).taxPercent ?? DEFAULT_TAX_PERCENT);
      let unitPrice = Math.round(Number(p.manualPrice));

      if (pricingMode === "live" && goldPerGram && p.netWeight != null && Number(p.netWeight) > 0) {
        const b = calcProductPrice({
          goldPerGram,
          weightGram: Number(p.netWeight),
          makingPercent,
          profitPercent,
          taxPercent,
        });
        unitPrice = roundToman(b.total);
      }

      return {
        productId: p.id,
        productName: p.name,
        productSlug: p.slug,
        quantity: i.quantity,
        unitPrice,
        weightGram: p.netWeight == null ? null : Number(p.netWeight),
        finalAmount: unitPrice * i.quantity,
      };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  if (items.length === 0) {
    redirect("/cart?error=unavailable");
  }
  if (items.length !== requested.length) {
    redirect("/checkout?error=unavailable");
  }

  const subtotal = items.reduce((sum, i) => sum + i.finalAmount, 0);
  const total = subtotal;
  const orderNumber = `DIBA-${Date.now()}`;

  const dbUser = sessionPhone ? await prisma.user.findUnique({ where: { phone: sessionPhone }, select: { id: true, email: true } }) : null;

  const result = await prisma.$transaction(async (tx) => {
    const order = await tx.order.create({
      data: {
        orderNumber,
        userId: dbUser?.id ?? null,
        guestName,
        guestPhone,
        guestEmail: dbUser?.email ?? null,
        status: "pending",
        paymentStatus: "unpaid",
        subtotal,
        total,
        shippingCost: 0,
        addressSnapshot: { city: shippingCity, address: shippingAddress, postalCode, note },
        items: { create: items },
      },
      select: { id: true, orderNumber: true },
    });

    const payment = await tx.payment.create({
      data: {
        orderId: order.id,
        provider: "mock",
        status: "pending",
        amount: total,
        idempotencyKey: `checkout:${order.id}:${Date.now()}`,
        gatewayRef: `MOCK-${Date.now()}`,
      },
      select: { id: true },
    });

    return { paymentId: payment.id, orderNumber: order.orderNumber };
  });

  // Best-effort Telegram notification; never block order flow.
  void notifyNewOrder({
    orderNumber: result.orderNumber,
    customerName: guestName,
    customerPhone: guestPhone,
    city: shippingCity,
    address: shippingAddress,
    total,
    paymentMethod: "آنلاین (درگاه تست/ماک)",
    source: "checkout",
    items: items.map((i) => ({ name: i.productName, quantity: i.quantity, unitPrice: i.unitPrice })),
  }).catch((err) => console.error("[telegram] notifyNewOrder failed", err));

  redirect(`/payment/mock/${result.paymentId}`);
}
