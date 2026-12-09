import { NextRequest, NextResponse } from "next/server";
import { sendOtp, verifyOtp, OtpError } from "@/lib/otp";

export async function POST(req: NextRequest) {
  try {
    const { action, phone, otp } = await req.json();

    if (action === "send") {
      if (!phone) {
        return NextResponse.json({ error: "شماره موبایل الزامی است." }, { status: 400 });
      }
      const meta = await sendOtp(phone);
      return NextResponse.json({ message: "کد تایید ارسال شد.", ...meta }, { status: 200 });
    }

    if (action === "verify") {
      if (!phone || !otp) {
        return NextResponse.json({ error: "شماره موبایل و کد تایید الزامی است." }, { status: 400 });
      }
      const isValid = await verifyOtp(phone, otp);
      if (isValid) {
        return NextResponse.json({ message: "کد تایید معتبر است." }, { status: 200 });
      }
      return NextResponse.json({ error: "کد تایید نامعتبر یا منقضی شده است." }, { status: 400 });
    }

    return NextResponse.json({ error: "درخواست نامعتبر است." }, { status: 400 });
  } catch (error) {
    if (error instanceof OtpError) {
      return NextResponse.json(
        { error: error.message, code: error.code, retryAfterSec: error.retryAfterSec },
        { status: error.status, headers: error.retryAfterSec ? { "Retry-After": String(error.retryAfterSec) } : undefined }
      );
    }
    console.error("OTP API Error:", error);
    return NextResponse.json({ error: "خطای سرور." }, { status: 500 });
  }
}
