const TELEGRAM_API = "https://api.telegram.org";

type TelegramSendResult =
  | { ok: true }
  | { ok: false; skipped?: boolean; error: string };

function getConfig() {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_ORDER_CHAT_ID?.trim() || process.env.TELEGRAM_CHAT_ID?.trim();
  return { token, chatId };
}

export function isTelegramOrderNotifyEnabled() {
  const { token, chatId } = getConfig();
  return Boolean(token && chatId);
}

export async function sendTelegramMessage(text: string): Promise<TelegramSendResult> {
  const { token, chatId } = getConfig();
  if (!token || !chatId) {
    return { ok: false, skipped: true, error: "Telegram config missing" };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(`${TELEGRAM_API}/bot${token}/sendMessage`, {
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
      console.error("[telegram] sendMessage failed:", error);
      return { ok: false, error };
    }
    return { ok: true };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error("[telegram] sendMessage error:", message);
    return { ok: false, error: message };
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
  lines.push("🛒 سفارش جدید ثبت شد");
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
