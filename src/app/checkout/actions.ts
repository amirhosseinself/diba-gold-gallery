"use server";

import { prisma } from "@/lib/prisma";

import { redirect } from "next/navigation";

export async function createOrder(formData: FormData) {
  const name = String(formData.get("name") ?? "");
  const phone = String(formData.get("phone") ?? "");
  const address = String(formData.get("address") ?? "");

  // Minimal: create a pending order with no items for now.
  const orderNumber = `DIBA-${Date.now()}`;
  await prisma.order.create({
    data: {
      orderNumber,
      guestName: name,
      guestPhone: phone,
      status: "pending",
      paymentStatus: "unpaid",
      subtotal: 0,
      total: 0,
      addressSnapshot: { address },
    },
  });

  redirect(`/account/orders`);
}