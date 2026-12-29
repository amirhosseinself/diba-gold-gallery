import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { AdminLoginForm } from "./AdminLoginForm";

export const instant = false;

export default async function AdminLoginPage() {
  const session = await getSession();
  if ((session?.user as { role?: string } | undefined)?.role === "admin") {
    redirect("/admin");
  }

  return (
    <Suspense fallback={<div className="min-h-[60vh]" />}>
      <AdminLoginForm />
    </Suspense>
  );
}
