import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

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

interface MonthPickerProps {
  month: number;
  year: number;
  onChange: (month: number, year: number) => void;
}

export function MonthPicker({ month, year, onChange }: MonthPickerProps) {
  const now = new Date();

  function goPrev() {
    if (month === 1) {
      onChange(12, year - 1);
    } else {
      onChange(month - 1, year);
    }
  }

  function goNext() {
    const nextMonth = month === 12 ? 1 : month + 1;
    const nextYear = month === 12 ? year + 1 : year;
    const isInFuture =
      nextYear > now.getFullYear() ||
      (nextYear === now.getFullYear() && nextMonth > now.getMonth() + 1);
    if (!isInFuture) {
      onChange(nextMonth, nextYear);
    }
  }

  const isCurrentMonth =
    month === now.getMonth() + 1 && year === now.getFullYear();

  return (
    <div
      data-ocid="month_picker.panel"
      className="flex items-center justify-between bg-card border border-border rounded-xl px-4 py-3 shadow-card"
    >
      <Button
        variant="ghost"
        size="icon"
        onClick={goPrev}
        aria-label="Previous month"
        data-ocid="month_picker.pagination_prev"
        className="h-9 w-9 rounded-lg hover:bg-muted transition-smooth"
      >
        <ChevronLeft className="h-5 w-5" />
      </Button>

      <div className="text-center">
        <p
          data-ocid="month_picker.label"
          className="font-display font-semibold text-foreground text-base"
        >
          {MONTH_NAMES[month - 1]} {year}
        </p>
        {isCurrentMonth && (
          <span className="text-xs text-muted-foreground">This month</span>
        )}
      </div>

      <Button
        variant="ghost"
        size="icon"
        onClick={goNext}
        disabled={isCurrentMonth}
        aria-label="Next month"
        data-ocid="month_picker.pagination_next"
        className="h-9 w-9 rounded-lg hover:bg-muted transition-smooth disabled:opacity-30"
      >
        <ChevronRight className="h-5 w-5" />
      </Button>
    </div>
  );
}
