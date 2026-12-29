"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";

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

function safeCallbackUrl(raw: string | null): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//")) return "/account";
  return raw;
}

export function LoginForm() {
  const searchParams = useSearchParams();
  const callbackUrl = safeCallbackUrl(searchParams.get("callbackUrl"));
  const registered = searchParams.get("registered") === "1";
  const resetDone = searchParams.get("reset") === "1";

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(
    registered
      ? "ثبت‌نام انجام شد. با شماره موبایل و رمز عبور وارد شوید."
      : resetDone
        ? "رمز عبور شما تغییر کرد. با رمز جدید وارد شوید."
        : null
  );
  const [error, setError] = useState<string | null>(null);

  const normalizePhone = (v: string) => v.trim().replace(/\s+/g, "");
  const phoneValid = /^09\d{9}$/.test(normalizePhone(phone));

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);
    try {
      const normalizedPhone = normalizePhone(phone);
      if (!phoneValid) throw new Error("شماره موبایل معتبر نیست (مثال: 09123456789).");
      if (!password) throw new Error("رمز عبور را وارد کنید.");

      const result = await signIn("credentials", {
        phone: normalizedPhone,
        password,
        redirect: false,
        callbackUrl,
      });
      if (result?.error) {
        throw new Error("شماره موبایل یا رمز عبور نادرست است.");
      }
      // Full navigation is intentional: the session cookie is written by the
      // callback response. A client-side RSC push (followed by refresh()) can
      // be aborted and leave the user on the login page with no session.
      window.location.assign(result?.url || callbackUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : "خطا در ورود.");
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
              با شماره موبایل و رمز عبور وارد حساب خود شوید.
            </p>

            <form onSubmit={handleLogin} className="mt-7 space-y-4">
              <div>
                <label htmlFor="login-phone" className="mb-2 block text-sm font-medium text-text-primary">شماره موبایل</label>
                <div className="relative">
                  <span className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-text-secondary/70"><IconPhone /></span>
                  <input
                    id="login-phone"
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

              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label htmlFor="login-password" className="block text-sm font-medium text-text-primary">رمز عبور</label>
                  <Link
                    href="/forgot-password"
                    className="text-xs font-medium text-deep-rose-gold underline-offset-4 hover:underline"
                  >
                    رمز عبور را فراموش کرده‌اید؟
                  </Link>
                </div>
                <div className="relative">
                  <span className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-text-secondary/70"><IconLock /></span>
                  <input
                    id="login-password"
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
                disabled={loading || !phoneValid || !password}
                className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-deep-teal px-4 text-sm font-medium text-white transition-all duration-200 hover:bg-deep-rose-gold disabled:cursor-not-allowed disabled:opacity-55"
              >
                {loading ? "لطفا صبر کنید..." : "ورود به حساب"}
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
              <li className="flex items-center gap-3"><span className="h-1.5 w-1.5 rounded-full bg-accent" />ورود سریع با شماره موبایل و رمز عبور</li>
              <li className="flex items-center gap-3"><span className="h-1.5 w-1.5 rounded-full bg-accent" />بازیابی امن رمز عبور با کد پیامکی</li>
              <li className="flex items-center gap-3"><span className="h-1.5 w-1.5 rounded-full bg-accent" />پیگیری سفارش‌ها و وضعیت پرداخت</li>
            </ul>
          </div>
        </aside>
      </div>
    </main>
  );
}
