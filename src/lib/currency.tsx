import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type CurrencyCode = "USD" | "EUR" | "GBP" | "EGP" | "SAR" | "AED" | "KWD";

export const CURRENCIES: Record<CurrencyCode, { symbol: string; symbolAr: string; rate: number; name: string }> = {
  USD: { symbol: "$", symbolAr: "$", rate: 1, name: "US Dollar" },
  EUR: { symbol: "€", symbolAr: "€", rate: 0.92, name: "Euro" },
  GBP: { symbol: "£", symbolAr: "£", rate: 0.79, name: "British Pound" },
  EGP: { symbol: "E£", symbolAr: "ج.م", rate: 49, name: "Egyptian Pound" },
  SAR: { symbol: "SAR", symbolAr: "ر.س", rate: 3.75, name: "Saudi Riyal" },
  AED: { symbol: "AED", symbolAr: "د.إ", rate: 3.67, name: "UAE Dirham" },
  KWD: { symbol: "KWD", symbolAr: "د.ك", rate: 0.31, name: "Kuwaiti Dinar" },
};

type Ctx = {
  code: CurrencyCode;
  setCode: (c: CurrencyCode) => void;
  format: (usd: number, lang?: "en" | "ar") => string;
};

const CurCtx = createContext<Ctx | null>(null);

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [code, setCodeState] = useState<CurrencyCode>("USD");

  useEffect(() => {
    const saved = typeof window !== "undefined" ? (localStorage.getItem("jamaly.cur") as CurrencyCode | null) : null;
    if (saved && CURRENCIES[saved]) setCodeState(saved);
  }, []);

  const setCode = (c: CurrencyCode) => {
    setCodeState(c);
    try { localStorage.setItem("jamaly.cur", c); } catch {}
  };

  const format = (usd: number, lang: "en" | "ar" = "en") => {
    const { rate, symbol, symbolAr } = CURRENCIES[code];
    const value = usd * rate;
    const decimals = code === "KWD" ? 3 : code === "EGP" || code === "SAR" || code === "AED" ? 0 : 2;
    const formatted = value.toLocaleString(lang === "ar" ? "ar-EG" : "en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
    const sym = lang === "ar" ? symbolAr : symbol;
    return lang === "ar" ? `${formatted} ${sym}` : `${sym}${formatted}`;
  };

  return <CurCtx.Provider value={{ code, setCode, format }}>{children}</CurCtx.Provider>;
}

export function useCurrency() {
  const ctx = useContext(CurCtx);
  if (!ctx) throw new Error("useCurrency must be inside CurrencyProvider");
  return ctx;
}
