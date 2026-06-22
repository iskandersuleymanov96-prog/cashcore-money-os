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

export function exportToCSV(data: Record<string, unknown>[], filename: string) {
  if (data.length === 0) return;
  const headers = Object.keys(data[0]);
  const escape = (val: unknown) => {
    const str = String(val ?? "");
    return str.includes(",") || str.includes('"') || str.includes("\n")
      ? `"${str.replace(/"/g, '""')}"`
      : str;
  };
  const csv = [headers.join(","), ...data.map((row) => headers.map((h) => escape(row[h])).join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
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
