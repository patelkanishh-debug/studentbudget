const CATEGORY_CHART_VAR = {
  Food: "var(--chart-1)",
  Transport: "var(--chart-2)",
  Entertainment: "var(--chart-3)",
  Utilities: "var(--chart-4)",
  Shopping: "var(--chart-5)",
  Healthcare: "var(--chart-6)",
  Education: "var(--chart-7)",
  Other: "var(--chart-8)"
};
const CATEGORY_BG_CLASS = {
  Food: "bg-[oklch(var(--chart-1)/0.15)] text-[oklch(var(--chart-1))]",
  Transport: "bg-[oklch(var(--chart-2)/0.15)] text-[oklch(var(--chart-2))]",
  Entertainment: "bg-[oklch(var(--chart-3)/0.15)] text-[oklch(var(--chart-3))]",
  Utilities: "bg-[oklch(var(--chart-4)/0.15)] text-[oklch(var(--chart-4))]",
  Shopping: "bg-[oklch(var(--chart-5)/0.15)] text-[oklch(var(--chart-5))]",
  Healthcare: "bg-[oklch(var(--chart-6)/0.15)] text-[oklch(var(--chart-6))]",
  Education: "bg-[oklch(var(--chart-7)/0.15)] text-[oklch(var(--chart-7))]",
  Other: "bg-[oklch(var(--chart-8)/0.15)] text-[oklch(var(--chart-8))]"
};
const CATEGORY_EMOJI = {
  Food: "🍔",
  Transport: "🚌",
  Entertainment: "🎬",
  Utilities: "💡",
  Shopping: "🛍️",
  Healthcare: "🏥",
  Education: "📚",
  Other: "📦"
};
function getCategoryColor(category) {
  return CATEGORY_CHART_VAR[category];
}
function getCategoryBadgeClass(category) {
  return CATEGORY_BG_CLASS[category];
}
export {
  CATEGORY_EMOJI as C,
  CATEGORY_BG_CLASS as a,
  CATEGORY_CHART_VAR as b,
  getCategoryBadgeClass as c,
  getCategoryColor as g
};
