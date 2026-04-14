import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import type { Transaction } from "@/types";
import { CATEGORY_CHART_VAR, CATEGORY_EMOJI } from "@/utils/categoryColors";
import { Trash2 } from "lucide-react";

interface TransactionRowProps {
  transaction: Transaction;
  index: number;
  onDelete: (id: string) => void;
  isDeleting?: boolean;
}

function formatDate(dateStr: string): string {
  const d = new Date(`${dateStr}T00:00:00`);
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function TransactionRow({
  transaction,
  index,
  onDelete,
  isDeleting,
}: TransactionRowProps) {
  const { id, description, amount, category, date } = transaction;
  const chartColor = CATEGORY_CHART_VAR[category];
  const emoji = CATEGORY_EMOJI[category];

  return (
    <div
      data-ocid={`transactions.item.${index}`}
      className="flex items-center gap-3 bg-card border border-border rounded-xl px-4 py-3 shadow-card transition-smooth hover:shadow-elevated active:scale-[0.99]"
    >
      {/* Category dot + emoji */}
      <div
        className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-lg"
        style={{
          background:
            `oklch(${chartColor.replace("var(", "").replace(")", "")} / 0.15)`.replace(
              /oklch\(var\(--chart-\d\) \/ 0\.15\)/,
              `color-mix(in oklch, ${chartColor} 20%, transparent)`,
            ),
        }}
        aria-hidden="true"
      >
        {emoji}
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <p className="font-body font-medium text-foreground truncate text-sm leading-tight">
          {description}
        </p>
        <div className="flex items-center gap-2 mt-0.5">
          <span
            className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full"
            style={{
              color: chartColor,
              backgroundColor: `color-mix(in oklch, ${chartColor} 15%, transparent)`,
            }}
          >
            {category}
          </span>
          <span className="text-xs text-muted-foreground">
            {formatDate(date)}
          </span>
        </div>
      </div>

      {/* Amount */}
      <div className="flex-shrink-0 flex items-center gap-2">
        <span className="font-mono font-semibold text-sm text-foreground">
          −${amount.toFixed(2)}
        </span>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth"
              aria-label={`Delete ${description}`}
              data-ocid={`transactions.delete_button.${index}`}
              disabled={isDeleting}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent
            data-ocid={`transactions.dialog.${index}`}
            className="max-w-sm mx-4"
          >
            <AlertDialogHeader>
              <AlertDialogTitle>Delete transaction?</AlertDialogTitle>
              <AlertDialogDescription>
                "{description}" (${amount.toFixed(2)}) will be permanently
                removed from your records.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter className="gap-2">
              <AlertDialogCancel
                data-ocid={`transactions.cancel_button.${index}`}
              >
                Cancel
              </AlertDialogCancel>
              <AlertDialogAction
                onClick={() => onDelete(id)}
                data-ocid={`transactions.confirm_button.${index}`}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}
