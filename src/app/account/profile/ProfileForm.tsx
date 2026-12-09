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
        <label className="mb-2 block text-sm text-text-primary">شماره موبایل</label>
        <input value={phone} disabled dir="ltr" className="h-12 w-full border border-border-medium bg-bg-secondary px-3 text-sm text-text-muted" />
        <p className="mt-1 text-xs text-text-muted">شماره موبایل شناسه ورود شماست و در این مرحله قابل تغییر نیست.</p>
      </div>
      <div>
        <label className="mb-2 block text-sm text-text-primary">نام</label>
        <input value={name} onChange={(e) => setName(e.target.value)} className="h-12 w-full border border-border-medium bg-white px-3 text-sm outline-none focus:border-primary" placeholder="نام و نام خانوادگی" />
      </div>
      <div>
        <label className="mb-2 block text-sm text-text-primary">ایمیل</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} dir="ltr" type="email" className="h-12 w-full border border-border-medium bg-white px-3 text-sm outline-none focus:border-primary" placeholder="you@example.com" />
      </div>
      {error && <p className="border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
      {message && <p className="border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{message}</p>}
      <button type="submit" disabled={loading} className="inline-flex h-11 items-center justify-center bg-primary px-6 text-sm font-medium text-white transition-colors hover:bg-primary-hover disabled:opacity-60">
        {loading ? "در حال ذخیره..." : "ذخیره تغییرات"}
      </button>
    </form>
  );
}
