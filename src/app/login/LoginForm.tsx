"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";

type Step = "credentials" | "otp";

function IconPhone() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M7 4h4l2 5-2 1a11 11 0 0 0 5 5l1-2 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
    </svg>
  );
}
function IconLock() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <rect x="5" y="10" width="14" height="10" rx="2" />
      <path d="M8 10V7a4 4 0 1 1 8 0v3" />
    </svg>
  );
}
function IconEye({ off = false }: { off?: boolean }) {
  return off ? (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M3 3l18 18" />
      <path d="M10.6 10.7a2 2 0 0 0 2.8 2.8" />
      <path d="M9.5 5.1A11.4 11.4 0 0 1 12 4.8c5 0 8.7 3.7 9.8 6.2a1 1 0 0 1 0 .8 12.5 12.5 0 0 1-4.1 4.8M6.2 6.3C3.8 7.7 2.5 9.8 2.2 11a1 1 0 0 0 0 .8c1.1 2.5 4.8 6.2 9.8 6.2 1.4 0 2.8-.3 4-.8" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M2.2 11a1 1 0 0 0 0 .8C3.3 14.3 7 18 12 18s8.7-3.7 9.8-6.2a1 1 0 0 0 0-.8C20.7 8.5 17 4.8 12 4.8S3.3 8.5 2.2 11Z" />
      <circle cx="12" cy="11.5" r="2.7" />
    </svg>
  );
}

