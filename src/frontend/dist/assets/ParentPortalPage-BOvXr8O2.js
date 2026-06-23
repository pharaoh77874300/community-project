import { ae as createLucideIcon, r as reactExports, dz as useAttendanceByStudent, j as jsxRuntimeExports, bK as SCHOOL_MONTHS, S as Skeleton, v as Badge, d as useAppStore, cX as useTotalDueByStudentAndSession, cW as usePaymentsByStudentAndSession, b8 as IndianRupee, bJ as formatCurrency, bq as useGetExamResultsByStudent, G as GraduationCap, a8 as useStudents, U as Users, k as CLASS_LABELS } from "./index-texDnZy1.js";
import { C as Card, c as CardContent, a as CardHeader, b as CardTitle } from "./card-DyB4-Wf0.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-DO2xFOdm.js";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-VNgQ80Tz.js";
import { C as Clock } from "./clock-BG607Vod.js";
import { C as CircleCheck } from "./circle-check-DsC-TWN_.js";
import { C as CircleAlert } from "./circle-alert-CqVFFH4A.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-BIMW7n3K.js";
import { B as BookOpen } from "./book-open-Bq37fxes.js";
import "./index-DsxXKWEK.js";
import "./index-DNk-Tdk1.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "m9 16 2 2 4-4", key: "19s6y9" }]
];
const CalendarCheck = createLucideIcon("calendar-check", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "m14 14-4 4", key: "rymu2i" }],
  ["path", { d: "m10 14 4 4", key: "3sz06r" }]
];
const CalendarX = createLucideIcon("calendar-x", __iconNode);
const MONTH_NUMBER = {
  April: 4,
  May: 5,
  June: 6,
  July: 7,
  August: 8,
  September: 9,
  October: 10,
  November: 11,
  December: 12,
  January: 1,
  February: 2,
  March: 3
};
const isPresent = (s) => s === "Present";
const isAbsent = (s) => s === "Absent";
const isLeave = (s) => s === "Late" || s === "HalfDay";
const statusLabel = (s) => isPresent(s) ? "P" : isAbsent(s) ? "A" : "L";
function AttendanceTab({ studentId }) {
  const [selectedMonth, setSelectedMonth] = reactExports.useState("All");
  const { data: records, isLoading } = useAttendanceByStudent(studentId);
  const filtered = (records ?? []).filter((r) => {
    if (selectedMonth === "All") return true;
    const parts = r.date.split("/");
    if (parts.length < 2) return false;
    const mm = Number.parseInt(parts[1], 10);
    return MONTH_NUMBER[selectedMonth] === mm;
  });
  const present = filtered.filter((r) => isPresent(r.status)).length;
  const absent = filtered.filter((r) => isAbsent(r.status)).length;
  const leave = filtered.filter((r) => isLeave(r.status)).length;
  const total = filtered.length;
  const pct = total > 0 ? Math.round(present / total * 100) : 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "parent.attendance.tab", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: selectedMonth, onValueChange: setSelectedMonth, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SelectTrigger,
        {
          className: "w-44",
          "data-ocid": "parent.attendance.month_select",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select month" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "All", children: "All Months" }),
        SCHOOL_MONTHS.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: m, children: m }, m))
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-4 pb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarCheck, { size: 16, className: "text-emerald-600" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-medium", children: "Present" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-foreground", children: present })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-4 pb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarX, { size: 16, className: "text-destructive" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-medium", children: "Absent" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-foreground", children: absent })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-4 pb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 16, className: "text-amber-500" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-medium", children: "Leave" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-foreground", children: leave })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-4 pb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-medium block mb-1", children: "Attendance %" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-2xl font-bold text-foreground", children: [
          pct,
          "%"
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base", children: "Daily Attendance" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 space-y-2", children: ["a", "b", "c", "d", "e", "f", "g", "h"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-full" }, k)) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "py-12 text-center text-muted-foreground text-sm",
          "data-ocid": "parent.attendance.empty_state",
          children: "No attendance records found"
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "#" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Date" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Status" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: filtered.map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          TableRow,
          {
            "data-ocid": `parent.attendance.item.${i + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-muted-foreground text-xs", children: i + 1 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "font-mono text-sm", children: r.date }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: isPresent(r.status) ? "default" : isAbsent(r.status) ? "destructive" : "secondary",
                  className: "w-8 justify-center text-xs",
                  children: statusLabel(r.status)
                }
              ) })
            ]
          },
          `${r.date}-${i}`
        )) })
      ] }) })
    ] })
  ] });
}
function FeeStatementTab({ studentId }) {
  const currentSession = useAppStore((s) => s.currentSession);
  const { data: balance, isLoading: loadingBal } = useTotalDueByStudentAndSession(studentId, currentSession);
  const { data: payments, isLoading: loadingPay } = usePaymentsByStudentAndSession(studentId, currentSession);
  const isLoading = loadingBal || loadingPay;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "parent.fees.tab", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-4 pb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { size: 15, className: "text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-medium", children: "Total Fees" })
        ] }),
        loadingBal ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-24" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-foreground", children: formatCurrency((balance == null ? void 0 : balance.totalFees) ?? 0) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-4 pb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 15, className: "text-emerald-600" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-medium", children: "Paid" })
        ] }),
        loadingBal ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-24" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-foreground", children: formatCurrency((balance == null ? void 0 : balance.totalPaid) ?? 0) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-4 pb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            CircleAlert,
            {
              size: 15,
              className: (balance == null ? void 0 : balance.totalDue) ? "text-destructive" : "text-muted-foreground"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-medium", children: "Due" })
        ] }),
        loadingBal ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-24" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: `text-2xl font-bold ${(balance == null ? void 0 : balance.totalDue) ? "text-destructive" : "text-foreground"}`,
            children: formatCurrency((balance == null ? void 0 : balance.totalDue) ?? 0)
          }
        )
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base", children: [
        "Payment History — ",
        currentSession
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 space-y-2", children: ["a", "b", "c", "d", "e"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-full" }, k)) }) : (payments ?? []).length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "py-12 text-center text-muted-foreground text-sm",
          "data-ocid": "parent.fees.empty_state",
          children: "No payment records for this session"
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "#" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Date" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Receipt No" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Months" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-right", children: "Amount" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: (payments ?? []).map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { "data-ocid": `parent.fees.item.${i + 1}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-muted-foreground text-xs", children: i + 1 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "font-mono text-sm", children: p.paymentDate }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-xs", children: p.receiptNo || "—" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-sm", children: [...new Set(p.items.map((it) => it.month))].join(", ") || "—" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right font-semibold text-sm", children: formatCurrency(p.totalAmount) })
        ] }, p.id)) })
      ] }) })
    ] })
  ] });
}
function gradeColor(pct) {
  if (pct >= 90) return "default";
  if (pct >= 75) return "secondary";
  if (pct >= 50) return "outline";
  return "destructive";
}
function ProgressReportTab({ studentId }) {
  const currentSession = useAppStore((s) => s.currentSession);
  const { data: results, isLoading } = useGetExamResultsByStudent(
    studentId,
    currentSession
  );
  const examResults = results ?? [];
  const examNames = [...new Set(examResults.map((r) => r.examName ?? "Exam"))];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", "data-ocid": "parent.progress.tab", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: ["a", "b", "c"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 w-full" }, k)) }) : examNames.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "py-16 text-center text-muted-foreground rounded-xl border border-dashed border-border flex flex-col items-center gap-3",
      "data-ocid": "parent.progress.empty_state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { size: 32, className: "opacity-40" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm", children: [
          "No exam results published yet for ",
          currentSession
        ] })
      ]
    }
  ) : examNames.map((examName) => {
    const examResult = examResults.find(
      (r) => (r.examName ?? "Exam") === examName
    );
    if (!examResult) return null;
    const rows = examResult.subjectMarks;
    const totalMax = examResult.totalMax;
    const totalObt = examResult.totalObtained;
    const overallPct = totalMax > 0 ? Math.round(totalObt / totalMax * 100) : Math.round(examResult.percentage);
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base", children: examName }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: gradeColor(overallPct), className: "text-xs", children: [
          overallPct,
          "% overall"
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Subject" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-right", children: "Marks" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-right", children: "Max" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-right", children: "%" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Grade" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TableBody, { children: [
          rows.map((sm, i) => {
            const pct = Number(sm.maxMarks) > 0 ? Math.round(
              Number(sm.marksObtained) / Number(sm.maxMarks) * 100
            ) : 0;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TableRow,
              {
                "data-ocid": `parent.progress.item.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-sm", children: sm.subjectName ?? sm.subjectId }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right font-semibold", children: Number(sm.marksObtained) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right text-muted-foreground", children: Number(sm.maxMarks) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(TableCell, { className: "text-right", children: [
                    pct,
                    "%"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: gradeColor(pct),
                      className: "text-xs",
                      children: sm.grade ?? "—"
                    }
                  ) })
                ]
              },
              sm.subjectId
            );
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { className: "bg-muted/30 font-semibold", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: "Total" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right", children: totalObt }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right text-muted-foreground", children: totalMax }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(TableCell, { className: "text-right", children: [
              overallPct,
              "%"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, {})
          ] })
        ] })
      ] }) })
    ] }, examName);
  }) });
}
function ParentPortalPage() {
  var _a;
  const currentUser = useAppStore((s) => s.currentUser);
  const { data: students } = useStudents();
  const phone = (currentUser == null ? void 0 : currentUser.mobile) ?? "";
  const children = (students ?? []).filter(
    (s) => s.fatherMobile && s.fatherMobile === phone || s.motherMobile && s.motherMobile === phone
  );
  const [selectedChildId, setSelectedChildId] = reactExports.useState("");
  const [activeTab, setActiveTab] = reactExports.useState("attendance");
  const effectiveChildId = selectedChildId || ((_a = children[0]) == null ? void 0 : _a.id) || "";
  const selectedChild = children.find((c) => c.id === effectiveChildId);
  if (!phone) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex items-center justify-center h-full p-8",
        "data-ocid": "parent.portal.page",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "max-w-md w-full", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-8 pb-8 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Users,
            {
              size: 48,
              className: "mx-auto mb-4 text-muted-foreground opacity-50"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-semibold mb-2", children: "Not Logged In" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Please log in to access the parent portal." })
        ] }) })
      }
    );
  }
  if (children.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex items-center justify-center h-full p-8",
        "data-ocid": "parent.portal.page",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "max-w-md w-full", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-8 pb-8 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Users,
            {
              size: 48,
              className: "mx-auto mb-4 text-muted-foreground opacity-50"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-semibold mb-2", children: "No Children Found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm", children: [
            "No students are linked to your mobile number (",
            phone,
            "). Contact the school to update records."
          ] })
        ] }) })
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col h-full min-h-0",
      "data-ocid": "parent.portal.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border-b px-6 py-4 flex-shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-9 rounded-lg bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "size-5 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "Parent Portal" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "View your child's attendance, fees and progress" })
              ] })
            ] }),
            children.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: effectiveChildId, onValueChange: setSelectedChildId, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "w-56", "data-ocid": "parent.child.select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select child" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: children.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: c.id, children: [
                c.fullName,
                " — ",
                CLASS_LABELS[c.classLevel] ?? c.classLevel
              ] }, c.id)) })
            ] })
          ] }),
          selectedChild && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex flex-wrap items-center gap-4 text-sm text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: selectedChild.fullName }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              "Adm: ",
              selectedChild.admNo
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              "Class:",
              " ",
              CLASS_LABELS[selectedChild.classLevel] ?? selectedChild.classLevel
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Tabs,
          {
            value: activeTab,
            onValueChange: setActiveTab,
            className: "flex flex-col flex-1 min-h-0",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b px-6 flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                TabsList,
                {
                  className: "h-12 bg-transparent p-0 gap-1",
                  "data-ocid": "parent.portal.tabs",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      TabsTrigger,
                      {
                        value: "attendance",
                        className: "gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-md px-3",
                        "data-ocid": "parent.attendance.tab",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { size: 14 }),
                          " Attendance"
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      TabsTrigger,
                      {
                        value: "fees",
                        className: "gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-md px-3",
                        "data-ocid": "parent.fees.tab",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { size: 14 }),
                          " Fees"
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      TabsTrigger,
                      {
                        value: "progress",
                        className: "gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-md px-3",
                        "data-ocid": "parent.progress.tab",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { size: 14 }),
                          " Progress Report"
                        ]
                      }
                    )
                  ]
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-h-0 overflow-auto bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-6", children: effectiveChildId ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "attendance", className: "m-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AttendanceTab, { studentId: effectiveChildId }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "fees", className: "m-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FeeStatementTab, { studentId: effectiveChildId }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "progress", className: "m-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProgressReportTab, { studentId: effectiveChildId }) })
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "py-12 text-center text-muted-foreground",
                  "data-ocid": "parent.portal.empty_state",
                  children: "Select a child to view their details"
                }
              ) }) })
            ]
          }
        )
      ]
    }
  );
}
export {
  ParentPortalPage as default
};
