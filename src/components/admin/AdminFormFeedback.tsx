"use client";

import { useEffect } from "react";
import { useToast } from "@/components/providers/ToastProvider";

function labelForSubmitter(el: HTMLElement | null): string {
  if (!el) return "در حال انجام درخواست...";
  const text = (el.getAttribute("data-loading-label") || el.textContent || "").trim();
  if (!text) return "در حال انجام درخواست...";
  if (text.includes("حذف")) return "در حال حذف...";
  if (text.includes("ذخیره")) return "در حال ذخیره تغییرات...";
  if (text.includes("افزودن")) return "در حال افزودن...";
  if (text.includes("انتشار") || text.includes("پیش")) return "در حال تغییر وضعیت...";
  if (text.includes("ورود") || text.includes("تایید")) return "در حال ارسال...";
  return "در حال انجام درخواست...";
}

export function AdminFormFeedback() {
  const { show } = useToast();

  useEffect(() => {
    function onSubmit(e: Event) {
      const form = e.target as HTMLFormElement | null;
      if (!form || !(form instanceof HTMLFormElement)) return;
      if (form.dataset.noLoadingToast === "true") return;
      if (e.defaultPrevented) return;
      // avoid duplicate when React re-renders / strict mode quirks
      if (form.dataset.loadingToastShown === "true") return;
      form.dataset.loadingToastShown = "true";
      window.setTimeout(() => { form.dataset.loadingToastShown = "false"; }, 1500);

      const submitter = (e as SubmitEvent).submitter as HTMLElement | null;
      show(labelForSubmitter(submitter), "loading");
    }

    document.addEventListener("submit", onSubmit, true);
    return () => document.removeEventListener("submit", onSubmit, true);
  }, [show]);

  return null;
}
