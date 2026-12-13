import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { orderStatusLabel } from "@/lib/order-status";

const PAYMENT_LABELS: Record<string, string> = {
  unpaid: "پرداخت‌نشده",
  paid: "پرداخت‌شده",
  refunded: "بازپرداخت‌شده",
  failed: "ناموفق",
};

function csvCell(value: unknown): string {
  const text = value === null || value === undefined ? "" : String(value);
  if (/[",\r\n]/.test(text)) return `"${text.replace(/"/g, '""')}"`;
  return text;
}

export async function GET(request: Request) {
  const session = await getSession();
  const role = (session?.user as { role?: string } | undefined)?.role;
  if (role !== "admin") {
    return new Response("دسترسی غیرمجاز.", { status: 401 });
  }

  const url = new URL(request.url);
  const q = (url.searchParams.get("q") ?? "").trim();
  const status = url.searchParams.get("status") ?? "all";
  const payment = url.searchParams.get("payment") ?? "all";

  const where: Prisma.OrderWhereInput = {};
  if (q) {
    where.OR = [
      { orderNumber: { contains: q, mode: "insensitive" } },
      { guestName: { contains: q, mode: "insensitive" } },
      { guestPhone: { contains: q } },
    ];
  }
  if (status !== "all") where.status = status;
  if (payment !== "all") where.paymentStatus = payment;

  const orders = await prisma.order.findMany({
    where,
    orderBy: { createdAt: "desc" },
    include: {
      items: { select: { quantity: true } },
      user: { select: { name: true, phone: true } },
    },
  });

  const header = [
    "شماره سفارش",
    "تاریخ ثبت",
    "نام گیرنده",
    "موبایل",
    "وضعیت سفارش",
    "وضعیت پرداخت",
    "تعداد اقلام",
    "جمع کل (تومان)",
  ];

  const rows = orders.map((order) => {
    const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);
    return [
      order.orderNumber,
      order.createdAt.toISOString(),
      order.guestName ?? order.user?.name ?? "",
      order.guestPhone ?? order.user?.phone ?? "",
      orderStatusLabel(order.status),
      PAYMENT_LABELS[String(order.paymentStatus).toLowerCase()] ?? order.paymentStatus,
      itemCount,
      Number(order.total),
    ];
  });

  const body = [header, ...rows].map((row) => row.map(csvCell).join(",")).join("\r\n");
  const filename = `orders-${new Date().toISOString().slice(0, 10)}.csv`;

  return new Response(`\uFEFF${body}`, {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": `attachment; filename="${filename}"`,
      "cache-control": "no-store",
    },
  });
}
