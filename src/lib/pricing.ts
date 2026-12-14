export const DEFAULT_PROFIT_PERCENT = 7;
export const DEFAULT_TAX_PERCENT = 10;

export type PriceBreakdown = {
  goldPerGram: number;
  weightGram: number;
  makingPercent: number;
  profitPercent: number;
  taxPercent: number;
  goldValue: number;
  makingCharge: number;
  profit: number;
  tax: number;
  total: number;
};

/**
 * فرمول قیمت طلا:
 * قیمت نهایی = ارزش طلای خام + اجرت ساخت + سود + مالیات
 * ارزش طلای خام = قیمت هر گرم طلای ۱۸ عیار × وزن خالص
 * اجرت ساخت = ارزش طلای خام × درصد اجرت ساخت
 * سود = ارزش طلای خام × درصد سود (پیش‌فرض ۷٪)
 * مالیات = (اجرت ساخت + سود) × درصد مالیات (پیش‌فرض ۱۰٪)
 */
export function calcProductPrice({
  goldPerGram,
  weightGram,
  makingPercent,
  profitPercent = DEFAULT_PROFIT_PERCENT,
  taxPercent = DEFAULT_TAX_PERCENT,
}: {
  goldPerGram: number;
  weightGram: number;
  makingPercent: number;
  profitPercent?: number;
  taxPercent?: number;
}): PriceBreakdown {
  const safeGold = Number.isFinite(goldPerGram) ? Math.max(0, goldPerGram) : 0;
  const safeWeight = Number.isFinite(weightGram) ? Math.max(0, weightGram) : 0;
  const safeMaking = Number.isFinite(makingPercent) ? Math.max(0, makingPercent) : 0;
  const safeProfit = Number.isFinite(profitPercent) ? Math.max(0, profitPercent) : 0;
  const safeTax = Number.isFinite(taxPercent) ? Math.max(0, taxPercent) : 0;

  const goldValue = Math.round(safeGold * safeWeight);
  const makingCharge = Math.round((goldValue * safeMaking) / 100);
  const profit = Math.round((goldValue * safeProfit) / 100);
  const tax = Math.round(((makingCharge + profit) * safeTax) / 100);
  const total = goldValue + makingCharge + profit + tax;

  return {
    goldPerGram: safeGold,
    weightGram: safeWeight,
    makingPercent: safeMaking,
    profitPercent: safeProfit,
    taxPercent: safeTax,
    goldValue,
    makingCharge,
    profit,
    tax,
    total,
  };
}

export function roundToman(amount: number): number {
  // round to nearest 1000 toman for cleaner display
  return Math.round(amount / 1000) * 1000;
}
