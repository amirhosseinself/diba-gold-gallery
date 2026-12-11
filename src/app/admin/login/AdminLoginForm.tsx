"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";

export function AdminLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/admin";

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"credentials" | "otp">("credentials");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const normalizePhone = (v: string) => v.trim().replace(/\s+/g, "");

  async function start(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);
    try {
      const normalizedPhone = normalizePhone(phone);
      const res = await fetch("/api/auth/login-start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: normalizedPhone, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "ورود ناموفق بود.");
      setStep("otp");
      setMessage("کد تایید ارسال شد. (در محیط توسعه، کد در لاگ سرور نمایش داده می‌شود)");
    } catch (err) {
      setError(err instanceof Error ? err.message : "خطا در ورود.");
    } finally {
      setLoading(false);
    }
  }

  async function verify(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const result = await signIn("credentials", {
        phone: normalizePhone(phone),
        otp: otp.trim(),
        redirect: false,
        callbackUrl,
      });
      if (result?.error) throw new Error("کد تایید نامعتبر یا منقضی شده است.");
      router.push(result?.url || callbackUrl);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "خطا در تایید.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-10">
      <div className="border border-border-light bg-white p-6 shadow-sm">
        <p className="text-[11px] tracking-[0.2em] text-primary">DIBA ADMIN</p>
        <h1 className="mt-3 font-sans text-3xl text-text-primary">ورود ادمین</h1>
        <p className="mt-2 text-sm leading-7 text-text-secondary">
          ورود مدیر با شماره موبایل، رمز عبور و کد یک‌بارمصرف انجام می‌شود.
        </p>

        <form onSubmit={step === "credentials" ? start : verify} className="mt-6 space-y-4">
          <div>
            <label className="mb-2 block text-sm text-text-primary">شماره موبایل</label>
            <input
              dir="ltr"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              disabled={step === "otp"}
              className="h-11 w-full border border-border-medium bg-white px-3 text-sm outline-none focus:border-primary disabled:bg-bg-secondary"
              placeholder="09xxxxxxxxx"
            />
          </div>

          {step === "credentials" ? (
            <div>
              <label className="mb-2 block text-sm text-text-primary">رمز عبور</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-11 w-full border border-border-medium bg-white px-3 text-sm outline-none focus:border-primary"
              />
            </div>
          ) : (
            <div>
              <label className="mb-2 block text-sm text-text-primary">کد تایید</label>
              <input
                dir="ltr"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="h-11 w-full border border-border-medium bg-white px-3 text-sm tracking-[0.3em] outline-none focus:border-primary"
                placeholder="123456"
              />
            </div>
          )}

          {error && <p className="border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
          {message && <p className="border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{message}</p>}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex h-11 w-full items-center justify-center bg-primary px-4 text-sm font-medium text-white transition-colors hover:bg-primary-hover disabled:opacity-60"
          >
            {loading ? "..." : step === "credentials" ? "ادامه" : "ورود"}
          </button>
        </form>
      </div>
    </div>
  );
}
