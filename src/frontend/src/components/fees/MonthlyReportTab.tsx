import { useAllFeePaymentsBySession, useFeeHeadings } from "@/hooks/useBackend";
import { useAppStore } from "@/store/useAppStore";
import { useMemo, useState } from "react";

const SCHOOL_MONTHS: { label: string; monthNum: number }[] = [
  { label: "April", monthNum: 4 },
  { label: "May", monthNum: 5 },
  { label: "June", monthNum: 6 },
  { label: "July", monthNum: 7 },
  { label: "August", monthNum: 8 },
  { label: "September", monthNum: 9 },
  { label: "October", monthNum: 10 },
  { label: "November", monthNum: 11 },
  { label: "December", monthNum: 12 },
  { label: "January", monthNum: 1 },
  { label: "February", monthNum: 2 },
  { label: "March", monthNum: 3 },
];

const YEAR_OPTIONS = [2023, 2024, 2025, 2026, 2027, 2028];

function parsePaymentDate(
  dateStr: string,
): { month: number; year: number } | null {
  if (!dateStr) return null;

  // Try DD/MM/YYYY
  if (dateStr.includes("/")) {
    const parts = dateStr.split("/");
    if (parts.length === 3) {
      const day = Number.parseInt(parts[0], 10);
      const month = Number.parseInt(parts[1], 10);
      const year = Number.parseInt(parts[2], 10);
      if (!Number.isNaN(day) && !Number.isNaN(month) && !Number.isNaN(year)) {
        return { month, year };
      }
    }
  }

  // Try YYYY-MM-DD
  if (dateStr.includes("-")) {
    const parts = dateStr.split("-");
    if (parts.length === 3) {
      const year = Number.parseInt(parts[0], 10);
      const month = Number.parseInt(parts[1], 10);
      const day = Number.parseInt(parts[2], 10);
      if (!Number.isNaN(year) && !Number.isNaN(month) && !Number.isNaN(day)) {
        return { month, year };
      }
    }
  }

  // Fallback: try native Date parsing
  const d = new Date(dateStr);
  if (!Number.isNaN(d.getTime())) {
    return { month: d.getMonth() + 1, year: d.getFullYear() };
  }

  return null;
}

