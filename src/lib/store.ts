import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  Income,
  Expense,
  Goal,
  Scenario,
  DailyAction,
  Settings,
  MoneyMapItem,
} from "./types";

interface AppState {
  incomes: Income[];
  expenses: Expense[];
  goals: Goal[];
  scenarios: Scenario[];
  dailyActions: DailyAction[];
  moneyMapItems: MoneyMapItem[];
  settings: Settings;

  addIncome: (income: Omit<Income, "id" | "user_id" | "created_at">) => void;
  removeIncome: (id: string) => void;
  addExpense: (expense: Omit<Expense, "id" | "user_id" | "created_at">) => void;
  removeExpense: (id: string) => void;
  addGoal: (goal: Omit<Goal, "id" | "user_id" | "created_at">) => void;
  updateGoal: (id: string, updates: Partial<Goal>) => void;
  removeGoal: (id: string) => void;
  addScenario: (scenario: Omit<Scenario, "id" | "user_id" | "created_at">) => void;
  removeScenario: (id: string) => void;
  toggleDailyAction: (id: string) => void;
  addDailyAction: (action: Omit<DailyAction, "id" | "user_id" | "created_at">) => void;
  removeDailyAction: (id: string) => void;
  addMoneyMapItem: (item: Omit<MoneyMapItem, 'id'>) => void;
  removeMoneyMapItem: (id: string) => void;
}

const generateId = () => Math.random().toString(36).substring(2, 15);

const now = new Date();
const thisMonth = now.toISOString().slice(0, 7);

const mockIncomes: Income[] = [
  { id: generateId(), user_id: "1", title: "Client Project — Web App", amount: 4500, currency: "€", category: "clients", status: "received", date: `${thisMonth}-05`, created_at: new Date().toISOString() },
  { id: generateId(), user_id: "1", title: "AI Consulting Session", amount: 1200, currency: "€", category: "consulting", status: "received", date: `${thisMonth}-10`, created_at: new Date().toISOString() },
  { id: generateId(), user_id: "1", title: "Freelance Design Work", amount: 800, currency: "€", category: "freelance", status: "received", date: `${thisMonth}-12`, created_at: new Date().toISOString() },
  { id: generateId(), user_id: "1", title: "Content Sponsorship", amount: 500, currency: "€", category: "content", status: "expected", date: `${thisMonth}-20`, created_at: new Date().toISOString() },
  { id: generateId(), user_id: "1", title: "SaaS Revenue", amount: 350, currency: "€", category: "business", status: "received", date: `${thisMonth}-01`, created_at: new Date().toISOString() },
  { id: generateId(), user_id: "1", title: "Music Licensing", amount: 200, currency: "€", category: "music", status: "overdue", date: `${thisMonth}-15`, created_at: new Date().toISOString() },
];

const mockExpenses: Expense[] = [
  { id: generateId(), user_id: "1", title: "Rent", amount: 1200, currency: "€", category: "housing", expense_type: "liability", date: `${thisMonth}-01`, created_at: new Date().toISOString() },
  { id: generateId(), user_id: "1", title: "Groceries", amount: 350, currency: "€", category: "food", expense_type: "neutral", date: `${thisMonth}-03`, created_at: new Date().toISOString() },
  { id: generateId(), user_id: "1", title: "Transport Card", amount: 80, currency: "€", category: "transport", expense_type: "neutral", date: `${thisMonth}-01`, created_at: new Date().toISOString() },
  { id: generateId(), user_id: "1", title: "Figma Pro", amount: 15, currency: "€", category: "subscriptions", expense_type: "asset", date: `${thisMonth}-01`, created_at: new Date().toISOString() },
  { id: generateId(), user_id: "1", title: "Online Course", amount: 200, currency: "€", category: "education", expense_type: "asset", date: `${thisMonth}-05`, created_at: new Date().toISOString() },
  { id: generateId(), user_id: "1", title: "New Monitor", amount: 600, currency: "€", category: "equipment", expense_type: "asset", date: `${thisMonth}-08`, created_at: new Date().toISOString() },
  { id: generateId(), user_id: "1", title: "Ads Campaign", amount: 150, currency: "€", category: "marketing", expense_type: "neutral", date: `${thisMonth}-10`, created_at: new Date().toISOString() },
  { id: generateId(), user_id: "1", title: "Gym", amount: 50, currency: "€", category: "entertainment", expense_type: "neutral", date: `${thisMonth}-01`, created_at: new Date().toISOString() },
];

