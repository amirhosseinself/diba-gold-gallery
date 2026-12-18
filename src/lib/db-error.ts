export function isDatabaseConnectionError(error: unknown): boolean {
  if (error instanceof Error) {
    const msg = error.message.toLowerCase();
    return (
      msg.includes("can't reach database server") ||
      msg.includes("connection refused") ||
      msg.includes("connection terminated") ||
      msg.includes("econnrefused") ||
      msg.includes("econnreset") ||
      msg.includes("epipe") ||
      msg.includes("connect etimedout") ||
      msg.includes("database server") ||
      msg.includes("prismaclientknownrequesterror") ||
      msg.includes("prismaclientinitializationerror")
    );
  }
  return false;
}

export function getDatabaseErrorMessage(error: unknown): string {
  if (isDatabaseConnectionError(error)) {
    return "اتصال به پایگاه داده برقرار نیست. لطفاً بعداً دوباره تلاش کنید یا با پشتیبانی تماس بگیرید.";
  }
  return "خطایی در دریافت اطلاعات رخ داده است. لطفاً دوباره تلاش کنید.";
}