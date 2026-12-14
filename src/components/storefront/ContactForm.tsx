"use client";

import { useState } from "react";
import { toast } from "sonner";

const fieldClass =
  "w-full rounded-xl border border-border bg-bg-primary px-3.5 py-3 text-sm text-text-primary placeholder:text-text-secondary/70 transition-colors duration-200 focus:border-deep-teal focus:outline-none focus:ring-2 focus:ring-deep-teal/15";

export function ContactForm() {
  const [pending, setPending] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !phone || !message) {
      toast.error("لطفاً نام، شماره تماس و پیام را وارد کنید.");
      return;
    }

    setPending(true);
    try {
      const subject = String(data.get("subject") ?? "").trim();
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, subject, message }),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(payload?.error || "ارسال پیام ناموفق بود.");
      }
      toast.success(payload?.message || "پیام شما ثبت شد. به‌زودی با شما تماس می‌گیریم.");
      form.reset();
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-2 block text-xs font-medium text-text-secondary">
            نام و نام خانوادگی
          </label>
          <input id="contact-name" name="name" autoComplete="name" required className={fieldClass} placeholder="نام شما" />
        </div>
        <div>
          <label htmlFor="contact-phone" className="mb-2 block text-xs font-medium text-text-secondary">
            شماره تماس
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            className={fieldClass}
            placeholder="۰۹۱۲..."
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="mb-2 block text-xs font-medium text-text-secondary">
          موضوع
        </label>
        <input id="contact-subject" name="subject" className={fieldClass} placeholder="مشاوره خرید، سفارش، تعمیر..." />
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-2 block text-xs font-medium text-text-secondary">
          پیام
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          className={`${fieldClass} resize-y`}
          placeholder="چه کمکی می‌توانیم به شما بکنیم؟"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-11 items-center justify-center rounded-xl bg-deep-teal px-6 text-sm font-medium text-on-dark transition-colors duration-200 hover:bg-deep-rose-gold disabled:cursor-not-allowed disabled:bg-border disabled:text-text-secondary"
        >
          {pending ? "در حال ارسال..." : "ارسال پیام"}
        </button>
        <p className="text-xs text-text-secondary">پاسخ‌گویی معمولاً در ساعات کاری انجام می‌شود.</p>
      </div>
    </form>
  );
}