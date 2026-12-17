const TELEGRAM_API = (process.env.TELEGRAM_API_BASE_URL?.trim() || "https://api.telegram.org").replace(/\/+$/, "");

type TelegramSendResult =
  | { ok: true }
  | { ok: false; skipped?: boolean; error: string };

function getConfig() {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_ORDER_CHAT_ID?.trim() || process.env.TELEGRAM_CHAT_ID?.trim();
  const apiBase = TELEGRAM_API;
  return { token, chatId, apiBase };
}

function maskToken(token: string) {
  if (token.length <= 10) return "***";
  return `${token.slice(0, 6)}...${token.slice(-4)}`;
}

export function isTelegramOrderNotifyEnabled() {
  const { token, chatId } = getConfig();
  return Boolean(token && chatId);
}

export async function sendTelegramMessage(text: string): Promise<TelegramSendResult> {
  const { token, chatId, apiBase } = getConfig();
  if (!token || !chatId) {
    return { ok: false, skipped: true, error: "Telegram config missing (TELEGRAM_BOT_TOKEN / TELEGRAM_ORDER_CHAT_ID)" };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(`${apiBase}/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        disable_web_page_preview: true,
      }),
      signal: controller.signal,
      cache: "no-store",
    });

    const data = (await res.json().catch(() => null)) as { ok?: boolean; description?: string } | null;
    if (!res.ok || !data?.ok) {
      const error = data?.description || `HTTP ${res.status}`;
      console.error("[telegram] sendMessage failed:", { error, status: res.status, chatId, apiBase, bot: maskToken(token) });
      return { ok: false, error };
    }
    return { ok: true };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    const cause = error instanceof Error && (error as Error & { cause?: unknown }).cause
      ? String((error as Error & { cause?: unknown }).cause)
      : "";
    console.error("[telegram] sendMessage error:", { message, cause: cause || undefined, apiBase, chatId, bot: maskToken(token) });
    return { ok: false, error: cause ? `${message}: ${cause}` : message };
  } finally {
    clearTimeout(timeout);
  }
}

const fa = new Intl.NumberFormat("fa-IR");

export type OrderNotifyItem = {
  name: string;
  quantity: number;
  unitPrice?: number;
};

export type OrderNotifyInput = {
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  city?: string | null;
  address?: string | null;
  total: number;
  paymentMethod?: string;
  items: OrderNotifyItem[];
  source?: "checkout" | "gold-trade";
};

export function formatOrderTelegramMessage(input: OrderNotifyInput): string {
  const lines: string[] = [];
  lines.push("🛒 سفارش جدید ثبت شد (در انتظار پرداخت)");
  lines.push("");
  lines.push(`شماره سفارش: ${input.orderNumber}`);
  lines.push(`نام مشتری: ${input.customerName}`);
  lines.push(`موبایل: ${input.customerPhone}`);
  if (input.city) lines.push(`شهر: ${input.city}`);
  if (input.address) lines.push(`آدرس: ${input.address}`);
  if (input.paymentMethod) lines.push(`روش پرداخت: ${input.paymentMethod}`);
  lines.push("");
  lines.push("اقلام:");
  for (const item of input.items.slice(0, 10)) {
    const pricePart = typeof item.unitPrice === "number" ? ` — ${fa.format(Math.round(item.unitPrice))} تومان` : "";
    lines.push(`- ${item.name} × ${fa.format(item.quantity)}${pricePart}`);
  }
  if (input.items.length > 10) {
    lines.push(`- و ${fa.format(input.items.length - 10)} قلم دیگر...`);
  }
  lines.push("");
  lines.push(`مبلغ کل: ${fa.format(Math.round(input.total))} تومان`);
  if (input.source === "gold-trade") lines.push("نوع: معامله طلا");
  return lines.join("\n");
}

export async function notifyNewOrder(input: OrderNotifyInput): Promise<void> {
  if (!isTelegramOrderNotifyEnabled()) return;
  const text = formatOrderTelegramMessage(input);
  const result = await sendTelegramMessage(text);
  if (!result.ok && !result.skipped) {
    // Already logged; do not throw so order flow is not broken.
  }
}

export type OrderPaymentStatusNotifyInput = {
  orderNumber: string;
  orderId?: string;
  total: number;
  customerName?: string | null;
  city?: string | null;
  paymentMethod?: string | null;
  source?: "checkout" | "gold-trade";
  status: "paid" | "failed" | "cancelled";
};

function getAdminOrderUrl(orderId?: string) {
  if (!orderId) return undefined;
  const base = (process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXTAUTH_URL || "").trim().replace(/\/+$/, "");
  if (!base) return undefined;
  return `${base}/admin/orders/${orderId}`;
}

export function formatOrderPaymentStatusTelegramMessage(input: OrderPaymentStatusNotifyInput): string {
  const statusLabel =
    input.status === "paid"
      ? "✅ پرداخت موفق"
      : input.status === "cancelled"
        ? "🚫 سفارش لغو شد"
        : "❌ پرداخت ناموفق / لغو توسط کاربر";

  const lines: string[] = [];
  lines.push(statusLabel);
  lines.push("");
  lines.push(`شماره سفارش: ${input.orderNumber}`);
  if (input.orderId) lines.push(`شناسه داخلی: ${input.orderId}`);
  if (input.customerName) lines.push(`نام مشتری: ${input.customerName}`);
  if (input.city) lines.push(`شهر: ${input.city}`);
  if (input.paymentMethod) lines.push(`روش پرداخت: ${input.paymentMethod}`);
  lines.push(`مبلغ: ${fa.format(Math.round(input.total))} تومان`);
  if (input.source === "gold-trade") lines.push("نوع: معامله طلا/سکه");
  const adminUrl = getAdminOrderUrl(input.orderId);
  if (adminUrl) lines.push(`پنل ادمین: ${adminUrl}`);
  lines.push(`زمان: ${new Date().toLocaleString("fa-IR")}`);
  return lines.join("\n");
}

export async function notifyOrderPaymentStatus(input: OrderPaymentStatusNotifyInput): Promise<void> {
  if (!isTelegramOrderNotifyEnabled()) return;
  const text = formatOrderPaymentStatusTelegramMessage(input);
  const result = await sendTelegramMessage(text);
  if (!result.ok && !result.skipped) {
    // Already logged; do not throw so order flow is not broken.
  }
}
