import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency = "€"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency === "€" ? "EUR" : currency === "$" ? "USD" : "RUB",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(num: number): string {
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
  return num.toString();
}

export function calculateCompoundInterest(
  principal: number,
  monthly: number,
  rate: number,
  years: number
): { total: number; profit: number; data: { year: number; amount: number }[] } {
  const monthlyRate = rate / 100 / 12;
  const data: { year: number; amount: number }[] = [];
  let total = principal;

  for (let year = 1; year <= years; year++) {
    for (let month = 0; month < 12; month++) {
      total = total * (1 + monthlyRate) + monthly;
    }
    data.push({ year, amount: Math.round(total) });
  }

  return {
    total: Math.round(total),
    profit: Math.round(total - principal - monthly * 12 * years),
    data,
  };
}
