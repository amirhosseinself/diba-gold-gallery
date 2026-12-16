"use client";

import { useMemo, useState } from "react";
import { useCart } from "@/components/providers/CartProvider";
import { placeOrder } from "./actions";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

const fa = new Intl.NumberFormat("fa-IR");

type SavedAddress = {
  id: string;
  title: string | null;
  recipient: string;
  phone: string;
  province: string;
  city: string;
  street: string;
  postalCode: string | null;
  isDefault: boolean;
};

export function CheckoutForm({
  initialName,
  initialPhone,
  isLoggedIn,
  addresses = [],
}: {
  initialName?: string;
  initialPhone?: string;
  isLoggedIn?: boolean;
  addresses?: SavedAddress[];
}) {
  const { items, subtotal } = useCart();
  const [pending, setPending] = useState(false);
  const sp = useSearchParams();
  const error = sp.get("error");

  const defaultAddress = addresses.find((a) => a.isDefault) ?? addresses[0];
  const [selectedAddressId, setSelectedAddressId] = useState(defaultAddress?.id ?? "");
  const [name, setName] = useState(initialName ?? defaultAddress?.recipient ?? "");
  const [phone, setPhone] = useState(initialPhone ?? defaultAddress?.phone ?? "");
  const [city, setCity] = useState(defaultAddress?.city ?? "");
  const [address, setAddress] = useState(
    defaultAddress ? [defaultAddress.province, defaultAddress.street].filter(Boolean).join("، ") : ""
  );
  const [postalCode, setPostalCode] = useState(defaultAddress?.postalCode ?? "");
  const [note, setNote] = useState("");

  const cartItems = useMemo(() => items.map((i) => ({ productId: i.product.id, quantity: i.quantity })), [items]);
  const disabled = pending || cartItems.length === 0;

  function applyAddress(id: string) {
    setSelectedAddressId(id);
    const a = addresses.find((x) => x.id === id);
    if (!a) return;
    setName(a.recipient || name);
    setPhone(a.phone || phone);
    setCity(a.city || "");
    setAddress([a.province, a.street].filter(Boolean).join("، "));
    setPostalCode(a.postalCode ?? "");
  }

  return (
    <form
      action={async (fd) => {
        setPending(true);
        try {
          await placeOrder(fd);
        } finally {
          setPending(false);
        }
      }}
      className="space-y-4 rounded-2xl border border-border bg-surface p-5 sm:p-6"
    >
      <input type="hidden" name="cartItems" value={JSON.stringify(cartItems)} readOnly />

      {error === "missing" ? (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          لطفاً نام، شماره موبایل، شهر و آدرس را کامل وارد کنید.
        </div>
      ) : null}
      {error === "unavailable" ? (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          برخی محصولات سبد خرید در دسترس نیستند. لطفاً سبد خرید را بررسی و دوباره تلاش کنید.
        </div>
      ) : null}
      {error === "rate" ? (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          تعداد تلاش‌های شما زیاد بوده است. چند دقیقه بعد دوباره تلاش کنید.
        </div>
      ) : null}
      {cartItems.length === 0 ? (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          سبد خرید شما خالی است. ابتدا محصولی را انتخاب کنید.
        </div>
      ) : null}

      <div className="rounded-xl border border-deep-teal/20 bg-deep-teal/5 px-4 py-3 text-xs leading-6 text-text-secondary">
        پرداخت به‌صورت <span className="font-medium text-text-primary">آنلاین</span> انجام می‌شود. در حال حاضر درگاه بانکی واقعی متصل نیست و پرداخت در محیط تست انجام خواهد شد؛ پس از اتصال درگاه، همین مسیر پرداخت آنلاین بانکی فعال می‌شود.
      </div>

      {addresses.length > 0 ? (
        <div className="rounded-xl border border-border bg-bg-primary/50 p-4">
          <label htmlFor="saved-address" className="mb-2 block text-sm font-medium text-text-primary">انتخاب از آدرس‌های ذخیره‌شده</label>
          <select
            id="saved-address"
            value={selectedAddressId}
            onChange={(e) => applyAddress(e.target.value)}
            className="h-11 w-full rounded-xl border border-border bg-white px-3 text-sm text-text-primary outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/10"
          >
            <option value="">انتخاب آدرس...</option>
            {addresses.map((a) => (
              <option key={a.id} value={a.id}>
                {(a.title ? a.title + " — " : "") + a.city + "، " + a.street}
              </option>
            ))}
          </select>
          <p className="mt-2 text-[11px] text-text-secondary">
            می‌توانید آدرس‌ها را در <Link href="/account/addresses" className="text-deep-rose-gold hover:text-text-primary">حساب کاربری</Link> مدیریت کنید.
          </p>
        </div>
      ) : isLoggedIn ? (
        <div className="rounded-xl border border-border bg-bg-primary/50 px-4 py-3 text-xs text-text-secondary">
          برای خرید سریع‌تر، می‌توانید از <Link href="/account/addresses" className="font-medium text-deep-rose-gold hover:text-text-primary">بخش آدرس‌ها</Link> یک آدرس ذخیره کنید.
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="mb-2 block text-sm font-medium text-text-primary">نام و نام خانوادگی <span className="text-error">*</span></label>
          <input
            name="guestName"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="h-12 w-full rounded-xl border border-border bg-white px-3 text-sm text-text-primary outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/10"
            placeholder="نام خود را وارد کنید"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-text-primary">شماره موبایل <span className="text-error">*</span></label>
          <input
            name="guestPhone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            dir="ltr"
            inputMode="tel"
            autoComplete="tel"
            className="h-12 w-full rounded-xl border border-border bg-white px-3 text-sm text-text-primary outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/10"
            placeholder="09xxxxxxxxx"
          />
          <p className="mt-2 text-[11px] leading-5 text-text-secondary">برای پیگیری سفارش و هماهنگی ارسال استفاده می‌شود.</p>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-text-primary">شهر <span className="text-error">*</span></label>
          <input
            name="shippingCity"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            required
            className="h-12 w-full rounded-xl border border-border bg-white px-3 text-sm text-text-primary outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/10"
            placeholder="نام شهر"
          />
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-text-primary">آدرس کامل <span className="text-error">*</span></label>
        <textarea
          name="shippingAddress"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          rows={4}
          required
          className="w-full rounded-xl border border-border bg-white px-3 py-3 text-sm text-text-primary outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/10"
          placeholder="آدرس کامل پستی"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-text-primary">کد پستی (اختیاری)</label>
          <input
            name="postalCode"
            value={postalCode}
            onChange={(e) => setPostalCode(e.target.value)}
            dir="ltr"
            inputMode="numeric"
            className="h-12 w-full rounded-xl border border-border bg-white px-3 text-sm text-text-primary outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/10"
            placeholder="1234567890"
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-text-primary">توضیحات (اختیاری)</label>
          <input
            name="note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="h-12 w-full rounded-xl border border-border bg-white px-3 text-sm text-text-primary outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/10"
            placeholder="توضیح برای ارسال یا سفارش"
          />
        </div>
      </div>

      <div className="rounded-xl bg-bg-primary/60 p-4 text-sm">
        <div className="flex items-center justify-between gap-4">
          <span className="text-text-secondary">مبلغ قابل پرداخت (برآورد)</span>
          <span className="font-semibold tabular-nums text-price">{fa.format(subtotal)} تومان</span>
        </div>
        <p className="mt-2 text-[11px] leading-6 text-text-secondary">
          مبلغ نهایی در سرور بر اساس قیمت روز/فرمول محصول محاسبه و قبل از پرداخت ثبت می‌شود.
        </p>
      </div>

      <p className="text-xs leading-6 text-text-secondary">
        با ادامه، سفارش شما ثبت و برای پرداخت آنلاین هدایت می‌شوید.
        {isLoggedIn ? " سفارش در حساب کاربری شما نیز قابل مشاهده خواهد بود." : (
          <> برای پیگیری مهمان از صفحه <Link href="/track-order" className="text-deep-rose-gold hover:text-text-primary">پیگیری سفارش</Link> استفاده کنید.</>
        )}
      </p>

      <button
        type="submit"
        disabled={disabled}
        className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-deep-teal px-4 text-sm font-medium text-white transition-colors hover:bg-deep-rose-gold disabled:cursor-not-allowed disabled:opacity-55"
      >
        {pending ? "در حال انتقال به پرداخت..." : "ادامه و پرداخت آنلاین"}
      </button>
    </form>
  );
}
