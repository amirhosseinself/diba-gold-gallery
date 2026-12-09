"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";

function Icon({ children }: { children: React.ReactNode }) {
  return <span className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-text-secondary/70">{children}</span>;
}
function PhoneIcon() {
  return (<svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M7 4h4l2 5-2 1a11 11 0 0 0 5 5l1-2 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/></svg>);
}
function MailIcon() {
  return (<svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M4 6h16v12H4z"/><path d="m22 7-9.4 6.5a1 1 0 0 1-1.2 0L2 7"/></svg>);
}
function UserIcon() {
  return (<svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="8" r="4"/></svg>);
}
function LockIcon() {
  return (<svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3"/></svg>);
}
function EyeIcon({ off = false }: { off?: boolean }) {
  return off ? (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 10.7a2 2 0 0 0 2.8 2.8"/><path d="M9.5 5.1A11.4 11.4 0 0 1 12 4.8c5 0 8.7 3.7 9.8 6.2a1 1 0 0 1 0 .8 12.5 12.5 0 0 1-4.1 4.8M6.2 6.3C3.8 7.7 2.5 9.8 2.2 11a1 1 0 0 0 0 .8c1.1 2.5 4.8 6.2 9.8 6.2 1.4 0 2.8-.3 4-.8"/></svg>
  ) : (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M2.2 11a1 1 0 0 0 0 .8C3.3 14.3 7 18 12 18s8.7-3.7 9.8-6.2a1 1 0 0 0 0-.8C20.7 8.5 17 4.8 12 4.8S3.3 8.5 2.2 11Z"/><circle cx="12" cy="11.5" r="2.7"/></svg>
  );
}

export function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/account";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const normalizePhone = (v: string) => v.trim().replace(/\s+/g, "");
  const phoneValid = /^09\d{9}$/.test(normalizePhone(phone));
  const emailValid = !email.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const passwordScore = useMemo(() => {
    let s = 0;
    if (password.length >= 8) s++;
    if (/[A-Za-z]/.test(password) && /\d/.test(password)) s++;
    if (password.length >= 12) s++;
    return s;
  }, [password]);

  const canSubmit = phoneValid && emailValid && password.length >= 8 && !loading;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim() || undefined,
          phone: normalizePhone(phone),
          email: email.trim() || undefined,
          password,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "ثبت‌نام ناموفق بود.");

      // After registration, move user to login flow (OTP required by policy).
      router.push(`/login?registered=1&callbackUrl=${encodeURIComponent(callbackUrl)}`);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "خطا در ثبت‌نام.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative min-h-[calc(100vh-4rem)] overflow-hidden bg-bg-primary px-4 py-8 sm:px-6 sm:py-12">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-accent/15 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-duck-egg/35 blur-3xl" />
      </div>

      <div className="relative mx-auto grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-border bg-surface shadow-[0_24px_80px_-40px_rgba(64,84,84,0.45)] lg:grid-cols-[0.95fr_1.05fr]">
        <aside className="relative min-h-[220px] overflow-hidden bg-deep-teal p-8 text-white lg:p-10">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(204,156,116,0.45),transparent_45%),linear-gradient(160deg,#405454_0%,#2f4444_55%,#263838_100%)]" />
          <div aria-hidden="true" className="absolute -top-10 -left-10 h-44 w-44 rounded-full border border-white/10" />
          <div className="relative flex h-full flex-col justify-between">
            <div>
              <p className="text-[11px] tracking-[0.28em] text-white/70">CREATE ACCOUNT</p>
              <h2 className="mt-4 font-serif text-3xl leading-snug sm:text-4xl">عضویت در<br />دیبا گلد گالری</h2>
              <p className="mt-4 max-w-sm text-sm leading-7 text-white/75">
                با ساخت حساب کاربری، سفارش‌ها را پیگیری کنید و تجربه خرید سریع‌تری داشته باشید.
              </p>
            </div>
            <ul className="mt-10 space-y-3 text-sm text-white/85">
              <li className="flex items-center gap-3"><span className="h-1.5 w-1.5 rounded-full bg-accent" />ثبت‌نام با شماره موبایل</li>
              <li className="flex items-center gap-3"><span className="h-1.5 w-1.5 rounded-full bg-accent" />ورود امن با رمز عبور و کد تایید</li>
              <li className="flex items-center gap-3"><span className="h-1.5 w-1.5 rounded-full bg-accent" />مدیریت سفارش‌ها در حساب کاربری</li>
            </ul>
          </div>
        </aside>

        <section className="p-6 sm:p-8 lg:p-10">
          <div className="mx-auto max-w-md">
            <p className="text-[11px] font-medium tracking-[0.28em] text-deep-rose-gold">DIBA GOLD GALLERY</p>
            <h1 className="mt-3 font-serif text-3xl leading-tight text-text-primary sm:text-4xl">ایجاد حساب کاربری</h1>
            <p className="mt-3 text-sm leading-7 text-text-secondary">
              اطلاعات شما برای مدیریت سفارش‌ها و ارتباط امن استفاده می‌شود.
            </p>

            <form onSubmit={onSubmit} className="mt-7 space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-text-primary">نام و نام خانوادگی <span className="text-text-secondary/70">(اختیاری)</span></label>
                <div className="relative">
                  <Icon><UserIcon /></Icon>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                    className="h-12 w-full rounded-xl border border-border bg-white ps-11 pe-3 text-sm text-text-primary outline-none transition-all placeholder:text-text-secondary/50 focus:border-accent focus:ring-4 focus:ring-accent/10"
                    placeholder="مثلاً: نگار محمدی"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-text-primary">شماره موبایل</label>
                <div className="relative">
                  <Icon><PhoneIcon /></Icon>
                  <input
                    dir="ltr"
                    inputMode="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="h-12 w-full rounded-xl border border-border bg-white ps-11 pe-3 text-sm text-text-primary outline-none transition-all placeholder:text-text-secondary/50 focus:border-accent focus:ring-4 focus:ring-accent/10"
                    placeholder="09xxxxxxxxx"
                    required
                  />
                </div>
                {phone && !phoneValid && <p className="mt-2 text-xs text-error">شماره موبایل باید ۱۱ رقم و با 09 شروع شود.</p>}
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-text-primary">ایمیل <span className="text-text-secondary/70">(اختیاری)</span></label>
                <div className="relative">
                  <Icon><MailIcon /></Icon>
                  <input
                    dir="ltr"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12 w-full rounded-xl border border-border bg-white ps-11 pe-3 text-sm text-text-primary outline-none transition-all placeholder:text-text-secondary/50 focus:border-accent focus:ring-4 focus:ring-accent/10"
                    placeholder="you@example.com"
                  />
                </div>
                {!emailValid && <p className="mt-2 text-xs text-error">فرمت ایمیل معتبر نیست.</p>}
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-text-primary">رمز عبور</label>
                <div className="relative">
                  <Icon><LockIcon /></Icon>
                  <input
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-12 w-full rounded-xl border border-border bg-white ps-11 pe-11 text-sm text-text-primary outline-none transition-all placeholder:text-text-secondary/50 focus:border-accent focus:ring-4 focus:ring-accent/10"
                    placeholder="حداقل ۸ کاراکتر"
                    minLength={8}
                    required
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
                <div className="mt-2 flex gap-1.5" aria-hidden="true">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className={`h-1 flex-1 rounded-full ${passwordScore > i ? "bg-accent" : "bg-border"}`} />
                  ))}
                </div>
                <p className="mt-2 text-xs text-text-secondary">حداقل ۸ کاراکتر. ترکیب عدد و حروف پیشنهاد می‌شود.</p>
              </div>

              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={!canSubmit}
                className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-deep-teal px-4 text-sm font-medium text-white transition-all duration-200 hover:bg-deep-rose-gold disabled:cursor-not-allowed disabled:opacity-55"
              >
                {loading ? "در حال ایجاد حساب..." : "ایجاد حساب کاربری"}
              </button>

              <p className="text-[11px] leading-6 text-text-secondary">
                با ثبت‌نام، ورود شما از طریق رمز عبور و کد تایید یکبارمصرف انجام می‌شود.
              </p>
            </form>

            <p className="mt-6 text-sm text-text-secondary">
              قبلاً حساب ساخته‌اید؟{" "}
              <Link href="/login" className="font-medium text-deep-rose-gold underline-offset-4 hover:underline">
                وارد شوید
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
