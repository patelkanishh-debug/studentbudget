import { Skeleton } from "@/components/ui/skeleton";
import { useSavingsProfile, useUpdateIncome } from "@/hooks/useSavings";
import { useMonthlySummary } from "@/hooks/useTransactions";
import { Check, Pencil, X } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

interface SavingsCardProps {
  month: number;
  year: number;
}

export function SavingsCard({ month, year }: SavingsCardProps) {
  const { data: savings, isLoading } = useSavingsProfile();
  const { data: summary } = useMonthlySummary(month, year);
  const updateIncome = useUpdateIncome();
  const inputRef = useRef<HTMLInputElement>(null);

  const [editingIncome, setEditingIncome] = useState(false);
  const [incomeInput, setIncomeInput] = useState("");

  if (isLoading) {
    return (
      <div className="bg-card rounded-2xl shadow-card border border-border p-4">
        <Skeleton className="h-5 w-32 mb-3" />
        <Skeleton className="h-8 w-40 mb-2" />
        <Skeleton className="h-4 w-full" />
      </div>
    );
  }

  const income = savings?.income ?? 1200;
  const balance = savings?.currentBalance ?? 1250;
  const totalSpent = summary?.totalSpent ?? 0;
  const spentPercent = income > 0 ? (totalSpent / income) * 100 : 0;
  const isWarning = spentPercent >= 80;
  const isCritical = spentPercent >= 100;

  function startEdit() {
    setIncomeInput(String(income));
    setEditingIncome(true);
    // Focus after render
    setTimeout(() => inputRef.current?.focus(), 50);
  }

  function cancelEdit() {
    setEditingIncome(false);
    setIncomeInput("");
  }

  async function saveIncome() {
    const val = Number.parseFloat(incomeInput);
    if (Number.isNaN(val) || val <= 0) {
      toast.error("Enter a valid income amount");
      return;
    }
    try {
      await updateIncome.mutateAsync(val);
      toast.success("Monthly income updated");
      setEditingIncome(false);
    } catch {
      toast.error("Failed to update income");
    }
  }

  function handleIncomeKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") saveIncome();
    if (e.key === "Escape") cancelEdit();
  }

  return (
    <div
      className="rounded-2xl shadow-elevated overflow-hidden bg-primary"
      data-ocid="dashboard.savings_card"
    >
      {/* Header row */}
      <div className="px-4 pt-4 pb-2 flex items-start justify-between">
        <div>
          <p className="text-primary-foreground/70 text-xs font-body mb-0.5">
            Savings Balance
          </p>
          <p className="font-mono font-bold text-2xl text-primary-foreground tracking-tight">
            ${balance.toFixed(2)}
          </p>
        </div>
        <div className="text-right">
          <p className="text-primary-foreground/70 text-xs font-body mb-0.5">
            Monthly Income
          </p>
          {editingIncome ? (
            <div className="flex items-center gap-1">
              <span className="text-primary-foreground/70 text-sm">$</span>
              <input
                ref={inputRef}
                type="number"
                inputMode="decimal"
                value={incomeInput}
                onChange={(e) => setIncomeInput(e.target.value)}
                onKeyDown={handleIncomeKeyDown}
                className="w-24 bg-primary-foreground/10 border border-primary-foreground/30 rounded-lg px-2 py-0.5 text-sm font-mono text-primary-foreground focus:outline-none focus:border-primary-foreground/60 text-right"
                data-ocid="savings.income_input"
              />
              <button
                type="button"
                onClick={saveIncome}
                aria-label="Save income"
                data-ocid="savings.income_save_button"
                className="p-1 rounded-full bg-primary-foreground/20 hover:bg-primary-foreground/30 text-primary-foreground transition-smooth"
              >
                <Check className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={cancelEdit}
                aria-label="Cancel edit"
                data-ocid="savings.income_cancel_button"
                className="p-1 rounded-full bg-primary-foreground/20 hover:bg-primary-foreground/30 text-primary-foreground transition-smooth"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 justify-end">
              <span className="font-mono font-semibold text-sm text-primary-foreground">
                ${income.toFixed(2)}
              </span>
              <button
                type="button"
                onClick={startEdit}
                aria-label="Edit income"
                data-ocid="savings.income_edit_button"
                className="p-1 rounded-full bg-primary-foreground/20 hover:bg-primary-foreground/30 text-primary-foreground transition-smooth"
              >
                <Pencil className="w-3 h-3" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Status row */}
      <div className="px-4 pb-1">
        <p
          className={`text-xs font-medium ${
            isCritical
              ? "text-destructive-foreground/90"
              : isWarning
                ? "text-accent-foreground/90"
                : "text-primary-foreground/70"
          }`}
        >
          {isCritical
            ? `⚠️ Over budget by $${(totalSpent - income).toFixed(2)}`
            : isWarning
              ? `⚠️ ${spentPercent.toFixed(0)}% of income spent — watch out!`
              : `✓ ${(100 - spentPercent).toFixed(0)}% of income remaining`}
        </p>
      </div>

      {/* Progress bar */}
      <div className="px-4 pb-4 pt-2">
        <div className="h-2 rounded-full bg-primary-foreground/20 overflow-hidden">
          <div
            className={`h-full rounded-full transition-smooth ${
              isCritical
                ? "bg-destructive"
                : isWarning
                  ? "bg-accent"
                  : "bg-secondary"
            }`}
            style={{ width: `${Math.min(spentPercent, 100)}%` }}
          />
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-[10px] text-primary-foreground/50">$0</span>
          <span className="text-[10px] text-primary-foreground/50">
            ${income.toFixed(0)}
          </span>
        </div>
      </div>
    </div>
  );
}