export function LoginForm() {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/account";
  const registered = searchParams.get("registered") === "1";

  const [step, setStep] = useState<Step>("credentials");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(
    registered ? "ثبت‌نام انجام شد. برای ورود، رمز عبور را وارد کنید و کد تایید را دریافت کنید." : null
  );
  const [error, setError] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);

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

  async function handleStartLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);
    try {
      const normalizedPhone = normalizePhone(phone);
      if (!phoneValid) throw new Error("شماره موبایل معتبر نیست (مثال: 09123456789).");
      if (!password) throw new Error("رمز عبور را وارد کنید.");

      const res = await fetch("/api/auth/login-start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: normalizedPhone, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (typeof data?.retryAfterSec === "number") setCooldown(data.retryAfterSec);
        throw new Error(data?.error || "خطا در ورود.");
      }

      setStep("otp");
      setCooldown(typeof data?.cooldownSec === "number" ? data.cooldownSec : 60);
      setMessage("کد تایید برای شما ارسال شد. (در محیط توسعه، کد در لاگ سرور نمایش داده می‌شود.)");
    } catch (err) {
      setError(err instanceof Error ? err.message : "خطا در ورود.");
    } finally {
      setLoading(false);
    }
  }

  async function handleVerifyOtp(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);
    try {
      const normalizedPhone = normalizePhone(phone);
      if (!otpValid) throw new Error("کد تایید باید ۶ رقم باشد.");

      const result = await signIn("credentials", {
        phone: normalizedPhone,
        otp: otp.trim(),
        redirect: false,
        callbackUrl,
      });
      if (result?.error) throw new Error("کد تایید نامعتبر یا منقضی شده است.");
      // Full navigation is intentional: the session cookie is written by the
      // callback response. A client-side RSC push (followed by refresh()) can
      // be aborted and leave the user on the login page with no session.
      window.location.assign(result?.url || callbackUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : "ورود ناموفق بود.");
    } finally {
      setLoading(false);
    }
  }

  async function resendOtp() {
    if (cooldown > 0 || loading) return;
    setLoading(true);
    setError(null);
    setMessage(null);
    try {
      const res = await fetch("/api/auth/login-start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: normalizePhone(phone), password }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (typeof data?.retryAfterSec === "number") setCooldown(data.retryAfterSec);
        throw new Error(data?.error || "ارسال مجدد کد ناموفق بود.");
      }
      setCooldown(typeof data?.cooldownSec === "number" ? data.cooldownSec : 60);
      setMessage("کد جدید ارسال شد.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "خطا در ارسال مجدد کد.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative min-h-[calc(100vh-4rem)] overflow-hidden bg-bg-primary px-4 py-8 sm:px-6 sm:py-12">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-duck-egg/40 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-accent/15 blur-3xl" />
      </div>

      <div className="relative mx-auto grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-border bg-surface shadow-[0_24px_80px_-40px_rgba(64,84,84,0.45)] lg:grid-cols-[1.05fr_0.95fr]">
        <section className="order-2 p-6 sm:p-8 lg:order-1 lg:p-10">
          <div className="mx-auto max-w-md">
            <p className="text-[11px] font-medium tracking-[0.28em] text-deep-rose-gold">DIBA GOLD GALLERY</p>
            <h1 className="mt-3 font-sans text-3xl leading-tight text-text-primary sm:text-4xl">ورود به حساب کاربری</h1>
            <p className="mt-3 text-sm leading-7 text-text-secondary">
              برای امنیت بیشتر، ورود در دو مرحله انجام می‌شود: رمز عبور + کد یکبارمصرف.
            </p>

            <div className="mt-6 flex items-center gap-2 text-xs">
              <span className={`inline-flex h-7 items-center rounded-full px-3 ${step === "credentials" ? "bg-deep-teal text-white" : "bg-bg-primary text-text-secondary"}`}>۱. اطلاعات ورود</span>
              <span className="h-px flex-1 bg-border" />
              <span className={`inline-flex h-7 items-center rounded-full px-3 ${step === "otp" ? "bg-deep-teal text-white" : "bg-bg-primary text-text-secondary"}`}>۲. کد تایید</span>
            </div>

            <form onSubmit={step === "credentials" ? handleStartLogin : handleVerifyOtp} className="mt-7 space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-text-primary">شماره موبایل</label>
                <div className="relative">
                  <span className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-text-secondary/70"><IconPhone /></span>
                  <input
                    dir="ltr"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="09xxxxxxxxx"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    disabled={step === "otp"}
                    className="h-12 w-full rounded-xl border border-border bg-white ps-11 pe-3 text-sm text-text-primary outline-none transition-all placeholder:text-text-secondary/50 focus:border-accent focus:ring-4 focus:ring-accent/10 disabled:bg-bg-primary"
                  />
                </div>
                {phone && !phoneValid && <p className="mt-2 text-xs text-error">فرمت شماره موبایل صحیح نیست.</p>}
              </div>

              {step === "credentials" ? (
                <div>
                  <label className="mb-2 block text-sm font-medium text-text-primary">رمز عبور</label>
                  <div className="relative">
                    <span className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-text-secondary/70"><IconLock /></span>
                    <input
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="h-12 w-full rounded-xl border border-border bg-white ps-11 pe-11 text-sm text-text-primary outline-none transition-all placeholder:text-text-secondary/50 focus:border-accent focus:ring-4 focus:ring-accent/10"
                      placeholder="رمز عبور خود را وارد کنید"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute end-2 top-1/2 -translate-y-1/2 rounded-lg p-2 text-text-secondary transition-colors hover:bg-bg-primary hover:text-text-primary"
                      aria-label={showPassword ? "پنهان کردن رمز عبور" : "نمایش رمز عبور"}
                    >
                      <IconEye off={showPassword} />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl border border-border bg-bg-primary/40 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-text-primary">کد تایید ارسال شد</p>
                      <p className="mt-1 text-xs text-text-secondary" dir="ltr">{maskedPhone}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => { setStep("credentials"); setOtp(""); setError(null); }}
                      className="text-xs text-deep-rose-gold underline-offset-4 hover:underline"
                    >
                      ویرایش
                    </button>
                  </div>
                  <div className="mt-4">
                    <label className="mb-2 block text-sm font-medium text-text-primary">کد ۶ رقمی</label>
                    <input
                      dir="ltr"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      placeholder="------"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                      className="h-12 w-full rounded-xl border border-border bg-white px-3 text-center text-lg tracking-[0.45em] text-text-primary outline-none transition-all placeholder:tracking-[0.45em] placeholder:text-text-secondary/30 focus:border-accent focus:ring-4 focus:ring-accent/10"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-3 text-xs">
                    <span className="text-text-secondary">کد تا ۵ دقیقه معتبر است</span>
                    <button
                      type="button"
                      onClick={resendOtp}
                      disabled={loading || cooldown > 0}
                      className="text-deep-rose-gold underline-offset-4 hover:underline disabled:cursor-not-allowed disabled:text-text-secondary/50 disabled:no-underline"
                    >
                      {cooldown > 0 ? `ارسال مجدد (${cooldown})` : "ارسال مجدد کد"}
                    </button>
                  </div>
                </div>
              )}

              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
                  {error}
                </div>
              )}
              {message && (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800" role="status">
                  {message}
                </div>
              )}

              <button
                type="submit"
                disabled={loading || (step === "credentials" ? !phoneValid || !password : !otpValid)}
                className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-deep-teal px-4 text-sm font-medium text-white transition-all duration-200 hover:bg-deep-rose-gold disabled:cursor-not-allowed disabled:opacity-55"
              >
                {loading ? "لطفا صبر کنید..." : step === "credentials" ? "ادامه و دریافت کد تایید" : "تایید و ورود"}
              </button>
            </form>

            <p className="mt-6 text-sm text-text-secondary">
              حساب کاربری ندارید؟{" "}
              <Link href="/register" className="font-medium text-deep-rose-gold underline-offset-4 hover:underline">
                ثبت‌نام کنید
              </Link>
            </p>
          </div>
        </section>

        <aside className="relative order-1 min-h-[220px] overflow-hidden bg-deep-teal p-8 text-white lg:order-2 lg:p-10">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(204,156,116,0.45),transparent_45%),linear-gradient(160deg,#405454_0%,#2f4444_55%,#263838_100%)]" />
          <div aria-hidden="true" className="absolute -bottom-16 -left-10 h-56 w-56 rounded-full border border-white/10" />
          <div aria-hidden="true" className="absolute -bottom-6 -left-2 h-56 w-56 rounded-full border border-white/10" />
          <div className="relative flex h-full flex-col justify-between">
            <div>
              <p className="text-[11px] tracking-[0.28em] text-white/70">SECURE SIGN IN</p>
              <h2 className="mt-4 font-sans text-3xl leading-snug sm:text-4xl">خریدی امن،<br />تجربه‌ای آرام</h2>
              <p className="mt-4 max-w-sm text-sm leading-7 text-white/75">
                با ورود به حساب کاربری، سفارش‌های خود را پیگیری کنید و خرید بعدی‌تان سریع‌تر انجام شود.
              </p>
            </div>
            <ul className="mt-10 space-y-3 text-sm text-white/85">
              <li className="flex items-center gap-3"><span className="h-1.5 w-1.5 rounded-full bg-accent" />ورود دو مرحله‌ای با رمز عبور و کد یکبارمصرف</li>
              <li className="flex items-center gap-3"><span className="h-1.5 w-1.5 rounded-full bg-accent" />پیگیری سفارش‌ها و وضعیت پرداخت</li>
              <li className="flex items-center gap-3"><span className="h-1.5 w-1.5 rounded-full bg-accent" />ذخیره اطلاعات برای خرید راحت‌تر</li>
            </ul>
          </div>
        </aside>
      </div>
    </main>
  );
}
