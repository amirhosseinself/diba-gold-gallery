import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { ClearCartOnSuccess } from "@/components/cart/ClearCartOnSuccess";

export const instant = false;
export const metadata = { title: "سفارش‌ها" };

const statusMap: Record<string, string> = {
  pending: "در انتظار بررسی",
  confirmed: "تایید شده",
  processing: "در حال پردازش",
  shipped: "ارسال شده",
  delivered: "تحویل شده",
  cancelled: "لغو شده",
};

export default async function OrdersPage({ searchParams }: { searchParams: Promise<{ placed?: string }> }) {
  const session = await getSession();
  const sp = await searchParams;
  if (!session?.user?.id) redirect("/login?callbackUrl=/account/orders");

  const orders = await prisma.order.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    take: 20,
  });

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      {sp.placed === "1" ? <ClearCartOnSuccess /> : null}
      <nav aria-label="مسیر صفحه" className="mb-6 text-xs text-text-secondary">
        <Link href="/account" className="hover:text-deep-rose-gold">حساب کاربری</Link>
        <span aria-hidden="true"> / </span>
        <span className="text-text-primary">سفارش‌ها</span>
      </nav>
      <h1 className="font-serif text-3xl text-text-primary">سفارش‌ها</h1>
      {orders.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-border bg-surface p-8 text-center">
          <p className="text-sm text-text-secondary">هنوز سفارشی ثبت نشده است.</p>
          <Link href="/products" className="mt-4 inline-flex text-sm font-medium text-deep-rose-gold hover:text-text-primary">مشاهده محصولات</Link>
        </div>
      ) : (
        <ul className="mt-6 space-y-3">
          {orders.map((o) => (
            <li key={o.id}>
              <Link href={`/account/orders/${o.id}`} className="block rounded-2xl border border-border bg-surface p-4 transition-colors hover:border-accent sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-text-primary tabular-nums">{o.orderNumber}</span>
                  <span className="rounded-full bg-bg-primary px-2.5 py-1 text-[11px] text-text-secondary">{statusMap[o.status] ?? o.status}</span>
                </div>
                <p className="mt-2 text-xs text-text-secondary tabular-nums">{new Intl.DateTimeFormat("fa-IR").format(o.createdAt)}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
