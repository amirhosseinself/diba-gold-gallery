"use client";

import { createContext, useCallback, useContext } from "react";
import { Toaster, toast } from "sonner";

type ToastType = "success" | "error" | "loading";

type ToastContextValue = {
  show: (message: string, type?: ToastType) => string | number;
  dismiss: (id?: string | number) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

const baseToastStyle = {
  fontFamily: "var(--font-sans)",
  borderRadius: "0.75rem",
  fontSize: "0.875rem",
  padding: "0.75rem 1rem",
  boxShadow: "0 16px 40px -20px rgba(64, 84, 84, 0.5)",
} as const;

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const show = useCallback((message: string, type: ToastType = "success") => {
    const options = {
      duration: type === "loading" ? 12000 : 2800,
      style: {
        ...baseToastStyle,
        background: type === "error" ? "#d32f2f" : type === "loading" ? "#4b5563" : "#405454",
        color: "#ffffff",
        border: "1px solid rgba(255, 255, 255, 0.14)",
      },
    };

    if (type === "error") return toast.error(message, options);
    if (type === "loading") return toast.loading(message, options);
    return toast.success(message, options);
  }, []);

  const dismiss = useCallback((id?: string | number) => {
    toast.dismiss(id);
  }, []);

  return (
    <ToastContext.Provider value={{ show, dismiss }}>
      {children}
      <Toaster
        position="bottom-center"
        dir="rtl"
        closeButton
        gap={8}
        toastOptions={{
          style: baseToastStyle,
          className: "font-sans",
        }}
      />
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside ToastProvider");
  return ctx;
}
