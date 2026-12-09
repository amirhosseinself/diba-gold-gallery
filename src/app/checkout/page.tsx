import { CheckoutForm } from "./CheckoutForm";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

export const instant = false;
export const metadata = { title: "تسویه حساب" };

export default async function CheckoutPage() {
  const session = await getServerSession(authOptions);
  const phone = session?.user?.phone ?? "";
  const user = phone
    ? await prisma.user.findUnique({ where: { phone }, select: { name: true, phone: true } })
    : null;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <p className="text-[11px] tracking-[0.2em] text-text-secondary">DIBA CHECKOUT</p>
      <h1 className="mt-2 font-serif text-3xl text-text-primary">تسویه حساب</h1>
      <p className="mt-2 text-sm text-text-secondary">اطلاعات تماس و آدرس را وارد کنید تا سفارش شما ثبت شود.</p>
      <div className="mt-6">
        <CheckoutForm initialName={user?.name ?? ""} initialPhone={user?.phone ?? ""} />
      </div>
    </div>
  );
}
