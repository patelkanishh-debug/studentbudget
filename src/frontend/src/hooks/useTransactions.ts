import type {
  Category,
  CategorySummary,
  MonthlySummary,
  Transaction,
  TransactionInput,
} from "@/types";
import { ALL_CATEGORIES } from "@/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

// ---------------------------------------------------------------------------
// Local storage keys (no backend methods defined yet — local data layer)
// ---------------------------------------------------------------------------
const STORAGE_KEY = "budget_transactions";
const INCOME_KEY = "budget_income";

function loadTransactions(): Transaction[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Transaction[]) : getDefaultTransactions();
  } catch {
    return getDefaultTransactions();
  }
}

function saveTransactions(txs: Transaction[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(txs));
}

function generateId(): string {
  return `tx_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

function getDefaultTransactions(): Transaction[] {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  return [
    {
      id: "tx_1",
      description: "Grocery Run",
      amount: 42.5,
      category: "Food",
      date: `${y}-${m}-02`,
    },
    {
      id: "tx_2",
      description: "Monthly Bus Pass",
      amount: 30.0,
      category: "Transport",
      date: `${y}-${m}-01`,
    },
    {
      id: "tx_3",
      description: "Netflix Subscription",
      amount: 10.99,
      category: "Entertainment",
      date: `${y}-${m}-01`,
    },
    {
      id: "tx_4",
      description: "Electricity Bill",
      amount: 68.0,
      category: "Utilities",
      date: `${y}-${m}-03`,
    },
    {
      id: "tx_5",
      description: "Coffee & Snacks",
      amount: 14.75,
      category: "Food",
      date: `${y}-${m}-04`,
    },
    {
      id: "tx_6",
      description: "Campus Bookstore",
      amount: 55.0,
      category: "Education",
      date: `${y}-${m}-05`,
    },
    {
      id: "tx_7",
      description: "Gym Membership",
      amount: 25.0,
      category: "Healthcare",
      date: `${y}-${m}-06`,
    },
    {
      id: "tx_8",
      description: "Amazon Order",
      amount: 38.99,
      category: "Shopping",
      date: `${y}-${m}-07`,
    },
    {
      id: "tx_9",
      description: "Uber Ride",
      amount: 12.5,
      category: "Transport",
      date: `${y}-${m}-08`,
    },
    {
      id: "tx_10",
      description: "Pizza Night",
      amount: 22.0,
      category: "Food",
      date: `${y}-${m}-09`,
    },
  ];
}

// ---------------------------------------------------------------------------
// Hooks
// ---------------------------------------------------------------------------

export function useTransactionsByMonth(month: number, year: number) {
  return useQuery<Transaction[]>({
    queryKey: ["transactions", month, year],
    queryFn: () => {
      const all = loadTransactions();
      return all.filter((tx) => {
        const d = new Date(tx.date);
        return d.getMonth() + 1 === month && d.getFullYear() === year;
      });
    },
  });
}

export function useAllTransactions() {
  return useQuery<Transaction[]>({
    queryKey: ["transactions", "all"],
    queryFn: loadTransactions,
  });
}

export function useAddTransaction() {
  const qc = useQueryClient();
  return useMutation<Transaction, Error, TransactionInput>({
    mutationFn: async (input) => {
      const all = loadTransactions();
      const tx: Transaction = { ...input, id: generateId() };
      saveTransactions([tx, ...all]);
      return tx;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["transactions"] });
      qc.invalidateQueries({ queryKey: ["summary"] });
    },
  });
}

export function useDeleteTransaction() {
  const qc = useQueryClient();
  return useMutation<boolean, Error, string>({
    mutationFn: async (id) => {
      const all = loadTransactions();
      const filtered = all.filter((tx) => tx.id !== id);
      saveTransactions(filtered);
      return true;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["transactions"] });
      qc.invalidateQueries({ queryKey: ["summary"] });
    },
  });
}

export function useMonthlySummary(month: number, year: number) {
  return useQuery<MonthlySummary>({
    queryKey: ["summary", month, year],
    queryFn: () => {
      const all = loadTransactions();
      const txs = all.filter((tx) => {
        const d = new Date(tx.date);
        return d.getMonth() + 1 === month && d.getFullYear() === year;
      });

      const totalSpent = txs.reduce((sum, tx) => sum + tx.amount, 0);
      const income = Number(localStorage.getItem(INCOME_KEY) ?? "1200");

      // Build category breakdown
      const catMap: Record<string, number> = {};
      for (const cat of ALL_CATEGORIES) catMap[cat] = 0;
      for (const tx of txs)
        catMap[tx.category] = (catMap[tx.category] ?? 0) + tx.amount;

      const categoryBreakdown: CategorySummary[] = ALL_CATEGORIES.map(
        (cat) => ({
          category: cat as Category,
          total: catMap[cat],
          percentage: totalSpent > 0 ? (catMap[cat] / totalSpent) * 100 : 0,
          count: txs.filter((tx) => tx.category === cat).length,
        }),
      ).filter((cs) => cs.total > 0);

      return {
        month,
        year,
        totalSpent,
        income,
        remaining: income - totalSpent,
        categoryBreakdown,
        transactionCount: txs.length,
      };
    },
  });
}
