import type { SavingsProfile } from "@/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const INCOME_KEY = "budget_income";
const BALANCE_KEY = "budget_balance";

function loadIncome(): number {
  const val = localStorage.getItem(INCOME_KEY);
  return val ? Number.parseFloat(val) : 1200;
}

function loadBalance(): number {
  const val = localStorage.getItem(BALANCE_KEY);
  return val ? Number.parseFloat(val) : 1250;
}

export function useSavingsProfile() {
  return useQuery<SavingsProfile>({
    queryKey: ["savings"],
    queryFn: () => ({
      income: loadIncome(),
      currentBalance: loadBalance(),
    }),
  });
}

export function useGetIncome() {
  return useQuery<number>({
    queryKey: ["income"],
    queryFn: loadIncome,
  });
}

export function useGetCurrentBalance() {
  return useQuery<number>({
    queryKey: ["balance"],
    queryFn: loadBalance,
  });
}

export function useUpdateIncome() {
  const qc = useQueryClient();
  return useMutation<void, Error, number>({
    mutationFn: async (income) => {
      localStorage.setItem(INCOME_KEY, String(income));
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["savings"] });
      qc.invalidateQueries({ queryKey: ["income"] });
      qc.invalidateQueries({ queryKey: ["summary"] });
    },
  });
}

export function useUpdateBalance() {
  const qc = useQueryClient();
  return useMutation<void, Error, number>({
    mutationFn: async (balance) => {
      localStorage.setItem(BALANCE_KEY, String(balance));
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["savings"] });
      qc.invalidateQueries({ queryKey: ["balance"] });
    },
  });
}
