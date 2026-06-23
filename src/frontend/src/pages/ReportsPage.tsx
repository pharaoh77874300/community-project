import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAllFeePaymentsBySession,
  useGetFeeRegisterBySession,
  useInventoryItems,
  useInventoryTransactions,
  useRoutes,
  useSections,
  useStaff,
  useStudents,
  useSubjects,
} from "@/hooks/useBackend";
import {
  CLASS_ORDER,
  downloadCSV,
  formatCurrency,
  formatDate,
  getClassLabel,
  sessionYears,
} from "@/lib/utils";
import {
  BarChart2,
  BarChart3,
  BookOpen,
  Bus,
  ClipboardList,
  DollarSign,
  Download,
  GraduationCap,
  Users,
  Wallet,
} from "lucide-react";
import { useMemo, useState } from "react";

type ReportType =
  | "students"
  | "finance"
  | "attendance"
  | "academics"
  | "hr"
  | "transport"
  | "inventory"
  | "fees-due";

interface ReportConfig {
  id: ReportType;
  label: string;
  icon: React.ElementType;
  description: string;
  color: string;
}

const REPORT_TYPES: ReportConfig[] = [
  {
    id: "students",
    label: "Students",
    icon: Users,
    description:
      "Enrollment, class-wise counts, gender & category distribution",
    color: "text-blue-600",
  },
  {
    id: "finance",
    label: "Finance",
    icon: DollarSign,
    description: "Fee collection, payment modes, collector-wise summary",
    color: "text-green-600",
  },
  {
    id: "attendance",
    label: "Attendance",
    icon: ClipboardList,
    description: "Class-wise attendance percentages and daily counts",
    color: "text-orange-600",
  },
  {
    id: "academics",
    label: "Academics",
    icon: BookOpen,
    description: "Classes, sections, subjects and student distribution",
    color: "text-purple-600",
  },
  {
    id: "hr",
    label: "HR / Staff",
    icon: GraduationCap,
    description: "Staff directory, departments, designations and salary",
    color: "text-pink-600",
  },
  {
    id: "transport",
    label: "Transport",
    icon: Bus,
    description: "Routes, bus numbers, drivers and student ridership",
    color: "text-yellow-600",
  },
  {
    id: "inventory",
    label: "Inventory",
    icon: BarChart2,
    description: "Stock levels, categories, purchase and sales transactions",
    color: "text-teal-600",
  },
  {
    id: "fees-due",
    label: "Fee Pending Report",
    icon: Wallet,
    description: "Students with outstanding fee balances this session",
    color: "text-red-600",
  },
];

type Cell = string | React.ReactNode;

