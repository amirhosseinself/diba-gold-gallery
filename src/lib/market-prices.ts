export type MarketPrice = {
  symbol: string;
  nameFa: string;
  price: number; // toman (IRT) in latest-toman source values; see unit/currency
  currency: string;
  unit: string;
  change: number | null;
  changePct: number | null;
  timestampJalali: string | null;
  stale: boolean;
};

export type GoldMarketSnapshot = {
  gold18k?: MarketPrice;
  gold24k?: MarketPrice;
  coinEmami?: MarketPrice;
  coinBahar?: MarketPrice;
  coinHalf?: MarketPrice;
  coinQuarter?: MarketPrice;
  coinGram?: MarketPrice;
  updatedAt: string | null;
  source: string;
};

const SOURCE_URL =
  "https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/latest-toman.json";

const WANTED = [
  "GOLD_18K_IRR",
  "GOLD_24K_IRR",
  "COIN_EMAMI_IRR",
  "COIN_BAHAR_IRR",
  "COIN_HALF_IRR",
  "COIN_QUARTER_IRR",
  "COIN_GRAMI_IRR",
] as const;

function toNum(v: unknown): number | null {
  return typeof v === "number" && Number.isFinite(v) ? v : null;
}

function mapItem(raw: any): MarketPrice | null {
  const symbol = typeof raw?.symbol === "string" ? raw.symbol : "";
  const price = toNum(raw?.price);
  if (!symbol || price == null) return null;
  return {
    symbol,
    nameFa: typeof raw?.name_fa === "string" ? raw.name_fa : symbol,
    price,
    currency: typeof raw?.currency === "string" ? raw.currency : "IRT",
    unit: typeof raw?.unit === "string" ? raw.unit : "",
    change: toNum(raw?.change),
    changePct: toNum(raw?.change_pct),
    timestampJalali: typeof raw?.timestamp_jalali === "string" ? raw.timestamp_jalali : null,
    stale: raw?.stale === true,
  };
}

export async function getGoldMarketSnapshot(): Promise<GoldMarketSnapshot> {
  try {
    const res = await fetch(SOURCE_URL, { next: { revalidate: 300 } });
    if (!res.ok) throw new Error(`market fetch ${res.status}`);
    const json = await res.json();
    const categories = json?.data?.categories ?? {};
    const items: any[] = [...(categories.gold ?? []), ...(categories.coin ?? [])];
    const bySymbol = new Map<string, MarketPrice>();
    for (const it of items) {
      if (WANTED.includes(it?.symbol)) {
        const m = mapItem(it);
        if (m) bySymbol.set(m.symbol, m);
      }
    }
    return {
      gold18k: bySymbol.get("GOLD_18K_IRR"),
      gold24k: bySymbol.get("GOLD_24K_IRR"),
      coinEmami: bySymbol.get("COIN_EMAMI_IRR"),
      coinBahar: bySymbol.get("COIN_BAHAR_IRR"),
      coinHalf: bySymbol.get("COIN_HALF_IRR"),
      coinQuarter: bySymbol.get("COIN_QUARTER_IRR"),
      coinGram: bySymbol.get("COIN_GRAMI_IRR"),
      updatedAt: typeof json?.data?.generated_at_jalali === "string" ? json.data.generated_at_jalali : null,
      source: "iran-market.github.io",
    };
  } catch {
    return { updatedAt: null, source: "iran-market.github.io" };
  }
}

export async function getGold18kPricePerGram(): Promise<number | null> {
  const snapshot = await getGoldMarketSnapshot();
  return snapshot.gold18k?.price ?? null;
}

export function formatToman(price: number): string {
  return new Intl.NumberFormat("fa-IR").format(Math.round(price));
}
