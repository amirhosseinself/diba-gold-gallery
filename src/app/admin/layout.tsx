export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-bg-primary">
      <div className="mx-auto flex max-w-7xl gap-6 px-4 py-6">
        <aside className="w-52 shrink-0 space-y-2 text-sm">
          <p className="px-2 pb-2 text-[11px] tracking-[0.18em] text-text-secondary">پنل مدیریت</p>
          <a href="/admin" className="block rounded-lg border border-border bg-surface px-3 py-2 transition-colors hover:border-accent">داشبورد</a>
          <a href="/admin/products" className="block rounded-lg border border-border bg-surface px-3 py-2 transition-colors hover:border-accent">محصولات</a>
          <a href="/admin/categories" className="block rounded-lg border border-border bg-surface px-3 py-2 transition-colors hover:border-accent">دسته‌بندی‌ها</a>
          <a href="/admin/collections" className="block rounded-lg border border-border bg-surface px-3 py-2 transition-colors hover:border-accent">کالکشن‌ها</a>
          <a href="/admin/orders" className="block rounded-lg border border-border bg-surface px-3 py-2 transition-colors hover:border-accent">سفارش‌ها</a>
          <a href="/admin/gold-trade" className="block rounded-lg border border-border bg-surface px-3 py-2 transition-colors hover:border-accent">موجودی شمش و سکه</a>
          <a href="/admin/blog" className="block rounded-lg border border-border bg-surface px-3 py-2 transition-colors hover:border-accent">بلاگ</a>
          <a href="/admin/content" className="block rounded-lg border border-border bg-surface px-3 py-2 transition-colors hover:border-accent">محتوا</a>
          <a href="/admin/settings" className="block rounded-lg border border-border bg-surface px-3 py-2 transition-colors hover:border-accent">تنظیمات</a>
        </aside>
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
