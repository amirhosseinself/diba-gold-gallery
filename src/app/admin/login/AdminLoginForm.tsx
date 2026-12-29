"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { useToast } from "@/components/providers/ToastProvider";

type Step = "credentials" | "otp";

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M7 4h3l2 5-2 1a11 11 0 0 0 5 5l1.2-2 4.8 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
    </svg>
  );
}
function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="5" y="10" width="14" height="10" rx="2.2" />
      <path d="M8 10V7a4 4 0 1 1 8 0v3" />
      <circle cx="12" cy="15" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
function EyeIcon({ off = false }: { off?: boolean }) {
  return off ? (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M3 3l18 18" />
      <path d="M10.7 10.7a2 2 0 0 0 2.8 2.8" />
      <path d="M9.5 5.1A11.5 11.5 0 0 1 12 4.8c5 0 8.8 3.8 9.8 6.2a1 1 0 0 1 0 .8 12.6 12.6 0 0 1-4.1 4.8M6.2 6.3C3.8 7.7 2.5 9.8 2.2 11a1 1 0 0 0 0 .8c1.1 2.5 4.8 6.2 9.8 6.2 1.4 0 2.8-.3 4.1-.8" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M2.2 11a1 1 0 0 0 0 .8C3.3 14.4 7 18 12 18s8.7-3.6 9.8-6.2a1 1 0 0 0 0-.8C20.7 8.4 17 4.8 12 4.8S3.3 8.4 2.2 11Z" />
      <circle cx="12" cy="11.5" r="2.8" />
    </svg>
  );
}
function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M12 3 20 6v5c0 5.2-3.4 8.6-8 10-4.6-1.4-8-4.8-8-10V6l8-3Z" />
      <path d="m9 12 2 2 4-5" />
    </svg>
  );
}

