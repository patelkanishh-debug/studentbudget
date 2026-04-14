import { Layout } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useSavingsProfile, useUpdateIncome } from "@/hooks/useSavings";
import { useAllTransactions, useMonthlySummary } from "@/hooks/useTransactions";
import type { CategorySummary } from "@/types";
import { CATEGORY_EMOJI, getCategoryBadgeClass } from "@/utils/categoryColors";
import {
  Check,
  Pencil,
  PiggyBank,
  TrendingDown,
  Wallet,
  X,
} from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

function StatCard({
  icon: Icon,
  label,
  value,
  sub,
  highlight,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  sub?: string;
  highlight?: "good" | "warn" | "bad";
}) {
  const highlightClass =
    highlight === "good"
      ? "text-secondary"
      : highlight === "warn"
        ? "text-accent"
        : highlight === "bad"
          ? "text-destructive"
          : "text-foreground";

  return (
    <div className="bg-card border border-border rounded-2xl p-4 shadow-card flex items-start gap-3">
      <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
        <Icon className="w-4.5 h-4.5 text-primary" />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground font-body">{label}</p>
        <p
          className={`font-mono font-bold text-xl leading-tight ${highlightClass}`}
        >
          {value}
        </p>
        {sub && <p className="text-xs text-muted-foreground mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}

function CategoryRow({ cs }: { cs: CategorySummary }) {
  return (
    <div className="flex items-center gap-3 py-2.5">
      <span className="text-lg w-7 text-center shrink-0">
        {CATEGORY_EMOJI[cs.category]}
      </span>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <span className="text-sm font-body font-medium truncate">
            {cs.category}
          </span>
          <span className="font-mono text-sm font-semibold ml-2 shrink-0">
            ${cs.total.toFixed(2)}
          </span>
        </div>
        <div className="h-1.5 rounded-full bg-muted overflow-hidden">
          <div
            className="h-full rounded-full bg-primary/70 transition-smooth"
            style={{ width: `${Math.min(cs.percentage, 100)}%` }}
          />
        </div>
      </div>
      <Badge
        className={`shrink-0 text-xs ${getCategoryBadgeClass(cs.category)}`}
      >
        {cs.percentage.toFixed(0)}%
      </Badge>
    </div>
  );
}

export default function Savings() {
  const now = new Date();
  const month = now.getMonth() + 1;
  const year = now.getFullYear();

  const { data: savings, isLoading: savingsLoading } = useSavingsProfile();
  const { data: summary, isLoading: summaryLoading } = useMonthlySummary(
    month,
    year,
  );
  const { data: allTx } = useAllTransactions();
  const updateIncome = useUpdateIncome();

  const [editingIncome, setEditingIncome] = useState(false);
  const [incomeInput, setIncomeInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const isLoading = savingsLoading || summaryLoading;

  const income = savings?.income ?? 1200;
  const balance = savings?.currentBalance ?? 1250;
  const totalSpent = summary?.totalSpent ?? 0;
  const spentPercent =
    income > 0 ? Math.min((totalSpent / income) * 100, 100) : 0;
  const remaining = income - totalSpent;
  const allTimeSpent = allTx?.reduce((s, tx) => s + tx.amount, 0) ?? 0;

  const isWarn = spentPercent >= 80 && spentPercent < 100;
  const isBad = spentPercent >= 100;

  function startEdit() {
    setIncomeInput(String(income));
    setEditingIncome(true);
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

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") saveIncome();
    if (e.key === "Escape") cancelEdit();
  }

  if (isLoading) {
    return (
      <Layout title="Savings">
        <div data-ocid="savings.page" className="space-y-4 animate-fade-in">
          <Skeleton className="h-32 w-full rounded-2xl" />
          <Skeleton className="h-24 w-full rounded-2xl" />
          <Skeleton className="h-48 w-full rounded-2xl" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Savings">
      <div data-ocid="savings.page" className="space-y-4 animate-fade-in">
        {/* Income card */}
        <div className="bg-card border border-border rounded-2xl shadow-card p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Wallet className="w-4 h-4 text-primary" />
              <span className="text-sm font-body font-semibold text-foreground">
                Monthly Income
              </span>
            </div>
            {!editingIncome && (
              <button
                type="button"
                onClick={startEdit}
                aria-label="Edit income"
                data-ocid="savings.income_edit_button"
                className="p-1.5 rounded-lg bg-muted hover:bg-muted/70 text-muted-foreground hover:text-foreground transition-smooth"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {editingIncome ? (
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground font-mono">$</span>
              <input
                ref={inputRef}
                type="number"
                inputMode="decimal"
                value={incomeInput}
                onChange={(e) => setIncomeInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-muted border border-input rounded-lg px-3 py-2 text-sm font-mono text-foreground focus:outline-none focus:border-ring transition-smooth"
                data-ocid="savings.income_input"
              />
              <button
                type="button"
                onClick={saveIncome}
                aria-label="Save income"
                data-ocid="savings.income_save_button"
                className="p-2 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary transition-smooth"
              >
                <Check className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={cancelEdit}
                aria-label="Cancel edit"
                data-ocid="savings.income_cancel_button"
                className="p-2 rounded-lg bg-muted hover:bg-muted/70 text-muted-foreground transition-smooth"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <p className="font-mono font-bold text-3xl text-foreground">
              ${income.toFixed(2)}
            </p>
          )}
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-3">
          <StatCard
            icon={PiggyBank}
            label="Savings Balance"
            value={`$${balance.toFixed(2)}`}
            sub="Current savings"
            highlight="good"
          />
          <StatCard
            icon={TrendingDown}
            label="This Month Spent"
            value={`$${totalSpent.toFixed(2)}`}
            sub={`${spentPercent.toFixed(0)}% of income`}
            highlight={isBad ? "bad" : isWarn ? "warn" : "good"}
          />
        </div>

        {/* Budget progress */}
        <div className="bg-card border border-border rounded-2xl shadow-card p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-body font-semibold">
              Budget Progress
            </span>
            <span
              className={`text-xs font-body font-medium ${
                isBad
                  ? "text-destructive"
                  : isWarn
                    ? "text-accent"
                    : "text-secondary"
              }`}
            >
              {isBad
                ? `Over by $${(totalSpent - income).toFixed(2)}`
                : isWarn
                  ? `${spentPercent.toFixed(0)}% used — watch out!`
                  : `$${remaining.toFixed(2)} remaining`}
            </span>
          </div>
          <div className="h-3 rounded-full bg-muted overflow-hidden">
            <div
              className={`h-full rounded-full transition-smooth ${
                isBad ? "bg-destructive" : isWarn ? "bg-accent" : "bg-secondary"
              }`}
              style={{ width: `${spentPercent}%` }}
            />
          </div>
          <div className="flex justify-between mt-1.5">
            <span className="text-xs text-muted-foreground">$0</span>
            <span className="text-xs text-muted-foreground">
              ${income.toFixed(0)}
            </span>
          </div>
        </div>

        {/* All-time total */}
        <div className="bg-muted/40 border border-border rounded-2xl p-4">
          <p className="text-xs text-muted-foreground font-body mb-1">
            All-Time Total Spending
          </p>
          <p className="font-mono font-bold text-2xl text-foreground">
            ${allTimeSpent.toFixed(2)}
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Across all recorded transactions
          </p>
        </div>

        {/* Category breakdown */}
        {summary && summary.categoryBreakdown.length > 0 && (
          <div className="bg-card border border-border rounded-2xl shadow-card p-4">
            <h2 className="text-sm font-body font-semibold mb-2 flex items-center gap-2">
              Spending by Category
              <span className="text-xs text-muted-foreground font-normal">
                —{" "}
                {now.toLocaleString("default", {
                  month: "long",
                  year: "numeric",
                })}
              </span>
            </h2>
            <div className="divide-y divide-border">
              {summary.categoryBreakdown
                .sort((a, b) => b.total - a.total)
                .map((cs) => (
                  <CategoryRow key={cs.category} cs={cs} />
                ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
