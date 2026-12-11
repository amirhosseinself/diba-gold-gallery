"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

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

export async function placeOrder(formData: FormData) {
  const session = await getServerSession(authOptions);
  const sessionPhone = session?.user?.phone ?? "";

  const guestName = String(formData.get("guestName") ?? "").trim();
  const guestPhone = String(formData.get("guestPhone") ?? sessionPhone).trim();
  const shippingCity = String(formData.get("shippingCity") ?? "").trim();
  const shippingAddress = String(formData.get("shippingAddress") ?? "").trim();
  const requested = parseItems(formData.get("cartItems"));

  if (!guestName || !guestPhone) {
    redirect("/checkout?error=missing");
  }
  if (requested.length === 0) {
    redirect("/cart");
  }

  const ids = [...new Set(requested.map((i) => i.productId))];
  const products = await prisma.product.findMany({
    where: { id: { in: ids }, isPublished: true, isAvailable: true },
    select: { id: true, name: true, slug: true, manualPrice: true, netWeight: true, makingPercent: true },
  });
  const byId = new Map(products.map((p) => [p.id, p]));

  const { getGold18kPricePerGram } = await import("@/lib/market-prices");
  const { calcProductPrice, roundToman } = await import("@/lib/pricing");
  const goldPerGram = await getGold18kPricePerGram();

  const items = requested
    .map((i) => {
      const p = byId.get(i.productId);
      if (!p) return null;
      const makingPercent = Number(p.makingPercent ?? 0);
      let unitPrice = Math.round(Number(p.manualPrice));
      if (goldPerGram && p.netWeight != null && makingPercent > 0) {
        const b = calcProductPrice({ goldPerGram, weightGram: Number(p.netWeight), makingPercent });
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

  const subtotal = items.reduce((sum, i) => sum + i.finalAmount, 0);
  const total = subtotal;
  const orderNumber = `DIBA-${Date.now()}`;

  // Link to logged-in user when session exists
  const dbUser = sessionPhone ? await prisma.user.findUnique({ where: { phone: sessionPhone }, select: { id: true, email: true } }) : null;

  await prisma.order.create({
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
      addressSnapshot: { city: shippingCity, address: shippingAddress },
      items: { create: items },
    },
  });

  if (dbUser) {
    redirect("/account/orders?placed=1");
  }

  const params = new URLSearchParams({ placed: "1", orderNumber });
  redirect(`/track-order?${params.toString()}`);
}
