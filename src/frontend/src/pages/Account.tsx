import { Layout } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAllTransactions } from "@/hooks/useTransactions";
import { RotateCcw, ShieldCheck, Smartphone } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const APP_VERSION = "1.0.0";

export default function Account() {
  const { data: allTx } = useAllTransactions();
  const [confirming, setConfirming] = useState(false);

  function handleReset() {
    if (!confirming) {
      setConfirming(true);
      return;
    }
    localStorage.removeItem("budget_transactions");
    localStorage.removeItem("budget_income");
    localStorage.removeItem("budget_balance");
    window.location.reload();
    toast.success("All data has been reset");
    setConfirming(false);
  }

  const txCount = allTx?.length ?? 0;

  return (
    <Layout title="Account">
      <div data-ocid="account.page" className="space-y-4 animate-fade-in">
        {/* App info */}
        <div className="bg-card border border-border rounded-2xl shadow-card p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
              <Smartphone className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h2 className="font-display font-bold text-base text-foreground">
                Student Budget Tracker
              </h2>
              <div className="flex items-center gap-2 mt-0.5">
                <Badge variant="secondary" className="text-xs font-mono">
                  v{APP_VERSION}
                </Badge>
                <span className="text-xs text-muted-foreground">
                  for students
                </span>
              </div>
            </div>
          </div>
          <p className="text-sm text-muted-foreground font-body leading-relaxed">
            Track your monthly spending, set your income, and understand where
            your money goes. All data is stored locally on this device.
          </p>
        </div>

        {/* Stats summary */}
        <div className="bg-muted/40 border border-border rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <ShieldCheck className="w-4 h-4 text-secondary" />
            <span className="text-sm font-body font-semibold">Your Data</span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-2xl font-mono font-bold text-foreground">
                {txCount}
              </p>
              <p className="text-xs text-muted-foreground">
                transactions stored
              </p>
            </div>
            <div>
              <p className="text-2xl font-mono font-bold text-foreground">
                Local
              </p>
              <p className="text-xs text-muted-foreground">
                stored on this device
              </p>
            </div>
          </div>
        </div>

        {/* Reset data */}
        <div className="bg-card border border-border rounded-2xl shadow-card p-4">
          <div className="flex items-start gap-3 mb-3">
            <RotateCcw className="w-4 h-4 text-destructive mt-0.5 shrink-0" />
            <div>
              <h3 className="text-sm font-body font-semibold text-foreground">
                Reset All Data
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Permanently deletes all your transactions and resets settings.
                This cannot be undone.
              </p>
            </div>
          </div>

          {confirming ? (
            <div className="space-y-2" data-ocid="account.reset_confirm_panel">
              <p className="text-xs font-body text-destructive font-medium">
                Are you sure? All {txCount} transactions will be deleted.
              </p>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="destructive"
                  size="sm"
                  onClick={handleReset}
                  data-ocid="account.confirm_button"
                  className="flex-1"
                >
                  Yes, Reset Everything
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setConfirming(false)}
                  data-ocid="account.cancel_button"
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleReset}
              data-ocid="account.reset_button"
              className="w-full border-destructive/40 text-destructive hover:bg-destructive/10 hover:border-destructive/60"
            >
              <RotateCcw className="w-3.5 h-3.5 mr-1.5" />
              Reset All Data
            </Button>
          )}
        </div>

        {/* Built with */}
        <p className="text-center text-xs text-muted-foreground pb-2">
          © {new Date().getFullYear()}.{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-smooth"
          >
            Built with love using caffeine.ai
          </a>
        </p>
      </div>
    </Layout>
  );
}
