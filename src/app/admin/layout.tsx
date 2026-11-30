export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-bg-primary">
      <div className="mx-auto flex max-w-7xl gap-6 px-4 py-6">
        <aside className="w-48 space-y-2 text-sm">
          <a href="/admin" className="block rounded-md bg-bg-secondary px-3 py-2">داشبورد</a>
          <a href="/admin/products" className="block rounded-md bg-bg-secondary px-3 py-2">محصولات</a>
          <a href="/admin/categories" className="block rounded-md bg-bg-secondary px-3 py-2">دسته‌بندی‌ها</a>
          <a href="/admin/collections" className="block rounded-md bg-bg-secondary px-3 py-2">کالکشن‌ها</a>
          <a href="/admin/orders" className="block rounded-md bg-bg-secondary px-3 py-2">سفارش‌ها</a>
          <a href="/admin/blog" className="block rounded-md bg-bg-secondary px-3 py-2">بلاگ</a>
          <a href="/admin/content" className="block rounded-md bg-bg-secondary px-3 py-2">محتوا</a>
          <a href="/admin/settings" className="block rounded-md bg-bg-secondary px-3 py-2">تنظیمات</a>
        </aside>
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}