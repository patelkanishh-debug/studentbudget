import { Skeleton } from "@/components/ui/skeleton";
import { useMonthlySummary } from "@/hooks/useTransactions";
import { CATEGORY_EMOJI, getCategoryColor } from "@/utils/categoryColors";
import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

interface CategoryChartProps {
  month: number;
  year: number;
}

interface CustomLabelProps {
  cx: number;
  cy: number;
  midAngle: number;
  innerRadius: number;
  outerRadius: number;
  percent: number;
}

function CustomLabel({
  cx,
  cy,
  midAngle,
  innerRadius,
  outerRadius,
  percent,
}: CustomLabelProps) {
  if (percent < 0.06) return null;
  const RADIAN = Math.PI / 180;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text
      x={x}
      y={y}
      fill="white"
      textAnchor="middle"
      dominantBaseline="central"
      fontSize={11}
      fontWeight={600}
    >
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
}

interface TooltipPayload {
  name: string;
  value: number;
  payload: { percentage: number };
}

function CustomTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: TooltipPayload[];
}) {
  if (!active || !payload?.length) return null;
  const item = payload[0];
  return (
    <div className="bg-card border border-border rounded-xl shadow-elevated px-3 py-2 text-sm">
      <p className="font-semibold text-foreground">
        {CATEGORY_EMOJI[item.name as keyof typeof CATEGORY_EMOJI]} {item.name}
      </p>
      <p className="text-muted-foreground">
        ${item.value.toFixed(2)}{" "}
        <span className="text-primary font-medium">
          ({item.payload.percentage.toFixed(1)}%)
        </span>
      </p>
    </div>
  );
}

export function CategoryChart({ month, year }: CategoryChartProps) {
  const { data: summary, isLoading } = useMonthlySummary(month, year);

  if (isLoading) {
    return (
      <div className="bg-card rounded-2xl shadow-card border border-border p-4">
        <Skeleton className="h-5 w-40 mb-4" />
        <Skeleton className="h-48 w-full rounded-xl" />
      </div>
    );
  }

  const breakdown = summary?.categoryBreakdown ?? [];
  const hasData = breakdown.length > 0;

  return (
    <div
      className="bg-card rounded-2xl shadow-card border border-border p-4"
      data-ocid="dashboard.category_chart_section"
    >
      <h3 className="font-display font-semibold text-base text-foreground mb-4">
        Category Breakdown
      </h3>

      {!hasData ? (
        <div
          className="flex flex-col items-center justify-center py-10 text-center"
          data-ocid="dashboard.chart_empty_state"
        >
          <span className="text-4xl mb-3">📊</span>
          <p className="text-muted-foreground text-sm">
            No transactions this month
          </p>
          <p className="text-muted-foreground text-xs mt-1">
            Add a transaction to see your spending breakdown
          </p>
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie
              data={breakdown}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={90}
              paddingAngle={2}
              dataKey="total"
              nameKey="category"
              labelLine={false}
              label={CustomLabel}
            >
              {breakdown.map((entry) => (
                <Cell
                  key={entry.category}
                  fill={getCategoryColor(entry.category)}
                  stroke="transparent"
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend
              formatter={(value) => (
                <span className="text-xs text-foreground font-medium">
                  {CATEGORY_EMOJI[value as keyof typeof CATEGORY_EMOJI]} {value}
                </span>
              )}
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ paddingTop: 8 }}
            />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
