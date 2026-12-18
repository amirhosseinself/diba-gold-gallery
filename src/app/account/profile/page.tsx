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
    <div className="mx-auto max-w-2xl space-y-4">
      <div>
        <p className="text-[11px] font-medium tracking-[0.18em] text-deep-rose-gold">حساب کاربری</p>
        <h2 className="mt-2 text-2xl font-semibold text-text-primary sm:text-3xl">پروفایل</h2>
        <p className="mt-2 text-sm leading-7 text-text-secondary">اطلاعات حساب شما. شماره موبایل به عنوان شناسه ورود استفاده می‌شود.</p>
      </div>
      <ProfileForm initialName={user.name ?? ""} initialEmail={user.email ?? ""} phone={user.phone} />
    </div>
  );
}
