import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { createAddress, deleteAddress, setDefaultAddress, updateAddress } from "./actions";

export const instant = false;
export const metadata = { title: "آدرس‌ها" };

const inputClass =
  "h-11 w-full rounded-xl border border-border bg-white px-3 text-sm text-text-primary outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/10";

export default async function AddressesPage({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string; saved?: string; deleted?: string; error?: string }>;
}) {
  const session = await getSession();
  if (!session?.user?.id) redirect("/login?callbackUrl=/account/addresses");
  const sp = await searchParams;

  const addresses = await prisma.address.findMany({
    where: { userId: session.user.id },
    orderBy: [{ isDefault: "desc" }, { createdAt: "desc" }],
  });

  const editing = sp.edit ? addresses.find((a) => a.id === sp.edit) ?? null : null;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <nav aria-label="مسیر صفحه" className="mb-4 text-xs text-text-secondary">
          <Link href="/account" className="hover:text-deep-rose-gold">حساب کاربری</Link>
          <span aria-hidden="true"> / </span>
          <span className="text-text-primary">آدرس‌ها</span>
        </nav>
        <h1 className="font-sans text-3xl text-text-primary">آدرس‌های من</h1>
        <p className="mt-2 text-sm leading-7 text-text-secondary">
          آدرس‌های تحویل را ذخیره کنید تا در تسویه‌حساب سریع‌تر انتخاب شوند.
        </p>
      </div>

      {sp.saved ? <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">آدرس با موفقیت ذخیره شد.</div> : null}
      {sp.deleted ? <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">آدرس حذف شد.</div> : null}
      {sp.error === "missing" ? <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">لطفاً همه فیلدهای ضروری را وارد کنید.</div> : null}

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="space-y-3">
          <h2 className="text-sm font-semibold text-text-primary">آدرس‌های ذخیره‌شده</h2>
          {addresses.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border bg-surface p-6 text-sm text-text-secondary">
              هنوز آدرسی ذخیره نکرده‌اید. اولین آدرس را از فرم کنار اضافه کنید.
            </div>
          ) : (
            <ul className="space-y-3">
              {addresses.map((a) => (
                <li key={a.id} className="rounded-2xl border border-border bg-surface p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-semibold text-text-primary">{a.title || "آدرس"}</p>
                        {a.isDefault ? <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] text-emerald-800">پیش‌فرض</span> : null}
                      </div>
                      <p className="mt-2 text-sm text-text-primary">
                        {a.recipient} <span className="text-text-secondary">|</span> <span dir="ltr" className="tabular-nums">{a.phone}</span>
                      </p>
                      <p className="mt-1 text-xs leading-6 text-text-secondary">
                        {a.province}، {a.city}، {a.street}{a.postalCode ? ` — کدپستی: ${a.postalCode}` : ""}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {!a.isDefault ? (
                        <form action={setDefaultAddress}>
                          <input type="hidden" name="id" value={a.id} />
                          <button type="submit" className="rounded-lg border border-border px-3 py-1.5 text-xs text-text-primary hover:border-accent">پیش‌فرض</button>
                        </form>
                      ) : null}
                      <Link href={`/account/addresses?edit=${a.id}`} className="rounded-lg border border-border px-3 py-1.5 text-xs text-text-primary hover:border-accent">ویرایش</Link>
                      <form action={deleteAddress}>
                        <input type="hidden" name="id" value={a.id} />
                        <button type="submit" className="rounded-lg border border-rose-200 px-3 py-1.5 text-xs text-rose-700 hover:bg-rose-50">حذف</button>
                      </form>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-2xl border border-border bg-surface p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-sm font-semibold text-text-primary">{editing ? "ویرایش آدرس" : "افزودن آدرس جدید"}</h2>
            {editing ? <Link href="/account/addresses" className="text-xs text-deep-rose-gold hover:text-text-primary">انصراف</Link> : null}
          </div>

          <form action={editing ? updateAddress : createAddress} className="mt-4 space-y-3">
            {editing ? <input type="hidden" name="id" value={editing.id} /> : null}
            <div>
              <label className="mb-1.5 block text-xs text-text-secondary">عنوان آدرس (اختیاری)</label>
              <input name="title" defaultValue={editing?.title ?? ""} className={inputClass} placeholder="خانه، محل کار..." />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs text-text-secondary">نام گیرنده *</label>
                <input name="recipient" required defaultValue={editing?.recipient ?? session.user.name ?? ""} className={inputClass} />
              </div>
              <div>
                <label className="mb-1.5 block text-xs text-text-secondary">شماره تماس *</label>
                <input name="phone" required dir="ltr" inputMode="tel" defaultValue={editing?.phone ?? session.user.phone ?? ""} className={inputClass} />
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs text-text-secondary">استان *</label>
                <input name="province" required defaultValue={editing?.province ?? ""} className={inputClass} />
              </div>
              <div>
                <label className="mb-1.5 block text-xs text-text-secondary">شهر *</label>
                <input name="city" required defaultValue={editing?.city ?? ""} className={inputClass} />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-xs text-text-secondary">آدرس کامل *</label>
              <textarea name="street" required rows={3} defaultValue={editing?.street ?? ""} className="w-full rounded-xl border border-border bg-white px-3 py-2.5 text-sm text-text-primary outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/10" />
            </div>
            <div>
              <label className="mb-1.5 block text-xs text-text-secondary">کد پستی (اختیاری)</label>
              <input name="postalCode" dir="ltr" inputMode="numeric" defaultValue={editing?.postalCode ?? ""} className={inputClass} />
            </div>
            <label className="flex items-center gap-2 text-sm text-text-primary">
              <input type="checkbox" name="isDefault" defaultChecked={editing?.isDefault ?? addresses.length === 0} className="h-4 w-4 accent-deep-teal" />
              تنظیم به‌عنوان آدرس پیش‌فرض
            </label>
            <button type="submit" className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-deep-teal px-4 text-sm font-medium text-white transition-colors hover:bg-deep-rose-gold">
              {editing ? "ذخیره تغییرات آدرس" : "افزودن آدرس"}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
