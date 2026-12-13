import { randomBytes } from "crypto";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";

const MAX_BYTES = 6 * 1024 * 1024; // 6MB
const MIME_EXT: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
};

function unauthorized() {
  return NextResponse.json({ error: "دسترسی غیرمجاز." }, { status: 401 });
}

export async function POST(request: Request) {
  const session = await getSession();
  const role = (session?.user as { role?: string } | undefined)?.role;
  if (role !== "admin") return unauthorized();

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "فرم آپلود نامعتبر است." }, { status: 400 });
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "فایلی برای آپلود انتخاب نشده است." }, { status: 400 });
  }

  const ext = MIME_EXT[file.type];
  if (!ext) {
    return NextResponse.json(
      { error: "فرمت مجاز: JPG، PNG، WebP یا AVIF." },
      { status: 400 }
    );
  }
  if (file.size <= 0 || file.size > MAX_BYTES) {
    return NextResponse.json(
      { error: "حجم تصویر باید بین ۱ بایت و ۶ مگابایت باشد." },
      { status: 400 }
    );
  }

  try {
    const buffer = Buffer.from(await file.arrayBuffer());
    const now = new Date();
    const folder = path.join(
      "uploads",
      String(now.getFullYear()),
      String(now.getMonth() + 1).padStart(2, "0")
    );
    const absoluteDir = path.join(process.cwd(), "public", folder);
    await mkdir(absoluteDir, { recursive: true });

    const filename = `${Date.now().toString(36)}-${randomBytes(5).toString("hex")}.${ext}`;
    await writeFile(path.join(absoluteDir, filename), buffer);

    const url = `/${folder.split(path.sep).join("/")}/${filename}`;
    return NextResponse.json({ url });
  } catch (error) {
    console.error("upload failed", error);
    return NextResponse.json(
      { error: "ذخیره تصویر روی سرور ناموفق بود. دسترسی پوشه public را بررسی کنید." },
      { status: 500 }
    );
  }
}