export function AdminLoginForm() {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/admin";
  const resetDone = searchParams.get("reset") === "1";

  const [step, setStep] = useState<Step>("credentials");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(
    resetDone ? "رمز عبور شما تغییر کرد. با رمز جدید وارد شوید و کد تایید را دریافت کنید." : null
  );
  const [cooldown, setCooldown] = useState(0);
  const { show, dismiss } = useToast();

  const normalizePhone = (v: string) => v.trim().replace(/\s+/g, "");
  const phoneValid = /^09\d{9}$/.test(normalizePhone(phone));
  const otpValid = /^\d{6}$/.test(otp.trim());

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setInterval(() => setCooldown((c) => (c <= 1 ? 0 : c - 1)), 1000);
    return () => clearInterval(t);
  }, [cooldown]);

  const maskedPhone = useMemo(() => {
    const p = normalizePhone(phone);
    if (p.length < 11) return p;
    return `${p.slice(0, 4)} *** ${p.slice(-4)}`;
  }, [phone]);

  async function start(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);
    show("در حال بررسی اطلاعات و ارسال کد...", "loading");
    try {
      const normalizedPhone = normalizePhone(phone);
      if (!phoneValid) throw new Error("شماره موبایل معتبر نیست (مثال: 09123456789).");
      if (!password) throw new Error("رمز عبور را وارد کنید.");

      const res = await fetch("/api/auth/login-start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: normalizedPhone, password }),
      });
      const data = (await res.json().catch(() => ({}))) as { retryAfterSec?: number; cooldownSec?: number; error?: string };
      if (!res.ok) {
        if (typeof data?.retryAfterSec === "number") setCooldown(data.retryAfterSec);
        throw new Error(data?.error || "ورود ناموفق بود.");
      }

      dismiss();
      show("کد تایید ارسال شد.", "success");
      setStep("otp");
      setCooldown(typeof data?.cooldownSec === "number" ? data.cooldownSec : 60);
      setMessage("کد تایید ارسال شد. در صورت نیاز کد در لاگ سرور (محیط توسعه) نمایش داده می‌شود.");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "خطا در ورود.";
      dismiss();
      show(msg, "error");
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  async function verify(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    show("در حال تایید کد...", "loading");
    try {
      const result = await signIn("credentials", {
        phone: normalizePhone(phone),
        otp: otp.trim(),
        redirect: false,
        callbackUrl,
      });
      if (result?.error) throw new Error("کد تایید نامعتبر یا منقضی شده است. دوباره تلاش کنید.");
      dismiss();
      show("ورود موفق. در حال انتقال...", "success");
      // Full navigation is intentional: the session cookie is written by the
      // callback response. A client-side RSC push (followed by refresh()) can
      // be aborted and leave the user on the login page with no session.
      window.location.assign(result?.url || callbackUrl);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "خطا در تایید.";
      dismiss();
      show(msg, "error");
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  async function resendOtp() {
    if (cooldown > 0 || loading) return;
    setLoading(true);
    setError(null);
    setMessage(null);
    show("در حال ارسال مجدد کد...", "loading");
    try {
      const res = await fetch("/api/auth/login-start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: normalizePhone(phone), password }),
      });
      const data = (await res.json().catch(() => ({}))) as { retryAfterSec?: number; cooldownSec?: number; error?: string };
      if (!res.ok) {
        if (typeof data?.retryAfterSec === "number") setCooldown(data.retryAfterSec);
        throw new Error(data?.error || "ارسال مجدد کد ناموفق بود.");
      }
      dismiss();
      show("کد جدید ارسال شد.", "success");
      setCooldown(typeof data?.cooldownSec === "number" ? data.cooldownSec : 60);
      setMessage("کد جدید ارسال شد.");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "خطا در ارسال مجدد کد.";
      dismiss();
      show(msg, "error");
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-bg-primary px-4 py-8 sm:px-6 sm:py-12">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 right-[-6rem] h-72 w-72 rounded-full bg-duck-egg/40 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-accent/15 blur-3xl" />
      </div>

      <div className="relative mx-auto flex min-h-[calc(100vh-6rem)] w-full max-w-5xl items-center justify-center">
        <div className="grid w-full overflow-hidden rounded-[2rem] border border-border bg-surface shadow-[0_24px_80px_-40px_rgba(64,84,84,0.45)] lg:grid-cols-[0.95fr_1.05fr]">
          <aside className="relative hidden overflow-hidden bg-deep-teal p-10 text-white lg:flex lg:flex-col lg:justify-between">
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(204,156,116,0.45),transparent_42%),linear-gradient(160deg,#405454_0%,#314747_55%,#263838_100%)]" />
            <div aria-hidden="true" className="absolute -bottom-16 -right-10 h-56 w-56 rounded-full border border-white/10" />
            <div aria-hidden="true" className="absolute -bottom-4 -right-2 h-56 w-56 rounded-full border border-white/10" />

            <div className="relative">
              <p className="text-[11px] tracking-[0.28em] text-white/70">DIBA GOLD GALLERY</p>
              <h2 className="mt-5 font-sans text-3xl font-semibold leading-snug">
                پنل مدیریت
                <br />
                دیبا گلد گالری
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-7 text-white/75">
                دسترسی امن برای مدیریت محصولات، سفارش‌ها، محتوا و موجودی. ورود با رمز عبور و کد یک‌بارمصرف انجام می‌شود.
              </p>
            </div>

            <div className="relative mt-10 space-y-4">
              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                <span className="mt-0.5 text-accent"><ShieldIcon /></span>
                <div>
                  <p className="text-sm font-medium text-white">ورود دو مرحله‌ای</p>
                  <p className="mt-1 text-xs leading-6 text-white/70">پس از بررسی رمز عبور، کد تایید یک‌بارمصرف ارسال می‌شود.</p>
                </div>
              </div>
              <p className="text-xs text-white/55">دسترسی این بخش فقط برای مدیران مجاز است.</p>
            </div>
          </aside>

          <section className="p-6 sm:p-8 lg:p-10">
            <div className="mx-auto max-w-md">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-medium tracking-[0.24em] text-deep-rose-gold">ADMIN ACCESS</p>
                  <h1 className="mt-3 font-sans text-3xl font-semibold leading-tight text-text-primary">ورود به پنل مدیریت</h1>
                  <p className="mt-2 text-sm leading-7 text-text-secondary">
                    برای ادامه، شماره موبایل و رمز عبور خود را وارد کنید.
                  </p>
                </div>
                <Link
                  href="/"
                  className="shrink-0 rounded-lg border border-border px-3 py-2 text-xs text-text-secondary transition-colors hover:border-accent hover:text-text-primary"
                >
                  بازگشت به سایت
                </Link>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-2 rounded-2xl bg-bg-primary/70 p-1.5">
                <div className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm ${step === "credentials" ? "bg-surface text-text-primary shadow-sm" : "text-text-secondary"}`}>
                  <span className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-semibold ${step === "credentials" ? "bg-deep-teal text-white" : "bg-border/70 text-text-secondary"}`}>۱</span>
                  <span>اطلاعات ورود</span>
                </div>
                <div className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm ${step === "otp" ? "bg-surface text-text-primary shadow-sm" : "text-text-secondary"}`}>
                  <span className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-semibold ${step === "otp" ? "bg-deep-teal text-white" : "bg-border/70 text-text-secondary"}`}>۲</span>
                  <span>کد تایید</span>
                </div>
              </div>

              <form onSubmit={step === "credentials" ? start : verify} data-no-loading-toast="true" className="mt-7 space-y-5">
                <div>
                  <label htmlFor="admin-phone" className="mb-2 block text-sm font-medium text-text-primary">
                    شماره موبایل
                  </label>
                  <div className="relative">
                    <span className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-text-secondary/70">
                      <PhoneIcon />
                    </span>
                    <input
                      id="admin-phone"
                      dir="ltr"
                      inputMode="tel"
                      autoComplete="username"
                      placeholder="09xxxxxxxxx"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      disabled={step === "otp"}
                      className="h-12 w-full rounded-xl border border-border bg-white ps-11 pe-4 text-sm text-text-primary outline-none transition-all placeholder:text-text-secondary/45 focus:border-accent focus:ring-4 focus:ring-accent/10 disabled:cursor-not-allowed disabled:bg-bg-primary disabled:text-text-secondary"
                    />
                  </div>
                  {phone.length > 0 && !phoneValid ? (
                    <p className="mt-2 text-xs text-error">فرمت شماره موبایل صحیح نیست.</p>
                  ) : null}
                </div>

                {step === "credentials" ? (
                  <div>
                    <label htmlFor="admin-password" className="mb-2 block text-sm font-medium text-text-primary">
                      رمز عبور
                    </label>
                    <div className="relative">
                      <span className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-text-secondary/70">
                        <LockIcon />
                      </span>
                      <input
                        id="admin-password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="رمز عبور خود را وارد کنید"
                        className="h-12 w-full rounded-xl border border-border bg-white ps-11 pe-12 text-sm text-text-primary outline-none transition-all placeholder:text-text-secondary/45 focus:border-accent focus:ring-4 focus:ring-accent/10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        className="absolute end-2 top-1/2 -translate-y-1/2 rounded-lg p-2 text-text-secondary transition-colors hover:bg-bg-primary hover:text-text-primary"
                        aria-label={showPassword ? "پنهان کردن رمز عبور" : "نمایش رمز عبور"}
                      >
                        <EyeIcon off={showPassword} />
                      </button>
                    </div>
                    <p className="mt-2 text-end text-xs">
                      <Link href="/forgot-password" className="font-medium text-deep-rose-gold underline-offset-4 hover:underline">
                        رمز عبور را فراموش کرده‌اید؟
                      </Link>
                    </p>
                  </div>
                ) : (
                  <div className="rounded-2xl border border-border bg-bg-primary/50 p-4 sm:p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-medium text-text-primary">کد تایید ارسال شد</p>
                        <p className="mt-1 text-xs leading-6 text-text-secondary">
                          کد ۶ رقمی ارسال‌شده به شماره <span dir="ltr" className="font-medium text-text-primary">{maskedPhone}</span> را وارد کنید.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setStep("credentials");
                          setOtp("");
                          setError(null);
                          setMessage(null);
                        }}
                        className="shrink-0 text-xs font-medium text-deep-rose-gold underline-offset-4 hover:underline"
                      >
                        ویرایش شماره
                      </button>
                    </div>

                    <div className="mt-4">
                      <label htmlFor="admin-otp" className="mb-2 block text-sm font-medium text-text-primary">
                        کد تایید
                      </label>
                      <input
                        id="admin-otp"
                        dir="ltr"
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        placeholder="------"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                        className="h-14 w-full rounded-xl border border-border bg-white px-4 py-3 text-center text-xl tracking-[0.5em] text-text-primary outline-none transition-all placeholder:tracking-[0.5em] placeholder:text-text-secondary/30 focus:border-accent focus:ring-4 focus:ring-accent/10"
                      />
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-3 text-xs">
                      <span className="text-text-secondary">اعتبار کد محدود است.</span>
                      <button
                        type="button"
                        onClick={resendOtp}
                        disabled={loading || cooldown > 0}
                        className="font-medium text-deep-rose-gold underline-offset-4 hover:underline disabled:cursor-not-allowed disabled:text-text-secondary/50 disabled:no-underline"
                      >
                        {cooldown > 0 ? `ارسال مجدد (${cooldown} ثانیه)` : "ارسال مجدد کد"}
                      </button>
                    </div>
                  </div>
                )}

                {error ? (
                  <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700" role="alert">
                    {error}
                  </div>
                ) : null}
                {message ? (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm leading-6 text-emerald-800" role="status">
                    {message}
                  </div>
                ) : null}

                <button
                  type="submit"
                  disabled={loading || (step === "credentials" ? !phoneValid || !password : !otpValid)}
                  className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-deep-teal px-4 text-sm font-medium text-white transition-all duration-200 hover:bg-deep-rose-gold focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent/20 disabled:cursor-not-allowed disabled:opacity-55"
                >
                  {loading ? "لطفاً صبر کنید..." : step === "credentials" ? "ادامه و دریافت کد" : "تایید و ورود به پنل"}
                </button>

                {step === "otp" ? (
                  <p className="text-center text-[11px] leading-6 text-text-secondary">
                    اگر کد را دریافت نکردید، لاگ سرور را بررسی کنید یا پس از پایان شمارنده «ارسال مجدد» را بزنید.
                  </p>
                ) : (
                  <p className="text-center text-[11px] leading-6 text-text-secondary">
                    این بخش فقط برای مدیران است. اطلاعات ورود در اختیار افراد غیرمجاز قرار نگیرد.
                  </p>
                )}
              </form>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