function ReportTable({
  headers,
  rows,
  emptyMessage = "No data available for this session",
}: {
  headers: string[];
  rows: Cell[][];
  emptyMessage?: string;
}) {
  if (rows.length === 0) {
    return (
      <div
        className="flex flex-col items-center justify-center py-12 text-muted-foreground"
        data-ocid="reports.empty_state"
      >
        <BarChart3 className="h-10 w-10 mb-3 opacity-30" />
        <p className="text-sm">{emptyMessage}</p>
      </div>
    );
  }
  return (
    <div className="rounded-lg border border-border overflow-auto">
      <table className="w-full text-sm">
        <thead className="bg-muted/40">
          <tr>
            {headers.map((h) => (
              <th
                key={h}
                className="text-left px-4 py-2.5 font-medium text-muted-foreground whitespace-nowrap"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: static report rows
            <tr key={i} className="border-t border-border hover:bg-muted/20">
              {row.map((cell, j) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: static report rows
                <td key={j} className="px-4 py-2.5 text-foreground">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function StatCard({
  label,
  value,
  color = "text-primary",
}: {
  label: string;
  value: string | number;
  color?: string;
}) {
  return (
    <div className="p-4 bg-muted/30 rounded-lg text-center">
      <p className={`text-2xl font-bold ${color}`}>{value}</p>
      <p className="text-xs text-muted-foreground mt-1">{label}</p>
    </div>
  );
}

function SkeletonReport() {
  return (
    <Card>
      <CardHeader>
        <Skeleton className="h-6 w-48" />
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-3 gap-4">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-20 rounded-lg" />
          ))}
        </div>
        <Skeleton className="h-40 rounded-lg" />
      </CardContent>
    </Card>
  );
}

// ── Student Report ─────────────────────────────────────────────────────────────
function StudentReport({
  session,
  classFilter,
}: {
  session: string;
  classFilter: string;
}) {
  const { data: students = [], isLoading } = useStudents();
  const sessionStudents = useMemo(
    () => students.filter((s) => s.sessionId === session),
    [students, session],
  );
  const filtered = useMemo(
    () =>
      classFilter === "all"
        ? sessionStudents
        : sessionStudents.filter((s) => s.classLevel === classFilter),
    [sessionStudents, classFilter],
  );
  const active = filtered.filter((s) => !s.isDiscontinued);
  const discontinued = filtered.filter((s) => s.isDiscontinued);
  const genderCounts = useMemo(() => {
    const m = active.filter((s) => s.gender === "Male").length;
    const f = active.filter((s) => s.gender === "Female").length;
    return { m, f, other: active.length - m - f };
  }, [active]);
  const classRows = useMemo(
    () =>
      CLASS_ORDER.map((cl) => {
        const inClass = filtered.filter((s) => s.classLevel === cl);
        const a = inClass.filter((s) => !s.isDiscontinued).length;
        const d = inClass.filter((s) => s.isDiscontinued).length;
        return {
          class: getClassLabel(cl),
          active: a,
          discontinued: d,
          total: a + d,
        };
      }).filter((r) => r.total > 0),
    [filtered],
  );

  if (isLoading) return <SkeletonReport />;
  return (
    <Card>
      <CardHeader>
        <CardTitle>Student Enrollment — {session}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-4 gap-4">
          <StatCard label="Active Students" value={active.length} />
          <StatCard
            label="Discontinued"
            value={discontinued.length}
            color="text-destructive"
          />
          <StatCard
            label="Male / Female"
            value={`${genderCounts.m} / ${genderCounts.f}`}
            color="text-accent-foreground"
          />
          <StatCard
            label="Total"
            value={filtered.length}
            color="text-primary"
          />
        </div>
        <ReportTable
          headers={["Class", "Active", "Discontinued", "Total"]}
          rows={classRows.map((r) => [
            r.class,
            String(r.active),
            String(r.discontinued),
            String(r.total),
          ])}
        />
      </CardContent>
    </Card>
  );
}

// ── Finance Report ─────────────────────────────────────────────────────────────
function FinanceReport({ session }: { session: string }) {
  const { data: register = [], isLoading } =
    useGetFeeRegisterBySession(session);
  const active = register.filter((e) => !e.isDeleted);
  const totalCollected = active.reduce((s, e) => s + e.totalAmount, 0);
  const totalBalance = active.reduce((s, e) => s + (e.balance ?? 0), 0);

  const byMode = useMemo(() => {
    const map: Record<string, number> = {};
    for (const e of active) {
      const mode = e.paymentMode || "Cash";
      map[mode] = (map[mode] ?? 0) + e.totalAmount;
    }
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [active]);

  const byCollector = useMemo(() => {
    const map: Record<string, number> = {};
    for (const e of active) {
      const c = e.collectedBy || "—";
      map[c] = (map[c] ?? 0) + e.totalAmount;
    }
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [active]);

  if (isLoading) return <SkeletonReport />;
  return (
    <Card>
      <CardHeader>
        <CardTitle>Finance Summary — {session}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-3 gap-4">
          <StatCard
            label="Total Collected"
            value={formatCurrency(totalCollected)}
            color="text-green-600"
          />
          <StatCard
            label="Balance Carried"
            value={formatCurrency(totalBalance)}
            color="text-destructive"
          />
          <StatCard label="Total Receipts" value={active.length} />
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <p className="text-sm font-semibold mb-2 text-foreground">
              Payment Mode Breakdown
            </p>
            <ReportTable
              headers={["Mode", "Amount"]}
              rows={byMode.map(([mode, amt]) => [mode, formatCurrency(amt)])}
            />
          </div>
          <div>
            <p className="text-sm font-semibold mb-2 text-foreground">
              Collector-wise Summary
            </p>
            <ReportTable
              headers={["Collector", "Amount"]}
              rows={byCollector.map(([col, amt]) => [col, formatCurrency(amt)])}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// ── Attendance Report ───────────────────────────────────────────────────────────
function AttendanceReport({
  session,
  classFilter,
}: {
  session: string;
  classFilter: string;
}) {
  const { data: students = [], isLoading } = useStudents();
  const sessionStudents = useMemo(
    () => students.filter((s) => s.sessionId === session && !s.isDiscontinued),
    [students, session],
  );
  const classRows = useMemo(
    () =>
      CLASS_ORDER.filter((cl) => classFilter === "all" || cl === classFilter)
        .map((cl) => {
          const count = sessionStudents.filter(
            (s) => s.classLevel === cl,
          ).length;
          return { class: getClassLabel(cl), count };
        })
        .filter((r) => r.count > 0),
    [sessionStudents, classFilter],
  );

  if (isLoading) return <SkeletonReport />;
  return (
    <Card>
      <CardHeader>
        <CardTitle>Attendance Summary — {session}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-3 gap-4">
          <StatCard
            label="Total Active Students"
            value={sessionStudents.length}
          />
          <StatCard label="Classes with Data" value={classRows.length} />
          <StatCard
            label="Session"
            value={session}
            color="text-accent-foreground"
          />
        </div>
        <p className="text-xs text-muted-foreground">
          Attendance percentage data is recorded per-student in the Attendance
          module. This shows enrolled student counts by class for {session}.
        </p>
        <ReportTable
          headers={["Class", "Enrolled Students"]}
          rows={classRows.map((r) => [r.class, String(r.count)])}
        />
      </CardContent>
    </Card>
  );
}

// ── Academics Report ────────────────────────────────────────────────────────────
function AcademicsReport({ session }: { session: string }) {
  const { data: sections = [], isLoading: sectionsLoading } = useSections();
  const { data: subjects = [], isLoading: subjectsLoading } = useSubjects();
  const { data: students = [], isLoading: studentsLoading } = useStudents();

  const sessionStudents = useMemo(
    () => students.filter((s) => s.sessionId === session),
    [students, session],
  );

  const classCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const s of sessionStudents) {
      map[s.classLevel] = (map[s.classLevel] ?? 0) + 1;
    }
    return map;
  }, [sessionStudents]);

  const uniqueClasses = useMemo(() => {
    const cl = new Set(sections.map((s) => s.classLevel));
    return CLASS_ORDER.filter((c) => cl.has(c));
  }, [sections]);

  const isLoading = sectionsLoading || subjectsLoading || studentsLoading;
  if (isLoading) return <SkeletonReport />;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Academics Overview — {session}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-4 gap-4">
          <StatCard label="Total Classes" value={uniqueClasses.length} />
          <StatCard label="Total Sections" value={sections.length} />
          <StatCard label="Total Subjects" value={subjects.length} />
          <StatCard label="Enrolled Students" value={sessionStudents.length} />
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <p className="text-sm font-semibold mb-2 text-foreground">
              Students per Class
            </p>
            <ReportTable
              headers={["Class", "Students"]}
              rows={CLASS_ORDER.filter((cl) => classCounts[cl] > 0).map(
                (cl) => [getClassLabel(cl), String(classCounts[cl] ?? 0)],
              )}
            />
          </div>
          <div>
            <p className="text-sm font-semibold mb-2 text-foreground">
              Sections
            </p>
            <ReportTable
              headers={["Class", "Section", "Room"]}
              rows={sections.map((s) => [
                getClassLabel(s.classLevel),
                s.name,
                s.roomNo || "—",
              ])}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// ── HR / Staff Report ───────────────────────────────────────────────────────────
function HRReport() {
  const { data: staff = [], isLoading } = useStaff();
  const active = staff.filter((s) => s.isActive);
  const inactive = staff.filter((s) => !s.isActive);

  const deptMap = useMemo(() => {
    const map: Record<string, number> = {};
    for (const s of active) {
      const d = s.department || "General";
      map[d] = (map[d] ?? 0) + 1;
    }
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [active]);

  const totalSalary = active.reduce((s, m) => s + m.basicSalary, 0);

  if (isLoading) return <SkeletonReport />;
  return (
    <Card>
      <CardHeader>
        <CardTitle>Staff Report</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-4 gap-4">
          <StatCard label="Total Staff" value={staff.length} />
          <StatCard
            label="Active"
            value={active.length}
            color="text-green-600"
          />
          <StatCard
            label="Inactive"
            value={inactive.length}
            color="text-destructive"
          />
          <StatCard
            label="Monthly Salary"
            value={formatCurrency(totalSalary)}
            color="text-primary"
          />
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <p className="text-sm font-semibold mb-2 text-foreground">
              Department-wise Count
            </p>
            <ReportTable
              headers={["Department", "Staff"]}
              rows={deptMap.map(([dept, cnt]) => [dept, String(cnt)])}
            />
          </div>
          <div>
            <p className="text-sm font-semibold mb-2 text-foreground">
              Staff Directory
            </p>
            <ReportTable
              headers={["Code", "Name", "Designation", "Joining", "Status"]}
              rows={staff.map((s) => [
                s.staffCode,
                s.fullName,
                s.designation,
                formatDate(s.dateOfJoining),
                <Badge
                  key={s.staffCode}
                  variant={s.isActive ? "default" : "secondary"}
                >
                  {s.isActive ? "Active" : "Inactive"}
                </Badge>,
              ])}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// ── Transport Report ────────────────────────────────────────────────────────────
function TransportReport() {
  const { data: routes = [], isLoading } = useRoutes();
  const { data: students = [] } = useStudents();

  const routeStudentCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const s of students) {
      if (s.transportRouteId) {
        map[s.transportRouteId] = (map[s.transportRouteId] ?? 0) + 1;
      }
    }
    return map;
  }, [students]);

  const totalRiders = Object.values(routeStudentCounts).reduce(
    (sum, c) => sum + c,
    0,
  );

  if (isLoading) return <SkeletonReport />;
  return (
    <Card>
      <CardHeader>
        <CardTitle>Transport Report</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-3 gap-4">
          <StatCard label="Total Routes" value={routes.length} />
          <StatCard label="Total Riders" value={totalRiders} />
          <StatCard
            label="Avg per Route"
            value={
              routes.length > 0 ? Math.round(totalRiders / routes.length) : 0
            }
          />
        </div>
        <ReportTable
          headers={["Route", "Bus No.", "Driver", "Driver Mobile", "Students"]}
          rows={routes.map((r) => [
            r.name,
            r.busNumber || "—",
            r.driverName || "—",
            r.driverMobile || "—",
            String(routeStudentCounts[r.id] ?? 0),
          ])}
        />
      </CardContent>
    </Card>
  );
}

// ── Inventory Report ────────────────────────────────────────────────────────────
function InventoryReport() {
  const { data: items = [], isLoading: itemsLoading } = useInventoryItems();
  const { data: transactions = [], isLoading: txLoading } =
    useInventoryTransactions();

  const totalPurchaseValue = items.reduce(
    (s, it) => s + it.currentStock * it.purchasePrice,
    0,
  );
  const totalSaleValue = items.reduce(
    (s, it) => s + it.currentStock * it.salePrice,
    0,
  );
  const salesTx = transactions.filter((t) => t.type === "Sale");
  const totalSalesAmount = salesTx.reduce((s, t) => s + t.totalAmount, 0);

  const categoryMap = useMemo(() => {
    const map: Record<string, number> = {};
    for (const it of items) {
      const cat = it.category || "General";
      map[cat] = (map[cat] ?? 0) + 1;
    }
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [items]);

  const isLoading = itemsLoading || txLoading;
  if (isLoading) return <SkeletonReport />;
  return (
    <Card>
      <CardHeader>
        <CardTitle>Inventory Report</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-4 gap-4">
          <StatCard label="Total Items" value={items.length} />
          <StatCard
            label="Purchase Value"
            value={formatCurrency(totalPurchaseValue)}
          />
          <StatCard
            label="Sale Value"
            value={formatCurrency(totalSaleValue)}
            color="text-green-600"
          />
          <StatCard
            label="Sales Recorded"
            value={formatCurrency(totalSalesAmount)}
            color="text-primary"
          />
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <p className="text-sm font-semibold mb-2 text-foreground">
              Category-wise Items
            </p>
            <ReportTable
              headers={["Category", "Items"]}
              rows={categoryMap.map(([cat, cnt]) => [cat, String(cnt)])}
            />
          </div>
          <div>
            <p className="text-sm font-semibold mb-2 text-foreground">
              Stock Levels
            </p>
            <ReportTable
              headers={["Item", "Stock", "Min Stock", "Sale Price"]}
              rows={items.map((it) => [
                it.name,
                `${it.currentStock} ${it.unit}`,
                String(it.minStock),
                formatCurrency(it.salePrice),
              ])}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// ── Fees Due Report ─────────────────────────────────────────────────────────────
// ── Fee Pending Report ──────────────────────────────────────────────────────────
function FeesDueReport({ session }: { session: string }) {
  const { data: allPayments = [] } = useAllFeePaymentsBySession(session);
  const { data: students = [], isLoading } = useStudents();
  const { data: sections = [] } = useSections();

  const MONTHS = [
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
    "Jan",
    "Feb",
    "Mar",
  ];
  const MONTH_NUM: Record<string, number> = {
    Apr: 4,
    May: 5,
    Jun: 6,
    Jul: 7,
    Aug: 8,
    Sep: 9,
    Oct: 10,
    Nov: 11,
    Dec: 12,
    Jan: 1,
    Feb: 2,
    Mar: 3,
  };

  const [fpSession, setFpSession] = useState(session);
  const [fpClass, setFpClass] = useState("");
  const [fpSection, setFpSection] = useState("");
  const [fpOptFee, setFpOptFee] = useState<"add" | "dont">("add");
  const [fpAddPaid, setFpAddPaid] = useState(false);
  const [fpMonths, setFpMonths] = useState<string[]>([...MONTHS]);
  const [fpRte, setFpRte] = useState<"all" | "rte" | "non-rte">("all");
  const [fpSearch, setFpSearch] = useState("");
  const [fpShow, setFpShow] = useState(false);

  // Build section name map
  const sectionMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const sec of sections) map.set(sec.id, sec.name);
    return map;
  }, [sections]);

  // Filtered students
  const fpStudents = useMemo(() => {
    if (!fpShow) return [];
    return (students || []).filter((s: any) => {
      const sessionMatch = !fpSession || s.sessionId === fpSession;
      const classMatch = !fpClass || s.classLevel === fpClass;
      const sectionMatch = !fpSection || s.sectionId === fpSection;
      const searchMatch =
        !fpSearch ||
        s.fullName?.toLowerCase().includes(fpSearch.toLowerCase()) ||
        s.admNo?.toLowerCase().includes(fpSearch.toLowerCase());
      return sessionMatch && classMatch && sectionMatch && searchMatch;
    });
  }, [fpShow, students, fpSession, fpClass, fpSection, fpSearch]);

  // Check if a student has paid a specific month
  const isPaid = (studentId: string, monthName: string): boolean => {
    const monthNum = MONTH_NUM[monthName];
    return (allPayments || []).some((p: any) => {
      if (p.studentId !== studentId) return false;
      const dateStr = p.paymentDate || p.date || "";
      let payMonth = 0;
      if (dateStr.includes("/")) {
        const parts = dateStr.split("/");
        payMonth = Number.parseInt(parts[1] || "0");
      } else if (dateStr.includes("-")) {
        const parts = dateStr.split("-");
        payMonth = Number.parseInt(parts[1] || "0");
      }
      return payMonth === monthNum;
    });
  };

  const getMonthlyAmt = (student: any): number => {
    return (
      student.feePlan?.monthlyFee ||
      student.monthlyFee ||
      student.feeAmount ||
      0
    );
  };

  // Export CSV
  const exportCSV = () => {
    const headers = [
      "Sr",
      "Adm No",
      "Name",
      "Father Name",
      "Mobile",
      "Balance",
      ...fpMonths,
      "Total",
    ];
    const rows = fpStudents.map((s: any, i: number) => {
      const amt = getMonthlyAmt(s);
      const monthCols = fpMonths.map((m) => (isPaid(s.id, m) ? "Paid" : amt));
      const balance = fpMonths.filter((m) => !isPaid(s.id, m)).length * amt;
      const total = fpMonths.length * amt;
      return [
        i + 1,
        s.admNo,
        s.fullName,
        s.fatherName || "",
        s.fatherMobile || s.mobile || "",
        balance,
        ...monthCols,
        total,
      ];
    });
    const csv = [headers, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "fee-pending-report.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  if (isLoading) return <SkeletonReport />;

  return (
    <div className="space-y-4" data-ocid="reports.fee_pending.section">
      {/* Filter row */}
      <div className="flex flex-wrap gap-3 items-end bg-card p-4 rounded-lg border border-border shadow-subtle">
        <Select value={fpSession} onValueChange={setFpSession}>
          <SelectTrigger
            className="w-40 h-8 text-sm"
            data-ocid="reports.fee_pending.session_select"
          >
            <SelectValue placeholder="All Sessions" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">All Sessions</SelectItem>
            {sessionYears(2019)
              .reverse()
              .map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
          </SelectContent>
        </Select>

        <Select
          value={fpClass}
          onValueChange={(v) => {
            setFpClass(v);
            setFpSection("");
          }}
        >
          <SelectTrigger
            className="w-40 h-8 text-sm"
            data-ocid="reports.fee_pending.class_select"
          >
            <SelectValue placeholder="All Classes" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">All Classes</SelectItem>
            {[
              ...new Set(
                (students || []).map((s: any) => s.classLevel).filter(Boolean),
              ),
            ]
              .sort()
              .map((c) => (
                <SelectItem key={c} value={c}>
                  {getClassLabel(c)}
                </SelectItem>
              ))}
          </SelectContent>
        </Select>

        <Select value={fpSection} onValueChange={setFpSection}>
          <SelectTrigger
            className="w-40 h-8 text-sm"
            data-ocid="reports.fee_pending.section_select"
          >
            <SelectValue placeholder="All Sections" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">All Sections</SelectItem>
            {[
              ...new Set(
                (students || [])
                  .filter((s: any) => !fpClass || s.classLevel === fpClass)
                  .map((s: any) => s.sectionId)
                  .filter(Boolean),
              ),
            ].map((secId) => (
              <SelectItem key={secId} value={secId}>
                {sectionMap.get(secId) || secId}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <div className="flex gap-3 text-sm">
          <label className="flex items-center gap-1.5 cursor-pointer">
            <input
              type="radio"
              name="fp-opt"
              value="add"
              checked={fpOptFee === "add"}
              onChange={() => setFpOptFee("add")}
              className="accent-primary"
            />
            Add
          </label>
          <label className="flex items-center gap-1.5 cursor-pointer">
            <input
              type="radio"
              name="fp-opt"
              value="dont"
              checked={fpOptFee === "dont"}
              onChange={() => setFpOptFee("dont")}
              className="accent-primary"
            />
            Don't Add
          </label>
        </div>

        <label className="text-sm flex items-center gap-1.5 cursor-pointer">
          <input
            type="checkbox"
            checked={fpAddPaid}
            onChange={(e) => setFpAddPaid(e.target.checked)}
            className="accent-primary"
          />
          Add Paid
        </label>
      </div>

      {/* Month checkboxes row */}
      <div className="flex flex-wrap gap-3 items-center bg-card p-4 rounded-lg border border-border shadow-subtle">
        {MONTHS.map((m) => (
          <label
            key={m}
            className="flex items-center gap-1.5 text-sm cursor-pointer"
          >
            <input
              type="checkbox"
              checked={fpMonths.includes(m)}
              onChange={(e) =>
                setFpMonths((prev) =>
                  e.target.checked ? [...prev, m] : prev.filter((x) => x !== m),
                )
              }
              className="accent-primary"
            />
            {m}
          </label>
        ))}
        <div className="flex gap-3 ml-4 text-sm">
          <label className="flex items-center gap-1.5 cursor-pointer">
            <input
              type="radio"
              name="fp-rte"
              value="all"
              checked={fpRte === "all"}
              onChange={() => setFpRte("all")}
              className="accent-primary"
            />
            All
          </label>
          <label className="flex items-center gap-1.5 cursor-pointer">
            <input
              type="radio"
              name="fp-rte"
              value="rte"
              checked={fpRte === "rte"}
              onChange={() => setFpRte("rte")}
              className="accent-primary"
            />
            RTE
          </label>
          <label className="flex items-center gap-1.5 cursor-pointer">
            <input
              type="radio"
              name="fp-rte"
              value="non-rte"
              checked={fpRte === "non-rte"}
              onChange={() => setFpRte("non-rte")}
              className="accent-primary"
            />
            Non RTE
          </label>
        </div>
        <Button
          className="ml-auto"
          onClick={() => setFpShow(true)}
          data-ocid="reports.fee_pending.filter_button"
        >
          FILTER
        </Button>
      </div>

      {fpShow && (
        <div>
          {/* Export toolbar */}
          <div className="flex gap-2 items-center mb-2">
            <Input
              type="text"
              className="max-w-xs h-8 text-sm"
              placeholder="Search student..."
              value={fpSearch}
              onChange={(e) => setFpSearch(e.target.value)}
              data-ocid="reports.fee_pending.search_input"
            />
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                navigator.clipboard.writeText(
                  fpStudents.map((s: any) => s.fullName).join("\n"),
                );
              }}
              data-ocid="reports.fee_pending.copy_button"
            >
              Copy
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={exportCSV}
              data-ocid="reports.fee_pending.csv_button"
            >
              CSV
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.print()}
              data-ocid="reports.fee_pending.print_button"
            >
              Print/PDF
            </Button>
          </div>

          {/* Table */}
          <div className="overflow-x-auto rounded-lg border border-border shadow-subtle">
            <table className="w-full text-sm border-collapse">
              <thead className="bg-muted/40">
                <tr>
                  <th className="px-2 py-2 text-center font-medium text-muted-foreground">
                    Sr
                  </th>
                  <th className="px-2 py-2 text-left font-medium text-muted-foreground">
                    Adm No
                  </th>
                  <th className="px-2 py-2 text-left font-medium text-muted-foreground">
                    Name
                  </th>
                  <th className="px-2 py-2 text-left font-medium text-muted-foreground">
                    Father Name
                  </th>
                  <th className="px-2 py-2 text-left font-medium text-muted-foreground">
                    Mobile
                  </th>
                  <th className="px-2 py-2 text-right font-medium text-muted-foreground">
                    Balance
                  </th>
                  {fpMonths.map((m) => (
                    <th
                      key={m}
                      className="px-2 py-2 text-center font-medium text-muted-foreground"
                    >
                      {m}
                    </th>
                  ))}
                  <th className="px-2 py-2 text-right font-medium text-muted-foreground">
                    Total
                  </th>
                  <th className="px-2 py-2 text-center font-medium text-muted-foreground">
                    SMS
                  </th>
                </tr>
              </thead>
              <tbody>
                {fpStudents.map((s: any, i: number) => {
                  const amt = getMonthlyAmt(s);
                  const paidMonths = fpMonths.map((m) => isPaid(s.id, m));
                  const balance =
                    fpMonths.filter((_m, idx) => !paidMonths[idx]).length * amt;
                  const total = fpMonths.length * amt;
                  return (
                    <tr
                      key={s.id || i}
                      className={i % 2 === 0 ? "bg-card" : "bg-muted/20"}
                    >
                      <td className="px-2 py-1 text-center">{i + 1}</td>
                      <td className="px-2 py-1">{s.admNo || "-"}</td>
                      <td className="px-2 py-1">{s.fullName}</td>
                      <td className="px-2 py-1">{s.fatherName || "-"}</td>
                      <td className="px-2 py-1">
                        {s.fatherMobile || s.mobile || "-"}
                      </td>
                      <td className="px-2 py-1 text-right text-destructive font-medium">
                        ₹{balance.toFixed(0)}
                      </td>
                      {fpMonths.map((m, idx) => (
                        <td key={m} className="px-2 py-1 text-center">
                          {paidMonths[idx] ? (
                            <span className="text-green-600 font-semibold">
                              Paid
                            </span>
                          ) : (
                            <span className="text-destructive">₹{amt}</span>
                          )}
                        </td>
                      ))}
                      <td className="px-2 py-1 text-right">
                        ₹{total.toFixed(0)}
                      </td>
                      <td className="px-2 py-1 text-center">
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-xs h-6 px-2"
                          data-ocid="reports.fee_pending.sms_button"
                        >
                          SMS
                        </Button>
                      </td>
                    </tr>
                  );
                })}
                {/* Totals row */}
                {fpStudents.length > 0 && (
                  <tr className="bg-muted/40 font-bold">
                    <td className="px-2 py-2" colSpan={5}>
                      Total
                    </td>
                    <td className="px-2 py-2 text-right">
                      ₹
                      {fpStudents
                        .reduce((sum: number, s: any) => {
                          const amt = getMonthlyAmt(s);
                          return (
                            sum +
                            fpMonths.filter((m) => !isPaid(s.id, m)).length *
                              amt
                          );
                        }, 0)
                        .toFixed(0)}
                    </td>
                    {fpMonths.map((m) => (
                      <td key={m} className="px-2 py-2 text-center">
                        ₹
                        {fpStudents
                          .reduce(
                            (sum: number, s: any) =>
                              isPaid(s.id, m) ? sum : sum + getMonthlyAmt(s),
                            0,
                          )
                          .toFixed(0)}
                      </td>
                    ))}
                    <td className="px-2 py-2 text-right">
                      ₹
                      {fpStudents
                        .reduce(
                          (sum: number, s: any) =>
                            sum + fpMonths.length * getMonthlyAmt(s),
                          0,
                        )
                        .toFixed(0)}
                    </td>
                    <td />
                  </tr>
                )}
              </tbody>
            </table>
            {fpStudents.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                No students found. Adjust filters and click FILTER.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ── Main Page ────────────────────────────────────────────────────────────────────
export default function ReportsPage() {
  const [selected, setSelected] = useState<ReportType | null>(null);
  const [session, setSession] = useState("2025-26");
  const [classFilter, setClassFilter] = useState("all");

  const sessions = useMemo(() => sessionYears(2019).reverse(), []);

  // ── Export helpers ──
  const { data: students = [] } = useStudents();
  const { data: staff = [] } = useStaff();
  const { data: feeRegister = [] } = useGetFeeRegisterBySession(session);
  const { data: routes = [] } = useRoutes();
  const { data: inventory = [] } = useInventoryItems();

  function handleExport(type: ReportType) {
    if (type === "students") {
      const sessionStudents = students.filter((s) => s.sessionId === session);
      downloadCSV(
        sessionStudents.map((s) => ({
          "Adm No": s.admNo,
          Name: s.fullName,
          Class: getClassLabel(s.classLevel),
          Gender: s.gender,
          Category: s.category,
          "Father Name": s.fatherName,
          Mobile: s.fatherMobile,
          Status: s.isDiscontinued ? "Discontinued" : "Active",
        })),
        `student-report-${session}`,
      );
    } else if (type === "finance" || type === "fees-due") {
      downloadCSV(
        feeRegister
          .filter((e) => !e.isDeleted)
          .map((e) => ({
            "Receipt No": e.receiptNo,
            "Student ID": e.studentId,
            Name: e.studentName,
            Class: e.className,
            Date: formatDate(e.paymentDate),
            Months: e.months.join(", "),
            "Total Due": e.totalDue,
            "Amount Paid": e.totalAmount,
            Balance: e.balance,
            Mode: e.paymentMode,
            "Collected By": e.collectedBy,
          })),
        `fees-report-${session}`,
      );
    } else if (type === "hr") {
      downloadCSV(
        staff.map((s) => ({
          Code: s.staffCode,
          Name: s.fullName,
          Designation: s.designation,
          Department: s.department,
          Mobile: s.mobile,
          "Joining Date": formatDate(s.dateOfJoining),
          Salary: s.basicSalary,
          Status: s.isActive ? "Active" : "Inactive",
        })),
        "staff-report",
      );
    } else if (type === "transport") {
      downloadCSV(
        routes.map((r) => ({
          Route: r.name,
          "Bus No": r.busNumber,
          Driver: r.driverName,
          "Driver Mobile": r.driverMobile,
        })),
        "transport-report",
      );
    } else if (type === "inventory") {
      downloadCSV(
        inventory.map((it) => ({
          Name: it.name,
          Category: it.category,
          Store: it.store,
          Unit: it.unit,
          Stock: it.currentStock,
          "Min Stock": it.minStock,
          "Purchase Price": it.purchasePrice,
          "Sale Price": it.salePrice,
        })),
        "inventory-report",
      );
    } else {
      downloadCSV([{ note: "No data" }], `${type}-report`);
    }
  }

  const showClassFilter = selected === "students" || selected === "attendance";

  return (
    <div className="p-6 space-y-6" data-ocid="reports.page">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-primary/10">
          <BarChart3 className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">
            Reports
          </h1>
          <p className="text-sm text-muted-foreground">
            Comprehensive reports and analytics — all data is live from the
            system
          </p>
        </div>
      </div>

      {!selected && (
        <div
          className="grid grid-cols-4 gap-4"
          data-ocid="reports.selector.section"
        >
          {REPORT_TYPES.map((rt, i) => (
            <button
              key={rt.id}
              type="button"
              onClick={() => setSelected(rt.id)}
              className="group flex flex-col items-start gap-3 p-5 bg-card border border-border rounded-xl hover:border-primary/50 hover:shadow-md transition-all text-left"
              data-ocid={`reports.item.${i + 1}`}
            >
              <div
                className={`p-2 rounded-lg bg-muted/40 group-hover:scale-110 transition-transform ${rt.color}`}
              >
                <rt.icon className="h-6 w-6" />
              </div>
              <div>
                <p className="font-semibold text-foreground">{rt.label}</p>
                <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                  {rt.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}

      {selected && (
        <div className="space-y-4" data-ocid="reports.view.section">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelected(null)}
                data-ocid="reports.back.button"
              >
                ← Back
              </Button>
              <h2 className="text-lg font-semibold text-foreground">
                {REPORT_TYPES.find((r) => r.id === selected)?.label} Report
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <Label className="text-sm">Session</Label>
              <Select value={session} onValueChange={setSession}>
                <SelectTrigger
                  className="w-28 h-8"
                  data-ocid="reports.session.select"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {sessions.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {showClassFilter && (
                <Select value={classFilter} onValueChange={setClassFilter}>
                  <SelectTrigger
                    className="w-32 h-8"
                    data-ocid="reports.class.select"
                  >
                    <SelectValue placeholder="All Classes" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Classes</SelectItem>
                    {CLASS_ORDER.map((c) => (
                      <SelectItem key={c} value={c}>
                        {getClassLabel(c)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
              <Button
                size="sm"
                onClick={() => handleExport(selected)}
                data-ocid="reports.export.button"
              >
                <Download className="h-4 w-4 mr-2" />
                Export CSV
              </Button>
            </div>
          </div>

          {selected === "students" && (
            <StudentReport session={session} classFilter={classFilter} />
          )}
          {selected === "finance" && <FinanceReport session={session} />}
          {selected === "attendance" && (
            <AttendanceReport session={session} classFilter={classFilter} />
          )}
          {selected === "academics" && <AcademicsReport session={session} />}
          {selected === "hr" && <HRReport />}
          {selected === "transport" && <TransportReport />}
          {selected === "inventory" && <InventoryReport />}
          {selected === "fees-due" && <FeesDueReport session={session} />}
        </div>
      )}
    </div>
  );
}
