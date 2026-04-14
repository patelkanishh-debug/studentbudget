import { Layout } from "@/components/Layout";
import { MonthPicker } from "@/components/MonthPicker";
import { TransactionRow } from "@/components/TransactionRow";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useDeleteTransaction,
  useTransactionsByMonth,
} from "@/hooks/useTransactions";
import type { Category, Transaction } from "@/types";
import { ALL_CATEGORIES } from "@/types";
import { CATEGORY_CHART_VAR } from "@/utils/categoryColors";
import { motion } from "motion/react";
import { useMemo, useState } from "react";

function MonthTotal({ total, count }: { total: number; count: number }) {
  return (
    <div
      data-ocid="transactions.summary.panel"
      className="bg-primary rounded-xl px-5 py-4 text-primary-foreground shadow-elevated"
    >
      <p className="text-sm font-body opacity-80 mb-1">
        Total spent this month
      </p>
      <p className="font-mono text-3xl font-bold tracking-tight">
        ${total.toFixed(2)}
      </p>
      <p className="text-xs opacity-70 mt-1">
        {count} transaction{count !== 1 ? "s" : ""}
      </p>
    </div>
  );
}

function EmptyState({ hasFilter }: { hasFilter: boolean }) {
  return (
    <motion.div
      data-ocid="transactions.empty_state"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col items-center justify-center py-16 px-6 text-center"
    >
      <div className="text-5xl mb-4" aria-hidden="true">
        {hasFilter ? "🔍" : "📭"}
      </div>
      <h3 className="font-display font-semibold text-foreground text-lg mb-2">
        {hasFilter ? "No matching transactions" : "No transactions yet"}
      </h3>
      <p className="text-muted-foreground text-sm max-w-xs leading-relaxed">
        {hasFilter
          ? "Try removing the category filter to see all transactions."
          : "Transactions you add this month will appear here."}
      </p>
    </motion.div>
  );
}

function FilterChips({
  selected,
  categories,
  onToggle,
}: {
  selected: Category | null;
  categories: Category[];
  onToggle: (cat: Category) => void;
}) {
  return (
    <fieldset
      data-ocid="transactions.filter.tab"
      className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide border-0 p-0 m-0"
      aria-label="Filter by category"
    >
      {categories.map((cat) => {
        const isActive = selected === cat;
        const chartVar = CATEGORY_CHART_VAR[cat];
        return (
          <button
            key={cat}
            type="button"
            onClick={() => onToggle(cat)}
            aria-pressed={isActive}
            className="flex-shrink-0 text-xs font-medium px-3 py-1.5 rounded-full border transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            style={
              isActive
                ? {
                    backgroundColor: `color-mix(in oklch, ${chartVar} 20%, transparent)`,
                    borderColor: chartVar,
                    color: chartVar,
                  }
                : {}
            }
            data-state={isActive ? "active" : "inactive"}
          >
            {cat}
          </button>
        );
      })}
    </fieldset>
  );
}

export default function Transactions() {
  const now = new Date();
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [year, setYear] = useState(now.getFullYear());
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);

  const { data: transactions, isLoading } = useTransactionsByMonth(month, year);
  const deleteMutation = useDeleteTransaction();

  // Sorted newest-first
  const sorted = useMemo<Transaction[]>(() => {
    if (!transactions) return [];
    return [...transactions].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
    );
  }, [transactions]);

  // Categories that actually appear in this month
  const activeCategories = useMemo<Category[]>(() => {
    const seen = new Set(sorted.map((tx) => tx.category));
    return ALL_CATEGORIES.filter((c) => seen.has(c));
  }, [sorted]);

  const filtered = useMemo<Transaction[]>(() => {
    if (!activeCategory) return sorted;
    return sorted.filter((tx) => tx.category === activeCategory);
  }, [sorted, activeCategory]);

  const monthTotal = useMemo(
    () => sorted.reduce((sum, tx) => sum + tx.amount, 0),
    [sorted],
  );

  function handleCategoryToggle(cat: Category) {
    setActiveCategory((prev) => (prev === cat ? null : cat));
  }

  function handleDelete(id: string) {
    deleteMutation.mutate(id);
  }

  return (
    <Layout title="Transactions">
      <div
        data-ocid="transactions.page"
        className="max-w-lg mx-auto px-4 pt-4 pb-24 space-y-4 animate-fade-in"
      >
        {/* Month Navigation */}
        <MonthPicker
          month={month}
          year={year}
          onChange={(m, y) => {
            setMonth(m);
            setYear(y);
            setActiveCategory(null);
          }}
        />

        {/* Monthly Total */}
        {isLoading ? (
          <Skeleton className="h-24 w-full rounded-xl" />
        ) : (
          <MonthTotal total={monthTotal} count={sorted.length} />
        )}

        {/* Category Filters */}
        {!isLoading && activeCategories.length > 1 && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                Filter by category
              </p>
              {activeCategory && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setActiveCategory(null)}
                  className="text-xs h-6 px-2 text-muted-foreground hover:text-foreground"
                  data-ocid="transactions.filter_clear.button"
                >
                  Clear
                </Button>
              )}
            </div>
            <FilterChips
              selected={activeCategory}
              categories={activeCategories}
              onToggle={handleCategoryToggle}
            />
          </div>
        )}

        {/* Transaction Count Badge */}
        {!isLoading && filtered.length > 0 && (
          <div className="flex items-center justify-between px-1">
            <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
              {activeCategory
                ? `${activeCategory} transactions`
                : "All transactions"}
            </p>
            <Badge variant="secondary" className="text-xs">
              {filtered.length}
            </Badge>
          </div>
        )}

        {/* Transaction List */}
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-16 w-full rounded-xl" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <EmptyState hasFilter={activeCategory !== null} />
        ) : (
          <motion.div
            className="space-y-3"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.05 } },
            }}
          >
            {filtered.map((tx, i) => (
              <motion.div
                key={tx.id}
                variants={{
                  hidden: { opacity: 0, x: -12 },
                  visible: { opacity: 1, x: 0 },
                }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                <TransactionRow
                  transaction={tx}
                  index={i + 1}
                  onDelete={handleDelete}
                  isDeleting={
                    deleteMutation.isPending &&
                    deleteMutation.variables === tx.id
                  }
                />
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Deletion loading state */}
        {deleteMutation.isPending && (
          <div
            data-ocid="transactions.loading_state"
            className="text-center text-xs text-muted-foreground py-2"
          >
            Deleting…
          </div>
        )}
      </div>
    </Layout>
  );
}
