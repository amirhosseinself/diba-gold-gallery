import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ProfileForm } from "./ProfileForm";

export const instant = false;
export const metadata = { title: "پروفایل" };

export default async function ProfilePage() {
  const session = await getSession();
  if (!session?.user?.id) redirect("/login?callbackUrl=/account/profile");

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { name: true, phone: true, email: true },
  });
  if (!user) redirect("/login?callbackUrl=/account/profile");

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <nav aria-label="مسیر صفحه" className="mb-6 text-xs text-text-secondary">
        <Link href="/account" className="hover:text-deep-rose-gold">حساب کاربری</Link>
        <span aria-hidden="true"> / </span>
        <span className="text-text-primary">پروفایل</span>
      </nav>
      <h1 className="font-serif text-3xl text-text-primary">پروفایل</h1>
      <p className="mt-2 text-sm leading-7 text-text-secondary">اطلاعات حساب شما. شماره موبایل به عنوان شناسه ورود استفاده می‌شود.</p>
      <div className="mt-6">
        <ProfileForm initialName={user.name ?? ""} initialEmail={user.email ?? ""} phone={user.phone} />
      </div>
    </div>
  );
}
