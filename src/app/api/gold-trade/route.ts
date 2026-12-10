import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const type = body?.type === "buy" ? "buy" : "sell";
    const assetType = ["coin", "bullion", "gold"].includes(body?.assetType) ? body.assetType : "coin";
    const assetName = String(body?.assetName ?? "").trim().slice(0, 120) || "نامشخص";
    const name = String(body?.name ?? "").trim().slice(0, 120);
    const phone = String(body?.phone ?? "").trim().slice(0, 30);
    const quantity = String(body?.quantity ?? "").trim().slice(0, 60) || null;
    const note = String(body?.note ?? "").trim().slice(0, 1000) || null;
    const amountRaw = String(body?.amountToman ?? "").replace(/[^0-9.]/g, "");
    const amountToman = amountRaw ? Number(amountRaw) : null;

    if (!name || !phone) {
      return NextResponse.json({ error: "نام و شماره موبایل الزامی است." }, { status: 400 });
    }

    const item = await prisma.tradeRequest.create({
      data: {
        type,
        assetType,
        assetName,
        quantity,
        amountToman: Number.isFinite(amountToman as number) ? (amountToman as number) : null,
        name,
        phone,
        note,
        status: "new",
      },
      select: { id: true },
    });

    return NextResponse.json({ ok: true, id: item.id });
  } catch (e) {
    console.error("gold-trade POST", e);
    return NextResponse.json({ error: "خطای سرور." }, { status: 500 });
  }
}
