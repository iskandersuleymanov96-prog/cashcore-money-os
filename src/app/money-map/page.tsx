"use client";

import { useStore } from "@/lib/store";
import { MONEY_MAP_CATEGORIES, type MoneyMapItem } from "@/lib/types";
import { motion } from "framer-motion";
import {
  Banknote,
  TrendingUp,
  TrendingDown,
  Gem,
  AlertTriangle,
  Target,
  Rocket,
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Banknote,
  TrendingUp,
  TrendingDown,
  Gem,
  AlertTriangle,
  Target,
  Rocket,
};

function getItemsByCategory(items: MoneyMapItem[], category: MoneyMapItem["category"]) {
  return items.filter((i) => i.category === category);
}

function getTotal(items: MoneyMapItem[]) {
  return items.reduce((sum, i) => sum + i.amount, 0);
}

export default function MoneyMapPage() {
  const { moneyMapItems, incomes, expenses, goals, dailyActions } = useStore();

  const allItems: MoneyMapItem[] = [
    ...moneyMapItems,
    ...incomes.map((i) => ({
      id: i.id,
      category: "income" as const,
      title: i.title,
      amount: i.amount,
      currency: i.currency,
      description: i.description,
    })),
    ...expenses.map((e) => ({
      id: e.id,
      category: "expenses" as const,
      title: e.title,
      amount: e.amount,
      currency: e.currency,
      description: e.description,
    })),
    ...goals.map((g) => ({
      id: g.id,
      category: "goals" as const,
      title: g.title,
      amount: g.current_amount,
      currency: g.currency,
      description: `${Math.round((g.current_amount / g.target_amount) * 100)}% of target`,
    })),
    ...dailyActions
      .filter((a) => a.completed)
      .map((a) => ({
        id: a.id,
        category: "growth_actions" as const,
        title: a.title,
        amount: 1,
        currency: "pcs",
        description: a.category,
      })),
  ];

  const netWorth =
    getTotal(getItemsByCategory(allItems, "cash")) +
    getTotal(getItemsByCategory(allItems, "assets")) -
    getTotal(getItemsByCategory(allItems, "liabilities")) -
    getTotal(getItemsByCategory(allItems, "expenses"));

  const monthlyIncome = getTotal(getItemsByCategory(allItems, "income"));
  const monthlyExpenses = getTotal(getItemsByCategory(allItems, "expenses"));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Money Map</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Визуальная карта всех твоих денег, активов и целей
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="glass-card rounded-xl p-4">
          <div className="text-xs text-muted-foreground mb-1">Чистый капитал</div>
          <div className="text-xl font-bold text-gradient-green">
            {netWorth.toLocaleString()} €
          </div>
        </div>
        <div className="glass-card rounded-xl p-4">
          <div className="text-xs text-muted-foreground mb-1">Доходы / мес</div>
          <div className="text-xl font-bold text-gradient-green">
            {monthlyIncome.toLocaleString()} €
          </div>
        </div>
        <div className="glass-card rounded-xl p-4">
          <div className="text-xs text-muted-foreground mb-1">Расходы / мес</div>
          <div className="text-xl font-bold text-destructive">
            {monthlyExpenses.toLocaleString()} €
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {MONEY_MAP_CATEGORIES.map((cat) => {
          const Icon = iconMap[cat.icon];
          const items = getItemsByCategory(allItems, cat.value);
          const total = getTotal(items);

          return (
            <motion.div
              key={cat.value}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="glass-card rounded-xl p-5"
              style={{ borderTop: `3px solid ${cat.color}` }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${cat.color}15` }}
                >
                  {Icon && <Icon className="w-4.5 h-4.5" style={{ color: cat.color }} />}
                </div>
                <div>
                  <h3 className="font-semibold text-sm">{cat.label}</h3>
                  <div className="text-xs text-muted-foreground">
                    {items.length} {items.length === 1 ? "item" : "items"}
                  </div>
                </div>
                <div className="ml-auto text-right">
                  <div className="font-bold text-sm" style={{ color: cat.color }}>
                    {total.toLocaleString()} {items[0]?.currency || "€"}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                {items.length === 0 ? (
                  <div className="text-xs text-muted-foreground/50 italic py-2">
                    Нет элементов
                  </div>
                ) : (
                  items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between py-1.5 px-2 rounded-lg hover:bg-secondary/50 transition-colors"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-medium truncate">{item.title}</div>
                        {item.description && (
                          <div className="text-[10px] text-muted-foreground truncate">
                            {item.description}
                          </div>
                        )}
                      </div>
                      <div className="text-xs font-semibold ml-2 whitespace-nowrap" style={{ color: cat.color }}>
                        {item.amount.toLocaleString()} {item.currency}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
