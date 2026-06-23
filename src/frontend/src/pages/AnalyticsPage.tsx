import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import type {
  AnalyticsDefaulterRow,
  ClassAttendanceDataPoint,
  ExamPerformanceDataPoint,
  MonthlyFeeDataPoint,
} from "@/hooks/useBackend";
import {
  useAnalyticsAttendanceByClass,
  useAnalyticsDefaulterRisk,
  useAnalyticsExamPerformance,
  useAnalyticsMonthlyFees,
  useDashboardKPIs,
  useSessions,
  useStudents,
} from "@/hooks/useBackend";
import { useAppStore } from "@/store/useAppStore";
import {
  AlertCircle,
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Download,
  GraduationCap,
  MessageSquare,
  RefreshCw,
  TrendingUp,
  Users,
} from "lucide-react";
import { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

// ─── Helpers ────────────────────────────────────────────────────────

const INR = (n: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);

const RISK_CONFIG = {
  High: {
    color: "bg-red-100 text-red-700 border-red-200",
    dot: "bg-red-500",
    label: "High Risk",
  },
  Medium: {
    color: "bg-amber-100 text-amber-700 border-amber-200",
    dot: "bg-amber-500",
    label: "Medium Risk",
  },
  Low: {
    color: "bg-emerald-100 text-emerald-700 border-emerald-200",
    dot: "bg-emerald-500",
    label: "Low Risk",
  },
};

const CHART_COLORS = [
  "#3b82f6",
  "#f59e0b",
  "#10b981",
  "#6366f1",
  "#ef4444",
  "#14b8a6",
  "#f97316",
  "#8b5cf6",
];

function RiskBadge({ level }: { level: AnalyticsDefaulterRow["riskLevel"] }) {
  const cfg = RISK_CONFIG[level];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-semibold border ${cfg.color}`}
    >
      <span className={`size-1.5 rounded-full ${cfg.dot}`} />
      {cfg.label}
    </span>
  );
}

function KpiCard({
  icon: Icon,
  label,
  value,
  sub,
  loading,
  color = "text-primary",
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  sub?: string;
  loading?: boolean;
  color?: string;
}) {
  return (
    <Card className="border-border">
      <CardContent className="pt-5 pb-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-xs text-muted-foreground uppercase tracking-wide font-medium mb-1">
              {label}
            </p>
            {loading ? (
              <Skeleton className="h-7 w-24 mb-1" />
            ) : (
              <p className="text-2xl font-bold font-display text-foreground truncate">
                {value}
              </p>
            )}
            {sub && (
              <p className="text-xs text-muted-foreground mt-0.5">{sub}</p>
            )}
          </div>
          <div
            className={`size-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 ${color}`}
          >
            <Icon className="size-5" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function ChartSkeleton({ rows = 4 }: { rows?: number }) {
  const widths = [60, 70, 80, 90, 75, 65, 85, 95];
  const skeletonKeys = Array.from(
    { length: rows },
    (_, i) => `skeleton-row-${i}`,
  );
  return (
    <div className="space-y-3 pt-4">
      {skeletonKeys.map((key, i) => (
        <Skeleton
          key={key}
          className="h-8 rounded"
          style={{ width: `${widths[i % widths.length]}%` }}
        />
      ))}
    </div>
  );
}

// ─── SMS Modal ──────────────────────────────────────────────────────────

function SmsModal({
  student,
  onClose,
}: {
  student: AnalyticsDefaulterRow;
  onClose: () => void;
}) {
  const defaultMsg = `Dear Parent, fees for ${student.studentName} (Adm. No. ${student.admNo}, ${student.classLevel}) are overdue. Please clear dues at the earliest. - School ERP`;
  const [msg, setMsg] = useState(defaultMsg);
  const waLink = `https://wa.me/91${student.fatherMobile}?text=${encodeURIComponent(msg)}`;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      data-ocid="analytics.sms_modal"
    >
      <div
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
        onKeyDown={(e) => e.key === "Escape" && onClose()}
        role="button"
        tabIndex={-1}
        aria-label="Close modal"
      />
      <div className="relative bg-card rounded-xl border border-border shadow-xl w-full max-w-md p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display font-semibold text-foreground">
            Send Reminder
          </h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            data-ocid="analytics.sms_modal.close_button"
          >
            ✕
          </Button>
        </div>
        <div className="text-sm space-y-1">
          <p className="text-muted-foreground">
            To:{" "}
            <span className="text-foreground font-medium">
              {student.studentName}
            </span>
          </p>
          <p className="text-muted-foreground">
            Mobile:{" "}
            <span className="text-foreground">{student.fatherMobile}</span>
          </p>
          <p className="text-muted-foreground">
            Risk: <RiskBadge level={student.riskLevel} />
          </p>
        </div>
        <textarea
          className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground resize-none focus:outline-none focus:ring-2 focus:ring-ring"
          rows={4}
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          data-ocid="analytics.sms_modal.textarea"
        />
        <div className="flex gap-2">
          <Button
            asChild
            className="flex-1"
            data-ocid="analytics.sms_modal.whatsapp_button"
          >
            <a href={waLink} target="_blank" rel="noreferrer">
              <MessageSquare className="size-4 mr-2" />
              Send WhatsApp
            </a>
          </Button>
          <Button
            variant="outline"
            onClick={onClose}
            data-ocid="analytics.sms_modal.cancel_button"
          >
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
}

// ─── Defaulter Table ────────────────────────────────────────────────────

function DefaulterTable({
  rows,
  loading,
}: {
  rows: AnalyticsDefaulterRow[];
  loading: boolean;
}) {
  const [classFilter, setClassFilter] = useState("all");
  const [riskFilter, setRiskFilter] = useState<
    "all" | "High" | "Medium" | "Low"
  >("all");
  const [search, setSearch] = useState("");
  const [smsTarget, setSmsTarget] = useState<AnalyticsDefaulterRow | null>(
    null,
  );

  const classes = useMemo(() => {
    const s = new Set(rows.map((r) => r.classLevel));
    return Array.from(s).sort();
  }, [rows]);

  const filtered = useMemo(() => {
    return rows.filter((r) => {
      if (classFilter !== "all" && r.classLevel !== classFilter) return false;
      if (riskFilter !== "all" && r.riskLevel !== riskFilter) return false;
      if (
        search &&
        !r.studentName.toLowerCase().includes(search.toLowerCase()) &&
        !r.admNo.toLowerCase().includes(search.toLowerCase())
      )
        return false;
      return true;
    });
  }, [rows, classFilter, riskFilter, search]);

  const exportCsv = () => {
    const headers = [
      "Student Name",
      "Adm No",
      "Class",
      "Section",
      "Last Payment",
      "Months Overdue",
      "Paid %",
      "Attendance %",
      "Avg Marks %",
      "Risk Level",
    ];
    const csvRows = filtered.map((r) => [
      r.studentName,
      r.admNo,
      r.classLevel,
      r.sectionId,
      r.lastPaymentDate ?? "Never",
      r.monthsOverdue,
      r.paidPercent,
      r.attendancePercent ?? "N/A",
      r.avgMarksPercent ?? "N/A",
      r.riskLevel,
    ]);
    const csv = [headers, ...csvRows]
      .map((row) =>
        row
          .map(String)
          .map((v) => `"${v}"`)
          .join(","),
      )
      .join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "fee_defaulter_risk.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4" data-ocid="analytics.defaulter_table">
      {smsTarget && (
        <SmsModal student={smsTarget} onClose={() => setSmsTarget(null)} />
      )}
      {/* Filters */}
      <div className="flex flex-wrap gap-3 items-center">
        <Input
          placeholder="Search student or adm no..."
          className="w-56"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          data-ocid="analytics.defaulter_search_input"
        />
        <Select value={classFilter} onValueChange={setClassFilter}>
          <SelectTrigger
            className="w-36"
            data-ocid="analytics.defaulter_class_select"
          >
            <SelectValue placeholder="All Classes" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Classes</SelectItem>
            {classes.map((cl) => (
              <SelectItem key={cl} value={cl}>
                {cl}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          value={riskFilter}
          onValueChange={(v) => setRiskFilter(v as typeof riskFilter)}
        >
          <SelectTrigger
            className="w-36"
            data-ocid="analytics.defaulter_risk_select"
          >
            <SelectValue placeholder="All Risks" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Risks</SelectItem>
            <SelectItem value="High">High Risk</SelectItem>
            <SelectItem value="Medium">Medium Risk</SelectItem>
            <SelectItem value="Low">Low Risk</SelectItem>
          </SelectContent>
        </Select>
        <div className="ml-auto flex gap-2">
          <Badge variant="outline" className="px-3">
            {filtered.length} students
          </Badge>
          <Button
            variant="outline"
            size="sm"
            onClick={exportCsv}
            data-ocid="analytics.export_csv_button"
          >
            <Download className="size-4 mr-2" />
            Export CSV
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-lg border border-border overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-muted/50 border-b border-border">
              {[
                "Student Name",
                "Adm No",
                "Class",
                "Sec",
                "Last Payment",
                "Overdue",
                "Paid %",
                "Att %",
                "Marks %",
                "Risk",
                "Action",
              ].map((h) => (
                <th
                  key={h}
                  className="px-3 py-2.5 text-left text-xs font-semibold text-muted-foreground whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading &&
              ["sk-r0", "sk-r1", "sk-r2", "sk-r3", "sk-r4"].map((rowKey) => (
                <tr key={rowKey} className="border-b border-border">
                  {[
                    "c0",
                    "c1",
                    "c2",
                    "c3",
                    "c4",
                    "c5",
                    "c6",
                    "c7",
                    "c8",
                    "c9",
                    "c10",
                  ].map((cellKey) => (
                    <td key={cellKey} className="px-3 py-2.5">
                      <Skeleton className="h-4 w-16" />
                    </td>
                  ))}
                </tr>
              ))}
            {!loading && filtered.length === 0 && (
              <tr>
                <td
                  colSpan={11}
                  className="px-3 py-10 text-center text-muted-foreground"
                  data-ocid="analytics.defaulter_table.empty_state"
                >
                  No students match current filters.
                </td>
              </tr>
            )}
            {!loading &&
              filtered.map((row, idx) => (
                <tr
                  key={row.studentId}
                  className="border-b border-border hover:bg-muted/30 transition-colors"
                  data-ocid={`analytics.defaulter_table.item.${idx + 1}`}
                >
                  <td className="px-3 py-2.5 font-medium text-foreground whitespace-nowrap">
                    {row.studentName}
                  </td>
                  <td className="px-3 py-2.5 text-muted-foreground font-mono text-xs">
                    {row.admNo}
                  </td>
                  <td className="px-3 py-2.5 text-muted-foreground">
                    {row.classLevel}
                  </td>
                  <td className="px-3 py-2.5 text-muted-foreground">
                    {row.sectionId}
                  </td>
                  <td className="px-3 py-2.5 text-muted-foreground whitespace-nowrap">
                    {row.lastPaymentDate ? (
                      new Date(row.lastPaymentDate).toLocaleDateString("en-IN")
                    ) : (
                      <span className="text-red-500">Never</span>
                    )}
                  </td>
                  <td className="px-3 py-2.5 text-center">
                    <span
                      className={`font-semibold ${row.monthsOverdue > 0 ? "text-red-600" : "text-emerald-600"}`}
                    >
                      {row.monthsOverdue}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-center">
                    <span
                      className={
                        row.paidPercent < 60
                          ? "text-red-600 font-semibold"
                          : "text-muted-foreground"
                      }
                    >
                      {row.paidPercent}%
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-center">
                    {row.attendancePercent !== null ? (
                      <span
                        className={
                          row.attendancePercent < 75
                            ? "text-amber-600 font-semibold"
                            : "text-muted-foreground"
                        }
                      >
                        {row.attendancePercent}%
                      </span>
                    ) : (
                      <span className="text-muted-foreground/50">—</span>
                    )}
                  </td>
                  <td className="px-3 py-2.5 text-center">
                    {row.avgMarksPercent !== null ? (
                      <span
                        className={
                          row.avgMarksPercent < 40
                            ? "text-red-600 font-semibold"
                            : "text-muted-foreground"
                        }
                      >
                        {row.avgMarksPercent}%
                      </span>
                    ) : (
                      <span className="text-muted-foreground/50">—</span>
                    )}
                  </td>
                  <td className="px-3 py-2.5">
                    <RiskBadge level={row.riskLevel} />
                  </td>
                  <td className="px-3 py-2.5">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 px-2 text-xs"
                      onClick={() => setSmsTarget(row)}
                      data-ocid={`analytics.send_reminder_button.${idx + 1}`}
                    >
                      <MessageSquare className="size-3 mr-1" />
                      SMS
                    </Button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Fee Collection Chart ───────────────────────────────────────────────

function FeeCollectionChart({
  data,
  loading,
}: { data: MonthlyFeeDataPoint[]; loading: boolean }) {
  const formatted = data.map((d) => ({
    ...d,
    amountK: Math.round(d.amount / 1000),
  }));
  return (
    <Card data-ocid="analytics.fee_collection_chart">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-display font-semibold">
          Fee Collection (Apr – Mar)
        </CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <ChartSkeleton rows={6} />
        ) : (
          <ResponsiveContainer width="100%" height={220}>
            <BarChart
              data={formatted}
              margin={{ top: 4, right: 8, left: -10, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis dataKey="label" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `${v}K`} />
              <Tooltip
                formatter={(v: number) => [INR(v * 1000), "Collected"]}
                contentStyle={{ fontSize: 12, borderRadius: 8 }}
              />
              <Bar
                dataKey="amountK"
                fill="oklch(var(--primary))"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}

// ─── Attendance Chart ─────────────────────────────────────────────────────

function AttendanceChart({
  data,
  loading,
}: { data: ClassAttendanceDataPoint[]; loading: boolean }) {
  return (
    <Card data-ocid="analytics.attendance_chart">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-display font-semibold">
          Today’s Attendance by Class
        </CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <ChartSkeleton rows={5} />
        ) : data.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-10 text-muted-foreground"
            data-ocid="analytics.attendance_chart.empty_state"
          >
            <AlertCircle className="size-8 mb-2 opacity-40" />
            <p className="text-sm">No attendance data for today</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={220}>
            <BarChart
              data={data}
              margin={{ top: 4, right: 8, left: -10, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis dataKey="classLabel" tick={{ fontSize: 10 }} />
              <YAxis
                tick={{ fontSize: 11 }}
                tickFormatter={(v) => `${v}%`}
                domain={[0, 100]}
              />
              <Tooltip
                formatter={(v: number, name: string) => [
                  name === "percent" ? `${v}%` : v,
                  name === "percent" ? "Attendance" : name,
                ]}
                contentStyle={{ fontSize: 12, borderRadius: 8 }}
              />
              <Bar dataKey="percent" name="percent" radius={[4, 4, 0, 0]}>
                {data.map((entry) => (
                  <Cell
                    key={entry.classLevel}
                    fill={
                      entry.percent >= 75
                        ? "oklch(0.6 0.18 145)"
                        : entry.percent >= 60
                          ? "oklch(0.72 0.18 60)"
                          : "oklch(0.55 0.22 25)"
                    }
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}

// ─── Student Strength Chart ───────────────────────────────────────────────

function StudentStrengthChart({
  students,
  session,
  loading,
}: {
  students: Array<{
    classLevel: string;
    sessionId: string;
    isDiscontinued: boolean;
  }>;
  session: string;
  loading: boolean;
}) {
  const data = useMemo(() => {
    const classOrder = [
      "PlayWay",
      "LKG",
      "UKG",
      "Class1",
      "Class2",
      "Class3",
      "Class4",
      "Class5",
      "Class6",
      "Class7",
      "Class8",
      "Class9",
      "Class10",
      "Class11",
      "Class12",
    ];
    const labels: Record<string, string> = {
      PlayWay: "PW",
      LKG: "LKG",
      UKG: "UKG",
      Class1: "C1",
      Class2: "C2",
      Class3: "C3",
      Class4: "C4",
      Class5: "C5",
      Class6: "C6",
      Class7: "C7",
      Class8: "C8",
      Class9: "C9",
      Class10: "C10",
      Class11: "C11",
      Class12: "C12",
    };
    const counts: Record<string, number> = {};
    for (const s of students) {
      if (s.sessionId !== session || s.isDiscontinued) continue;
      counts[s.classLevel] = (counts[s.classLevel] ?? 0) + 1;
    }
    return classOrder
      .filter((cl) => counts[cl] > 0)
      .map((cl) => ({
        label: labels[cl] ?? cl,
        count: counts[cl] ?? 0,
      }));
  }, [students, session]);

  return (
    <Card data-ocid="analytics.student_strength_chart">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-display font-semibold">
          Student Strength by Class
        </CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <ChartSkeleton rows={5} />
        ) : data.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-10 text-muted-foreground"
            data-ocid="analytics.strength_chart.empty_state"
          >
            <Users className="size-8 mb-2 opacity-40" />
            <p className="text-sm">No student data available</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={220}>
            <BarChart
              data={data}
              margin={{ top: 4, right: 8, left: -10, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis dataKey="label" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
              <Tooltip
                formatter={(v: number) => [v, "Students"]}
                contentStyle={{ fontSize: 12, borderRadius: 8 }}
              />
              <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                {data.map((d, i) => (
                  <Cell
                    key={d.label}
                    fill={CHART_COLORS[i % CHART_COLORS.length]}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}

// ─── Exam Performance Chart ───────────────────────────────────────────────

function ExamPerformanceChart({
  data,
  loading,
}: { data: ExamPerformanceDataPoint[]; loading: boolean }) {
  return (
    <Card data-ocid="analytics.exam_performance_chart">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-display font-semibold">
          Exam Performance Trends
        </CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <ChartSkeleton rows={4} />
        ) : data.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-10 text-muted-foreground"
            data-ocid="analytics.exam_chart.empty_state"
          >
            <BookOpen className="size-8 mb-2 opacity-40" />
            <p className="text-sm">No exam data available</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={220}>
            <LineChart
              data={data}
              margin={{ top: 4, right: 16, left: -10, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis dataKey="examName" tick={{ fontSize: 10 }} />
              <YAxis
                tick={{ fontSize: 11 }}
                tickFormatter={(v) => `${v}%`}
                domain={[0, 100]}
              />
              <Tooltip
                formatter={(v: number, name: string) => [
                  name === "avgPercent" ? `${v}%` : v,
                  name === "avgPercent" ? "Avg Score" : "Pass Count",
                ]}
                contentStyle={{ fontSize: 12, borderRadius: 8 }}
              />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Line
                type="monotone"
                dataKey="avgPercent"
                name="avgPercent"
                stroke="oklch(var(--primary))"
                strokeWidth={2}
                dot={{ r: 5 }}
                activeDot={{ r: 7 }}
              />
              <Line
                type="monotone"
                dataKey="passCount"
                name="passCount"
                stroke="oklch(0.6 0.18 145)"
                strokeWidth={2}
                strokeDasharray="4 2"
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}

// ─── Risk Distribution Pie ─────────────────────────────────────────────────

function RiskPieChart({
  data,
  loading,
}: { data: AnalyticsDefaulterRow[]; loading: boolean }) {
  const pieData = useMemo(() => {
    const counts = { High: 0, Medium: 0, Low: 0 };
    for (const r of data) counts[r.riskLevel]++;
    return [
      { name: "High Risk", value: counts.High, fill: "#ef4444" },
      { name: "Medium Risk", value: counts.Medium, fill: "#f59e0b" },
      { name: "Low Risk", value: counts.Low, fill: "#10b981" },
    ].filter((d) => d.value > 0);
  }, [data]);

  return (
    <Card data-ocid="analytics.risk_pie_chart">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-display font-semibold">
          Risk Distribution
        </CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <ChartSkeleton rows={4} />
        ) : pieData.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 text-muted-foreground">
            <CheckCircle2 className="size-8 mb-2 text-emerald-500 opacity-70" />
            <p className="text-sm">All students are low risk</p>
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <ResponsiveContainer width="50%" height={180}>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  outerRadius={70}
                  innerRadius={40}
                >
                  {pieData.map((entry) => (
                    <Cell key={entry.name} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 flex-1">
              {pieData.map((d) => (
                <div key={d.name} className="flex items-center gap-2 text-sm">
                  <span
                    className="size-2.5 rounded-full flex-shrink-0"
                    style={{ background: d.fill }}
                  />
                  <span className="text-muted-foreground">{d.name}</span>
                  <span className="ml-auto font-semibold text-foreground">
                    {d.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// ─── Main Page ──────────────────────────────────────────────────────────────

export default function AnalyticsPage() {
  const currentSession = useAppStore((s) => s.currentSession);
  const { data: sessions = [] } = useSessions();
  const [session, setSession] = useState<string>("__current__");

  const activeSession = session === "__current__" ? currentSession : session;

  const { data: kpis, isLoading: kpisLoading } =
    useDashboardKPIs(activeSession);
  const { data: students = [], isLoading: studentsLoading } = useStudents();
  const {
    data: monthlyFees = [],
    isLoading: feesLoading,
    refetch: refetchFees,
  } = useAnalyticsMonthlyFees(activeSession);
  const {
    data: attendanceByClass = [],
    isLoading: attLoading,
    refetch: refetchAtt,
  } = useAnalyticsAttendanceByClass(activeSession);
  const { data: examPerf = [], isLoading: examLoading } =
    useAnalyticsExamPerformance(activeSession);
  const {
    data: defaulters = [],
    isLoading: defaultersLoading,
    refetch: refetchDefaulters,
  } = useAnalyticsDefaulterRisk(activeSession);

  const sessionStudents = useMemo(
    () => students.filter((s) => s.sessionId === activeSession),
    [students, activeSession],
  );

  const highRiskCount = defaulters.filter((d) => d.riskLevel === "High").length;
  const medRiskCount = defaulters.filter(
    (d) => d.riskLevel === "Medium",
  ).length;

  const handleRefresh = () => {
    void refetchFees();
    void refetchAtt();
    void refetchDefaulters();
  };

  return (
    <div className="p-4 md:p-6 space-y-6" data-ocid="analytics.page">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <TrendingUp className="size-5 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold font-display text-foreground">
              Analytics
            </h1>
            <p className="text-xs text-muted-foreground">
              Fee defaulter prediction, attendance, exam performance
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Select value={session} onValueChange={setSession}>
            <SelectTrigger
              className="w-36"
              data-ocid="analytics.session_select"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="__current__">
                Current ({currentSession})
              </SelectItem>
              {sessions.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            data-ocid="analytics.refresh_button"
          >
            <RefreshCw className="size-4" />
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          icon={Users}
          label="Total Students"
          value={
            kpis?.totalStudents
              ? kpis.totalStudents.toLocaleString("en-IN")
              : sessionStudents.length.toLocaleString("en-IN")
          }
          sub={`Session ${activeSession}`}
          loading={kpisLoading || studentsLoading}
        />
        <KpiCard
          icon={GraduationCap}
          label="Fees This Month"
          value={INR(kpis?.feesCollectedMonth ?? 0)}
          loading={kpisLoading}
          color="text-emerald-600"
        />
        <KpiCard
          icon={TrendingUp}
          label="Today’s Attendance"
          value={
            kpis?.v2?.attendanceTodayPresent != null
              ? `${kpis.v2.attendanceTodayPresent}/${kpis.v2.attendanceTodayTotal ?? 0}`
              : `${kpis?.attendancePercent?.toFixed(0) ?? 0}%`
          }
          loading={kpisLoading}
          color="text-blue-600"
        />
        <KpiCard
          icon={AlertTriangle}
          label="High Risk Students"
          value={defaultersLoading ? "..." : String(highRiskCount)}
          sub={medRiskCount > 0 ? `${medRiskCount} medium risk` : undefined}
          loading={defaultersLoading}
          color="text-red-600"
        />
      </div>

      {/* Charts row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <FeeCollectionChart data={monthlyFees} loading={feesLoading} />
        <AttendanceChart data={attendanceByClass} loading={attLoading} />
      </div>

      {/* Charts row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <StudentStrengthChart
          students={students}
          session={activeSession}
          loading={studentsLoading}
        />
        <ExamPerformanceChart data={examPerf} loading={examLoading} />
      </div>

      {/* Risk distribution + summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <RiskPieChart data={defaulters} loading={defaultersLoading} />
        <Card className="lg:col-span-2" data-ocid="analytics.risk_summary_card">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-display font-semibold flex items-center gap-2">
              <AlertTriangle className="size-4 text-amber-500" />
              Fee Defaulter Risk Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">
              Risk score combines 3 factors: payment history, attendance
              (&lt;75%), and exam marks (&lt;40%). Students with 2+ bad factors
              = High Risk.
            </p>
            <div className="grid grid-cols-3 gap-3">
              {(["High", "Medium", "Low"] as const).map((level) => {
                const count = defaulters.filter(
                  (d) => d.riskLevel === level,
                ).length;
                const cfg = RISK_CONFIG[level];
                return (
                  <div
                    key={level}
                    className={`rounded-lg border p-3 ${cfg.color}`}
                  >
                    <p className="text-2xl font-bold font-display">
                      {defaultersLoading ? "..." : count}
                    </p>
                    <p className="text-xs font-medium mt-0.5">{cfg.label}</p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Defaulter Table */}
      <Card data-ocid="analytics.defaulter_section">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-display font-semibold flex items-center gap-2">
            <AlertCircle className="size-4 text-red-500" />
            Fee Defaulter Detail — Risk Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <DefaulterTable rows={defaulters} loading={defaultersLoading} />
        </CardContent>
      </Card>
    </div>
  );
}
