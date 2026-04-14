import { AddTransactionModal } from "@/components/AddTransactionModal";
import { CategoryChart } from "@/components/CategoryChart";
import { Layout } from "@/components/Layout";
import { RecentTransactions } from "@/components/RecentTransactions";
import { SavingsCard } from "@/components/SavingsCard";
import { Button } from "@/components/ui/button";
import { useMonthlySummary } from "@/hooks/useTransactions";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { useState } from "react";

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export default function Dashboard() {
  const now = new Date();
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [year, setYear] = useState(now.getFullYear());
  const [modalOpen, setModalOpen] = useState(false);

  const { data: summary } = useMonthlySummary(month, year);

  function prevMonth() {
    if (month === 1) {
      setMonth(12);
      setYear((y) => y - 1);
    } else setMonth((m) => m - 1);
  }

  function nextMonth() {
    const isCurrentMonth =
      month === now.getMonth() + 1 && year === now.getFullYear();
    if (isCurrentMonth) return;
    if (month === 12) {
      setMonth(1);
      setYear((y) => y + 1);
    } else setMonth((m) => m + 1);
  }

  const isCurrentMonth =
    month === now.getMonth() + 1 && year === now.getFullYear();
  const spentPercent = summary
    ? Math.min((summary.totalSpent / summary.income) * 100, 100)
    : 0;
  const isOverBudget = spentPercent >= 80;

  return (
    <Layout
      title="Dashboard"
      headerRight={
        <Button
          size="sm"
          variant="default"
          className="gap-1 h-8 rounded-full px-3 text-xs font-semibold"
          onClick={() => setModalOpen(true)}
          data-ocid="dashboard.add_transaction_button"
        >
          <Plus className="w-3.5 h-3.5" />
          Add
        </Button>
      }
    >
      {/* Month navigation */}
      <div
        className="flex items-center justify-between bg-primary rounded-2xl px-4 py-5 text-primary-foreground shadow-elevated"
        data-ocid="dashboard.month_nav_section"
      >
        <button
          type="button"
          onClick={prevMonth}
          aria-label="Previous month"
          data-ocid="dashboard.prev_month_button"
          className="p-1.5 rounded-full hover:bg-primary-foreground/10 transition-smooth"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="text-center">
          <p className="text-primary-foreground/70 text-xs font-body mb-0.5">
            {year}
          </p>
          <h2 className="font-display font-bold text-xl tracking-tight">
            {MONTH_NAMES[month - 1]}
          </h2>
        </div>

        <button
          type="button"
          onClick={nextMonth}
          aria-label="Next month"
          data-ocid="dashboard.next_month_button"
          className={`p-1.5 rounded-full transition-smooth ${
            isCurrentMonth
              ? "opacity-30 cursor-not-allowed"
              : "hover:bg-primary-foreground/10"
          }`}
          disabled={isCurrentMonth}
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Spending summary card */}
      <div
        className="bg-card rounded-2xl shadow-card border border-border p-4"
        data-ocid="dashboard.spending_summary_card"
      >
        <p className="text-xs text-muted-foreground font-body mb-1">
          {MONTH_NAMES[month - 1]} Spending
        </p>
        <p className="font-display font-bold text-2xl text-foreground tracking-tight">
          ${(summary?.totalSpent ?? 0).toFixed(2)}
        </p>
        <div className="flex items-center justify-between mt-2">
          <p className="text-sm text-muted-foreground">
            Remaining:{" "}
            <span
              className={`font-semibold ${
                isOverBudget ? "text-destructive" : "text-secondary"
              }`}
            >
              ${(summary?.remaining ?? 0).toFixed(2)}
            </span>
          </p>
          <span
            className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
              isOverBudget
                ? "bg-destructive/10 text-destructive"
                : "bg-secondary/10 text-secondary"
            }`}
          >
            {spentPercent.toFixed(0)}% used
          </span>
        </div>

        {/* Progress bar */}
        <div className="mt-3 h-1.5 rounded-full bg-muted overflow-hidden">
          <div
            className={`h-full rounded-full transition-smooth ${
              isOverBudget ? "bg-destructive" : "bg-secondary"
            }`}
            style={{ width: `${spentPercent}%` }}
          />
        </div>
      </div>

      {/* Savings card */}
      <SavingsCard month={month} year={year} />

      {/* Category chart */}
      <CategoryChart month={month} year={year} />

      {/* Recent transactions */}
      <RecentTransactions month={month} year={year} />

      {/* Floating FAB for mobile */}
      <button
        type="button"
        onClick={() => setModalOpen(true)}
        data-ocid="dashboard.fab_add_button"
        aria-label="Add transaction"
        className="fixed bottom-20 right-4 z-40 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-elevated flex items-center justify-center transition-smooth hover:scale-105 active:scale-95 sm:hidden"
      >
        <Plus className="w-6 h-6" />
      </button>

      <AddTransactionModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        defaultDate={`${year}-${String(month).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`}
      />
    </Layout>
  );
}
