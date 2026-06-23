import { ae as createLucideIcon, r as reactExports, bS as sessionYears, a8 as useStudents, c0 as useStaff, bV as useGetFeeRegisterBySession, al as useRoutes, cJ as useInventoryItems, j as jsxRuntimeExports, bW as ChartColumn, U as Users, bk as ClipboardList, G as GraduationCap, aD as Bus, B as Button, L as Label, C as CLASS_ORDER, aj as getClassLabel, at as downloadCSV, a1 as formatDate, bJ as formatCurrency, ag as useSections, n as useSubjects, v as Badge, cK as useInventoryTransactions, bL as useAllFeePaymentsBySession, I as Input, S as Skeleton } from "./index-texDnZy1.js";
import { C as Card, a as CardHeader, b as CardTitle, c as CardContent } from "./card-DyB4-Wf0.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-DO2xFOdm.js";
import { B as BookOpen } from "./book-open-Bq37fxes.js";
import { C as ChartNoAxesColumn } from "./chart-no-axes-column-i8qO-4sf.js";
import { W as Wallet } from "./wallet-DgoRl0YS.js";
import { D as Download } from "./download-CjAo5tsC.js";
import "./index-DsxXKWEK.js";
import "./index-DNk-Tdk1.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "12", x2: "12", y1: "2", y2: "22", key: "7eqyqh" }],
  ["path", { d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6", key: "1b0p4s" }]
];
const DollarSign = createLucideIcon("dollar-sign", __iconNode);
const REPORT_TYPES = [
  {
    id: "students",
    label: "Students",
    icon: Users,
    description: "Enrollment, class-wise counts, gender & category distribution",
    color: "text-blue-600"
  },
  {
    id: "finance",
    label: "Finance",
    icon: DollarSign,
    description: "Fee collection, payment modes, collector-wise summary",
    color: "text-green-600"
  },
  {
    id: "attendance",
    label: "Attendance",
    icon: ClipboardList,
    description: "Class-wise attendance percentages and daily counts",
    color: "text-orange-600"
  },
  {
    id: "academics",
    label: "Academics",
    icon: BookOpen,
    description: "Classes, sections, subjects and student distribution",
    color: "text-purple-600"
  },
  {
    id: "hr",
    label: "HR / Staff",
    icon: GraduationCap,
    description: "Staff directory, departments, designations and salary",
    color: "text-pink-600"
  },
  {
    id: "transport",
    label: "Transport",
    icon: Bus,
    description: "Routes, bus numbers, drivers and student ridership",
    color: "text-yellow-600"
  },
  {
    id: "inventory",
    label: "Inventory",
    icon: ChartNoAxesColumn,
    description: "Stock levels, categories, purchase and sales transactions",
    color: "text-teal-600"
  },
  {
    id: "fees-due",
    label: "Fee Pending Report",
    icon: Wallet,
    description: "Students with outstanding fee balances this session",
    color: "text-red-600"
  }
];
function ReportTable({
  headers,
  rows,
  emptyMessage = "No data available for this session"
}) {
  if (rows.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-12 text-muted-foreground",
        "data-ocid": "reports.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "h-10 w-10 mb-3 opacity-30" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", children: emptyMessage })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg border border-border overflow-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-muted/40", children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: headers.map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "th",
      {
        className: "text-left px-4 py-2.5 font-medium text-muted-foreground whitespace-nowrap",
        children: h
      },
      h
    )) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: rows.map((row, i) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: static report rows
      /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-t border-border hover:bg-muted/20", children: row.map((cell, j) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: static report rows
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-foreground", children: cell }, j)
      )) }, i)
    )) })
  ] }) });
}
function StatCard({
  label,
  value,
  color = "text-primary"
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 bg-muted/30 rounded-lg text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `text-2xl font-bold ${color}`, children: value }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: label })
  ] });
}
function SkeletonReport() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-48" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-4", children: [0, 1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 rounded-lg" }, i)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-40 rounded-lg" })
    ] })
  ] });
}
function StudentReport({
  session,
  classFilter
}) {
  const { data: students = [], isLoading } = useStudents();
  const sessionStudents = reactExports.useMemo(
    () => students.filter((s) => s.sessionId === session),
    [students, session]
  );
  const filtered = reactExports.useMemo(
    () => classFilter === "all" ? sessionStudents : sessionStudents.filter((s) => s.classLevel === classFilter),
    [sessionStudents, classFilter]
  );
  const active = filtered.filter((s) => !s.isDiscontinued);
  const discontinued = filtered.filter((s) => s.isDiscontinued);
  const genderCounts = reactExports.useMemo(() => {
    const m = active.filter((s) => s.gender === "Male").length;
    const f = active.filter((s) => s.gender === "Female").length;
    return { m, f, other: active.length - m - f };
  }, [active]);
  const classRows = reactExports.useMemo(
    () => CLASS_ORDER.map((cl) => {
      const inClass = filtered.filter((s) => s.classLevel === cl);
      const a = inClass.filter((s) => !s.isDiscontinued).length;
      const d = inClass.filter((s) => s.isDiscontinued).length;
      return {
        class: getClassLabel(cl),
        active: a,
        discontinued: d,
        total: a + d
      };
    }).filter((r) => r.total > 0),
    [filtered]
  );
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonReport, {});
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { children: [
      "Student Enrollment — ",
      session
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-4 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Active Students", value: active.length }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatCard,
          {
            label: "Discontinued",
            value: discontinued.length,
            color: "text-destructive"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatCard,
          {
            label: "Male / Female",
            value: `${genderCounts.m} / ${genderCounts.f}`,
            color: "text-accent-foreground"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatCard,
          {
            label: "Total",
            value: filtered.length,
            color: "text-primary"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        ReportTable,
        {
          headers: ["Class", "Active", "Discontinued", "Total"],
          rows: classRows.map((r) => [
            r.class,
            String(r.active),
            String(r.discontinued),
            String(r.total)
          ])
        }
      )
    ] })
  ] });
}
function FinanceReport({ session }) {
  const { data: register = [], isLoading } = useGetFeeRegisterBySession(session);
  const active = register.filter((e) => !e.isDeleted);
  const totalCollected = active.reduce((s, e) => s + e.totalAmount, 0);
  const totalBalance = active.reduce((s, e) => s + (e.balance ?? 0), 0);
  const byMode = reactExports.useMemo(() => {
    const map = {};
    for (const e of active) {
      const mode = e.paymentMode || "Cash";
      map[mode] = (map[mode] ?? 0) + e.totalAmount;
    }
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [active]);
  const byCollector = reactExports.useMemo(() => {
    const map = {};
    for (const e of active) {
      const c = e.collectedBy || "—";
      map[c] = (map[c] ?? 0) + e.totalAmount;
    }
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [active]);
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonReport, {});
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { children: [
      "Finance Summary — ",
      session
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatCard,
          {
            label: "Total Collected",
            value: formatCurrency(totalCollected),
            color: "text-green-600"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatCard,
          {
            label: "Balance Carried",
            value: formatCurrency(totalBalance),
            color: "text-destructive"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Total Receipts", value: active.length })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold mb-2 text-foreground", children: "Payment Mode Breakdown" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ReportTable,
            {
              headers: ["Mode", "Amount"],
              rows: byMode.map(([mode, amt]) => [mode, formatCurrency(amt)])
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold mb-2 text-foreground", children: "Collector-wise Summary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ReportTable,
            {
              headers: ["Collector", "Amount"],
              rows: byCollector.map(([col, amt]) => [col, formatCurrency(amt)])
            }
          )
        ] })
      ] })
    ] })
  ] });
}
function AttendanceReport({
  session,
  classFilter
}) {
  const { data: students = [], isLoading } = useStudents();
  const sessionStudents = reactExports.useMemo(
    () => students.filter((s) => s.sessionId === session && !s.isDiscontinued),
    [students, session]
  );
  const classRows = reactExports.useMemo(
    () => CLASS_ORDER.filter((cl) => classFilter === "all" || cl === classFilter).map((cl) => {
      const count = sessionStudents.filter(
        (s) => s.classLevel === cl
      ).length;
      return { class: getClassLabel(cl), count };
    }).filter((r) => r.count > 0),
    [sessionStudents, classFilter]
  );
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonReport, {});
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { children: [
      "Attendance Summary — ",
      session
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatCard,
          {
            label: "Total Active Students",
            value: sessionStudents.length
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Classes with Data", value: classRows.length }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatCard,
          {
            label: "Session",
            value: session,
            color: "text-accent-foreground"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
        "Attendance percentage data is recorded per-student in the Attendance module. This shows enrolled student counts by class for ",
        session,
        "."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        ReportTable,
        {
          headers: ["Class", "Enrolled Students"],
          rows: classRows.map((r) => [r.class, String(r.count)])
        }
      )
    ] })
  ] });
}
function AcademicsReport({ session }) {
  const { data: sections = [], isLoading: sectionsLoading } = useSections();
  const { data: subjects = [], isLoading: subjectsLoading } = useSubjects();
  const { data: students = [], isLoading: studentsLoading } = useStudents();
  const sessionStudents = reactExports.useMemo(
    () => students.filter((s) => s.sessionId === session),
    [students, session]
  );
  const classCounts = reactExports.useMemo(() => {
    const map = {};
    for (const s of sessionStudents) {
      map[s.classLevel] = (map[s.classLevel] ?? 0) + 1;
    }
    return map;
  }, [sessionStudents]);
  const uniqueClasses = reactExports.useMemo(() => {
    const cl = new Set(sections.map((s) => s.classLevel));
    return CLASS_ORDER.filter((c) => cl.has(c));
  }, [sections]);
  const isLoading = sectionsLoading || subjectsLoading || studentsLoading;
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonReport, {});
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { children: [
      "Academics Overview — ",
      session
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-4 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Total Classes", value: uniqueClasses.length }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Total Sections", value: sections.length }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Total Subjects", value: subjects.length }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Enrolled Students", value: sessionStudents.length })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold mb-2 text-foreground", children: "Students per Class" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ReportTable,
            {
              headers: ["Class", "Students"],
              rows: CLASS_ORDER.filter((cl) => classCounts[cl] > 0).map(
                (cl) => [getClassLabel(cl), String(classCounts[cl] ?? 0)]
              )
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold mb-2 text-foreground", children: "Sections" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ReportTable,
            {
              headers: ["Class", "Section", "Room"],
              rows: sections.map((s) => [
                getClassLabel(s.classLevel),
                s.name,
                s.roomNo || "—"
              ])
            }
          )
        ] })
      ] })
    ] })
  ] });
}
function HRReport() {
  const { data: staff = [], isLoading } = useStaff();
  const active = staff.filter((s) => s.isActive);
  const inactive = staff.filter((s) => !s.isActive);
  const deptMap = reactExports.useMemo(() => {
    const map = {};
    for (const s of active) {
      const d = s.department || "General";
      map[d] = (map[d] ?? 0) + 1;
    }
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [active]);
  const totalSalary = active.reduce((s, m) => s + m.basicSalary, 0);
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonReport, {});
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { children: "Staff Report" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-4 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Total Staff", value: staff.length }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatCard,
          {
            label: "Active",
            value: active.length,
            color: "text-green-600"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatCard,
          {
            label: "Inactive",
            value: inactive.length,
            color: "text-destructive"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatCard,
          {
            label: "Monthly Salary",
            value: formatCurrency(totalSalary),
            color: "text-primary"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold mb-2 text-foreground", children: "Department-wise Count" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ReportTable,
            {
              headers: ["Department", "Staff"],
              rows: deptMap.map(([dept, cnt]) => [dept, String(cnt)])
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold mb-2 text-foreground", children: "Staff Directory" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ReportTable,
            {
              headers: ["Code", "Name", "Designation", "Joining", "Status"],
              rows: staff.map((s) => [
                s.staffCode,
                s.fullName,
                s.designation,
                formatDate(s.dateOfJoining),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: s.isActive ? "default" : "secondary",
                    children: s.isActive ? "Active" : "Inactive"
                  },
                  s.staffCode
                )
              ])
            }
          )
        ] })
      ] })
    ] })
  ] });
}
function TransportReport() {
  const { data: routes = [], isLoading } = useRoutes();
  const { data: students = [] } = useStudents();
  const routeStudentCounts = reactExports.useMemo(() => {
    const map = {};
    for (const s of students) {
      if (s.transportRouteId) {
        map[s.transportRouteId] = (map[s.transportRouteId] ?? 0) + 1;
      }
    }
    return map;
  }, [students]);
  const totalRiders = Object.values(routeStudentCounts).reduce(
    (sum, c) => sum + c,
    0
  );
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonReport, {});
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { children: "Transport Report" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Total Routes", value: routes.length }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Total Riders", value: totalRiders }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatCard,
          {
            label: "Avg per Route",
            value: routes.length > 0 ? Math.round(totalRiders / routes.length) : 0
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        ReportTable,
        {
          headers: ["Route", "Bus No.", "Driver", "Driver Mobile", "Students"],
          rows: routes.map((r) => [
            r.name,
            r.busNumber || "—",
            r.driverName || "—",
            r.driverMobile || "—",
            String(routeStudentCounts[r.id] ?? 0)
          ])
        }
      )
    ] })
  ] });
}
function InventoryReport() {
  const { data: items = [], isLoading: itemsLoading } = useInventoryItems();
  const { data: transactions = [], isLoading: txLoading } = useInventoryTransactions();
  const totalPurchaseValue = items.reduce(
    (s, it) => s + it.currentStock * it.purchasePrice,
    0
  );
  const totalSaleValue = items.reduce(
    (s, it) => s + it.currentStock * it.salePrice,
    0
  );
  const salesTx = transactions.filter((t) => t.type === "Sale");
  const totalSalesAmount = salesTx.reduce((s, t) => s + t.totalAmount, 0);
  const categoryMap = reactExports.useMemo(() => {
    const map = {};
    for (const it of items) {
      const cat = it.category || "General";
      map[cat] = (map[cat] ?? 0) + 1;
    }
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [items]);
  const isLoading = itemsLoading || txLoading;
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonReport, {});
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { children: "Inventory Report" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-4 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Total Items", value: items.length }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatCard,
          {
            label: "Purchase Value",
            value: formatCurrency(totalPurchaseValue)
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatCard,
          {
            label: "Sale Value",
            value: formatCurrency(totalSaleValue),
            color: "text-green-600"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatCard,
          {
            label: "Sales Recorded",
            value: formatCurrency(totalSalesAmount),
            color: "text-primary"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold mb-2 text-foreground", children: "Category-wise Items" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ReportTable,
            {
              headers: ["Category", "Items"],
              rows: categoryMap.map(([cat, cnt]) => [cat, String(cnt)])
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold mb-2 text-foreground", children: "Stock Levels" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ReportTable,
            {
              headers: ["Item", "Stock", "Min Stock", "Sale Price"],
              rows: items.map((it) => [
                it.name,
                `${it.currentStock} ${it.unit}`,
                String(it.minStock),
                formatCurrency(it.salePrice)
              ])
            }
          )
        ] })
      ] })
    ] })
  ] });
}
function FeesDueReport({ session }) {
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
    "Mar"
  ];
  const MONTH_NUM = {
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
    Mar: 3
  };
  const [fpSession, setFpSession] = reactExports.useState(session);
  const [fpClass, setFpClass] = reactExports.useState("");
  const [fpSection, setFpSection] = reactExports.useState("");
  const [fpOptFee, setFpOptFee] = reactExports.useState("add");
  const [fpAddPaid, setFpAddPaid] = reactExports.useState(false);
  const [fpMonths, setFpMonths] = reactExports.useState([...MONTHS]);
  const [fpRte, setFpRte] = reactExports.useState("all");
  const [fpSearch, setFpSearch] = reactExports.useState("");
  const [fpShow, setFpShow] = reactExports.useState(false);
  const sectionMap = reactExports.useMemo(() => {
    const map = /* @__PURE__ */ new Map();
    for (const sec of sections) map.set(sec.id, sec.name);
    return map;
  }, [sections]);
  const fpStudents = reactExports.useMemo(() => {
    if (!fpShow) return [];
    return (students || []).filter((s) => {
      var _a, _b;
      const sessionMatch = !fpSession || s.sessionId === fpSession;
      const classMatch = !fpClass || s.classLevel === fpClass;
      const sectionMatch = !fpSection || s.sectionId === fpSection;
      const searchMatch = !fpSearch || ((_a = s.fullName) == null ? void 0 : _a.toLowerCase().includes(fpSearch.toLowerCase())) || ((_b = s.admNo) == null ? void 0 : _b.toLowerCase().includes(fpSearch.toLowerCase()));
      return sessionMatch && classMatch && sectionMatch && searchMatch;
    });
  }, [fpShow, students, fpSession, fpClass, fpSection, fpSearch]);
  const isPaid = (studentId, monthName) => {
    const monthNum = MONTH_NUM[monthName];
    return (allPayments || []).some((p) => {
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
  const getMonthlyAmt = (student) => {
    var _a;
    return ((_a = student.feePlan) == null ? void 0 : _a.monthlyFee) || student.monthlyFee || student.feeAmount || 0;
  };
  const exportCSV = () => {
    const headers = [
      "Sr",
      "Adm No",
      "Name",
      "Father Name",
      "Mobile",
      "Balance",
      ...fpMonths,
      "Total"
    ];
    const rows = fpStudents.map((s, i) => {
      const amt = getMonthlyAmt(s);
      const monthCols = fpMonths.map((m) => isPaid(s.id, m) ? "Paid" : amt);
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
        total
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
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonReport, {});
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "reports.fee_pending.section", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3 items-end bg-card p-4 rounded-lg border border-border shadow-subtle", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: fpSession, onValueChange: setFpSession, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          SelectTrigger,
          {
            className: "w-40 h-8 text-sm",
            "data-ocid": "reports.fee_pending.session_select",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "All Sessions" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "", children: "All Sessions" }),
          sessionYears(2019).reverse().map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: s, children: s }, s))
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Select,
        {
          value: fpClass,
          onValueChange: (v) => {
            setFpClass(v);
            setFpSection("");
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SelectTrigger,
              {
                className: "w-40 h-8 text-sm",
                "data-ocid": "reports.fee_pending.class_select",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "All Classes" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "", children: "All Classes" }),
              [
                ...new Set(
                  (students || []).map((s) => s.classLevel).filter(Boolean)
                )
              ].sort().map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c, children: getClassLabel(c) }, c))
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: fpSection, onValueChange: setFpSection, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          SelectTrigger,
          {
            className: "w-40 h-8 text-sm",
            "data-ocid": "reports.fee_pending.section_select",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "All Sections" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "", children: "All Sections" }),
          [
            ...new Set(
              (students || []).filter((s) => !fpClass || s.classLevel === fpClass).map((s) => s.sectionId).filter(Boolean)
            )
          ].map((secId) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: secId, children: sectionMap.get(secId) || secId }, secId))
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-1.5 cursor-pointer", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "radio",
              name: "fp-opt",
              value: "add",
              checked: fpOptFee === "add",
              onChange: () => setFpOptFee("add"),
              className: "accent-primary"
            }
          ),
          "Add"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-1.5 cursor-pointer", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "radio",
              name: "fp-opt",
              value: "dont",
              checked: fpOptFee === "dont",
              onChange: () => setFpOptFee("dont"),
              className: "accent-primary"
            }
          ),
          "Don't Add"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "text-sm flex items-center gap-1.5 cursor-pointer", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "checkbox",
            checked: fpAddPaid,
            onChange: (e) => setFpAddPaid(e.target.checked),
            className: "accent-primary"
          }
        ),
        "Add Paid"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3 items-center bg-card p-4 rounded-lg border border-border shadow-subtle", children: [
      MONTHS.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "label",
        {
          className: "flex items-center gap-1.5 text-sm cursor-pointer",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "checkbox",
                checked: fpMonths.includes(m),
                onChange: (e) => setFpMonths(
                  (prev) => e.target.checked ? [...prev, m] : prev.filter((x) => x !== m)
                ),
                className: "accent-primary"
              }
            ),
            m
          ]
        },
        m
      )),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 ml-4 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-1.5 cursor-pointer", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "radio",
              name: "fp-rte",
              value: "all",
              checked: fpRte === "all",
              onChange: () => setFpRte("all"),
              className: "accent-primary"
            }
          ),
          "All"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-1.5 cursor-pointer", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "radio",
              name: "fp-rte",
              value: "rte",
              checked: fpRte === "rte",
              onChange: () => setFpRte("rte"),
              className: "accent-primary"
            }
          ),
          "RTE"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-1.5 cursor-pointer", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "radio",
              name: "fp-rte",
              value: "non-rte",
              checked: fpRte === "non-rte",
              onChange: () => setFpRte("non-rte"),
              className: "accent-primary"
            }
          ),
          "Non RTE"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          className: "ml-auto",
          onClick: () => setFpShow(true),
          "data-ocid": "reports.fee_pending.filter_button",
          children: "FILTER"
        }
      )
    ] }),
    fpShow && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 items-center mb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            type: "text",
            className: "max-w-xs h-8 text-sm",
            placeholder: "Search student...",
            value: fpSearch,
            onChange: (e) => setFpSearch(e.target.value),
            "data-ocid": "reports.fee_pending.search_input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            size: "sm",
            onClick: () => {
              navigator.clipboard.writeText(
                fpStudents.map((s) => s.fullName).join("\n")
              );
            },
            "data-ocid": "reports.fee_pending.copy_button",
            children: "Copy"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            size: "sm",
            onClick: exportCSV,
            "data-ocid": "reports.fee_pending.csv_button",
            children: "CSV"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            size: "sm",
            onClick: () => window.print(),
            "data-ocid": "reports.fee_pending.print_button",
            children: "Print/PDF"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "overflow-x-auto rounded-lg border border-border shadow-subtle", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm border-collapse", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-muted/40", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-2 py-2 text-center font-medium text-muted-foreground", children: "Sr" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-2 py-2 text-left font-medium text-muted-foreground", children: "Adm No" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-2 py-2 text-left font-medium text-muted-foreground", children: "Name" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-2 py-2 text-left font-medium text-muted-foreground", children: "Father Name" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-2 py-2 text-left font-medium text-muted-foreground", children: "Mobile" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-2 py-2 text-right font-medium text-muted-foreground", children: "Balance" }),
            fpMonths.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "th",
              {
                className: "px-2 py-2 text-center font-medium text-muted-foreground",
                children: m
              },
              m
            )),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-2 py-2 text-right font-medium text-muted-foreground", children: "Total" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-2 py-2 text-center font-medium text-muted-foreground", children: "SMS" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
            fpStudents.map((s, i) => {
              const amt = getMonthlyAmt(s);
              const paidMonths = fpMonths.map((m) => isPaid(s.id, m));
              const balance = fpMonths.filter((_m, idx) => !paidMonths[idx]).length * amt;
              const total = fpMonths.length * amt;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "tr",
                {
                  className: i % 2 === 0 ? "bg-card" : "bg-muted/20",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-2 py-1 text-center", children: i + 1 }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-2 py-1", children: s.admNo || "-" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-2 py-1", children: s.fullName }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-2 py-1", children: s.fatherName || "-" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-2 py-1", children: s.fatherMobile || s.mobile || "-" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-2 py-1 text-right text-destructive font-medium", children: [
                      "₹",
                      balance.toFixed(0)
                    ] }),
                    fpMonths.map((m, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-2 py-1 text-center", children: paidMonths[idx] ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-600 font-semibold", children: "Paid" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-destructive", children: [
                      "₹",
                      amt
                    ] }) }, m)),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-2 py-1 text-right", children: [
                      "₹",
                      total.toFixed(0)
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-2 py-1 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        variant: "outline",
                        size: "sm",
                        className: "text-xs h-6 px-2",
                        "data-ocid": "reports.fee_pending.sms_button",
                        children: "SMS"
                      }
                    ) })
                  ]
                },
                s.id || i
              );
            }),
            fpStudents.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-muted/40 font-bold", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-2 py-2", colSpan: 5, children: "Total" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-2 py-2 text-right", children: [
                "₹",
                fpStudents.reduce((sum, s) => {
                  const amt = getMonthlyAmt(s);
                  return sum + fpMonths.filter((m) => !isPaid(s.id, m)).length * amt;
                }, 0).toFixed(0)
              ] }),
              fpMonths.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-2 py-2 text-center", children: [
                "₹",
                fpStudents.reduce(
                  (sum, s) => isPaid(s.id, m) ? sum : sum + getMonthlyAmt(s),
                  0
                ).toFixed(0)
              ] }, m)),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-2 py-2 text-right", children: [
                "₹",
                fpStudents.reduce(
                  (sum, s) => sum + fpMonths.length * getMonthlyAmt(s),
                  0
                ).toFixed(0)
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", {})
            ] })
          ] })
        ] }),
        fpStudents.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center py-8 text-muted-foreground", children: "No students found. Adjust filters and click FILTER." })
      ] })
    ] })
  ] });
}
function ReportsPage() {
  var _a;
  const [selected, setSelected] = reactExports.useState(null);
  const [session, setSession] = reactExports.useState("2025-26");
  const [classFilter, setClassFilter] = reactExports.useState("all");
  const sessions = reactExports.useMemo(() => sessionYears(2019).reverse(), []);
  const { data: students = [] } = useStudents();
  const { data: staff = [] } = useStaff();
  const { data: feeRegister = [] } = useGetFeeRegisterBySession(session);
  const { data: routes = [] } = useRoutes();
  const { data: inventory = [] } = useInventoryItems();
  function handleExport(type) {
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
          Status: s.isDiscontinued ? "Discontinued" : "Active"
        })),
        `student-report-${session}`
      );
    } else if (type === "finance" || type === "fees-due") {
      downloadCSV(
        feeRegister.filter((e) => !e.isDeleted).map((e) => ({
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
          "Collected By": e.collectedBy
        })),
        `fees-report-${session}`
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
          Status: s.isActive ? "Active" : "Inactive"
        })),
        "staff-report"
      );
    } else if (type === "transport") {
      downloadCSV(
        routes.map((r) => ({
          Route: r.name,
          "Bus No": r.busNumber,
          Driver: r.driverName,
          "Driver Mobile": r.driverMobile
        })),
        "transport-report"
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
          "Sale Price": it.salePrice
        })),
        "inventory-report"
      );
    } else {
      downloadCSV([{ note: "No data" }], `${type}-report`);
    }
  }
  const showClassFilter = selected === "students" || selected === "attendance";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", "data-ocid": "reports.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2 rounded-lg bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "h-6 w-6 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "Reports" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Comprehensive reports and analytics — all data is live from the system" })
      ] })
    ] }),
    !selected && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-4 gap-4",
        "data-ocid": "reports.selector.section",
        children: REPORT_TYPES.map((rt, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setSelected(rt.id),
            className: "group flex flex-col items-start gap-3 p-5 bg-card border border-border rounded-xl hover:border-primary/50 hover:shadow-md transition-all text-left",
            "data-ocid": `reports.item.${i + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `p-2 rounded-lg bg-muted/40 group-hover:scale-110 transition-transform ${rt.color}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(rt.icon, { className: "h-6 w-6" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: rt.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 line-clamp-2", children: rt.description })
              ] })
            ]
          },
          rt.id
        ))
      }
    ),
    selected && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "reports.view.section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: () => setSelected(null),
              "data-ocid": "reports.back.button",
              children: "← Back"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-semibold text-foreground", children: [
            (_a = REPORT_TYPES.find((r) => r.id === selected)) == null ? void 0 : _a.label,
            " Report"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm", children: "Session" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: session, onValueChange: setSession, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SelectTrigger,
              {
                className: "w-28 h-8",
                "data-ocid": "reports.session.select",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: sessions.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: s, children: s }, s)) })
          ] }),
          showClassFilter && /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: classFilter, onValueChange: setClassFilter, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SelectTrigger,
              {
                className: "w-32 h-8",
                "data-ocid": "reports.class.select",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "All Classes" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All Classes" }),
              CLASS_ORDER.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c, children: getClassLabel(c) }, c))
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              onClick: () => handleExport(selected),
              "data-ocid": "reports.export.button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-4 w-4 mr-2" }),
                "Export CSV"
              ]
            }
          )
        ] })
      ] }),
      selected === "students" && /* @__PURE__ */ jsxRuntimeExports.jsx(StudentReport, { session, classFilter }),
      selected === "finance" && /* @__PURE__ */ jsxRuntimeExports.jsx(FinanceReport, { session }),
      selected === "attendance" && /* @__PURE__ */ jsxRuntimeExports.jsx(AttendanceReport, { session, classFilter }),
      selected === "academics" && /* @__PURE__ */ jsxRuntimeExports.jsx(AcademicsReport, { session }),
      selected === "hr" && /* @__PURE__ */ jsxRuntimeExports.jsx(HRReport, {}),
      selected === "transport" && /* @__PURE__ */ jsxRuntimeExports.jsx(TransportReport, {}),
      selected === "inventory" && /* @__PURE__ */ jsxRuntimeExports.jsx(InventoryReport, {}),
      selected === "fees-due" && /* @__PURE__ */ jsxRuntimeExports.jsx(FeesDueReport, { session })
    ] })
  ] });
}
export {
  ReportsPage as default
};
