export type IncomeCategory =
  | "clients"
  | "consulting"
  | "ai_services"
  | "music"
  | "content"
  | "investments"
  | "freelance"
  | "business"
  | "other";

export type IncomeStatus = "expected" | "received" | "overdue";

export interface Income {
  id: string;
  user_id: string;
  title: string;
  amount: number;
  currency: string;
  category: IncomeCategory;
  status: IncomeStatus;
  date: string;
  description?: string;
  created_at: string;
}

export type ExpenseCategory =
  | "housing"
  | "food"
  | "transport"
  | "subscriptions"
  | "education"
  | "marketing"
  | "equipment"
  | "entertainment"
  | "travel"
  | "other";

export type ExpenseType = "asset" | "liability" | "neutral";

export interface Expense {
  id: string;
  user_id: string;
  title: string;
  amount: number;
  currency: string;
  category: ExpenseCategory;
  expense_type: ExpenseType;
  date: string;
  description?: string;
  created_at: string;
}

export interface Goal {
  id: string;
  user_id: string;
  title: string;
  target_amount: number;
  current_amount: number;
  currency: string;
  deadline?: string;
  created_at: string;
}

export interface Scenario {
  id: string;
  user_id: string;
  name: string;
  description?: string;
  items: ScenarioItem[];
  probability: number;
  created_at: string;
}

export interface ScenarioItem {
  label: string;
  amount: number;
  frequency: "monthly" | "weekly" | "yearly" | "one_time";
}

export interface DailyAction {
  id: string;
  user_id: string;
  title: string;
  category: string;
  completed: boolean;
  date: string;
  created_at: string;
}

export interface Settings {
  id: string;
  user_id: string;
  default_currency: string;
  monthly_income_target: number;
  created_at: string;
}

export const INCOME_CATEGORIES: { value: IncomeCategory; label: string }[] = [
  { value: "clients", label: "Клиенты" },
  { value: "consulting", label: "Консалтинг" },
  { value: "ai_services", label: "AI Услуги" },
  { value: "music", label: "Музыка" },
  { value: "content", label: "Контент" },
  { value: "investments", label: "Инвестиции" },
  { value: "freelance", label: "Фриланс" },
  { value: "business", label: "Бизнес" },
  { value: "other", label: "Другое" },
];

export const EXPENSE_CATEGORIES: { value: ExpenseCategory; label: string }[] = [
  { value: "housing", label: "Housing" },
  { value: "food", label: "Food" },
  { value: "transport", label: "Transport" },
  { value: "subscriptions", label: "Subscriptions" },
  { value: "education", label: "Education" },
  { value: "marketing", label: "Marketing" },
  { value: "equipment", label: "Equipment" },
  { value: "entertainment", label: "Entertainment" },
  { value: "travel", label: "Travel" },
  { value: "other", label: "Other" },
];

export const EXPENSE_TYPES: { value: ExpenseType; label: string; color: string }[] = [
  { value: "asset", label: "Asset", color: "#22C55E" },
  { value: "liability", label: "Liability", color: "#EF4444" },
  { value: "neutral", label: "Neutral", color: "#A1A1A1" },
];

export const INCOME_STATUSES: { value: IncomeStatus; label: string; color: string }[] = [
  { value: "expected", label: "Ожидается", color: "#3B82F6" },
  { value: "received", label: "Получено", color: "#22C55E" },
  { value: "overdue", label: "Просрочено", color: "#EF4444" },
];

export interface MoneyMapItem {
  id: string;
  category: 'cash' | 'income' | 'expenses' | 'assets' | 'liabilities' | 'goals' | 'growth_actions';
  title: string;
  amount: number;
  currency: string;
  description?: string;
}

export interface ClientMathData {
  incomeGoal: number;
  averageCheck: number;
  conversionRate: number;
  leadsNeeded: number;
  callsNeeded: number;
  clientsNeeded: number;
}

export type ScenarioTemplate = 'quick_money' | 'medium_income' | 'subscription' | 'high_ticket' | 'investment' | 'debt_relief';

export const MONEY_MAP_CATEGORIES: { value: MoneyMapItem['category']; label: string; icon: string; color: string }[] = [
  { value: 'cash', label: 'Cash', icon: 'Banknote', color: '#22C55E' },
  { value: 'income', label: 'Income', icon: 'TrendingUp', color: '#22C55E' },
  { value: 'expenses', label: 'Expenses', icon: 'TrendingDown', color: '#EF4444' },
  { value: 'assets', label: 'Assets', icon: 'Gem', color: '#D4AF37' },
  { value: 'liabilities', label: 'Liabilities', icon: 'AlertTriangle', color: '#EF4444' },
  { value: 'goals', label: 'Goals', icon: 'Target', color: '#3B82F6' },
  { value: 'growth_actions', label: 'Growth Actions', icon: 'Rocket', color: '#A855F7' },
];

export const SCENARIO_TEMPLATES: { value: ScenarioTemplate; label: string; description: string }[] = [
  { value: 'quick_money', label: 'Quick Money', description: 'Fast cash generation' },
  { value: 'medium_income', label: 'Medium Income', description: 'Stable mid-range income' },
  { value: 'subscription', label: 'Subscription Model', description: 'Recurring revenue' },
  { value: 'high_ticket', label: 'High-Ticket Clients', description: 'Premium client work' },
  { value: 'investment', label: 'Investment', description: 'Capital growth' },
  { value: 'debt_relief', label: 'Debt Relief', description: 'Reduce liabilities' },
];

export type MoneyStatus = "growth" | "normal" | "risk" | "chaos";
