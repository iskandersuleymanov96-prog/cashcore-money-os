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
  { value: "clients", label: "Clients" },
  { value: "consulting", label: "Consulting" },
  { value: "ai_services", label: "AI Services" },
  { value: "music", label: "Music" },
  { value: "content", label: "Content" },
  { value: "investments", label: "Investments" },
  { value: "freelance", label: "Freelance" },
  { value: "business", label: "Business" },
  { value: "other", label: "Other" },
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
  { value: "expected", label: "Expected", color: "#3B82F6" },
  { value: "received", label: "Received", color: "#22C55E" },
  { value: "overdue", label: "Overdue", color: "#EF4444" },
];
