import { useGetAttendanceBreakdown } from "@/hooks/useBackend";
import { useAppStore } from "@/store/useAppStore";
import { TrendingUp } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

// Build the last N date strings in YYYY-MM-DD format
function buildLastNDates(n: number): string[] {
  const dates: string[] = [];
  const now = new Date();
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    dates.push(d.toISOString().split("T")[0]);
  }
  return dates;
}

const LAST_14 = buildLastNDates(14);

// A single-date data-loader; we stack 14 of these.
function useDayPresent(date: string, session: string) {
  return useGetAttendanceBreakdown(date, session);
}

// Tooltip formatter
function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card border border-border rounded-lg px-3 py-2 shadow-md text-xs">
      <p className="font-semibold text-foreground mb-0.5">{label}</p>
      <p className="text-emerald-600 font-bold">{payload[0].value} present</p>
    </div>
  );
}

// Per-day row: fetches data for one date and returns a plain datum object.
// We have to fetch in a parent component because hooks can't be called in loops.
// Instead, we pre-fetch all 14 via 14 hook calls at the top level.
function useDayData(
  dates: string[],
  session: string,
): Array<{ day: string; present: number; date: string }> {
  // Hook calls for each fixed date (hooks must be called at top level —
  // this is valid because dates is always a fixed 14-element array)
  const d0 = useDayPresent(dates[0], session);
  const d1 = useDayPresent(dates[1], session);
  const d2 = useDayPresent(dates[2], session);
  const d3 = useDayPresent(dates[3], session);
  const d4 = useDayPresent(dates[4], session);
  const d5 = useDayPresent(dates[5], session);
  const d6 = useDayPresent(dates[6], session);
  const d7 = useDayPresent(dates[7], session);
  const d8 = useDayPresent(dates[8], session);
  const d9 = useDayPresent(dates[9], session);
  const d10 = useDayPresent(dates[10], session);
  const d11 = useDayPresent(dates[11], session);
  const d12 = useDayPresent(dates[12], session);
  const d13 = useDayPresent(dates[13], session);

  const results = [d0, d1, d2, d3, d4, d5, d6, d7, d8, d9, d10, d11, d12, d13];

  return dates.map((date, i) => {
    const parts = date.split("-");
    const day = parts.length === 3 ? `${parts[2]}/${parts[1]}` : date;
    const data = results[i]?.data;
    return {
      date,
      day,
      present: data?.totalPresent ?? 0,
    };
  });
}

export default function DayWiseAttendanceGraph() {
  const { currentSession } = useAppStore();
  const chartData = useDayData(LAST_14, currentSession);

  const maxVal = Math.max(...chartData.map((d) => d.present), 1);

  return (
    <div className="w-full" data-ocid="dashboard.daywise_attendance_graph">
      {/* Chart title row */}
      <div className="flex items-center gap-2 mb-3">
        <div className="size-7 rounded-md bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center shrink-0">
          <TrendingUp className="size-3.5 text-emerald-600" />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-foreground leading-tight">
            Daily Attendance (Last 14 Days)
          </p>
          <p className="text-[11px] text-muted-foreground">
            Students present per day
          </p>
        </div>
        <span className="ml-auto text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
          Max {maxVal}
        </span>
      </div>

      <ResponsiveContainer width="100%" height={180}>
        <BarChart
          data={chartData}
          margin={{ top: 4, right: 4, bottom: 0, left: -10 }}
          barCategoryGap="30%"
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="oklch(var(--border))"
            vertical={false}
          />
          <XAxis
            dataKey="day"
            tick={{ fontSize: 10 }}
            tickLine={false}
            axisLine={false}
            interval={1}
          />
          <YAxis
            tick={{ fontSize: 10 }}
            tickLine={false}
            axisLine={false}
            allowDecimals={false}
            width={32}
          />
          <Tooltip
            content={<CustomTooltip />}
            cursor={{ fill: "oklch(var(--muted) / 0.4)" }}
          />
          <Bar
            dataKey="present"
            fill="oklch(var(--primary))"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
