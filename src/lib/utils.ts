import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { ScenarioTemplate, MoneyStatus } from "./types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface ScenarioTemplateConfig {
  name: string;
  defaultItems: { label: string; amount: number; frequency: "monthly" | "weekly" | "yearly" }[];
  defaultProbability: number;
  description: string;
}

export const SCENARIO_TEMPLATE_CONFIGS: Record<ScenarioTemplate, ScenarioTemplateConfig> = {
  quick_money: {
    name: "Быстрые деньги",
    description: "Быстрая генерация наличных",
    defaultItems: [
      { label: "Фриланс проект", amount: 1500, frequency: "monthly" },
      { label: "Консультация", amount: 500, frequency: "monthly" },
    ],
    defaultProbability: 80,
  },
  medium_income: {
    name: "Средний доход",
    description: "Стабильный средний доход",
    defaultItems: [
      { label: "Клиент 1", amount: 2000, frequency: "monthly" },
      { label: "Клиент 2", amount: 1500, frequency: "monthly" },
      { label: "Клиент 3", amount: 1000, frequency: "monthly" },
    ],
    defaultProbability: 65,
  },
  subscription: {
    name: "Подписочная модель",
    description: "Рекуррентный доход",
    defaultItems: [
      { label: "SaaS подписки", amount: 2000, frequency: "monthly" },
      { label: "Контент подписка", amount: 800, frequency: "monthly" },
    ],
    defaultProbability: 50,
  },
  high_ticket: {
    name: "Клиенты high-ticket",
    description: "Премиум клиенты",
    defaultItems: [
      { label: "Клиент A", amount: 5000, frequency: "monthly" },
      { label: "Клиент B", amount: 3000, frequency: "monthly" },
    ],
    defaultProbability: 40,
  },
  investment: {
    name: "Инвестиционный сценарий",
    description: "Рост капитала",
    defaultItems: [
      { label: "Дивиденды", amount: 500, frequency: "monthly" },
      { label: "Прирост капитала", amount: 1000, frequency: "yearly" },
    ],
    defaultProbability: 55,
  },
  debt_relief: {
    name: "Долговая разгрузка",
    description: "Снижение пассивов",
    defaultItems: [
      { label: "Экономия на подписках", amount: 200, frequency: "monthly" },
      { label: "Дополнительный доход", amount: 1500, frequency: "monthly" },
    ],
    defaultProbability: 70,
  },
};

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

export function calculateMoneyStatus(totalIncome: number, totalExpenses: number, savingsRate: number): MoneyStatus {
  if (totalExpenses > totalIncome) return 'chaos';
  if (savingsRate < 10) return 'risk';
  if (savingsRate >= 30) return 'growth';
  return 'normal';
}

export const MONEY_STATUS_CONFIG: Record<MoneyStatus, { label: string; color: string; bg: string; description: string }> = {
  growth: { label: 'Рост', color: '#22C55E', bg: 'bg-primary/10', description: 'Капитал растёт' },
  normal: { label: 'Норма', color: '#3B82F6', bg: 'bg-chart-3/10', description: 'Всё стабильно' },
  risk: { label: 'Риск', color: '#F59E0B', bg: 'bg-yellow-500/10', description: 'Расходы приближаются к доходам' },
  chaos: { label: 'Хаос', color: '#EF4444', bg: 'bg-destructive/10', description: 'Расходы превышают доходы' },
};

export function calculateGoalPath(target: number, current: number, deadline?: string) {
  const remaining = target - current;
  if (remaining <= 0) return { remaining: 0, perDay: 0, perWeek: 0, perMonth: 0, daysLeft: 0 };
  if (!deadline) return { remaining, perDay: 0, perWeek: 0, perMonth: 0, daysLeft: 0 };
  const deadlineDate = new Date(deadline);
  const today = new Date();
  const daysLeft = Math.max(Math.ceil((deadlineDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)), 1);
  const perDay = remaining / daysLeft;
  return {
    remaining,
    perDay: Math.ceil(perDay),
    perWeek: Math.ceil(perDay * 7),
    perMonth: Math.ceil(perDay * 30),
    daysLeft,
  };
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
