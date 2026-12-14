"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

function clean(v: FormDataEntryValue | null, max = 200) {
  return String(v ?? "").trim().slice(0, max);
}

async function requireUserId() {
  const session = await getSession();
  const userId = session?.user?.id;
  if (!userId) redirect("/login?callbackUrl=/account/addresses");
  return userId;
}

export async function createAddress(formData: FormData) {
  const userId = await requireUserId();
  const title = clean(formData.get("title"), 60);
  const recipient = clean(formData.get("recipient"), 120);
  const phone = clean(formData.get("phone"), 30);
  const province = clean(formData.get("province"), 60);
  const city = clean(formData.get("city"), 80);
  const street = clean(formData.get("street"), 500);
  const postalCode = clean(formData.get("postalCode"), 20) || null;
  const isDefault = formData.get("isDefault") === "on";

  if (!recipient || !phone || !province || !city || !street) {
    redirect("/account/addresses?error=missing");
  }

  await prisma.$transaction(async (tx) => {
    if (isDefault) {
      await tx.address.updateMany({ where: { userId }, data: { isDefault: false } });
    }
    const count = await tx.address.count({ where: { userId } });
    await tx.address.create({
      data: {
        userId,
        title: title || null,
        recipient,
        phone,
        province,
        city,
        street,
        postalCode,
        isDefault: isDefault || count === 0,
      },
    });
  });

  revalidatePath("/account/addresses");
  revalidatePath("/checkout");
  redirect("/account/addresses?saved=1");
}

export async function updateAddress(formData: FormData) {
  const userId = await requireUserId();
  const id = clean(formData.get("id"), 100);
  if (!id) redirect("/account/addresses");

  const title = clean(formData.get("title"), 60);
  const recipient = clean(formData.get("recipient"), 120);
  const phone = clean(formData.get("phone"), 30);
  const province = clean(formData.get("province"), 60);
  const city = clean(formData.get("city"), 80);
  const street = clean(formData.get("street"), 500);
  const postalCode = clean(formData.get("postalCode"), 20) || null;
  const isDefault = formData.get("isDefault") === "on";

  if (!recipient || !phone || !province || !city || !street) {
    redirect(`/account/addresses?edit=${encodeURIComponent(id)}&error=missing`);
  }

  await prisma.$transaction(async (tx) => {
    const existing = await tx.address.findFirst({ where: { id, userId }, select: { id: true } });
    if (!existing) return;
    if (isDefault) {
      await tx.address.updateMany({ where: { userId }, data: { isDefault: false } });
    }
    await tx.address.update({
      where: { id },
      data: { title: title || null, recipient, phone, province, city, street, postalCode, isDefault },
    });
  });

  revalidatePath("/account/addresses");
  revalidatePath("/checkout");
  redirect("/account/addresses?saved=1");
}

export async function deleteAddress(formData: FormData) {
  const userId = await requireUserId();
  const id = clean(formData.get("id"), 100);
  if (!id) redirect("/account/addresses");

  await prisma.$transaction(async (tx) => {
    const target = await tx.address.findFirst({ where: { id, userId }, select: { id: true, isDefault: true } });
    if (!target) return;
    await tx.address.delete({ where: { id } });
    if (target.isDefault) {
      const next = await tx.address.findFirst({ where: { userId }, orderBy: { createdAt: "desc" }, select: { id: true } });
      if (next) await tx.address.update({ where: { id: next.id }, data: { isDefault: true } });
    }
  });

  revalidatePath("/account/addresses");
  revalidatePath("/checkout");
  redirect("/account/addresses?deleted=1");
}

export async function setDefaultAddress(formData: FormData) {
  const userId = await requireUserId();
  const id = clean(formData.get("id"), 100);
  if (!id) redirect("/account/addresses");
  await prisma.$transaction(async (tx) => {
    const existing = await tx.address.findFirst({ where: { id, userId }, select: { id: true } });
    if (!existing) return;
    await tx.address.updateMany({ where: { userId }, data: { isDefault: false } });
    await tx.address.update({ where: { id }, data: { isDefault: true } });
  });
  revalidatePath("/account/addresses");
  revalidatePath("/checkout");
  redirect("/account/addresses");
}
