import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useDeleteTransaction,
  useTransactionsByMonth,
} from "@/hooks/useTransactions";
import type { Transaction } from "@/types";
import {
  CATEGORY_BG_CLASS,
  CATEGORY_EMOJI,
  getCategoryColor,
} from "@/utils/categoryColors";
import { Link } from "@tanstack/react-router";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";

interface RecentTransactionsProps {
  month: number;
  year: number;
}

function TransactionRow({
  tx,
  index,
}: {
  tx: Transaction;
  index: number;
}) {
  const deleteTx = useDeleteTransaction();

  async function handleDelete() {
    try {
      await deleteTx.mutateAsync(tx.id);
      toast.success("Transaction deleted");
    } catch {
      toast.error("Failed to delete transaction");
    }
  }

  const dateObj = new Date(`${tx.date}T12:00:00`);
  const dateLabel = dateObj.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });

  return (
    <div
      className="flex items-center gap-3 py-3 group"
      data-ocid={`transactions.item.${index}`}
    >
      {/* Category icon */}
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center text-lg shrink-0"
        style={{
          background: `${getCategoryColor(tx.category)}20`,
        }}
      >
        {CATEGORY_EMOJI[tx.category]}
      </div>

      {/* Description + date */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate">
          {tx.description}
        </p>
        <p className="text-xs text-muted-foreground mt-0.5">{dateLabel}</p>
      </div>

      {/* Amount + badge */}
      <div className="flex flex-col items-end gap-1 shrink-0">
        <span className="font-mono font-semibold text-sm text-foreground">
          -${tx.amount.toFixed(2)}
        </span>
        <span
          className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${CATEGORY_BG_CLASS[tx.category]}`}
        >
          {tx.category}
        </span>
      </div>

      {/* Delete button — visible on hover */}
      <button
        type="button"
        onClick={handleDelete}
        aria-label={`Delete ${tx.description}`}
        data-ocid={`transactions.delete_button.${index}`}
        className="opacity-0 group-hover:opacity-100 focus:opacity-100 p-1.5 rounded-full text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth ml-1"
      >
        <Trash2 className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

export function RecentTransactions({ month, year }: RecentTransactionsProps) {
  const { data: transactions, isLoading } = useTransactionsByMonth(month, year);

  const recent = (transactions ?? [])
    .slice()
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  if (isLoading) {
    return (
      <div className="bg-card rounded-2xl shadow-card border border-border p-4">
        <Skeleton className="h-5 w-44 mb-3" />
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-3 py-3">
            <Skeleton className="w-10 h-10 rounded-full" />
            <div className="flex-1 space-y-1.5">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/3" />
            </div>
            <Skeleton className="h-5 w-16" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      className="bg-card rounded-2xl shadow-card border border-border p-4"
      data-ocid="dashboard.recent_transactions_section"
    >
      <div className="flex items-center justify-between mb-1">
        <h3 className="font-display font-semibold text-base text-foreground">
          Recent Transactions
        </h3>
        {(transactions?.length ?? 0) > 5 && (
          <Link to="/transactions">
            <Button
              variant="ghost"
              size="sm"
              className="text-xs text-primary h-7 px-2"
              data-ocid="dashboard.view_all_transactions_link"
            >
              View all
            </Button>
          </Link>
        )}
      </div>

      {recent.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-8 text-center"
          data-ocid="dashboard.recent_transactions_empty_state"
        >
          <span className="text-3xl mb-2">💸</span>
          <p className="text-muted-foreground text-sm">No transactions yet</p>
          <p className="text-muted-foreground text-xs mt-1">
            Tap + Add to log your first expense
          </p>
        </div>
      ) : (
        <div
          className="divide-y divide-border"
          data-ocid="dashboard.recent_transactions_list"
        >
          {recent.map((tx, i) => (
            <TransactionRow key={tx.id} tx={tx} index={i + 1} />
          ))}
        </div>
      )}
    </div>
  );
}
