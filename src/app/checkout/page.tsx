import { CheckoutForm } from "./CheckoutForm";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export const instant = false;
export const metadata = { title: "تسویه حساب" };

export default async function CheckoutPage() {
  const session = await getServerSession(authOptions);
  const phone = session?.user?.phone ?? "";
  const user = phone
    ? await prisma.user.findUnique({
        where: { phone },
        select: {
          name: true,
          phone: true,
          addresses: { orderBy: [{ isDefault: "desc" }, { createdAt: "desc" }] },
        },
      })
    : null;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <p className="text-[11px] tracking-[0.2em] text-text-secondary">DIBA CHECKOUT</p>
      <h1 className="mt-2 font-sans text-3xl text-text-primary">تسویه حساب</h1>
      <p className="mt-2 text-sm leading-7 text-text-secondary">اطلاعات تماس و آدرس را وارد کنید تا سفارش ثبت شود و به پرداخت آنلاین هدایت شوید.</p>
      {!user ? (
        <p className="mt-3 text-sm text-text-secondary">
          برای پیگیری سفارش بعداً از صفحه{" "}
          <Link href="/track-order" className="font-medium text-deep-rose-gold hover:text-text-primary">
            پیگیری سفارش
          </Link>
          {" "}استفاده کنید. ورود به حساب اختیاری است.
        </p>
      ) : null}
      <div className="mt-6">
        <CheckoutForm
          initialName={user?.name ?? ""}
          initialPhone={user?.phone ?? ""}
          isLoggedIn={Boolean(user)}
          addresses={(user?.addresses ?? []).map((a) => ({
            id: a.id,
            title: a.title,
            recipient: a.recipient,
            phone: a.phone,
            province: a.province,
            city: a.city,
            street: a.street,
            postalCode: a.postalCode,
            isDefault: a.isDefault,
          }))}
        />
      </div>
    </div>
  );
}
