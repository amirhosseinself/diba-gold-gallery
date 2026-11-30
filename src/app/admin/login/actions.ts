"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function loginAdmin(formData: FormData) {
  const password = String(formData.get("password") ?? "");
  const expected = process.env.ADMIN_PASSWORD ?? "";
  const token = process.env.ADMIN_SESSION_TOKEN ?? "";
  if (!expected || !token || password !== expected) {
    return;
  }
  const cookieStore = await cookies();
  cookieStore.set("admin_session", token, { httpOnly: true, path: "/", sameSite: "lax" });
  redirect("/admin");
}