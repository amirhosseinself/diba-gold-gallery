export const PROFIT_PERCENT = 7;
export const TAX_PERCENT = 10;

export type PriceBreakdown = {
  goldPerGram: number;
  weightGram: number;
  makingPercent: number;
  goldValue: number;
  makingCharge: number;
  profit: number;
  tax: number;
  total: number;
};

/**
 * فرمول قیمت طلا:
 * قیمت نهایی = ارزش طلای خام + اجرت ساخت + سود + مالیات
 * ارزش طلای خام = قیمت لحظه‌ای هر گرم × وزن خالص
 * اجرت ساخت = ارزش طلای خام × درصد اجرت
 * سود = ارزش طلای خام × 7%
 * مالیات = 10% × (اجرت ساخت + سود)
 */
export function calcProductPrice({
  goldPerGram,
  weightGram,
  makingPercent,
}: {
  goldPerGram: number;
  weightGram: number;
  makingPercent: number;
}): PriceBreakdown {
  const safeGold = Number.isFinite(goldPerGram) ? Math.max(0, goldPerGram) : 0;
  const safeWeight = Number.isFinite(weightGram) ? Math.max(0, weightGram) : 0;
  const safeMaking = Number.isFinite(makingPercent) ? Math.max(0, makingPercent) : 0;

  const goldValue = Math.round(safeGold * safeWeight);
  const makingCharge = Math.round((goldValue * safeMaking) / 100);
  const profit = Math.round((goldValue * PROFIT_PERCENT) / 100);
  const tax = Math.round(((makingCharge + profit) * TAX_PERCENT) / 100);
  const total = goldValue + makingCharge + profit + tax;

  return { goldPerGram: safeGold, weightGram: safeWeight, makingPercent: safeMaking, goldValue, makingCharge, profit, tax, total };
}

export function roundToman(amount: number): number {
  // round to nearest 1000 toman for cleaner display
  return Math.round(amount / 1000) * 1000;
}
