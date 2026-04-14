import type { Category } from "@/types";

/**
 * Maps each category to a unique chart CSS variable token.
 * chart-1 → chart-8 are defined in index.css and tailwind.config.js.
 */
export const CATEGORY_CHART_VAR: Record<Category, string> = {
  Food: "var(--chart-1)",
  Transport: "var(--chart-2)",
  Entertainment: "var(--chart-3)",
  Utilities: "var(--chart-4)",
  Shopping: "var(--chart-5)",
  Healthcare: "var(--chart-6)",
  Education: "var(--chart-7)",
  Other: "var(--chart-8)",
};

/** Tailwind bg class for category badge backgrounds (with opacity) */
export const CATEGORY_BG_CLASS: Record<Category, string> = {
  Food: "bg-[oklch(var(--chart-1)/0.15)] text-[oklch(var(--chart-1))]",
  Transport: "bg-[oklch(var(--chart-2)/0.15)] text-[oklch(var(--chart-2))]",
  Entertainment: "bg-[oklch(var(--chart-3)/0.15)] text-[oklch(var(--chart-3))]",
  Utilities: "bg-[oklch(var(--chart-4)/0.15)] text-[oklch(var(--chart-4))]",
  Shopping: "bg-[oklch(var(--chart-5)/0.15)] text-[oklch(var(--chart-5))]",
  Healthcare: "bg-[oklch(var(--chart-6)/0.15)] text-[oklch(var(--chart-6))]",
  Education: "bg-[oklch(var(--chart-7)/0.15)] text-[oklch(var(--chart-7))]",
  Other: "bg-[oklch(var(--chart-8)/0.15)] text-[oklch(var(--chart-8))]",
};

/** Emoji icons for each category */
export const CATEGORY_EMOJI: Record<Category, string> = {
  Food: "🍔",
  Transport: "🚌",
  Entertainment: "🎬",
  Utilities: "💡",
  Shopping: "🛍️",
  Healthcare: "🏥",
  Education: "📚",
  Other: "📦",
};

/** Returns the CSS color value string for recharts */
export function getCategoryColor(category: Category): string {
  return CATEGORY_CHART_VAR[category];
}

/** Returns combined Tailwind class string for a category badge */
export function getCategoryBadgeClass(category: Category): string {
  return CATEGORY_BG_CLASS[category];
}
