import { loginAdmin } from "./actions";

export default function AdminLoginPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-8 space-y-4">
      <h1 className="text-2xl font-semibold">ورود ادمین</h1>
      <form action={loginAdmin} className="space-y-4">
        <input name="password" type="password" placeholder="رمز عبور" className="w-full rounded border border-border px-3 py-2 text-sm" required />
        <button type="submit" className="rounded-md bg-text-primary px-5 py-2 text-sm text-bg-secondary">
          ورود
        </button>
      </form>
      <p className="text-xs text-text-secondary">فقط برای توسعه محلی. در production نیاز به احراز هویت واقعی است.</p>
    </div>
  );
}