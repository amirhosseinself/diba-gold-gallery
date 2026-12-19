"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useToast } from "@/components/providers/ToastProvider";

const SAVED_MESSAGES: Record<string, string> = {
  "1": "تغییرات با موفقیت ذخیره شد.",
  created: "آیتم جدید با موفقیت ایجاد شد.",
  updated: "تغییرات با موفقیت ذخیره شد.",
  products: "محصولات با موفقیت به‌روزرسانی شدند.",
  status: "وضعیت با موفقیت تغییر کرد.",
  stock: "موجودی با موفقیت ذخیره شد.",
};

const ERROR_MESSAGES: Record<string, string> = {
  stock: "موجودی کافی برای فعال‌سازی مجدد این سفارش وجود ندارد.",
  required: "لطفاً فیلدهای الزامی را تکمیل کنید.",
  slug: "اسلاگ نامعتبر است.",
  duplicate: "این مقدار تکراری است.",
  unknown: "عملیات ناموفق بود. دوباره تلاش کنید.",
  "has-products": "این دسته‌بندی دارای محصول است و قابل حذف نیست.",
  "has-children": "این دسته‌بندی زیرمجموعه دارد و قابل حذف نیست.",
  "self-parent": "دسته‌بندی نمی‌تواند والد خودش باشد.",
  "in-use": "این مورد در حال استفاده است و قابل حذف نیست.",
  "already-in-collection": "این محصول قبلاً در کالکشن بوده است.",
};

export function AdminActionToast() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const { show, dismiss } = useToast();
  const lastHandled = useRef<string>("");

  useEffect(() => {
    const saved = searchParams.get("saved");
    const deleted = searchParams.get("deleted");
    const error = searchParams.get("error");
    const key = `${pathname}|${saved ?? ""}|${deleted ?? ""}|${error ?? ""}`;

    // On any navigation/search change, clear lingering loading toasts.
    // (If we have a result to show, we dismiss then show the result.)
    if (key === lastHandled.current) return;

    if (!saved && !deleted && !error) {
      lastHandled.current = key;
      dismiss();
      return;
    }

    lastHandled.current = key;
    dismiss();
    if (error) {
      show(ERROR_MESSAGES[error] ?? "عملیات ناموفق بود.", "error");
    } else if (deleted) {
      show("آیتم با موفقیت حذف شد.", "success");
    } else if (saved) {
      show(SAVED_MESSAGES[saved] ?? "با موفقیت ذخیره شد.", "success");
    }

    const params = new URLSearchParams(searchParams.toString());
    params.delete("saved");
    params.delete("deleted");
    params.delete("error");
    const next = params.toString();
    router.replace(next ? `${pathname}?${next}` : pathname, { scroll: false });
  }, [searchParams, pathname, router, show, dismiss]);

  return null;
}
