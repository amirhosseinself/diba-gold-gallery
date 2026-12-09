import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function PATCH(req: Request) {
  const session = await getSession();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "فرمت ایمیل معتبر نیست." }, { status: 400 });
    }

    if (email) {
      const existing = await prisma.user.findFirst({
        where: { email, NOT: { id: session.user.id } },
        select: { id: true },
      });
      if (existing) {
        return NextResponse.json({ error: "این ایمیل قبلاً استفاده شده است." }, { status: 409 });
      }
    }

    await prisma.user.update({
      where: { id: session.user.id },
      data: {
        name: name || null,
        email: email || null,
      },
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("profile update error", error);
    return NextResponse.json({ error: "خطای سرور." }, { status: 500 });
  }
}
