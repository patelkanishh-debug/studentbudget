import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { useAddTransaction } from "@/hooks/useTransactions";
import { ALL_CATEGORIES, type Category } from "@/types";
import { CATEGORY_EMOJI } from "@/utils/categoryColors";
import { useState } from "react";
import { toast } from "sonner";

interface AddTransactionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultDate?: string;
}

export function AddTransactionModal({
  open,
  onOpenChange,
  defaultDate,
}: AddTransactionModalProps) {
  const today = defaultDate ?? new Date().toISOString().split("T")[0];
  const addTx = useAddTransaction();

  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<Category>("Food");
  const [date, setDate] = useState(today);
  const [description, setDescription] = useState("");
  const [amountError, setAmountError] = useState("");

  function reset() {
    setAmount("");
    setCategory("Food");
    setDate(today);
    setDescription("");
    setAmountError("");
  }

  function handleClose() {
    reset();
    onOpenChange(false);
  }

  function validateAmount(val: string) {
    const n = Number.parseFloat(val);
    if (!val || Number.isNaN(n) || n <= 0) {
      setAmountError("Enter a valid amount greater than 0");
      return false;
    }
    setAmountError("");
    return true;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validateAmount(amount)) return;
    const numericAmount = Number.parseFloat(amount);

    try {
      await addTx.mutateAsync({
        amount: numericAmount,
        category,
        date,
        description: description.trim() || category,
      });
      toast.success("Transaction added!", {
        description: `$${numericAmount.toFixed(2)} for ${category}`,
      });
      handleClose();
    } catch {
      toast.error("Failed to add transaction. Please try again.");
    }
  }

  return (
    <Sheet open={open} onOpenChange={handleClose}>
      <SheetContent
        side="bottom"
        className="rounded-t-2xl max-h-[90vh] overflow-y-auto"
        data-ocid="add_transaction.dialog"
      >
        <SheetHeader className="mb-4">
          <SheetTitle className="font-display text-lg">
            Add Transaction
          </SheetTitle>
        </SheetHeader>

        <form onSubmit={handleSubmit} className="space-y-4 pb-4">
          {/* Amount */}
          <div className="space-y-1.5">
            <Label htmlFor="tx-amount" className="text-sm font-medium">
              Amount
            </Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-mono text-sm">
                $
              </span>
              <Input
                id="tx-amount"
                type="number"
                inputMode="decimal"
                step="0.01"
                min="0.01"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                onBlur={() => validateAmount(amount)}
                className="pl-7 font-mono text-base"
                data-ocid="add_transaction.amount_input"
              />
            </div>
            {amountError && (
              <p
                className="text-xs text-destructive"
                data-ocid="add_transaction.amount_field_error"
              >
                {amountError}
              </p>
            )}
          </div>

          {/* Category picker */}
          <div className="space-y-1.5">
            <Label className="text-sm font-medium">Category</Label>
            <div
              className="grid grid-cols-4 gap-2"
              data-ocid="add_transaction.category_select"
            >
              {ALL_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`flex flex-col items-center gap-1 p-2 rounded-xl border transition-smooth text-xs font-medium ${
                    category === cat
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-card text-muted-foreground hover:border-primary/40"
                  }`}
                >
                  <span className="text-lg">{CATEGORY_EMOJI[cat]}</span>
                  <span className="leading-none text-[10px] text-center">
                    {cat}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Date picker */}
          <div className="space-y-1.5">
            <Label htmlFor="tx-date" className="text-sm font-medium">
              Date
            </Label>
            <Input
              id="tx-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="font-mono"
              data-ocid="add_transaction.date_input"
            />
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <Label htmlFor="tx-desc" className="text-sm font-medium">
              Description{" "}
              <span className="text-muted-foreground font-normal">
                (optional)
              </span>
            </Label>
            <Textarea
              id="tx-desc"
              placeholder="e.g. Starbucks coffee, monthly bus pass…"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
              className="resize-none"
              data-ocid="add_transaction.description_textarea"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-1">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={handleClose}
              data-ocid="add_transaction.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 font-semibold"
              disabled={addTx.isPending}
              data-ocid="add_transaction.submit_button"
            >
              {addTx.isPending ? "Saving…" : "Add Transaction"}
            </Button>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  );
}
