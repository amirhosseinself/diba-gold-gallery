"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";

type Step = "phone" | "otp" | "password" | "done";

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
function IconCheck() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12.2 2.4 2.4 4.6-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function safeCallbackUrl(raw: string | null): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//")) return "/account";
  return raw;
}

const STEPS: { key: Step; label: string }[] = [
  { key: "phone", label: "شماره موبایل" },
  { key: "otp", label: "کد تایید" },
  { key: "password", label: "رمز جدید" },
];

export function ForgotPasswordForm() {
  const searchParams = useSearchParams();
  const callbackUrl = safeCallbackUrl(searchParams.get("callbackUrl"));

  const [step, setStep] = useState<Step>("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);
  const [doneTarget, setDoneTarget] = useState<"/login?reset=1" | "/admin/login?reset=1">("/login?reset=1");

  const normalizePhone = (v: string) => v.trim().replace(/\s+/g, "");
  const normalizedPhone = normalizePhone(phone);
  const phoneValid = /^09\d{9}$/.test(normalizedPhone);
  const otpValid = /^\d{6}$/.test(otp.trim());

  const passwordScore = useMemo(() => {
    let s = 0;
    if (password.length >= 8) s++;
    if (/[A-Za-z]/.test(password) && /\d/.test(password)) s++;
    if (password.length >= 12) s++;
    return s;
  }, [password]);

  const passwordValid = password.length >= 8 && password === confirmPassword;

  const maskedPhone = useMemo(() => {
    if (normalizedPhone.length < 11) return normalizedPhone;
    return `${normalizedPhone.slice(0, 4)} *** ${normalizedPhone.slice(-4)}`;
  }, [normalizedPhone]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setInterval(() => setCooldown((c) => (c <= 1 ? 0 : c - 1)), 1000);
    return () => clearInterval(t);
  }, [cooldown]);

  async function handleRequest(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);
    try {
      if (!phoneValid) throw new Error("شماره موبایل معتبر نیست (مثال: 09123456789).");

      const res = await fetch("/api/auth/password-reset/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: normalizedPhone }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        message?: string;
        error?: string;
        cooldownSec?: number;
        retryAfterSec?: number;
      };
      if (!res.ok) {
        if (typeof data?.retryAfterSec === "number") setCooldown(data.retryAfterSec);
        throw new Error(data?.error || "ارسال کد تایید ناموفق بود.");
      }

      setPhone(normalizedPhone);
      setStep("otp");
      setOtp("");
      setCooldown(typeof data?.cooldownSec === "number" ? data.cooldownSec : 60);
      setMessage(data?.message || "اگر حسابی با این شماره وجود داشته باشد، کد تایید ارسال شد.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "خطا در ارسال کد تایید.");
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
      const res = await fetch("/api/auth/password-reset/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: normalizedPhone }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        message?: string;
        error?: string;
        cooldownSec?: number;
        retryAfterSec?: number;
      };
      if (!res.ok) {
        if (typeof data?.retryAfterSec === "number") setCooldown(data.retryAfterSec);
        throw new Error(data?.error || "ارسال مجدد کد ناموفق بود.");
      }
      setCooldown(typeof data?.cooldownSec === "number" ? data.cooldownSec : 60);
      setMessage(data?.message || "اگر حسابی با این شماره وجود داشته باشد، کد تایید ارسال شد.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "خطا در ارسال مجدد کد.");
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
      if (!otpValid) throw new Error("کد تایید باید ۶ رقم باشد.");

      const res = await fetch("/api/auth/password-reset/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: normalizedPhone, otp: otp.trim() }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        resetToken?: string;
        error?: string;
        retryAfterSec?: number;
      };
      if (!res.ok) {
        if (typeof data?.retryAfterSec === "number") setCooldown(data.retryAfterSec);
        throw new Error(data?.error || "کد تایید نامعتبر یا منقضی شده است.");
      }
      if (!data?.resetToken) throw new Error("خطا در تایید کد. دوباره تلاش کنید.");

      setResetToken(data.resetToken);
      setStep("password");
      setMessage("کد تایید شد. رمز عبور جدید خود را انتخاب کنید.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "تایید کد ناموفق بود.");
    } finally {
      setLoading(false);
    }
  }

  async function handleResetPassword(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);
    try {
      if (password.length < 8) throw new Error("رمز عبور باید حداقل ۸ کاراکتر باشد.");
      if (password !== confirmPassword) throw new Error("تکرار رمز عبور مطابقت ندارد.");

      const res = await fetch("/api/auth/password-reset/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resetToken, password }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        requiresTwoFactor?: boolean;
        error?: string;
      };
      if (!res.ok) {
        throw new Error(data?.error || "تغییر رمز عبور ناموفق بود.");
      }

      setResetToken("");
      setPassword("");
      setConfirmPassword("");

      if (data?.requiresTwoFactor) {
        setDoneTarget("/admin/login?reset=1");
        setMessage("رمز عبور با موفقیت تغییر کرد. برای ورود مدیران از صفحه ورود پنل مدیریت استفاده کنید.");
        setStep("done");
        return;
      }

      const result = await signIn("credentials", {
        phone: normalizedPhone,
        password,
        redirect: false,
        callbackUrl,
      });
      if (result?.error) {
        setDoneTarget("/login?reset=1");
        setMessage("رمز عبور با موفقیت تغییر کرد. حالا با رمز جدید وارد شوید.");
        setStep("done");
        return;
      }

      setMessage("رمز عبور با موفقیت تغییر کرد. در حال ورود...");
      window.location.assign(result?.url || callbackUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : "تغییر رمز عبور ناموفق بود.");
    } finally {
      setLoading(false);
    }
  }

  const activeStepIndex = step === "done" ? STEPS.length : STEPS.findIndex((s) => s.key === step);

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
            <h1 className="mt-3 font-sans text-3xl leading-tight text-text-primary sm:text-4xl">بازیابی رمز عبور</h1>
            <p className="mt-3 text-sm leading-7 text-text-secondary">
              با تایید شماره موبایل، رمز عبور جدید برای حساب خود انتخاب کنید.
            </p>

            <div className="mt-6 flex items-center gap-2 text-xs" aria-label="مراحل بازیابی رمز عبور">
              {STEPS.map((item, index) => (
                <div key={item.key} className="flex flex-1 items-center gap-2">
                  <span
                    className={`inline-flex h-7 items-center whitespace-nowrap rounded-full px-3 ${
                      index <= activeStepIndex ? "bg-deep-teal text-white" : "bg-bg-primary text-text-secondary"
                    }`}
                  >
                    {item.label}
                  </span>
                  {index < STEPS.length - 1 ? <span className="h-px flex-1 bg-border" /> : null}
                </div>
              ))}
            </div>

            {step === "phone" ? (
              <form onSubmit={handleRequest} className="mt-7 space-y-4">
                <div>
                  <label htmlFor="reset-phone" className="mb-2 block text-sm font-medium text-text-primary">شماره موبایل</label>
                  <div className="relative">
                    <span className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-text-secondary/70"><IconPhone /></span>
                    <input
                      id="reset-phone"
                      dir="ltr"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="09xxxxxxxxx"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="h-12 w-full rounded-xl border border-border bg-white ps-11 pe-3 text-sm text-text-primary outline-none transition-all placeholder:text-text-secondary/50 focus:border-accent focus:ring-4 focus:ring-accent/10"
                    />
                  </div>
                  {phone && !phoneValid && <p className="mt-2 text-xs text-error">فرمت شماره موبایل صحیح نیست.</p>}
                </div>

                {error && (
                  <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading || !phoneValid}
                  className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-deep-teal px-4 text-sm font-medium text-white transition-all duration-200 hover:bg-deep-rose-gold disabled:cursor-not-allowed disabled:opacity-55"
                >
                  {loading ? "لطفا صبر کنید..." : "دریافت کد تایید"}
                </button>
              </form>
            ) : null}

            {step === "otp" ? (
              <form onSubmit={handleVerifyOtp} className="mt-7 space-y-4">
                <div className="rounded-2xl border border-border bg-bg-primary/40 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-text-primary">کد تایید ارسال شد</p>
                      <p className="mt-1 text-xs text-text-secondary" dir="ltr">{maskedPhone}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setStep("phone");
                        setOtp("");
                        setResetToken("");
                        setError(null);
                        setMessage(null);
                      }}
                      className="text-xs text-deep-rose-gold underline-offset-4 hover:underline"
                    >
                      ویرایش شماره
                    </button>
                  </div>

                  <div className="mt-4">
                    <label htmlFor="reset-otp" className="mb-2 block text-sm font-medium text-text-primary">کد ۶ رقمی</label>
                    <input
                      id="reset-otp"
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
                  disabled={loading || !otpValid}
                  className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-deep-teal px-4 text-sm font-medium text-white transition-all duration-200 hover:bg-deep-rose-gold disabled:cursor-not-allowed disabled:opacity-55"
                >
                  {loading ? "لطفا صبر کنید..." : "تایید کد"}
                </button>
              </form>
            ) : null}

            {step === "password" ? (
              <form onSubmit={handleResetPassword} className="mt-7 space-y-4">
                <div>
                  <label htmlFor="reset-password" className="mb-2 block text-sm font-medium text-text-primary">رمز عبور جدید</label>
                  <div className="relative">
                    <span className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-text-secondary/70"><IconLock /></span>
                    <input
                      id="reset-password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="h-12 w-full rounded-xl border border-border bg-white ps-11 pe-11 text-sm text-text-primary outline-none transition-all placeholder:text-text-secondary/50 focus:border-accent focus:ring-4 focus:ring-accent/10"
                      placeholder="حداقل ۸ کاراکتر"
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
                  <div className="mt-2 flex gap-1.5" aria-hidden="true">
                    {[0, 1, 2].map((i) => (
                      <span key={i} className={`h-1 flex-1 rounded-full ${passwordScore > i ? "bg-accent" : "bg-border"}`} />
                    ))}
                  </div>
                  <p className="mt-2 text-xs text-text-secondary">حداقل ۸ کاراکتر. ترکیب عدد و حروف پیشنهاد می‌شود.</p>
                </div>

                <div>
                  <label htmlFor="reset-confirm-password" className="mb-2 block text-sm font-medium text-text-primary">تکرار رمز عبور جدید</label>
                  <div className="relative">
                    <span className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-text-secondary/70"><IconLock /></span>
                    <input
                      id="reset-confirm-password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="h-12 w-full rounded-xl border border-border bg-white ps-11 pe-3 text-sm text-text-primary outline-none transition-all placeholder:text-text-secondary/50 focus:border-accent focus:ring-4 focus:ring-accent/10"
                      placeholder="رمز عبور را دوباره وارد کنید"
                    />
                  </div>
                  {confirmPassword && password !== confirmPassword && (
                    <p className="mt-2 text-xs text-error">تکرار رمز عبور مطابقت ندارد.</p>
                  )}
                </div>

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
                  disabled={loading || !passwordValid}
                  className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-deep-teal px-4 text-sm font-medium text-white transition-all duration-200 hover:bg-deep-rose-gold disabled:cursor-not-allowed disabled:opacity-55"
                >
                  {loading ? "لطفا صبر کنید..." : "تغییر رمز عبور و ورود"}
                </button>
              </form>
            ) : null}

            {step === "done" ? (
              <div className="mt-7 space-y-4">
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-800">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100">
                    <IconCheck />
                  </span>
                  <p className="mt-3 text-sm leading-7" role="status">
                    {message || "رمز عبور با موفقیت تغییر کرد."}
                  </p>
                </div>
                <Link
                  href={doneTarget}
                  className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-deep-teal px-4 text-sm font-medium text-white transition-all duration-200 hover:bg-deep-rose-gold"
                >
                  {doneTarget.startsWith("/admin/login") ? "ورود به پنل مدیریت" : "ورود به حساب کاربری"}
                </Link>
              </div>
            ) : null}

            <p className="mt-6 text-sm text-text-secondary">
              رمز عبور را به یاد آوردید؟{" "}
              <Link href="/login" className="font-medium text-deep-rose-gold underline-offset-4 hover:underline">
                بازگشت به صفحه ورود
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
              <p className="text-[11px] tracking-[0.28em] text-white/70">ACCOUNT RECOVERY</p>
              <h2 className="mt-4 font-sans text-3xl leading-snug sm:text-4xl">بازگشت امن،<br />به حساب دیبا</h2>
              <p className="mt-4 max-w-sm text-sm leading-7 text-white/75">
                هویت شما با کد یکبارمصرف پیامکی تایید می‌شود و سپس رمز جدید را خودتان انتخاب می‌کنید.
              </p>
            </div>
            <ul className="mt-10 space-y-3 text-sm text-white/85">
              <li className="flex items-center gap-3"><span className="h-1.5 w-1.5 rounded-full bg-accent" />رمز جدید هرگز از طریق پیامک ارسال نمی‌شود</li>
              <li className="flex items-center gap-3"><span className="h-1.5 w-1.5 rounded-full bg-accent" />بعد از تغییر رمز، همه نشست‌های قبلی باطل می‌شوند</li>
              <li className="flex items-center gap-3"><span className="h-1.5 w-1.5 rounded-full bg-accent" />ورود خودکار به حساب پس از تکمیل بازیابی</li>
            </ul>
          </div>
        </aside>
      </div>
    </main>
  );
}
