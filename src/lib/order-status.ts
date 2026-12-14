export type OrderStatus = "pending" | "processing" | "shipped" | "delivered" | "cancelled";

export const ORDER_STATUS_FLOW: OrderStatus[] = [
  "pending",
  "processing",
  "shipped",
  "delivered",
];

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending: "در انتظار بررسی",
  processing: "در حال آماده‌سازی",
  shipped: "ارسال شده",
  delivered: "تحویل داده شده",
  cancelled: "لغو شده",
};

export const ORDER_STATUS_DESCRIPTIONS: Record<OrderStatus, string> = {
  pending: "سفارش ثبت شده و در انتظار بررسی است.",
  processing: "سفارش در حال آماده‌سازی و بسته‌بندی است.",
  shipped: "سفارش ارسال شده و در مسیر تحویل است.",
  delivered: "سفارش با موفقیت تحویل داده شده است.",
  cancelled: "این سفارش لغو شده است.",
};

export const ORDER_STATUS_BADGE_CLASS: Record<OrderStatus, string> = {
  pending: "bg-amber-50 text-amber-800 border-amber-200",
  processing: "bg-sky-50 text-sky-800 border-sky-200",
  shipped: "bg-violet-50 text-violet-800 border-violet-200",
  delivered: "bg-emerald-50 text-emerald-800 border-emerald-200",
  cancelled: "bg-rose-50 text-rose-800 border-rose-200",
};

export function normalizeOrderStatus(status: string): OrderStatus {
  const s = status.toLowerCase().trim();
  if (s === "confirmed") return "processing"; // legacy
  if (s in ORDER_STATUS_LABELS) return s as OrderStatus;
  return "pending";
}

export function orderStatusLabel(status: string): string {
  return ORDER_STATUS_LABELS[normalizeOrderStatus(status)];
}

export function orderStatusIndex(status: string): number {
  const n = normalizeOrderStatus(status);
  const idx = ORDER_STATUS_FLOW.indexOf(n);
  return idx === -1 ? 0 : idx;
}

export function orderStatusSteps(status: string): Array<{
  key: OrderStatus;
  label: string;
  description: string;
  state: "done" | "current" | "upcoming" | "cancelled";
}> {
  const current = normalizeOrderStatus(status);
  if (current === "cancelled") {
    return [
      {
        key: "cancelled",
        label: ORDER_STATUS_LABELS.cancelled,
        description: ORDER_STATUS_DESCRIPTIONS.cancelled,
        state: "cancelled",
      },
    ];
  }
  const currentIndex = orderStatusIndex(current);
  return ORDER_STATUS_FLOW.map((key, index) => ({
    key,
    label: ORDER_STATUS_LABELS[key],
    description: ORDER_STATUS_DESCRIPTIONS[key],
    state: index < currentIndex ? "done" : index === currentIndex ? "current" : "upcoming",
  }));
}
