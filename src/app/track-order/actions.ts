"use server";

import { prisma } from "@/lib/prisma";
import { normalizeOrderStatus, type OrderStatus } from "@/lib/order-status";
import { headers } from "next/headers";
import { checkRateLimit } from "@/lib/rate-limit";

export type TrackOrderResult =
  | { ok: false; message: string }
  | {
      ok: true;
      order: {
        orderNumber: string;
        createdAt: string;
        status: OrderStatus;
        paymentStatus: "paid" | "unpaid";
        itemCount: number;
        total: number;
      };
    };

const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";

function normalizePhone(value: string): string {
  const digits = value
    .replace(/[^0-9۰-۹٠-٩]/g, "")
    .replace(/[۰-۹]/g, (d) => String(PERSIAN_DIGITS.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String(ARABIC_DIGITS.indexOf(d)));
  if (digits.startsWith("0098")) return "0" + digits.slice(4);
  if (digits.startsWith("98") && digits.length > 10) return "0" + digits.slice(2);
  return digits;
}

function normalizeOrderNumber(value: string): string {
  return value.trim().toUpperCase().replace(/\s+/g, "");
}

export async function lookupOrder(_: TrackOrderResult | null, formData: FormData): Promise<TrackOrderResult> {
  const h = await headers();
  const ip = (h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown");
  const rl = checkRateLimit({ key: `track-order:${ip}`, limit: 10, windowMs: 10 * 60 * 1000 });
  if (!rl.ok) {
    return { ok: false, message: "تعداد تلاش‌های پیگیری زیاد است. کمی بعد دوباره تلاش کنید." };
  }

  const orderNumber = normalizeOrderNumber(String(formData.get("orderNumber") ?? ""));
  const phone = normalizePhone(String(formData.get("phone") ?? ""));

  if (!orderNumber || !phone) {
    return { ok: false, message: "شماره سفارش و شماره موبایل را وارد کنید." };
  }

  const order = await prisma.order.findUnique({
    where: { orderNumber },
    select: {
      orderNumber: true,
      createdAt: true,
      status: true,
      paymentStatus: true,
      total: true,
      guestPhone: true,
      user: { select: { phone: true } },
      _count: { select: { items: true } },
    },
  });

  const ownerPhone = normalizePhone(order?.guestPhone || order?.user?.phone || "");
  if (!order || !ownerPhone || ownerPhone !== phone) {
    return { ok: false, message: "سفارشی با این مشخصات پیدا نشد." };
  }

  return {
    ok: true,
    order: {
      orderNumber: order.orderNumber,
      createdAt: order.createdAt.toISOString(),
      status: normalizeOrderStatus(order.status),
      paymentStatus: order.paymentStatus.toLowerCase() === "paid" ? "paid" : "unpaid",
      itemCount: order._count.items,
      total: Math.round(Number(order.total)),
    },
  };
}
