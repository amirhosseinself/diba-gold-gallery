"use client";

import { createContext, useCallback, useContext } from "react";
import { Toaster, toast } from "sonner";

type ToastType = "success" | "error";

type ToastContextValue = {
  show: (message: string, type?: ToastType) => void;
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
      duration: 2800,
      style: {
        ...baseToastStyle,
        background: type === "error" ? "#d32f2f" : "#405454",
        color: "#ffffff",
        border: "1px solid rgba(255, 255, 255, 0.14)",
      },
    };

    if (type === "error") toast.error(message, options);
    else toast.success(message, options);
  }, []);

  return (
    <ToastContext.Provider value={{ show }}>
      {children}
      <Toaster
        position="bottom-center"
        dir="rtl"
        closeButton
        gap={8}
        offset={16}
        toastOptions={{ className: "font-sans" }}
      />
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}
