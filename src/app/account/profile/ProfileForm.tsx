"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function ProfileForm({
  initialName,
  initialEmail,
  phone,
}: {
  initialName: string;
  initialEmail: string;
  phone: string;
}) {
  const router = useRouter();
  const [name, setName] = useState(initialName);
  const [email, setEmail] = useState(initialEmail);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);
    try {
      const res = await fetch("/api/account/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "ذخیره تغییرات ناموفق بود.");
      setMessage("اطلاعات با موفقیت ذخیره شد.");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "خطا در ذخیره اطلاعات.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <div>
        <label htmlFor="profile-phone" className="mb-2 block text-sm text-text-primary">شماره موبایل</label>
        <input id="profile-phone" value={phone} disabled dir="ltr" className="h-12 w-full rounded-xl border border-border bg-bg-primary px-3 text-sm text-text-secondary" />
        <p className="mt-1 text-xs text-text-secondary">شماره موبایل شناسه ورود شماست و در این بخش قابل تغییر نیست.</p>
      </div>
      <div>
        <label htmlFor="profile-name" className="mb-2 block text-sm text-text-primary">نام</label>
        <input id="profile-name" value={name} onChange={(e) => setName(e.target.value)} className="h-12 w-full rounded-xl border border-border bg-white px-3 text-sm outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/10" placeholder="نام و نام خانوادگی" maxLength={80} />
      </div>
      <div>
        <label htmlFor="profile-email" className="mb-2 block text-sm text-text-primary">ایمیل</label>
        <input id="profile-email" value={email} onChange={(e) => setEmail(e.target.value)} dir="ltr" type="email" className="h-12 w-full rounded-xl border border-border bg-white px-3 text-sm outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/10" placeholder="you@example.com" maxLength={120} />
      </div>
      {error && <p className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">{error}</p>}
      {message && <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700" role="status">{message}</p>}
      <button type="submit" disabled={loading} className="inline-flex h-11 items-center justify-center rounded-xl bg-deep-teal px-6 text-sm font-medium text-white transition-colors hover:bg-deep-rose-gold disabled:opacity-60">
        {loading ? "در حال ذخیره..." : "ذخیره تغییرات"}
      </button>
    </form>
  );
}