const mockGoals: Goal[] = [
  { id: generateId(), user_id: "1", title: "Emergency Fund", target_amount: 10000, current_amount: 6500, currency: "€", deadline: "2026-12-31", created_at: new Date().toISOString() },
  { id: generateId(), user_id: "1", title: "New Laptop Fund", target_amount: 3000, current_amount: 1800, currency: "€", deadline: "2026-09-01", created_at: new Date().toISOString() },
  { id: generateId(), user_id: "1", title: "Investment Portfolio", target_amount: 50000, current_amount: 12000, currency: "€", created_at: new Date().toISOString() },
];

const mockScenarios: Scenario[] = [
  {
    id: generateId(), user_id: "1", name: "Scenario A — 3 Clients", probability: 75,
    items: [
      { label: "Client 1", amount: 2000, frequency: "monthly" },
      { label: "Client 2", amount: 1500, frequency: "monthly" },
      { label: "Client 3", amount: 1000, frequency: "monthly" },
    ],
    created_at: new Date().toISOString(),
  },
  {
    id: generateId(), user_id: "1", name: "Scenario B — Consulting + SaaS", probability: 60,
    items: [
      { label: "Consulting", amount: 3000, frequency: "monthly" },
      { label: "SaaS Revenue", amount: 2000, frequency: "monthly" },
    ],
    created_at: new Date().toISOString(),
  },
];

const mockDailyActions: DailyAction[] = [
  { id: generateId(), user_id: "1", title: "Send 10 cold outreach emails", category: "business", completed: true, date: thisMonth + "-" + now.getDate(), created_at: new Date().toISOString() },
  { id: generateId(), user_id: "1", title: "Write 2 LinkedIn posts", category: "content", completed: false, date: thisMonth + "-" + now.getDate(), created_at: new Date().toISOString() },
  { id: generateId(), user_id: "1", title: "Update portfolio", category: "business", completed: false, date: thisMonth + "-" + now.getDate(), created_at: new Date().toISOString() },
  { id: generateId(), user_id: "1", title: "Follow up with 3 clients", category: "business", completed: true, date: thisMonth + "-" + now.getDate(), created_at: new Date().toISOString() },
  { id: generateId(), user_id: "1", title: "Review finances", category: "finance", completed: false, date: thisMonth + "-" + now.getDate(), created_at: new Date().toISOString() },
  { id: generateId(), user_id: "1", title: "Create 1 piece of content", category: "content", completed: false, date: thisMonth + "-" + now.getDate(), created_at: new Date().toISOString() },
];

