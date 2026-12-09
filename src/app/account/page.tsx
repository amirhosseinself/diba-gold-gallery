import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { SignOutButton } from "./SignOutButton";

export const instant = false;
export const metadata = { title: "حساب کاربری" };

export default async function AccountPage() {
  const session = await getSession();
  if (!session?.user) {
    redirect("/login?callbackUrl=/account");
  }

  const user = session.user;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-[11px] tracking-[0.2em] text-primary">DIBA GOLD</p>
          <h1 className="mt-3 font-serif text-3xl text-text-primary">حساب کاربری</h1>
          <p className="mt-3 text-sm leading-7 text-text-secondary">
            {user.name ? `${user.name}، ` : ""}خوش آمدید. از این بخش می‌توانید سفارش‌ها و اطلاعات حساب خود را مدیریت کنید.
          </p>
          <p className="mt-1 text-xs text-text-muted" dir="ltr">
            {user.phone}
          </p>
        </div>
        <SignOutButton />
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <Link href="/account/orders" className="rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent">
          <h2 className="text-sm font-semibold text-text-primary">سفارش‌ها</h2>
          <p className="mt-2 text-xs leading-6 text-text-secondary">مشاهده وضعیت و جزئیات سفارش‌های شما.</p>
        </Link>
        <Link href="/account/addresses" className="rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent">
          <h2 className="text-sm font-semibold text-text-primary">آدرس‌ها</h2>
          <p className="mt-2 text-xs leading-6 text-text-secondary">مدیریت آدرس‌های تحویل (به‌زودی).</p>
        </Link>
        <Link href="/account/profile" className="rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent">
          <h2 className="text-sm font-semibold text-text-primary">پروفایل</h2>
          <p className="mt-2 text-xs leading-6 text-text-secondary">ویرایش اطلاعات حساب.</p>
        </Link>
        <Link href="/contact" className="rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent">
          <h2 className="text-sm font-semibold text-text-primary">پشتیبانی</h2>
          <p className="mt-2 text-xs leading-6 text-text-secondary">در صورت نیاز به راهنمایی با ما در تماس باشید.</p>
        </Link>
      </div>
    </div>
  );
}
