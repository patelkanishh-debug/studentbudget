import { r as reactExports, j as jsxRuntimeExports, S as Skeleton } from "./index-OsijBxcq.js";
import { a as createLucideIcon, b as useMonthlySummary, h as useAllTransactions, L as Layout, P as PiggyBank } from "./Layout-PSp7ewt2.js";
import { B as Badge } from "./badge-v3Dixy5c.js";
import { u as useSavingsProfile, a as useUpdateIncome, P as Pencil, C as Check, X } from "./useSavings-D5pgQjfo.js";
import { C as CATEGORY_EMOJI, c as getCategoryBadgeClass } from "./categoryColors-CehhwnYP.js";
import { u as ue } from "./index-C8LsJhbb.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M16 17h6v-6", key: "t6n2it" }],
  ["path", { d: "m22 17-8.5-8.5-5 5L2 7", key: "x473p" }]
];
const TrendingDown = createLucideIcon("trending-down", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",
      key: "18etb6"
    }
  ],
  ["path", { d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4", key: "xoc0q4" }]
];
const Wallet = createLucideIcon("wallet", __iconNode);
function StatCard({
  icon: Icon,
  label,
  value,
  sub,
  highlight
}) {
  const highlightClass = highlight === "good" ? "text-secondary" : highlight === "warn" ? "text-accent" : highlight === "bad" ? "text-destructive" : "text-foreground";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl p-4 shadow-card flex items-start gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4.5 h-4.5 text-primary" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: `font-mono font-bold text-xl leading-tight ${highlightClass}`,
          children: value
        }
      ),
      sub && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: sub })
    ] })
  ] });
}
function CategoryRow({ cs }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 py-2.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg w-7 text-center shrink-0", children: CATEGORY_EMOJI[cs.category] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-body font-medium truncate", children: cs.category }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-sm font-semibold ml-2 shrink-0", children: [
          "$",
          cs.total.toFixed(2)
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 rounded-full bg-muted overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "h-full rounded-full bg-primary/70 transition-smooth",
          style: { width: `${Math.min(cs.percentage, 100)}%` }
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Badge,
      {
        className: `shrink-0 text-xs ${getCategoryBadgeClass(cs.category)}`,
        children: [
          cs.percentage.toFixed(0),
          "%"
        ]
      }
    )
  ] });
}
function Savings() {
  const now = /* @__PURE__ */ new Date();
  const month = now.getMonth() + 1;
  const year = now.getFullYear();
  const { data: savings, isLoading: savingsLoading } = useSavingsProfile();
  const { data: summary, isLoading: summaryLoading } = useMonthlySummary(
    month,
    year
  );
  const { data: allTx } = useAllTransactions();
  const updateIncome = useUpdateIncome();
  const [editingIncome, setEditingIncome] = reactExports.useState(false);
  const [incomeInput, setIncomeInput] = reactExports.useState("");
  const inputRef = reactExports.useRef(null);
  const isLoading = savingsLoading || summaryLoading;
  const income = (savings == null ? void 0 : savings.income) ?? 1200;
  const balance = (savings == null ? void 0 : savings.currentBalance) ?? 1250;
  const totalSpent = (summary == null ? void 0 : summary.totalSpent) ?? 0;
  const spentPercent = income > 0 ? Math.min(totalSpent / income * 100, 100) : 0;
  const remaining = income - totalSpent;
  const allTimeSpent = (allTx == null ? void 0 : allTx.reduce((s, tx) => s + tx.amount, 0)) ?? 0;
  const isWarn = spentPercent >= 80 && spentPercent < 100;
  const isBad = spentPercent >= 100;
  function startEdit() {
    setIncomeInput(String(income));
    setEditingIncome(true);
    setTimeout(() => {
      var _a;
      return (_a = inputRef.current) == null ? void 0 : _a.focus();
    }, 50);
  }
  function cancelEdit() {
    setEditingIncome(false);
    setIncomeInput("");
  }
  async function saveIncome() {
    const val = Number.parseFloat(incomeInput);
    if (Number.isNaN(val) || val <= 0) {
      ue.error("Enter a valid income amount");
      return;
    }
    try {
      await updateIncome.mutateAsync(val);
      ue.success("Monthly income updated");
      setEditingIncome(false);
    } catch {
      ue.error("Failed to update income");
    }
  }
  function handleKeyDown(e) {
    if (e.key === "Enter") saveIncome();
    if (e.key === "Escape") cancelEdit();
  }
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { title: "Savings", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "savings.page", className: "space-y-4 animate-fade-in", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 w-full rounded-2xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 w-full rounded-2xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 w-full rounded-2xl" })
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { title: "Savings", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "savings.page", className: "space-y-4 animate-fade-in", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl shadow-card p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "w-4 h-4 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-body font-semibold text-foreground", children: "Monthly Income" })
        ] }),
        !editingIncome && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: startEdit,
            "aria-label": "Edit income",
            "data-ocid": "savings.income_edit_button",
            className: "p-1.5 rounded-lg bg-muted hover:bg-muted/70 text-muted-foreground hover:text-foreground transition-smooth",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-3.5 h-3.5" })
          }
        )
      ] }),
      editingIncome ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-mono", children: "$" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            ref: inputRef,
            type: "number",
            inputMode: "decimal",
            value: incomeInput,
            onChange: (e) => setIncomeInput(e.target.value),
            onKeyDown: handleKeyDown,
            className: "flex-1 bg-muted border border-input rounded-lg px-3 py-2 text-sm font-mono text-foreground focus:outline-none focus:border-ring transition-smooth",
            "data-ocid": "savings.income_input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: saveIncome,
            "aria-label": "Save income",
            "data-ocid": "savings.income_save_button",
            className: "p-2 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary transition-smooth",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-4 h-4" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: cancelEdit,
            "aria-label": "Cancel edit",
            "data-ocid": "savings.income_cancel_button",
            className: "p-2 rounded-lg bg-muted hover:bg-muted/70 text-muted-foreground transition-smooth",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
          }
        )
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono font-bold text-3xl text-foreground", children: [
        "$",
        income.toFixed(2)
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          icon: PiggyBank,
          label: "Savings Balance",
          value: `$${balance.toFixed(2)}`,
          sub: "Current savings",
          highlight: "good"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          icon: TrendingDown,
          label: "This Month Spent",
          value: `$${totalSpent.toFixed(2)}`,
          sub: `${spentPercent.toFixed(0)}% of income`,
          highlight: isBad ? "bad" : isWarn ? "warn" : "good"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl shadow-card p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-body font-semibold", children: "Budget Progress" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `text-xs font-body font-medium ${isBad ? "text-destructive" : isWarn ? "text-accent" : "text-secondary"}`,
            children: isBad ? `Over by $${(totalSpent - income).toFixed(2)}` : isWarn ? `${spentPercent.toFixed(0)}% used — watch out!` : `$${remaining.toFixed(2)} remaining`
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 rounded-full bg-muted overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: `h-full rounded-full transition-smooth ${isBad ? "bg-destructive" : isWarn ? "bg-accent" : "bg-secondary"}`,
          style: { width: `${spentPercent}%` }
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between mt-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "$0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
          "$",
          income.toFixed(0)
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 border border-border rounded-2xl p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body mb-1", children: "All-Time Total Spending" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono font-bold text-2xl text-foreground", children: [
        "$",
        allTimeSpent.toFixed(2)
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Across all recorded transactions" })
    ] }),
    summary && summary.categoryBreakdown.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl shadow-card p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-sm font-body font-semibold mb-2 flex items-center gap-2", children: [
        "Spending by Category",
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground font-normal", children: [
          "—",
          " ",
          now.toLocaleString("default", {
            month: "long",
            year: "numeric"
          })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: summary.categoryBreakdown.sort((a, b) => b.total - a.total).map((cs) => /* @__PURE__ */ jsxRuntimeExports.jsx(CategoryRow, { cs }, cs.category)) })
    ] })
  ] }) });
}
export {
  Savings as default
};
