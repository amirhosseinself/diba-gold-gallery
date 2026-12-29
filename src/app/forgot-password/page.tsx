import type { Metadata } from "next";
import { Suspense } from "react";
import { ForgotPasswordForm } from "./ForgotPasswordForm";

export const metadata: Metadata = {
  title: "بازیابی رمز عبور",
  robots: { index: false, follow: false },
};

export default function ForgotPasswordPage() {
  return (
    <Suspense fallback={<div className="min-h-[70vh] bg-bg-secondary" />}>
      <ForgotPasswordForm />
    </Suspense>
  );
}
