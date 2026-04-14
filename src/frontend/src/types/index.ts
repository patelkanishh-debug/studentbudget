export type TransactionId = string;

export type Category =
  | "Food"
  | "Transport"
  | "Entertainment"
  | "Utilities"
  | "Shopping"
  | "Healthcare"
  | "Education"
  | "Other";

export const ALL_CATEGORIES: Category[] = [
  "Food",
  "Transport",
  "Entertainment",
  "Utilities",
  "Shopping",
  "Healthcare",
  "Education",
  "Other",
];

export interface TransactionInput {
  description: string;
  amount: number;
  category: Category;
  date: string; // ISO date string YYYY-MM-DD
}

export interface Transaction {
  id: TransactionId;
  description: string;
  amount: number;
  category: Category;
  date: string;
}

export interface CategorySummary {
  category: Category;
  total: number;
  percentage: number;
  count: number;
}

export interface MonthlySummary {
  month: number;
  year: number;
  totalSpent: number;
  income: number;
  remaining: number;
  categoryBreakdown: CategorySummary[];
  transactionCount: number;
}

export interface SavingsProfile {
  income: number;
  currentBalance: number;
}