export default function MonthlyReportTab() {
  const currentSession = useAppStore((s) => s.currentSession);
  const now = new Date();
  const [selectedMonth, setSelectedMonth] = useState<number>(4); // April default
  const [selectedYear, setSelectedYear] = useState<number>(now.getFullYear());

  const { data: allPayments = [], isLoading } = useAllFeePaymentsBySession(
    currentSession ?? "",
  );
  const { data: feeHeadingsList = [] } = useFeeHeadings();

  // Build id → name map for fee headings so numeric IDs never appear
  const headingNameById = useMemo<Record<string, string>>(() => {
    const map: Record<string, string> = {};
    for (const h of feeHeadingsList) {
      map[h.id] = h.name;
    }
    return map;
  }, [feeHeadingsList]);

  const filtered = useMemo(() => {
    return allPayments.filter((p) => {
      const parsed = parsePaymentDate(p.paymentDate);
      if (!parsed) return false;
      return parsed.month === selectedMonth && parsed.year === selectedYear;
    });
  }, [allPayments, selectedMonth, selectedYear]);

  const headingMap = useMemo(() => {
    const map = new Map<string, { count: number; amount: number }>();
    for (const payment of filtered) {
      for (const item of payment.items) {
        const key =
          item.feeHeadingName ||
          headingNameById[item.feeHeadingId] ||
          item.feeHeadingId ||
          "Unknown";
        const existing = map.get(key) ?? { count: 0, amount: 0 };
        map.set(key, {
          count: existing.count + 1,
          amount: existing.amount + item.amount,
        });
      }
    }
    return map;
  }, [filtered, headingNameById]);

  const totalStudents = new Set(filtered.map((p) => p.studentId)).size;
  const totalAmount = filtered.reduce((sum, p) => sum + p.totalAmount, 0);

  const selectedMonthLabel =
    SCHOOL_MONTHS.find((m) => m.monthNum === selectedMonth)?.label ?? "";

  return (
    <div className="bg-card rounded-xl shadow-sm border border-border p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-foreground">
            Monthly Fees Collection Report
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            View fee collection breakdown by month and heading
          </p>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex flex-col gap-1">
            <label
              className="text-xs font-medium text-muted-foreground"
              htmlFor="month-select"
            >
              Month
            </label>
            <select
              id="month-select"
              data-ocid="monthly_report.month_select"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(Number(e.target.value))}
              className="h-9 rounded-lg border border-input bg-background px-3 py-1.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {SCHOOL_MONTHS.map((m) => (
                <option key={m.monthNum} value={m.monthNum}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label
              className="text-xs font-medium text-muted-foreground"
              htmlFor="year-select"
            >
              Year
            </label>
            <select
              id="year-select"
              data-ocid="monthly_report.year_select"
              value={selectedYear}
              onChange={(e) => setSelectedYear(Number(e.target.value))}
              className="h-9 rounded-lg border border-input bg-background px-3 py-1.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {YEAR_OPTIONS.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <div className="bg-primary/10 rounded-lg p-4">
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
            Period
          </p>
          <p className="text-base font-semibold text-foreground mt-1">
            {selectedMonthLabel} {selectedYear}
          </p>
        </div>
        <div className="bg-green-500/10 rounded-lg p-4">
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
            Students Paid
          </p>
          <p className="text-2xl font-bold text-foreground mt-1">
            {totalStudents}
          </p>
        </div>
        <div className="bg-blue-500/10 rounded-lg p-4 col-span-2 sm:col-span-1">
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
            Total Collected
          </p>
          <p className="text-2xl font-bold text-foreground mt-1">
            &#8377;{totalAmount.toLocaleString("en-IN")}
          </p>
        </div>
      </div>

      {/* Table */}
      {isLoading ? (
        <div
          data-ocid="monthly_report.loading_state"
          className="py-12 flex items-center justify-center"
        >
          <div className="flex flex-col items-center gap-3">
            <div className="h-8 w-8 rounded-full border-4 border-primary border-t-transparent animate-spin" />
            <p className="text-sm text-muted-foreground">
              Loading fee data&#8230;
            </p>
          </div>
        </div>
      ) : headingMap.size === 0 ? (
        <div
          data-ocid="monthly_report.empty_state"
          className="py-16 flex flex-col items-center justify-center text-center gap-3 border-2 border-dashed border-border rounded-xl"
        >
          <div className="text-4xl">&#128202;</div>
          <h3 className="text-base font-semibold text-foreground">
            No collections found
          </h3>
          <p className="text-sm text-muted-foreground max-w-xs">
            No fee payments recorded for {selectedMonthLabel} {selectedYear}.
            Try selecting a different month or year.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50 border-b border-border">
                <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                  #
                </th>
                <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                  Fee Heading
                </th>
                <th className="px-4 py-3 text-right font-semibold text-muted-foreground">
                  Students
                </th>
                <th className="px-4 py-3 text-right font-semibold text-muted-foreground">
                  Amount Collected (&#8377;)
                </th>
              </tr>
            </thead>
            <tbody>
              {Array.from(headingMap.entries()).map(([heading, data], idx) => (
                <tr
                  key={heading}
                  data-ocid={`monthly_report.item.${idx + 1}`}
                  className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors"
                >
                  <td className="px-4 py-3 text-muted-foreground">{idx + 1}</td>
                  <td className="px-4 py-3 font-medium text-foreground">
                    {heading}
                  </td>
                  <td className="px-4 py-3 text-right text-foreground">
                    {data.count}
                  </td>
                  <td className="px-4 py-3 text-right font-semibold text-foreground">
                    &#8377;{data.amount.toLocaleString("en-IN")}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-muted/50 border-t-2 border-border">
                <td className="px-4 py-3" colSpan={2}>
                  <span className="font-semibold text-foreground">Total</span>
                </td>
                <td className="px-4 py-3 text-right font-bold text-foreground">
                  {totalStudents}
                </td>
                <td className="px-4 py-3 text-right font-bold text-foreground">
                  &#8377;{totalAmount.toLocaleString("en-IN")}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      )}
    </div>
  );
}
