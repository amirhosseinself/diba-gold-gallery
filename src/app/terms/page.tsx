import Link from "next/link";

export const metadata = {
  title: "قوانین و مقررات",
  description: "قوانین و مقررات استفاده از وب‌سایت و خرید از گالری طلای دیبا.",
};

const sections = [
  {
    title: "کلیات",
    body: [
      "استفاده از وب‌سایت گالری طلای دیبا و ثبت سفارش به منزله مطالعه و پذیرش این قوانین است.",
      "دیبا می‌تواند در صورت نیاز این قوانین را به‌روزرسانی کند. نسخه منتشرشده در این صفحه ملاک است.",
    ],
  },
  {
    title: "ثبت سفارش و خرید",
    body: [
      "ثبت سفارش زمانی قطعی می‌شود که اطلاعات تماس، گیرنده و آدرس به‌صورت کامل و صحیح وارد شده باشد.",
      "قیمت نهایی هر محصول در سبد خرید و صفحه تسویه‌حساب نمایش داده می‌شود و بر اساس اطلاعات ثبت‌شده همان محصول محاسبه می‌گردد.",
      "در صورت بروز مغایرت فاحش قیمت یا موجودی (ناشی از خطای سیستمی)، قبل از پردازش نهایی با خریدار هماهنگی انجام می‌شود.",
    ],
  },
  {
    title: "پرداخت و ارسال",
    body: [
      "پرداخت سفارش از طریق روش‌های فعال اعلام‌شده در سایت انجام می‌شود. زمان ارسال پس از تأیید سفارش و پرداخت اعلام خواهد شد.",
      "مسئولیت تأخیر ناشی از ارائه آدرس نادرست یا عدم دسترسی گیرنده بر عهده خریدار است.",
    ],
  },
  {
    title: "بازگشت کالا و پشتیبانی",
    body: [
      "شرایط بازگشت کالا مطابق صفحه «بازگشت کالا» است. برای پیگیری، شماره سفارش و اطلاعات تماس ثبت‌شده لازم است.",
      "در صورت وجود هرگونه ایراد یا مغایرت، خریدار می‌تواند از طریق کانال‌های تماس اعلام‌شده در سایت با پشتیبانی در ارتباط باشد.",
    ],
  },
  {
    title: "حریم خصوصی و اطلاعات کاربران",
    body: [
      "اطلاعات کاربران مطابق صفحه «حریم خصوصی» نگهداری و فقط برای پردازش سفارش، پشتیبانی و اطلاع‌رسانی استفاده می‌شود.",
      "کاربر متعهد است از اطلاعات ورود حساب کاربری خود محافظت کند و مسئولیت استفاده از حساب بر عهده اوست.",
    ],
  },
  {
    title: "مالکیت معنوی",
    body: [
      "تمامی تصاویر، متون، طراحی و محتوای این وب‌سایت متعلق به گالری طلای دیبا است و هرگونه استفاده بدون مجوز کتبی مجاز نیست.",
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <nav aria-label="مسیر صفحه" className="mb-6 text-xs text-text-secondary">
        <Link href="/" className="hover:text-deep-rose-gold">
          خانه
        </Link>
        <span aria-hidden="true"> / </span>
        <span className="text-text-primary">قوانین و مقررات</span>
      </nav>

      <h1 className="font-serif text-2xl font-semibold text-text-primary sm:text-3xl">
        قوانین و مقررات
      </h1>
      <p className="mt-3 text-sm leading-7 text-text-secondary">
        این صفحه شرایط استفاده از وب‌سایت و خرید از گالری طلای دیبا را توضیح می‌دهد.
        لطفاً پیش از ثبت سفارش، آن را مطالعه کنید.
      </p>

      <div className="mt-6 space-y-4">
        {sections.map((section) => (
          <section
            key={section.title}
            className="rounded-2xl border border-border bg-surface p-6"
          >
            <h2 className="text-base font-semibold text-text-primary">{section.title}</h2>
            <div className="mt-2 space-y-2 text-sm leading-8 text-text-secondary">
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <p className="mt-6 text-xs leading-6 text-text-secondary">
        سوالی دارید؟ از صفحه{" "}
        <Link href="/contact" className="text-deep-rose-gold underline-offset-4 hover:underline">
          تماس با ما
        </Link>{" "}
        یا{" "}
        <Link href="/faq" className="text-deep-rose-gold underline-offset-4 hover:underline">
          سوالات متداول
        </Link>{" "}
        با ما در ارتباط باشید.
      </p>
    </div>
  );
}
