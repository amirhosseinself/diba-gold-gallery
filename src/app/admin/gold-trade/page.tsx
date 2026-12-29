import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ensureGoldTradeInventory, GOLD_TRADE_ACTIVE_PRODUCT_IDS } from "@/lib/gold-trade-inventory";
import { updateGoldTradeStock } from "./actions";

export const instant = false;

export default async function AdminGoldTradePage() {
  await requireAdmin();
  await ensureGoldTradeInventory();
  const allRows = await prisma.goldTradeInventory.findMany({ orderBy: [{ kind: "asc" }, { weightGram: "asc" }] });
  const rows = allRows.filter((r) => GOLD_TRADE_ACTIVE_PRODUCT_IDS.has(r.productId));
  const fa = new Intl.NumberFormat("fa-IR");

  return (
    <div className="space-y-4">
      <div>
        <p className="text-[11px] tracking-[0.18em] text-text-secondary">مدیریت</p>
        <h1 className="mt-2 font-sans text-3xl text-text-primary">موجودی سکه</h1>
        <p className="mt-2 text-sm text-text-secondary">موجودی سکه‌ها را دستی وارد کنید. فقط کالاهای فعال و دارای موجودی برای خرید نمایش داده می‌شوند.</p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border bg-surface">
        <table className="min-w-full text-sm">
          <thead className="bg-bg-primary text-right text-text-secondary">
            <tr>
              <th className="px-4 py-3 font-medium">کالا</th>
              <th className="px-4 py-3 font-medium">نوع</th>
              <th className="px-4 py-3 font-medium">وزن (گرم)</th>
              <th className="px-4 py-3 font-medium">موجودی</th>
              <th className="px-4 py-3 font-medium">فعال</th>
              <th className="px-4 py-3 font-medium">ذخیره</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-t border-border align-middle">
                <td className="px-4 py-3 text-text-primary">{r.label}</td>
                <td className="px-4 py-3 text-text-secondary">{r.kind === "coin" ? "سکه" : "شمش"}</td>
                <td className="px-4 py-3 tabular-nums text-text-secondary">{fa.format(Number(r.weightGram))}</td>
                <td className="px-4 py-3" colSpan={3}>
                  <form action={updateGoldTradeStock} className="flex flex-wrap items-center gap-3">
                    <input type="hidden" name="id" value={r.productId} />
                    <input
                      name="stock"
                      type="number"
                      min={0}
                      defaultValue={r.stock}
                      className="h-10 w-28 rounded-lg border border-border-medium bg-white px-3 text-sm tabular-nums"
                    />
                    <label className="inline-flex items-center gap-2 text-xs text-text-secondary">
                      <input type="checkbox" name="isActive" defaultChecked={r.isActive} className="h-4 w-4" />
                      فعال
                    </label>
                    <button type="submit" className="rounded-lg bg-deep-teal px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-deep-rose-gold">ذخیره</button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
