import { ae as createLucideIcon, d as useAppStore, j as jsxRuntimeExports, ad as TrendingUp, aG as useGetAttendanceBreakdown, r as reactExports, a7 as useDashboardKPIs, b4 as useGetFeeCollectionSummaryToday, b5 as useNotifications, aE as useNavigate, b6 as DEFAULT_WIDGET_ORDER, b7 as Link, S as Skeleton, B as Button, b8 as IndianRupee, b9 as ClipboardCheck, U as Users, ba as ExternalLink, bb as Briefcase, an as motion, bc as CalendarClock, v as Badge, bd as useStudentSearch, I as Input, X, k as CLASS_LABELS, aP as ChevronRight, be as useSetActiveSession, bf as useListPromiseDates, a8 as useStudents, ag as useSections, a0 as Phone, aF as useGetStaffAttendanceBreakdown } from "./index-texDnZy1.js";
import { R as ResponsiveContainer, H as BarChart, I as CartesianGrid, X as XAxis, Y as YAxis, J as Tooltip, K as Bar } from "./BarChart-ByPQOvoz.js";
import { C as Card, a as CardHeader, b as CardTitle, c as CardContent } from "./card-DyB4-Wf0.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-DO2xFOdm.js";
import { C as CircleAlert } from "./circle-alert-CqVFFH4A.js";
import { B as BookOpen } from "./book-open-Bq37fxes.js";
import { L as Layers } from "./layers-B2CTRbRL.js";
import { P as Plus } from "./plus-CA5Rlt9A.js";
import { G as GripVertical } from "./grip-vertical-DsDXYnik.js";
import { A as Activity } from "./activity-CHI7tIHK.js";
import { S as Search } from "./search-D3dQj8xH.js";
import { C as CircleCheck } from "./circle-check-DsC-TWN_.js";
import { C as CircleX } from "./circle-x-CYaxItkK.js";
import "./index-DsxXKWEK.js";
import "./index-DNk-Tdk1.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8", key: "1w3rig" }],
  ["path", { d: "M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1", key: "n2jgmb" }],
  ["path", { d: "M2 21h20", key: "1nyx9w" }],
  ["path", { d: "M7 8v3", key: "1qtyvj" }],
  ["path", { d: "M12 8v3", key: "hwp4zt" }],
  ["path", { d: "M17 8v3", key: "1i6e5u" }],
  ["path", { d: "M7 4h.01", key: "1bh4kh" }],
  ["path", { d: "M12 4h.01", key: "1ujb9j" }],
  ["path", { d: "M17 4h.01", key: "1upcoc" }]
];
const Cake = createLucideIcon("cake", __iconNode);
function buildLastNDates(n) {
  const dates = [];
  const now = /* @__PURE__ */ new Date();
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    dates.push(d.toISOString().split("T")[0]);
  }
  return dates;
}
const LAST_14 = buildLastNDates(14);
function useDayPresent(date, session) {
  return useGetAttendanceBreakdown(date, session);
}
function CustomTooltip({
  active,
  payload,
  label
}) {
  if (!active || !(payload == null ? void 0 : payload.length)) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-lg px-3 py-2 shadow-md text-xs", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground mb-0.5", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-emerald-600 font-bold", children: [
      payload[0].value,
      " present"
    ] })
  ] });
}
function useDayData(dates, session) {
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
    var _a;
    const parts = date.split("-");
    const day = parts.length === 3 ? `${parts[2]}/${parts[1]}` : date;
    const data = (_a = results[i]) == null ? void 0 : _a.data;
    return {
      date,
      day,
      present: (data == null ? void 0 : data.totalPresent) ?? 0
    };
  });
}
function DayWiseAttendanceGraph() {
  const { currentSession } = useAppStore();
  const chartData = useDayData(LAST_14, currentSession);
  const maxVal = Math.max(...chartData.map((d) => d.present), 1);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full", "data-ocid": "dashboard.daywise_attendance_graph", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-7 rounded-md bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "size-3.5 text-emerald-600" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground leading-tight", children: "Daily Attendance (Last 14 Days)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground", children: "Students present per day" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800", children: [
        "Max ",
        maxVal
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 180, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      BarChart,
      {
        data: chartData,
        margin: { top: 4, right: 4, bottom: 0, left: -10 },
        barCategoryGap: "30%",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            CartesianGrid,
            {
              strokeDasharray: "3 3",
              stroke: "oklch(var(--border))",
              vertical: false
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            XAxis,
            {
              dataKey: "day",
              tick: { fontSize: 10 },
              tickLine: false,
              axisLine: false,
              interval: 1
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            YAxis,
            {
              tick: { fontSize: 10 },
              tickLine: false,
              axisLine: false,
              allowDecimals: false,
              width: 32
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Tooltip,
            {
              content: /* @__PURE__ */ jsxRuntimeExports.jsx(CustomTooltip, {}),
              cursor: { fill: "oklch(var(--muted) / 0.4)" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Bar,
            {
              dataKey: "present",
              fill: "oklch(var(--primary))",
              radius: [4, 4, 0, 0]
            }
          )
        ]
      }
    ) })
  ] });
}
function formatINR(amount) {
  if (!Number.isFinite(amount)) return "₹0";
  const absAmt = Math.abs(Math.round(amount));
  const str = absAmt.toString();
  let result = "";
  if (str.length <= 3) {
    result = str;
  } else {
    const last3 = str.slice(-3);
    const rest = str.slice(0, -3);
    result = `${rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",")},${last3}`;
  }
  return (amount < 0 ? "-₹" : "₹") + result;
}
function FeesTodayModal({
  sessionId,
  onClose
}) {
  const { data, isLoading } = useGetFeeCollectionSummaryToday(sessionId);
  const rows = (data == null ? void 0 : data.rows) ?? [];
  const displayTotal = Number((data == null ? void 0 : data.totalAmount) ?? 0n);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "fixed inset-0 flex items-center justify-center p-4",
      style: { zIndex: 9999 },
      "data-ocid": "fees_today_modal.dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 bg-black/50",
            onClick: onClose,
            onKeyDown: (e) => e.key === "Escape" && onClose(),
            "aria-hidden": "true",
            role: "presentation"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative bg-card border border-border rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between p-4 border-b border-border shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-base font-bold font-display text-foreground", children: "Fees Collected Today" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                Number((data == null ? void 0 : data.studentCount) ?? 0n),
                " students paid today · Total:",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-emerald-600", children: formatINR(displayTotal) })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: onClose,
                className: "size-8 rounded-full hover:bg-muted/60 flex items-center justify-center transition-colors",
                "aria-label": "Close",
                "data-ocid": "fees_today_modal.close_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-auto flex-1 p-1", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-8 flex flex-col items-center justify-center gap-3 text-muted-foreground text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-6 border-2 border-primary border-t-transparent rounded-full animate-spin" }),
            "Loading fee collections…"
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "sticky top-0 bg-muted/80 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-2.5 text-xs font-semibold text-muted-foreground", children: "Receipt No" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-2.5 text-xs font-semibold text-muted-foreground", children: "Student Name" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-2.5 text-xs font-semibold text-muted-foreground", children: "Adm No" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-2.5 text-xs font-semibold text-muted-foreground", children: "Class" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-2.5 text-xs font-semibold text-muted-foreground", children: "Section" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-2.5 text-xs font-semibold text-muted-foreground", children: "Fee Heads" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-3 py-2.5 text-xs font-semibold text-muted-foreground", children: "Amount" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-2.5 text-xs font-semibold text-muted-foreground", children: "Mode" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: rows.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "td",
              {
                colSpan: 8,
                className: "text-center py-10 text-muted-foreground",
                "data-ocid": "fees_today_modal.empty_state",
                children: "No fee collections recorded today."
              }
            ) }) : rows.map((row, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                className: "hover:bg-muted/30 transition-colors",
                "data-ocid": `fees_today_modal.row.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 font-mono text-xs text-muted-foreground", children: row.receiptNo || "—" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 font-medium", children: row.studentName || row.studentId }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 text-xs text-muted-foreground tabular-nums", children: row.admissionNo || "—" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 text-muted-foreground", children: row.className || "N/A" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 text-muted-foreground", children: row.sectionName || "—" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 text-xs text-muted-foreground max-w-[140px] truncate", children: Array.isArray(row.feeHeads) ? row.feeHeads.join(", ") || "—" : "—" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 text-right font-semibold text-emerald-600", children: formatINR(Number(row.amountPaid ?? 0n)) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center text-xs font-medium px-2 py-0.5 rounded-full bg-primary/10 text-primary", children: row.paymentMode }) })
                ]
              },
              `${row.receiptNo}-${i}`
            )) }),
            rows.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tfoot", { className: "border-t-2 border-border bg-muted/50 sticky bottom-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "td",
                {
                  colSpan: 6,
                  className: "px-3 py-2.5 font-semibold text-sm",
                  children: [
                    "Total (",
                    rows.length,
                    " transaction",
                    rows.length !== 1 ? "s" : "",
                    ")"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 text-right text-emerald-600 font-bold", children: formatINR(Number((data == null ? void 0 : data.totalAmount) ?? 0n)) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", {})
            ] }) })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-end gap-2 p-4 border-t border-border shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: onClose,
              className: "px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium",
              "data-ocid": "fees_today_modal.close_button",
              children: "Close"
            }
          ) })
        ] })
      ]
    }
  );
}
function AttendanceBreakdownModal({
  date,
  session,
  onClose,
  onDetails
}) {
  var _a;
  const { data, isLoading } = useGetAttendanceBreakdown(date, session);
  const { data: allStudents = [] } = useStudents();
  const { data: sections = [] } = useSections();
  const [drillRow, setDrillRow] = reactExports.useState(null);
  const dd = date.split("-");
  const displayDate = dd.length === 3 ? `${dd[2]}/${dd[1]}/${dd[0]}` : date;
  const drillSectionId = drillRow ? ((_a = sections.find(
    (sec) => sec.classLevel === drillRow.classLevel && sec.name === drillRow.sectionName
  )) == null ? void 0 : _a.id) ?? null : null;
  const drillStudents = drillRow ? allStudents.filter(
    (s) => s.classLevel === drillRow.classLevel && (!drillSectionId || s.sectionId === drillSectionId) && !s.isDiscontinued
  ) : [];
  if (drillRow) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "fixed inset-0 flex items-center justify-center p-4",
        style: { zIndex: 9999 },
        "data-ocid": "attendance_drill.dialog",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 bg-black/50",
              onClick: () => setDrillRow(null),
              onKeyDown: (e) => e.key === "Escape" && setDrillRow(null),
              "aria-hidden": "true",
              role: "presentation"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative bg-card border border-border rounded-xl shadow-2xl w-full max-w-xl max-h-[90vh] flex flex-col", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between p-4 border-b border-border shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-base font-bold font-display text-foreground", children: [
                  drillRow.classLabel,
                  " — Section ",
                  drillRow.sectionName
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                  displayDate,
                  " · Click student to call"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setDrillRow(null),
                  className: "size-8 rounded-full hover:bg-muted/60 flex items-center justify-center transition-colors",
                  "aria-label": "Back to summary",
                  "data-ocid": "attendance_drill.close_button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" })
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-auto flex-1 p-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "sticky top-0 bg-muted/80 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground", children: "Adm No" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground", children: "Name" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground", children: "Father" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground", children: "Mobile" })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: drillStudents.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "td",
                {
                  colSpan: 4,
                  className: "text-center py-8 text-muted-foreground text-sm",
                  children: "No students found."
                }
              ) }) : drillStudents.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "tr",
                {
                  className: "hover:bg-muted/30 transition-colors",
                  "data-ocid": `attendance_drill.student.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-xs text-muted-foreground tabular-nums", children: s.admNo }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 font-medium", children: s.fullName }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-muted-foreground text-sm", children: s.fatherName }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5", children: s.fatherMobile ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "a",
                      {
                        href: `tel:${s.fatherMobile}`,
                        className: "inline-flex items-center gap-1 text-xs text-primary hover:text-primary/80 font-medium transition-colors",
                        "data-ocid": `attendance_drill.call_button.${i + 1}`,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "size-3" }),
                          s.fatherMobile
                        ]
                      }
                    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "—" }) })
                  ]
                },
                s.id
              )) })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-end p-4 border-t border-border shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setDrillRow(null),
                className: "px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium",
                "data-ocid": "attendance_drill.back_button",
                children: "Back to Summary"
              }
            ) })
          ] })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "fixed inset-0 flex items-center justify-center p-4",
      style: { zIndex: 9999 },
      "data-ocid": "attendance_modal.dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 bg-black/50",
            onClick: onClose,
            onKeyDown: (e) => e.key === "Escape" && onClose(),
            "aria-hidden": "true",
            role: "presentation"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative bg-card border border-border rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between p-4 border-b border-border shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-base font-bold font-display text-foreground", children: "Today's Attendance" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                displayDate,
                " · Session ",
                session,
                " · Click a row to see students"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: onClose,
                className: "size-8 rounded-full hover:bg-muted/60 flex items-center justify-center transition-colors",
                "aria-label": "Close",
                "data-ocid": "attendance_modal.close_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-auto flex-1 p-1", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-8 text-center text-muted-foreground text-sm", children: "Loading attendance data…" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "sticky top-0 bg-muted/80 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground", children: "Class" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground", children: "Section" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-2.5 text-xs font-semibold text-muted-foreground", children: "Present" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-2.5 text-xs font-semibold text-muted-foreground", children: "Absent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-2.5 text-xs font-semibold text-muted-foreground", children: "Total" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-2.5 text-xs font-semibold text-muted-foreground", children: "%" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: ((data == null ? void 0 : data.rows) ?? []).length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "td",
              {
                colSpan: 6,
                className: "text-center py-10 text-muted-foreground",
                "data-ocid": "attendance_modal.empty_state",
                children: "No attendance data for today."
              }
            ) }) : ((data == null ? void 0 : data.rows) ?? []).map((row, i) => {
              const pct = row.percent;
              const pctColor = pct >= 75 ? "text-emerald-600" : pct >= 50 ? "text-amber-600" : "text-red-500";
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "tr",
                {
                  className: "hover:bg-muted/30 transition-colors cursor-pointer",
                  tabIndex: 0,
                  onClick: () => setDrillRow({
                    classLevel: row.classLevel,
                    classLabel: row.classLabel,
                    sectionName: row.sectionName
                  }),
                  onKeyDown: (e) => e.key === "Enter" && setDrillRow({
                    classLevel: row.classLevel,
                    classLabel: row.classLabel,
                    sectionName: row.sectionName
                  }),
                  "data-ocid": `attendance_modal.row.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 font-medium", children: row.classLabel }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-muted-foreground", children: row.sectionName }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-right text-emerald-600 font-medium", children: row.present }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-right text-red-500 font-medium", children: row.absent }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-right", children: row.total }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "td",
                      {
                        className: `px-4 py-2.5 text-right font-semibold ${pctColor}`,
                        children: [
                          pct.toFixed(1),
                          "%"
                        ]
                      }
                    )
                  ]
                },
                `${row.classLevel}-${row.sectionName}`
              );
            }) }),
            ((data == null ? void 0 : data.rows) ?? []).length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tfoot", { className: "border-t-2 border-border bg-muted/50 sticky bottom-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "td",
                {
                  colSpan: 2,
                  className: "px-4 py-2.5 font-semibold text-sm",
                  children: "Total"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-right text-emerald-600 font-bold", children: data == null ? void 0 : data.totalPresent }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-right text-red-500 font-bold", children: data == null ? void 0 : data.totalAbsent }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-right font-bold", children: data == null ? void 0 : data.totalStudents }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "td",
                {
                  className: `px-4 py-2.5 text-right font-bold ${((data == null ? void 0 : data.overallPercent) ?? 0) >= 75 ? "text-emerald-600" : ((data == null ? void 0 : data.overallPercent) ?? 0) >= 50 ? "text-amber-600" : "text-red-500"}`,
                  children: [
                    ((data == null ? void 0 : data.overallPercent) ?? 0).toFixed(1),
                    "%"
                  ]
                }
              )
            ] }) })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-2 p-4 border-t border-border shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: onClose,
                className: "px-4 py-2 text-sm rounded-lg border border-border hover:bg-muted/40 transition-colors",
                "data-ocid": "attendance_modal.cancel_button",
                children: "Close"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: onDetails,
                className: "px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium",
                "data-ocid": "attendance_modal.details_button",
                children: "Details"
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function StaffAttendanceModal({
  date,
  onClose,
  onDetails
}) {
  const { data, isLoading } = useGetStaffAttendanceBreakdown(date);
  const dd = date.split("-");
  const displayDate = dd.length === 3 ? `${dd[2]}/${dd[1]}/${dd[0]}` : date;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "fixed inset-0 flex items-center justify-center p-4",
      style: { zIndex: 9999 },
      "data-ocid": "staff_modal.dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 bg-black/50",
            onClick: onClose,
            onKeyDown: (e) => e.key === "Escape" && onClose(),
            "aria-hidden": "true",
            role: "presentation"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative bg-card border border-border rounded-xl shadow-2xl w-full max-w-xl max-h-[90vh] flex flex-col", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between p-4 border-b border-border shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-base font-bold font-display text-foreground", children: "Staff Attendance" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                displayDate,
                " · ",
                (data == null ? void 0 : data.presentCount) ?? 0,
                "/",
                (data == null ? void 0 : data.totalCount) ?? 0,
                " Present"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: onClose,
                className: "size-8 rounded-full hover:bg-muted/60 flex items-center justify-center transition-colors",
                "aria-label": "Close",
                "data-ocid": "staff_modal.close_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-auto flex-1 p-1", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-8 text-center text-muted-foreground text-sm", children: "Loading…" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "sticky top-0 bg-muted/80 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground", children: "Name" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground", children: "Status" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground", children: "In Time" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground", children: "Out Time" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground", children: "Call" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: ((data == null ? void 0 : data.rows) ?? []).length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "td",
              {
                colSpan: 4,
                className: "text-center py-10 text-muted-foreground",
                "data-ocid": "staff_modal.empty_state",
                children: "No staff attendance data for today."
              }
            ) }) : ((data == null ? void 0 : data.rows) ?? []).map((row, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                className: "hover:bg-muted/30 transition-colors",
                "data-ocid": `staff_modal.row.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 font-medium", children: row.staffName }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "span",
                    {
                      className: `inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full ${row.status === "Present" ? "bg-emerald-100 text-emerald-700" : row.status === "Late" ? "bg-amber-100 text-amber-700" : "bg-red-100 text-red-700"}`,
                      children: [
                        row.status === "Present" ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "size-3" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "size-3" }),
                        row.status
                      ]
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-muted-foreground", children: row.inTime ?? "—" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-muted-foreground", children: row.outTime ?? "—" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5", children: row.mobile ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "a",
                    {
                      href: `tel:${row.mobile}`,
                      className: "inline-flex items-center gap-1 text-xs text-primary hover:text-primary/80 font-medium transition-colors",
                      "data-ocid": `staff_modal.call_button.${i + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "size-3" }),
                        row.mobile
                      ]
                    }
                  ) : null })
                ]
              },
              row.staffId
            )) })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-2 p-4 border-t border-border shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: onClose,
                className: "px-4 py-2 text-sm rounded-lg border border-border hover:bg-muted/40 transition-colors",
                "data-ocid": "staff_modal.cancel_button",
                children: "Close"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: onDetails,
                className: "px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium",
                "data-ocid": "staff_modal.details_button",
                children: "Details"
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function PendingPromisesWidget() {
  const { data: promises = [] } = useListPromiseDates("all");
  const navigate = useNavigate();
  const today = /* @__PURE__ */ new Date();
  today.setHours(0, 0, 0, 0);
  function parseDate(ddmmyyyy) {
    const parts = ddmmyyyy.split("/");
    if (parts.length !== 3) return null;
    return /* @__PURE__ */ new Date(`${parts[2]}-${parts[1]}-${parts[0]}`);
  }
  const overdue = promises.filter((p) => p.status === "overdue").length;
  const dueToday = promises.filter((p) => {
    if (p.status !== "pending") return false;
    const d = parseDate(p.promisedDate);
    return d && d.getTime() === today.getTime();
  }).length;
  const upcoming = promises.filter((p) => {
    if (p.status !== "pending") return false;
    const d = parseDate(p.promisedDate);
    if (!d) return false;
    const diff = Math.floor(
      (d.getTime() - today.getTime()) / (1e3 * 60 * 60 * 24)
    );
    return diff > 0 && diff <= 7;
  }).length;
  const total = overdue + dueToday + upcoming;
  if (total === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "No pending promises." });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
    overdue > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between py-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-red-600 font-medium flex items-center gap-1", children: "🔴 Overdue" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold text-red-700", children: overdue })
    ] }),
    dueToday > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between py-1 border-t border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-yellow-700 font-medium flex items-center gap-1", children: "🟡 Due Today" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold text-yellow-800", children: dueToday })
    ] }),
    upcoming > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between py-1 border-t border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-blue-700 font-medium flex items-center gap-1", children: "🔵 This Week" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold text-blue-800", children: upcoming })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-1 border-t border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => navigate({ to: "/fees" }),
        className: "text-xs text-primary underline hover:no-underline",
        "data-ocid": "dashboard.pending_promises.view_all_link",
        children: "View All → Follow-Up Tab"
      }
    ) })
  ] });
}
function StudentQuickViewModal({
  student,
  onClose
}) {
  const navigate = useNavigate();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "fixed inset-0 flex items-center justify-center p-4",
      style: { zIndex: 1e4 },
      "data-ocid": "student_quick_view.dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 bg-black/50",
            onClick: onClose,
            onKeyDown: (e) => e.key === "Escape" && onClose(),
            "aria-hidden": "true",
            role: "presentation"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative bg-card border border-border rounded-xl shadow-2xl w-full max-w-md flex flex-col", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between p-4 border-b border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-12 rounded-full bg-primary/10 flex items-center justify-center text-lg font-bold text-primary shrink-0", children: student.fullName.charAt(0) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-base font-bold text-foreground truncate", children: student.fullName }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                  "#",
                  student.admNo,
                  " ·",
                  " ",
                  CLASS_LABELS[student.classLevel] ?? student.classLevel
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: onClose,
                className: "size-8 rounded-full hover:bg-muted/60 flex items-center justify-center transition-colors ml-2",
                "aria-label": "Close",
                "data-ocid": "student_quick_view.close_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 rounded-lg p-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground font-medium uppercase tracking-wide mb-1", children: "Father" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: student.fatherName || "—" }),
                student.fatherMobile && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "a",
                  {
                    href: `tel:${student.fatherMobile}`,
                    className: "text-xs text-primary hover:underline flex items-center gap-1 mt-0.5",
                    "data-ocid": "student_quick_view.father_call",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "size-3" }),
                      student.fatherMobile
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 rounded-lg p-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground font-medium uppercase tracking-wide mb-1", children: "Mother" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: student.motherName || "—" }),
                student.motherMobile && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "a",
                  {
                    href: `tel:${student.motherMobile}`,
                    className: "text-xs text-primary hover:underline flex items-center gap-1 mt-0.5",
                    "data-ocid": "student_quick_view.mother_call",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "size-3" }),
                      student.motherMobile
                    ]
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
              student.gender && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground font-medium uppercase tracking-wide", children: "Gender" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground mt-0.5", children: student.gender })
              ] }),
              student.dateOfBirth && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground font-medium uppercase tracking-wide", children: "Date of Birth" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground mt-0.5", children: student.dateOfBirth })
              ] }),
              student.bloodGroup && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground font-medium uppercase tracking-wide", children: "Blood Group" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground mt-0.5", children: student.bloodGroup })
              ] }),
              student.category && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground font-medium uppercase tracking-wide", children: "Category" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground mt-0.5", children: student.category })
              ] })
            ] }),
            student.currentAddress && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground font-medium uppercase tracking-wide", children: "Address" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground mt-0.5 leading-snug", children: student.currentAddress })
            ] }),
            student.session && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground font-medium uppercase tracking-wide", children: "Session" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground mt-0.5", children: student.session })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-2 p-4 border-t border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: onClose,
                className: "px-3 py-2 text-sm rounded-lg border border-border hover:bg-muted/40 transition-colors",
                "data-ocid": "student_quick_view.cancel_button",
                children: "Close"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => {
                  onClose();
                  navigate({ to: "/students" });
                },
                className: "px-3 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium flex items-center gap-1.5",
                "data-ocid": "student_quick_view.open_profile_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "size-3.5" }),
                  "Full Profile"
                ]
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function StudentSearchBar({ compact = false }) {
  const [query, setQuery] = reactExports.useState("");
  const [debouncedQuery, setDebouncedQuery] = reactExports.useState("");
  const [open, setOpen] = reactExports.useState(false);
  const [selectedStudent, setSelectedStudent] = reactExports.useState(null);
  const containerRef = reactExports.useRef(null);
  const results = useStudentSearch(debouncedQuery);
  reactExports.useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 300);
    return () => clearTimeout(timer);
  }, [query]);
  reactExports.useEffect(() => {
    setOpen(debouncedQuery.length > 0);
  }, [debouncedQuery]);
  reactExports.useEffect(() => {
    function handleClick(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);
  function clearSearch() {
    setQuery("");
    setDebouncedQuery("");
    setOpen(false);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        ref: containerRef,
        className: "relative w-full",
        "data-ocid": "dashboard.search_bar",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex items-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 size-4 text-muted-foreground pointer-events-none" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: query,
                onChange: (e) => setQuery(e.target.value),
                placeholder: compact ? "Search students…" : "Search students by name, mobile, village, father or mother name…",
                className: "pl-9 pr-9 h-9 text-sm bg-card border-border shadow-sm",
                "data-ocid": "dashboard.student_search.input",
                onFocus: () => debouncedQuery.length > 0 && setOpen(true)
              }
            ),
            query.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: clearSearch,
                className: "absolute right-3 text-muted-foreground hover:text-foreground transition-colors",
                "aria-label": "Clear search",
                "data-ocid": "dashboard.student_search.clear_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" })
              }
            )
          ] }),
          open && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute top-full mt-1.5 w-full z-dropdown bg-card border border-border rounded-xl shadow-lg overflow-hidden",
              "data-ocid": "dashboard.student_search.popover",
              children: results.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "px-4 py-6 text-center text-sm text-muted-foreground",
                  "data-ocid": "dashboard.student_search.empty_state",
                  children: [
                    'No students found for "',
                    debouncedQuery,
                    '"'
                  ]
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border max-h-80 overflow-y-auto", children: results.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    setOpen(false);
                    setSelectedStudent(s);
                  },
                  "data-ocid": `dashboard.student_search.item.${i + 1}`,
                  className: "w-full flex items-center justify-between px-4 py-3 hover:bg-muted/40 transition-colors group text-left",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-xs font-bold text-primary", children: s.fullName.charAt(0) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: s.fullName }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground truncate", children: [
                          "#",
                          s.admNo,
                          " · ",
                          CLASS_LABELS[s.classLevel],
                          " · Father:",
                          " ",
                          s.fatherName
                        ] })
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "size-4 text-muted-foreground shrink-0 group-hover:text-primary transition-colors" })
                  ]
                },
                s.id
              )) })
            }
          )
        ]
      }
    ),
    selectedStudent && /* @__PURE__ */ jsxRuntimeExports.jsx(
      StudentQuickViewModal,
      {
        student: selectedStudent,
        onClose: () => setSelectedStudent(null)
      }
    )
  ] });
}
function SessionSelector() {
  const { currentSession, sessions } = useAppStore();
  const { mutate: setActiveSession, isPending } = useSetActiveSession();
  const sortedSessions = [...sessions].sort(
    (a, b) => b.startYear - a.startYear
  );
  const handleChange = (sessionName) => {
    const session = sessions.find((s) => s.name === sessionName);
    if (session) {
      setActiveSession(session.id);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center gap-2",
      "data-ocid": "dashboard.session_selector",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground hidden sm:block", children: "Session:" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: currentSession || "",
            onValueChange: handleChange,
            disabled: isPending,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SelectTrigger,
                {
                  className: "h-9 w-[140px] text-sm border-primary/40 bg-primary/5 text-primary font-semibold focus:ring-primary/30",
                  "data-ocid": "dashboard.session_selector.select",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { className: "z-[200]", children: sortedSessions.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: s.name, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                s.name === currentSession ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "size-2 rounded-full bg-primary shrink-0" }) : s.isActive ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "size-2 rounded-full bg-emerald-500 shrink-0" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "size-2 rounded-full bg-muted-foreground/30 shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: s.name === currentSession ? "font-semibold text-primary" : "",
                    children: s.name
                  }
                ),
                s.isArchived && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground", children: "(Archived)" })
              ] }) }, s.id)) })
            ]
          }
        )
      ]
    }
  );
}
function DashboardPage() {
  var _a;
  const {
    currentSession,
    currentUser,
    dashboardWidgetOrder,
    setDashboardWidgetOrder
  } = useAppStore();
  const effectiveSession = currentSession;
  const isSessionReady = Boolean(
    effectiveSession && effectiveSession.trim().length > 0 && effectiveSession !== "No Active Session"
  );
  const [sessionTimedOut, setSessionTimedOut] = reactExports.useState(false);
  const sessions = useAppStore((s) => s.sessions);
  reactExports.useEffect(() => {
    if (isSessionReady) {
      setSessionTimedOut(false);
      return;
    }
    const t = setTimeout(() => {
      setSessionTimedOut(true);
    }, 8e3);
    return () => clearTimeout(t);
  }, [isSessionReady]);
  const { data: kpis, isLoading } = useDashboardKPIs(effectiveSession);
  const hasSession = typeof currentSession === "string" && currentSession.length > 0;
  const feeSessionId = currentSession || "";
  const { data: feeSummaryToday, isLoading: isFeesTodayLoading } = useGetFeeCollectionSummaryToday(feeSessionId);
  const { data: notifications } = useNotifications();
  const navigate = useNavigate();
  const [showAttModal, setShowAttModal] = reactExports.useState(false);
  const [showStaffModal, setShowStaffModal] = reactExports.useState(false);
  const [showFeesTodayModal, setShowFeesTodayModal] = reactExports.useState(false);
  const userRole = (currentUser == null ? void 0 : currentUser.role) ?? "";
  const isAdmin = userRole === "Admin" || userRole === "";
  const widgetOrder = (dashboardWidgetOrder == null ? void 0 : dashboardWidgetOrder.length) === DEFAULT_WIDGET_ORDER.length ? dashboardWidgetOrder : DEFAULT_WIDGET_ORDER;
  const [dragOverId, setDragOverId] = reactExports.useState(null);
  const dragSourceId = reactExports.useRef(null);
  const [widgetHeights, setWidgetHeights] = reactExports.useState(
    () => {
      try {
        const saved = localStorage.getItem("dashboard-widget-heights");
        return saved ? JSON.parse(saved) : {};
      } catch {
        return {};
      }
    }
  );
  const handleResizeStart = reactExports.useCallback(
    (e, widgetId) => {
      e.preventDefault();
      e.stopPropagation();
      const startY = e.clientY;
      const startH = widgetHeights[widgetId] ?? 128;
      function onMove(me) {
        const delta = me.clientY - startY;
        const newH = Math.max(80, Math.min(320, startH + delta));
        setWidgetHeights((prev) => {
          const next = { ...prev, [widgetId]: newH };
          try {
            localStorage.setItem(
              "dashboard-widget-heights",
              JSON.stringify(next)
            );
          } catch {
          }
          return next;
        });
      }
      function onUp() {
        document.removeEventListener("mousemove", onMove);
        document.removeEventListener("mouseup", onUp);
      }
      document.addEventListener("mousemove", onMove);
      document.addEventListener("mouseup", onUp);
    },
    [widgetHeights]
  );
  const todayISO = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
  const v2 = (kpis == null ? void 0 : kpis.v2) ?? null;
  if (!isSessionReady) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center h-64", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center", children: sessionTimedOut ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-10 w-10 text-muted-foreground mx-auto mb-3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground text-sm font-medium mb-1", children: sessions.length === 0 ? "No sessions found" : "No active session" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-xs", children: [
        "Please go to",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/settings", className: "underline text-primary", children: "Settings → Sessions" }),
        " ",
        "to ",
        sessions.length === 0 ? "create" : "activate",
        " one."
      ] })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Loading session…" })
    ] }) }) });
  }
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", "data-ocid": "dashboard.loading_state", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", children: [1, 2, 3, 4, 5, 6, 7, 8].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 rounded-lg" }, i)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-72 rounded-lg" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 rounded-lg" })
    ] });
  }
  if (userRole === "Student") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "min-h-screen bg-background flex items-center justify-center p-6",
        "data-ocid": "dashboard.student_view",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-md w-full space-y-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "bg-card border-border shadow-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-xl font-bold text-foreground flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { size: 18, className: "text-primary" }) }),
            "Welcome, ",
            (currentUser == null ? void 0 : currentUser.fullName) ?? "Student"
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: "Your attendance records and fee details are available in the My Fees section." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/my-fees", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  className: "w-full",
                  "data-ocid": "dashboard.student_fees_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { size: 16, className: "mr-2" }),
                    "View My Fees"
                  ]
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/attendance", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "outline",
                  className: "w-full",
                  "data-ocid": "dashboard.student_attendance_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardCheck, { size: 16, className: "mr-2" }),
                    "View Attendance"
                  ]
                }
              ) })
            ] })
          ] })
        ] }) })
      }
    );
  }
  if (userRole === "Parent") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "min-h-screen bg-background flex items-center justify-center p-6",
        "data-ocid": "dashboard.parent_view",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-md w-full space-y-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "bg-card border-border shadow-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-xl font-bold text-foreground flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 18, className: "text-primary" }) }),
            "Welcome, ",
            (currentUser == null ? void 0 : currentUser.fullName) ?? "Parent"
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: "View your children's attendance records, fee status, and school updates." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/my-fees", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  className: "w-full",
                  "data-ocid": "dashboard.parent_fees_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { size: 16, className: "mr-2" }),
                    "Children's Fees"
                  ]
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/attendance", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "outline",
                  className: "w-full",
                  "data-ocid": "dashboard.parent_attendance_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardCheck, { size: 16, className: "mr-2" }),
                    "Children's Attendance"
                  ]
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/parent-portal", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "secondary",
                  className: "w-full",
                  "data-ocid": "dashboard.parent_portal_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { size: 16, className: "mr-2" }),
                    "View Parent Portal"
                  ]
                }
              ) })
            ] })
          ] })
        ] }) })
      }
    );
  }
  if (userRole === "Accountant") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "p-4 sm:p-6 space-y-6 animate-fade-in",
        "data-ocid": "dashboard.accountant_view",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-foreground", children: "Finance Dashboard" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Fee collections and financial overview" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Card,
              {
                className: "bg-card border-border shadow-sm",
                "data-ocid": "dashboard.accountant_fees_today_kpi",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm font-medium text-muted-foreground flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { size: 15, className: "text-primary" }),
                    "Fees Collected Today"
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-2xl font-bold text-foreground", children: isFeesTodayLoading ? "…" : formatINR(Number((feeSummaryToday == null ? void 0 : feeSummaryToday.totalAmount) ?? 0n)) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1", children: [
                      Number((feeSummaryToday == null ? void 0 : feeSummaryToday.studentCount) ?? 0n),
                      " students paid today"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Card,
              {
                className: "bg-card border-border shadow-sm",
                "data-ocid": "dashboard.accountant_fees_year_kpi",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm font-medium text-muted-foreground flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { size: 15, className: "text-primary" }),
                    "Fees This Year"
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-2xl font-bold text-foreground", children: formatINR((v2 == null ? void 0 : v2.feesCollectedThisYear) ?? 0) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1", children: [
                      "Session ",
                      currentSession
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Card,
              {
                className: "bg-card border-border shadow-sm",
                "data-ocid": "dashboard.accountant_pending_kpi",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm font-medium text-muted-foreground flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      CircleAlert,
                      {
                        size: 15,
                        className: ((v2 == null ? void 0 : v2.pendingFeesTotal) ?? 0) > 0 ? "text-destructive" : "text-primary"
                      }
                    ),
                    "Pending Fees"
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: `text-2xl font-bold ${((v2 == null ? void 0 : v2.pendingFeesTotal) ?? 0) > 0 ? "text-destructive" : "text-foreground"}`,
                        children: formatINR((v2 == null ? void 0 : v2.pendingFeesTotal) ?? 0)
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: ((v2 == null ? void 0 : v2.pendingFeesTotal) ?? 0) > 0 ? "Outstanding dues" : "No pending dues" })
                  ] })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "bg-card border-border shadow-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-sm font-semibold text-foreground", children: "Quick Actions" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "flex flex-wrap gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/fees", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  "data-ocid": "dashboard.accountant_fees_link",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { size: 14, className: "mr-1" }),
                    " Fee Collection"
                  ]
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/reports", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  "data-ocid": "dashboard.accountant_reports_link",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { size: 14, className: "mr-1" }),
                    " Reports"
                  ]
                }
              ) })
            ] })
          ] })
        ]
      }
    );
  }
  (/* @__PURE__ */ new Date()).getDate();
  const rawPending = (v2 == null ? void 0 : v2.pendingFeesTotal) ?? (kpis == null ? void 0 : kpis.pendingFees) ?? 0;
  const pendingAmt = rawPending;
  const attendancePct = (v2 == null ? void 0 : v2.attendanceTodayPercent) ?? (kpis == null ? void 0 : kpis.attendancePercent) ?? null;
  const attPresent = (v2 == null ? void 0 : v2.attendanceTodayPresent) ?? null;
  const attTotal = (v2 == null ? void 0 : v2.attendanceTodayTotal) ?? null;
  const attDisplayValue = attPresent != null && attTotal != null && attTotal > 0 ? `${attPresent} / ${attTotal}` : attendancePct != null ? `${attendancePct.toFixed(1)}%` : "—";
  const staffPresent = (v2 == null ? void 0 : v2.staffAttendanceTodayPresent) ?? null;
  const staffTotal = (v2 == null ? void 0 : v2.staffAttendanceTodayTotal) ?? null;
  const staffTotalCount = (v2 == null ? void 0 : v2.totalStaff) ?? (kpis == null ? void 0 : kpis.totalStaff) ?? 0;
  const staffDisplayValue = staffPresent != null && staffTotal != null && staffTotal > 0 ? `${staffPresent} / ${staffTotal}` : staffTotalCount.toLocaleString("en-IN");
  const kpiCards = [
    {
      id: "total_students",
      title: "Total Students",
      value: ((v2 == null ? void 0 : v2.totalStudents) ?? (kpis == null ? void 0 : kpis.totalStudents) ?? 0).toLocaleString(
        "en-IN"
      ),
      sub: v2 ? `${v2.totalClasses ?? 0} classes · ${v2.totalSections ?? 0} sections` : void 0,
      icon: Users,
      ocid: "dashboard.students_kpi",
      highlight: false,
      clickable: "students"
    },
    {
      id: "total_staff",
      title: "Staff Attendance",
      value: staffDisplayValue,
      sub: staffPresent != null ? "Present / Total · Click for details" : "Click to see attendance",
      icon: Briefcase,
      ocid: "dashboard.staff_kpi",
      highlight: false,
      clickable: "staff"
    },
    {
      id: "fees_today",
      title: "Fees Collected Today",
      value: !hasSession ? "—" : isFeesTodayLoading ? "…" : formatINR(Number((feeSummaryToday == null ? void 0 : feeSummaryToday.totalAmount) ?? 0n)),
      sub: !hasSession ? "Select a session" : isFeesTodayLoading ? "Loading…" : `${Number((feeSummaryToday == null ? void 0 : feeSummaryToday.studentCount) ?? 0n)} students paid today`,
      disabled: !hasSession,
      icon: IndianRupee,
      ocid: "dashboard.fees_today_kpi",
      highlight: false,
      clickable: "feesToday"
    },
    {
      id: "fees_year",
      title: "Fees This Year",
      value: formatINR((v2 == null ? void 0 : v2.feesCollectedThisYear) ?? 0),
      sub: `Session ${currentSession}`,
      icon: TrendingUp,
      ocid: "dashboard.fees_year_kpi",
      highlight: false
    },
    {
      id: "pending_fees",
      title: "Pending Fees",
      value: formatINR(pendingAmt),
      sub: pendingAmt > 0 ? "Outstanding dues" : "No pending dues",
      icon: CircleAlert,
      ocid: "dashboard.pending_fees_kpi",
      highlight: pendingAmt > 0
    },
    {
      id: "attendance_today",
      title: "Today's Attendance",
      value: attDisplayValue,
      sub: attPresent != null ? "Present / Total · Click for breakdown" : attendancePct != null ? "Click to see breakdown" : "No data yet today",
      icon: ClipboardCheck,
      ocid: "dashboard.attendance_kpi",
      highlight: false,
      clickable: "attendance"
    },
    {
      id: "classes",
      title: "Classes",
      value: ((v2 == null ? void 0 : v2.totalClasses) ?? 0).toLocaleString("en-IN"),
      sub: `${(v2 == null ? void 0 : v2.totalSections) ?? 0} sections total`,
      icon: BookOpen,
      ocid: "dashboard.classes_kpi",
      highlight: false
    },
    {
      id: "sessions",
      title: "Sessions",
      value: currentSession,
      sub: "Active academic session",
      icon: Layers,
      ocid: "dashboard.session_kpi",
      highlight: false
    }
  ];
  const recentActivity = ((v2 == null ? void 0 : v2.recentActivity) ?? []).slice(0, 10);
  function formatActivityTime(ts) {
    const ms = Number(ts) / 1e6;
    const d = new Date(ms);
    const dd = String(d.getDate()).padStart(2, "0");
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const yyyy = d.getFullYear();
    const HH = String(d.getHours()).padStart(2, "0");
    const MM = String(d.getMinutes()).padStart(2, "0");
    return `${dd}/${mm}/${yyyy} ${HH}:${MM}`;
  }
  const activityBadgeColor = {
    Payment: "border-green-500 text-green-600 bg-green-50",
    Student: "border-blue-500 text-blue-600 bg-blue-50",
    Attendance: "border-yellow-500 text-yellow-700 bg-yellow-50",
    Staff: "border-purple-500 text-purple-600 bg-purple-50",
    Fee: "border-orange-500 text-orange-600 bg-orange-50",
    Exam: "border-pink-500 text-pink-600 bg-pink-50",
    Transport: "border-cyan-500 text-cyan-600 bg-cyan-50"
  };
  function getBadgeColor(actionType) {
    for (const [key, cls] of Object.entries(activityBadgeColor)) {
      if (actionType.toLowerCase().includes(key.toLowerCase())) return cls;
    }
    return "border-border text-muted-foreground bg-muted/40";
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-4 sm:p-6 space-y-6 animate-fade-in",
      "data-ocid": "dashboard.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display text-foreground", children: "Dashboard" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-0.5", children: [
              "Session:",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: currentSession })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-1 sm:justify-end flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "flex-1 sm:flex-none sm:w-64 md:w-72",
                "data-ocid": "dashboard.search_section",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(StudentSearchBar, { compact: true })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SessionSelector, {}),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/students", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { size: "sm", "data-ocid": "dashboard.add_student_button", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-4" }),
              "Add Student"
            ] }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",
            "data-ocid": "dashboard.widgets_grid",
            children: widgetOrder.map((wid) => kpiCards.find((c) => c.id === wid)).filter(Boolean).map((card, i) => {
              if (!card) return null;
              const Icon = card.icon;
              const isDragOver = dragOverId === card.id;
              return /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  initial: { opacity: 0, y: 12 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: i * 0.06 },
                  draggable: isAdmin,
                  onDragStart: () => {
                    dragSourceId.current = card.id;
                  },
                  onDragEnd: () => {
                    dragSourceId.current = null;
                    setDragOverId(null);
                  },
                  onDragOver: (e) => {
                    if (isAdmin) {
                      e.preventDefault();
                      setDragOverId(card.id);
                    }
                  },
                  onDragLeave: () => setDragOverId(null),
                  onDrop: (e) => {
                    e.preventDefault();
                    const src = dragSourceId.current;
                    if (!src || src === card.id) {
                      setDragOverId(null);
                      return;
                    }
                    const newOrder = [...widgetOrder];
                    const srcIdx = newOrder.indexOf(src);
                    const dstIdx = newOrder.indexOf(card.id);
                    if (srcIdx !== -1 && dstIdx !== -1) {
                      newOrder.splice(srcIdx, 1);
                      newOrder.splice(dstIdx, 0, src);
                      setDashboardWidgetOrder(newOrder);
                      try {
                        localStorage.setItem(
                          "dashboard-widget-layout",
                          JSON.stringify(newOrder)
                        );
                      } catch {
                      }
                    }
                    setDragOverId(null);
                  },
                  className: `transition-transform ${isDragOver ? "scale-[1.03] opacity-80" : ""}`,
                  style: { cursor: isAdmin ? "grab" : "default" },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Card,
                    {
                      className: `card-metric relative overflow-hidden ${card.highlight ? "border-orange-400 bg-orange-50/60 dark:bg-orange-950/20" : ""} ${card.clickable ? "cursor-pointer hover:shadow-md hover:border-primary/40 transition-all" : ""} ${isDragOver ? "ring-2 ring-primary/40 border-primary/40" : ""}`,
                      style: {
                        minHeight: widgetHeights[card.id] ? `${widgetHeights[card.id]}px` : void 0
                      },
                      "data-ocid": card.ocid,
                      onClick: card.clickable === "attendance" ? () => setShowAttModal(true) : card.clickable === "staff" ? () => setShowStaffModal(true) : card.clickable === "feesToday" ? () => setShowFeesTodayModal(true) : card.clickable === "students" ? () => navigate({ to: "/students" }) : void 0,
                      children: [
                        isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: "absolute top-2 right-2 text-muted-foreground/40 hover:text-muted-foreground transition-colors",
                            "aria-label": "Drag to reorder",
                            "data-ocid": `dashboard.widget_handle.${card.id}`,
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(GripVertical, { className: "size-3.5" })
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium", children: card.title }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "p",
                              {
                                className: `text-xl font-bold font-display mt-1 truncate ${card.highlight ? "text-orange-600" : "text-foreground"}`,
                                children: card.value
                              }
                            ),
                            card.sub && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground mt-0.5 truncate", children: card.sub })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              className: `size-9 rounded-lg flex items-center justify-center shrink-0 ${card.highlight ? "bg-orange-100 dark:bg-orange-900/40" : "bg-primary/10"}`,
                              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                Icon,
                                {
                                  className: `size-4 ${card.highlight ? "text-orange-500" : "text-primary"}`
                                }
                              )
                            }
                          )
                        ] }) }),
                        isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: "absolute bottom-0 left-0 right-0 h-2 cursor-s-resize flex items-center justify-center group",
                            onMouseDown: (e) => handleResizeStart(e, card.id),
                            "data-ocid": `dashboard.widget_resize.${card.id}`,
                            title: "Drag to resize",
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-0.5 rounded-full bg-muted-foreground/20 group-hover:bg-primary/40 transition-colors" })
                          }
                        )
                      ]
                    }
                  )
                },
                card.id
              );
            })
          }
        ),
        isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Card,
          {
            className: "border border-border",
            "data-ocid": "dashboard.daywise_attendance_card",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-5 pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DayWiseAttendanceGraph, {}) })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Card,
            {
              className: "lg:col-span-2 border border-border",
              "data-ocid": "dashboard.fee_chart",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-display flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { className: "size-4 text-accent" }),
                  "Fee Collection — Monthly"
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 220, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  BarChart,
                  {
                    data: ((_a = kpis == null ? void 0 : kpis.v2) == null ? void 0 : _a.monthlyFeeData) ?? (kpis == null ? void 0 : kpis.monthlyFeeChart) ?? [],
                    margin: { top: 4, right: 4, bottom: 0, left: 0 },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        CartesianGrid,
                        {
                          strokeDasharray: "3 3",
                          stroke: "oklch(var(--border))"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        XAxis,
                        {
                          dataKey: "month",
                          tick: { fontSize: 11 },
                          tickLine: false,
                          axisLine: false
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        YAxis,
                        {
                          tick: { fontSize: 11 },
                          tickLine: false,
                          axisLine: false,
                          tickFormatter: (v) => `₹${(v / 1e3).toFixed(0)}K`
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Tooltip,
                        {
                          formatter: (value) => [formatINR(value), "Fees"],
                          contentStyle: {
                            backgroundColor: "oklch(var(--card))",
                            border: "1px solid oklch(var(--border))",
                            borderRadius: "8px",
                            fontSize: 12
                          }
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Bar,
                        {
                          dataKey: "amount",
                          fill: "oklch(var(--accent))",
                          radius: [4, 4, 0, 0]
                        }
                      )
                    ]
                  }
                ) }) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Card,
              {
                className: "border border-border",
                "data-ocid": "dashboard.pending_promises_card",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm font-display flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarClock, { className: "size-4 text-yellow-600" }),
                    "Pending Promises"
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(PendingPromisesWidget, {}) })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Card,
              {
                className: "border border-border",
                "data-ocid": "dashboard.birthdays_card",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm font-display flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Cake, { className: "size-4 text-accent" }),
                    "Today's Birthdays"
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "space-y-2", children: ((kpis == null ? void 0 : kpis.todayBirthdays) ?? []).length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "No birthdays today." }) : ((kpis == null ? void 0 : kpis.todayBirthdays) ?? []).map((b, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex items-center gap-3 py-1.5 border-b border-border last:border-0",
                      "data-ocid": `dashboard.birthday.item.${i + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-8 rounded-full bg-accent/20 flex items-center justify-center text-sm font-bold text-accent", children: "🎂" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: b.name }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                            b.classLabel,
                            " · #",
                            b.admNo
                          ] })
                        ] })
                      ]
                    },
                    b.admNo
                  )) })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Card,
              {
                className: "border border-border",
                "data-ocid": "dashboard.notifications_card",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm font-display flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "size-4 text-primary" }),
                    "Recent Alerts"
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "space-y-2", children: (notifications ?? []).length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-xs text-muted-foreground",
                      "data-ocid": "dashboard.notifications.empty_state",
                      children: "No announcements yet."
                    }
                  ) : (notifications ?? []).slice(0, 3).map((n, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex items-start gap-2 py-1.5 border-b border-border last:border-0",
                      "data-ocid": `dashboard.notification.item.${i + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Badge,
                          {
                            variant: "outline",
                            className: `text-[10px] shrink-0 mt-0.5 ${!n.isRead ? "border-accent text-accent" : ""}`,
                            children: n.type
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-foreground", children: n.title }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground leading-tight mt-0.5 line-clamp-2", children: n.message })
                        ] })
                      ]
                    },
                    n.id
                  )) })
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "grid grid-cols-2 sm:grid-cols-4 gap-3",
            "data-ocid": "dashboard.quick_actions",
            children: [
              { label: "Collect Fee", href: "/fees", icon: IndianRupee },
              {
                label: "Mark Attendance",
                href: "/attendance",
                icon: ClipboardCheck
              },
              { label: "Add Student", href: "/students", icon: Users },
              { label: "View Reports", href: "/reports", icon: TrendingUp }
            ].map((action, i) => {
              const Icon = action.icon;
              return /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: action.href, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "outline",
                  className: "w-full h-auto py-4 flex flex-col gap-2 font-medium",
                  "data-ocid": `dashboard.quick_action.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "size-5 text-primary" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", children: action.label })
                  ]
                }
              ) }, action.label);
            })
          }
        ),
        showFeesTodayModal && /* @__PURE__ */ jsxRuntimeExports.jsx(
          FeesTodayModal,
          {
            sessionId: feeSessionId,
            onClose: () => setShowFeesTodayModal(false)
          }
        ),
        showAttModal && /* @__PURE__ */ jsxRuntimeExports.jsx(
          AttendanceBreakdownModal,
          {
            date: todayISO,
            session: currentSession,
            onClose: () => setShowAttModal(false),
            onDetails: () => {
              setShowAttModal(false);
              navigate({ to: "/attendance-report" });
            }
          }
        ),
        showStaffModal && /* @__PURE__ */ jsxRuntimeExports.jsx(
          StaffAttendanceModal,
          {
            date: todayISO,
            onClose: () => setShowStaffModal(false),
            onDetails: () => {
              setShowStaffModal(false);
              navigate({ to: "/staff-attendance-report" });
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.3 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Card,
              {
                className: "border border-border",
                "data-ocid": "dashboard.recent_activity",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-display flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "size-4 text-primary" }),
                    "Recent Activity",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Badge,
                      {
                        variant: "secondary",
                        className: "ml-auto text-xs font-normal",
                        children: "Last 10 actions"
                      }
                    )
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: recentActivity.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex flex-col items-center justify-center py-8 text-center",
                      "data-ocid": "dashboard.recent_activity.empty_state",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "size-8 text-muted-foreground/40 mb-2" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No recent activity" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground/60 mt-1", children: "Actions like fee payments, student additions, and attendance marks will appear here." })
                      ]
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "absolute left-[11px] top-2 bottom-2 w-px bg-border",
                        "aria-hidden": true
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "space-y-4",
                        "data-ocid": "dashboard.recent_activity.list",
                        children: recentActivity.map((entry, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "div",
                          {
                            className: "relative flex items-start gap-4 pl-8",
                            "data-ocid": `dashboard.recent_activity.item.${i + 1}`,
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-0 top-1.5 size-[10px] rounded-full bg-primary/60 border-2 border-background ring-1 ring-primary/30" }),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    Badge,
                                    {
                                      variant: "outline",
                                      className: `text-[10px] px-1.5 py-0 shrink-0 ${getBadgeColor(entry.actionType)}`,
                                      children: entry.actionType
                                    }
                                  ),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-muted-foreground", children: formatActivityTime(entry.timestamp) }),
                                  entry.userName && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[11px] text-muted-foreground", children: [
                                    "· ",
                                    entry.userName
                                  ] })
                                ] }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground mt-0.5 leading-snug", children: entry.description })
                              ] })
                            ]
                          },
                          `${Number(entry.timestamp)}-${i}`
                        ))
                      }
                    )
                  ] }) })
                ]
              }
            )
          }
        )
      ]
    }
  );
}
export {
  DashboardPage as default
};
