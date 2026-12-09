import { Suspense } from "react";
import { RegisterForm } from "./RegisterForm";

export const metadata = { title: "ثبت‌نام" };

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="min-h-[70vh] bg-bg-secondary" />}>
      <RegisterForm />
    </Suspense>
  );
}