const mockMoneyMapItems: MoneyMapItem[] = [
  { id: generateId(), category: 'cash', title: 'Checking Account', amount: 4200, currency: '€', description: 'Main operating account' },
  { id: generateId(), category: 'cash', title: 'Savings Buffer', amount: 2800, currency: '€', description: 'Emergency cash reserve' },
  { id: generateId(), category: 'income', title: 'Client Projects', amount: 4500, currency: '€', description: 'Active client work' },
  { id: generateId(), category: 'income', title: 'Consulting', amount: 1200, currency: '€', description: 'AI consulting sessions' },
  { id: generateId(), category: 'income', title: 'SaaS Revenue', amount: 350, currency: '€', description: 'Monthly subscriptions' },
  { id: generateId(), category: 'expenses', title: 'Rent', amount: 1200, currency: '€', description: 'Monthly housing' },
  { id: generateId(), category: 'expenses', title: 'Groceries', amount: 350, currency: '€', description: 'Food and supplies' },
  { id: generateId(), category: 'expenses', title: 'Subscriptions', amount: 165, currency: '€', description: 'Software and tools' },
  { id: generateId(), category: 'assets', title: 'Laptop & Monitor', amount: 3200, currency: '€', description: 'Work equipment' },
  { id: generateId(), category: 'assets', title: 'Investment Portfolio', amount: 12000, currency: '€', description: 'Diversified investments' },
  { id: generateId(), category: 'assets', title: 'Intellectual Property', amount: 5000, currency: '€', description: 'Courses and templates' },
  { id: generateId(), category: 'liabilities', title: 'Credit Line', amount: 1500, currency: '€', description: 'Business credit line' },
  { id: generateId(), category: 'goals', title: 'Emergency Fund', amount: 6500, currency: '€', description: '65% of target' },
  { id: generateId(), category: 'goals', title: 'New Laptop Fund', amount: 1800, currency: '€', description: '60% of target' },
  { id: generateId(), category: 'growth_actions', title: 'Cold Outreach', amount: 10, currency: 'pcs', description: 'Daily outreach emails' },
  { id: generateId(), category: 'growth_actions', title: 'Content Creation', amount: 2, currency: 'pcs', description: 'LinkedIn posts per week' },
  { id: generateId(), category: 'growth_actions', title: 'Client Follow-ups', amount: 3, currency: 'pcs', description: 'Weekly follow-ups' },
];

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      incomes: mockIncomes,
      expenses: mockExpenses,
      goals: mockGoals,
      scenarios: mockScenarios,
      dailyActions: mockDailyActions,
      moneyMapItems: mockMoneyMapItems,
      settings: { id: "1", user_id: "1", default_currency: "€", monthly_income_target: 8000, created_at: new Date().toISOString() },

      addIncome: (income) =>
        set((s) => ({
          incomes: [...s.incomes, { ...income, id: generateId(), user_id: "1", created_at: new Date().toISOString() }],
        })),
      removeIncome: (id) => set((s) => ({ incomes: s.incomes.filter((i) => i.id !== id) })),

      addExpense: (expense) =>
        set((s) => ({
          expenses: [...s.expenses, { ...expense, id: generateId(), user_id: "1", created_at: new Date().toISOString() }],
        })),
      removeExpense: (id) => set((s) => ({ expenses: s.expenses.filter((e) => e.id !== id) })),

      addGoal: (goal) =>
        set((s) => ({
          goals: [...s.goals, { ...goal, id: generateId(), user_id: "1", created_at: new Date().toISOString() }],
        })),
      updateGoal: (id, updates) =>
        set((s) => ({
          goals: s.goals.map((g) => (g.id === id ? { ...g, ...updates } : g)),
        })),
      removeGoal: (id) => set((s) => ({ goals: s.goals.filter((g) => g.id !== id) })),

      addScenario: (scenario) =>
        set((s) => ({
          scenarios: [...s.scenarios, { ...scenario, id: generateId(), user_id: "1", created_at: new Date().toISOString() }],
        })),
      removeScenario: (id) => set((s) => ({ scenarios: s.scenarios.filter((sc) => sc.id !== id) })),

      toggleDailyAction: (id) =>
        set((s) => ({
          dailyActions: s.dailyActions.map((a) => (a.id === id ? { ...a, completed: !a.completed } : a)),
        })),
      addDailyAction: (action) =>
        set((s) => ({
          dailyActions: [...s.dailyActions, { ...action, id: generateId(), user_id: "1", created_at: new Date().toISOString() }],
        })),
      removeDailyAction: (id) => set((s) => ({ dailyActions: s.dailyActions.filter((a) => a.id !== id) })),

      addMoneyMapItem: (item) =>
        set((s) => ({
          moneyMapItems: [...s.moneyMapItems, { ...item, id: generateId() }],
        })),
      removeMoneyMapItem: (id) => set((s) => ({ moneyMapItems: s.moneyMapItems.filter((i) => i.id !== id) })),
    }),
    { name: "cashcore-store" }
  )
);
