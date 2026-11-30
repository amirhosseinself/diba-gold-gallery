import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 text-center space-y-4">
      <h1 className="text-2xl font-semibold">صفحه یافت نشد</h1>
      <Link href="/" className="text-accent">بازگشت به خانه</Link>
    </div>
  );
}