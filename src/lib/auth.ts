import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export function getSession() {
  return getServerSession(authOptions);
}

/**
 * Guard for admin server actions. The proxy protects the routes, but server
 * actions must not rely on that alone: verify the role on every mutation.
 */
export async function requireAdmin() {
  const session = await getSession();
  const role = (session?.user as { role?: string } | undefined)?.role;
  if (role !== "admin") {
    redirect("/admin/login");
  }
  return session!;
}
