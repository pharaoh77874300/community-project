import { d as useAppStore, r as reactExports, ab as React, j as jsxRuntimeExports, A as Badge, B as Button, S as Skeleton, U as Users } from "./index-DqslTFsJ.js";
import { F as FileSpreadsheet } from "./file-spreadsheet-B_XRkSd6.js";
const ACADEMIC_MONTHS = [
  { name: "Apr", cal: 4 },
  { name: "May", cal: 5 },
  { name: "Jun", cal: 6 },
  { name: "Jul", cal: 7 },
  { name: "Aug", cal: 8 },
  { name: "Sep", cal: 9 },
  { name: "Oct", cal: 10 },
  { name: "Nov", cal: 11 },
  { name: "Dec", cal: 12 },
  { name: "Jan", cal: 1 },
  { name: "Feb", cal: 2 },
  { name: "Mar", cal: 3 }
];
const DAY_ABBR = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
function buildAcademicMonthGroups(sessionStartYear, holidaySet, holidayNames, upToDate) {
  const groups = [];
  const today = upToDate ?? (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
  for (const { name, cal } of ACADEMIC_MONTHS) {
    const calYear = cal >= 4 ? sessionStartYear : sessionStartYear + 1;
    const daysInMonth = new Date(calYear, cal, 0).getDate();
    const openDays = [];
    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${calYear}-${String(cal).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      if (dateStr > today) break;
      const dow = new Date(dateStr).getDay();
      const isWeekend = dow === 0;
      const isHoliday = holidaySet.has(dateStr);
      openDays.push({
        date: dateStr,
        dayNum: d,
        isWeekend,
        isHoliday,
        holidayName: holidayNames.get(dateStr)
      });
    }
    if (openDays.length > 0) {
      groups.push({ monthName: name, calMonth: cal, calYear, openDays });
    }
  }
  return groups;
}
function calcStudentTotals(attendance, groups) {
  const monthP = [];
  const monthA = [];
  const monthPct = [];
  let overallP = 0;
  let overallA = 0;
  let overallOpen = 0;
  for (const g of groups) {
    const p = g.openDays.filter((d) => attendance[d.date] === "P").length;
    const a = g.openDays.filter((d) => attendance[d.date] === "A").length;
    const open = g.openDays.length;
    monthP.push(p);
    monthA.push(a);
    monthPct.push(open > 0 ? `${(p / open * 100).toFixed(1)}%` : "–");
    overallP += p;
    overallA += a;
    overallOpen += open;
  }
  const overallPct = overallOpen > 0 ? `${(overallP / overallOpen * 100).toFixed(1)}%` : "–";
  return {
    monthP,
    monthA,
    monthPct,
    overallP,
    overallA,
    overallOpen,
    overallPct
  };
}
function ExcelAttendanceGrid({
  year,
  month,
  rows,
  days,
  isLoading,
  onExport,
  filterLabel
}) {
  const monthName = reactExports.useMemo(
    () => new Date(year, month - 1, 1).toLocaleString("en-IN", {
      month: "long",
      year: "numeric"
    }),
    [year, month]
  );
  const openDays = reactExports.useMemo(() => days, [days]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between flex-wrap gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(FileSpreadsheet, { className: "size-4 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-sm text-foreground", children: [
          "Excel Register — ",
          monthName
        ] }),
        filterLabel && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs", children: filterLabel }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "outline", className: "text-xs", children: [
          rows.length,
          " student",
          rows.length !== 1 ? "s" : ""
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "outline", className: "text-xs", children: [
          openDays.length,
          " open day",
          openDays.length !== 1 ? "s" : ""
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "outline",
          size: "sm",
          onClick: onExport,
          "data-ocid": "excel_attendance.export_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FileSpreadsheet, { className: "size-4 mr-1" }),
            "Export CSV"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-3 flex-wrap text-xs", children: [
      { label: "P = Present", bg: "#16a34a" },
      { label: "A = Absent", bg: "#dc2626" },
      { label: "L = Leave", bg: "#2563eb" },
      { label: "H* = Half Day", bg: "#fef08a" },
      { label: "Sunday/Holiday skipped", bg: "#9ca3af" }
    ].map(({ label, bg }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          className: "inline-block size-3 rounded-sm",
          style: { backgroundColor: bg }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: label })
    ] }, label)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "overflow-auto rounded-md border border-border",
        style: { maxHeight: "65vh" },
        "data-ocid": "excel_attendance.grid",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "table",
          {
            className: "text-xs border-collapse",
            style: { minWidth: "max-content" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "sticky top-0 z-10", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    className: "sticky left-0 z-20 border border-border bg-muted/80 px-1 py-1 text-center font-semibold text-muted-foreground",
                    style: { minWidth: 32 },
                    children: "Sr."
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    className: "sticky z-20 border border-border bg-muted/80 px-2 py-1 text-left font-semibold text-muted-foreground whitespace-nowrap",
                    style: { minWidth: 64, left: 32 },
                    children: "Adm No."
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    className: "sticky z-20 border border-border bg-muted/80 px-2 py-1 text-left font-semibold text-muted-foreground whitespace-nowrap",
                    style: { minWidth: 140, left: 96 },
                    children: "Student Name"
                  }
                ),
                openDays.map((d) => {
                  const dow = new Date(d.date).getDay();
                  return /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "th",
                    {
                      className: "border border-border text-center font-semibold",
                      style: { minWidth: 30, padding: "2px 1px" },
                      title: d.isHoliday ? d.holidayName : void 0,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "span",
                        {
                          style: {
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            lineHeight: 1.1,
                            padding: "2px 0"
                          },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 10, fontWeight: 700 }, children: String(d.dayNum).padStart(2, "0") }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "span",
                              {
                                style: {
                                  fontSize: 8,
                                  color: "var(--muted-foreground)",
                                  fontWeight: 400
                                },
                                children: DAY_ABBR[dow]
                              }
                            )
                          ]
                        }
                      )
                    },
                    d.date
                  );
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    className: "border border-border text-center font-semibold whitespace-nowrap",
                    style: {
                      minWidth: 40,
                      backgroundColor: "#166534",
                      color: "#fff",
                      padding: "4px 4px",
                      fontSize: 10
                    },
                    children: "Total P"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    className: "border border-border text-center font-semibold whitespace-nowrap",
                    style: {
                      minWidth: 40,
                      backgroundColor: "#991b1b",
                      color: "#fff",
                      padding: "4px 4px",
                      fontSize: 10
                    },
                    children: "Total A"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    className: "border border-border text-center font-semibold whitespace-nowrap",
                    style: {
                      minWidth: 52,
                      backgroundColor: "#1e3a5f",
                      color: "#fff",
                      padding: "4px 4px",
                      fontSize: 10
                    },
                    children: "ATT %"
                  }
                )
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: isLoading ? Array.from({ length: 8 }).map((_, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: skeleton placeholder rows
                /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
                  [0, 1, 2].map((j) => /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "border border-border px-2 py-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }) }, j)),
                  openDays.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "border border-border p-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-full" }) }, d.date)),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "border border-border p-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-full" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "border border-border p-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-full" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "border border-border p-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-full" }) })
                ] }, `skel-${i}`)
              )) : rows.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "td",
                {
                  colSpan: 3 + openDays.length + 3,
                  className: "text-center py-12 text-muted-foreground",
                  "data-ocid": "excel_attendance.empty_state",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "size-8 mx-auto mb-2 opacity-30" }),
                    "No attendance records found for this class and month."
                  ]
                }
              ) }) : rows.map((row, idx) => {
                const totalP = openDays.filter(
                  (d) => row.attendance[d.date] === "P"
                ).length;
                const totalA = openDays.filter(
                  (d) => row.attendance[d.date] === "A"
                ).length;
                const attPct = openDays.length > 0 ? `${(totalP / openDays.length * 100).toFixed(1)}%` : "–";
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "tr",
                  {
                    className: "hover:brightness-95",
                    "data-ocid": `excel_attendance.row.${idx + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "td",
                        {
                          className: "sticky left-0 z-10 border border-border bg-background px-1 py-0.5 text-center text-muted-foreground",
                          style: { minWidth: 32 },
                          children: idx + 1
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "td",
                        {
                          className: "sticky z-10 border border-border bg-background px-2 py-0.5 font-mono text-muted-foreground",
                          style: { minWidth: 64, left: 32 },
                          children: row.admNo
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "td",
                        {
                          className: "sticky z-10 border border-border bg-background px-2 py-0.5 font-medium whitespace-nowrap overflow-hidden text-ellipsis",
                          style: { minWidth: 140, maxWidth: 180, left: 96 },
                          title: row.studentName,
                          children: row.studentName
                        }
                      ),
                      openDays.map((d) => {
                        var _a;
                        if (d.isWeekend) {
                          return /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "td",
                            {
                              className: "border border-border text-center p-0",
                              style: {
                                minWidth: 30,
                                height: 24,
                                backgroundColor: "#e5e7eb",
                                color: "#9ca3af",
                                cursor: "default"
                              },
                              children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 9, fontWeight: 600 }, children: "—" })
                            },
                            d.date
                          );
                        }
                        if (d.isHoliday) {
                          return /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "td",
                            {
                              className: "border border-border text-center p-0",
                              style: {
                                minWidth: 30,
                                height: 24,
                                backgroundColor: "#fef3c7",
                                color: "#92400e",
                                cursor: "default"
                              },
                              title: d.holidayName ?? "Holiday",
                              children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 9, fontWeight: 600 }, children: ((_a = d.holidayName) == null ? void 0 : _a.substring(0, 2)) ?? "H" })
                            },
                            d.date
                          );
                        }
                        const status = row.attendance[d.date] ?? "";
                        return /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "td",
                          {
                            className: "border border-border text-center font-bold p-0",
                            style: {
                              minWidth: 30,
                              height: 24,
                              ...status === "P" ? { backgroundColor: "#16a34a", color: "#ffffff" } : status === "A" ? {
                                backgroundColor: "#dc2626",
                                color: "#ffffff"
                              } : status === "L" ? {
                                backgroundColor: "#2563eb",
                                color: "#ffffff"
                              } : status === "H" ? {
                                backgroundColor: "#fef08a",
                                color: "#854d0e"
                              } : { backgroundColor: "#f9fafb" }
                            },
                            children: status ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 10, fontWeight: 700 }, children: status === "H" ? "H*" : status }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 9, color: "#9ca3af" }, children: "–" })
                          },
                          d.date
                        );
                      }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "td",
                        {
                          className: "border border-border text-center font-bold",
                          style: {
                            backgroundColor: "#16a34a",
                            color: "#ffffff",
                            fontSize: 11
                          },
                          children: totalP
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "td",
                        {
                          className: "border border-border text-center font-bold",
                          style: {
                            backgroundColor: "#dc2626",
                            color: "#ffffff",
                            fontSize: 11
                          },
                          children: totalA
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "td",
                        {
                          className: "border border-border text-center font-bold",
                          style: {
                            backgroundColor: "#2563eb",
                            color: "#ffffff",
                            fontSize: 11
                          },
                          children: attPct
                        }
                      )
                    ]
                  },
                  `${row.admNo}-${idx}`
                );
              }) })
            ]
          }
        )
      }
    )
  ] });
}
function AttendanceRegister({
  rows,
  isLoading,
  sessionStartYear,
  sessionEndDate,
  holidays = [],
  monthFilter = null,
  onExport,
  filterLabel
}) {
  const holidaySet = reactExports.useMemo(
    () => new Set(holidays.map((h) => h.date)),
    [holidays]
  );
  const holidayNames = reactExports.useMemo(
    () => new Map(holidays.map((h) => [h.date, h.name])),
    [holidays]
  );
  const monthGroups = reactExports.useMemo(
    () => buildAcademicMonthGroups(
      sessionStartYear,
      holidaySet,
      holidayNames,
      sessionEndDate
    ),
    [sessionStartYear, holidaySet, holidayNames, sessionEndDate]
  );
  const visibleGroups = reactExports.useMemo(() => {
    if (monthFilter == null) return monthGroups;
    return monthGroups.filter((g) => g.calMonth === monthFilter);
  }, [monthGroups, monthFilter]);
  const allOpenDays = reactExports.useMemo(
    () => visibleGroups.flatMap((g) => g.openDays),
    [visibleGroups]
  );
  const openCountPerGroup = reactExports.useMemo(
    () => visibleGroups.map((g) => g.openDays.length),
    [visibleGroups]
  );
  function handleExportCsv() {
    if (onExport) {
      onExport();
      return;
    }
    const headerCols = ["Sr.", "Adm No", "Student Name"];
    for (const g of visibleGroups) {
      for (const d of g.openDays)
        headerCols.push(`${g.monthName}-${String(d.dayNum).padStart(2, "0")}`);
      headerCols.push(
        `${g.monthName} P`,
        `${g.monthName} A`,
        `${g.monthName} %`
      );
    }
    headerCols.push("Overall P", "Open Days", "Overall %");
    const lines = [headerCols.map((h) => `"${h}"`).join(",")];
    rows.forEach((row, i) => {
      const { monthP, monthA, monthPct, overallP, overallOpen, overallPct } = calcStudentTotals(row.attendance, visibleGroups);
      const cells = [
        String(i + 1),
        `"${row.admNo}"`,
        `"${row.studentName.replace(/"/g, '""')}"`
      ];
      visibleGroups.forEach((g, gi) => {
        for (const d of g.openDays)
          cells.push(`"${row.attendance[d.date] ?? ""}"`);
        cells.push(String(monthP[gi]), String(monthA[gi]), `"${monthPct[gi]}"`);
      });
      cells.push(String(overallP), String(overallOpen), `"${overallPct}"`);
      lines.push(cells.join(","));
    });
    const blob = new Blob([lines.join("\n")], {
      type: "text/csv;charset=utf-8;"
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `attendance-register-${sessionStartYear}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between flex-wrap gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(FileSpreadsheet, { className: "size-4 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-sm text-foreground", children: [
          "Attendance Register — ",
          sessionStartYear,
          "-",
          String(sessionStartYear + 1).slice(-2)
        ] }),
        filterLabel && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs", children: filterLabel }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "outline", className: "text-xs", children: [
          rows.length,
          " student",
          rows.length !== 1 ? "s" : ""
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "outline", className: "text-xs text-muted-foreground", children: [
          allOpenDays.length,
          " open school day",
          allOpenDays.length !== 1 ? "s" : ""
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "outline",
          size: "sm",
          onClick: handleExportCsv,
          "data-ocid": "attendance_register.export_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FileSpreadsheet, { className: "size-4 mr-1" }),
            "Export CSV"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-wrap text-xs", children: [
      [
        { label: "P = Present", bg: "#16a34a" },
        { label: "A = Absent", bg: "#dc2626" },
        { label: "H* = Half Day", bg: "#fef08a" },
        { label: "L = Leave", bg: "#2563eb" }
      ].map(({ label, bg }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "inline-block size-3 rounded-sm",
            style: { backgroundColor: bg }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: label })
      ] }, label)),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-[10px]", children: "Sundays & holidays excluded — only open school days shown" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "overflow-auto rounded-md border border-border",
        style: { maxHeight: "70vh" },
        "data-ocid": "attendance_register.grid",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "table",
          {
            className: "text-xs border-collapse",
            style: { minWidth: "max-content" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("thead", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "sticky top-0 z-20", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "th",
                    {
                      className: "sticky left-0 z-30 border border-border bg-primary/10 px-1 py-1.5 text-center text-[10px] font-semibold text-foreground",
                      style: { minWidth: 28 },
                      rowSpan: 2,
                      children: "Sr."
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "th",
                    {
                      className: "sticky z-30 border border-border bg-primary/10 px-2 py-1.5 text-left text-[10px] font-semibold text-foreground whitespace-nowrap",
                      style: { minWidth: 60, left: 28 },
                      rowSpan: 2,
                      children: "Adm No"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "th",
                    {
                      className: "sticky z-30 border border-border bg-primary/10 px-2 py-1.5 text-left text-[10px] font-semibold text-foreground whitespace-nowrap",
                      style: { minWidth: 140, left: 88 },
                      rowSpan: 2,
                      children: "Student Name"
                    }
                  ),
                  visibleGroups.map((g) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "th",
                    {
                      colSpan: g.openDays.length + 3,
                      className: "border border-border text-center text-[10px] font-bold bg-primary/20 text-primary",
                      style: { padding: "3px 4px" },
                      children: [
                        g.monthName,
                        " ",
                        g.calYear,
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[9px] font-normal ml-1 opacity-70", children: [
                          "(",
                          g.openDays.length,
                          "d)"
                        ] })
                      ]
                    },
                    `${g.monthName}-${g.calYear}`
                  )),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "th",
                    {
                      className: "border border-border text-center text-[10px] font-bold whitespace-nowrap",
                      style: {
                        backgroundColor: "#166534",
                        color: "#fff",
                        padding: "3px 4px",
                        minWidth: 48
                      },
                      rowSpan: 2,
                      children: "Overall P"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "th",
                    {
                      className: "border border-border text-center text-[10px] font-bold whitespace-nowrap",
                      style: {
                        backgroundColor: "#991b1b",
                        color: "#fff",
                        padding: "3px 4px",
                        minWidth: 48
                      },
                      rowSpan: 2,
                      children: "Overall A"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "th",
                    {
                      className: "border border-border text-center text-[10px] font-bold whitespace-nowrap",
                      style: {
                        backgroundColor: "#1e3a5f",
                        color: "#fff",
                        padding: "3px 4px",
                        minWidth: 48
                      },
                      rowSpan: 2,
                      children: "Overall %"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "sticky z-10", style: { top: 30 }, children: visibleGroups.map((g, gi) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: month groups have stable order
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(React.Fragment, { children: [
                    g.openDays.map((d) => {
                      const dow = new Date(d.date).getDay();
                      return /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "th",
                        {
                          className: "border border-border text-center bg-muted/60",
                          style: { minWidth: 26, padding: "1px" },
                          title: `${d.date} (${DAY_ABBR[dow]})`,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "span",
                            {
                              style: {
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                lineHeight: 1
                              },
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 9, fontWeight: 700 }, children: String(d.dayNum).padStart(2, "0") }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "span",
                                  {
                                    style: {
                                      fontSize: 7,
                                      color: "var(--muted-foreground)"
                                    },
                                    children: DAY_ABBR[dow]
                                  }
                                )
                              ]
                            }
                          )
                        },
                        d.date
                      );
                    }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "th",
                      {
                        className: "border border-border text-center text-[9px] font-semibold",
                        style: {
                          backgroundColor: "#bbf7d0",
                          color: "#166534",
                          minWidth: 26,
                          padding: "2px"
                        },
                        children: "P"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "th",
                      {
                        className: "border border-border text-center text-[9px] font-semibold",
                        style: {
                          backgroundColor: "#fecaca",
                          color: "#991b1b",
                          minWidth: 26,
                          padding: "2px"
                        },
                        children: "A"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "th",
                      {
                        className: "border border-border text-center text-[9px] font-semibold",
                        style: {
                          backgroundColor: "#bfdbfe",
                          color: "#1e40af",
                          minWidth: 34,
                          padding: "2px"
                        },
                        children: "%"
                      }
                    )
                  ] }, gi)
                )) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
                isLoading ? Array.from({ length: 6 }).map((_, i) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
                  /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: Array.from({
                    length: 3 + allOpenDays.length + visibleGroups.length * 3 + 2
                  }).map((__, j) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "border border-border p-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }) }, j)
                  )) }, `skel-${i}`)
                )) : rows.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "td",
                  {
                    colSpan: 3 + allOpenDays.length + visibleGroups.length * 3 + 2,
                    className: "text-center py-12 text-muted-foreground",
                    "data-ocid": "attendance_register.empty_state",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "size-8 mx-auto mb-2 opacity-30" }),
                      "No attendance records found. Select a class and generate the report."
                    ]
                  }
                ) }) : rows.map((row, idx) => {
                  const {
                    monthP,
                    monthA,
                    monthPct,
                    overallP,
                    overallA,
                    overallPct
                  } = calcStudentTotals(row.attendance, visibleGroups);
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "tr",
                    {
                      className: "hover:brightness-95",
                      "data-ocid": `attendance_register.row.${idx + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "td",
                          {
                            className: "sticky left-0 z-10 border border-border bg-background px-1 py-0.5 text-center text-muted-foreground text-[10px]",
                            style: { minWidth: 28 },
                            children: idx + 1
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "td",
                          {
                            className: "sticky z-10 border border-border bg-background px-1 py-0.5 font-mono text-muted-foreground text-[10px]",
                            style: { minWidth: 60, left: 28 },
                            children: row.admNo
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "td",
                          {
                            className: "sticky z-10 border border-border bg-background px-2 py-0.5 font-medium whitespace-nowrap overflow-hidden text-ellipsis text-[10px]",
                            style: { minWidth: 140, maxWidth: 180, left: 88 },
                            title: row.studentName,
                            children: row.studentName
                          }
                        ),
                        visibleGroups.map((g, gi) => (
                          // biome-ignore lint/suspicious/noArrayIndexKey: month groups have stable order
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(React.Fragment, { children: [
                            g.openDays.map((d) => {
                              var _a;
                              if (d.isWeekend) {
                                return /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "td",
                                  {
                                    className: "border border-border text-center p-0",
                                    style: {
                                      minWidth: 26,
                                      height: 22,
                                      backgroundColor: "#e5e7eb",
                                      color: "#9ca3af"
                                    },
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 8 }, children: "—" })
                                  },
                                  d.date
                                );
                              }
                              if (d.isHoliday) {
                                return /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "td",
                                  {
                                    className: "border border-border text-center p-0",
                                    style: {
                                      minWidth: 26,
                                      height: 22,
                                      backgroundColor: "#fef3c7",
                                      color: "#b45309"
                                    },
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 8, fontWeight: 700 }, children: ((_a = d.holidayName) == null ? void 0 : _a.substring(0, 2)) ?? "H" })
                                  },
                                  d.date
                                );
                              }
                              const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
                              const currentStatus = row.attendance[d.date] ?? "";
                              const displayStatus = currentStatus === "" && d.date < today ? "A" : currentStatus;
                              const cellStyle = displayStatus === "P" ? { backgroundColor: "#16a34a", color: "#ffffff" } : displayStatus === "A" ? {
                                backgroundColor: "#dc2626",
                                color: "#ffffff"
                              } : displayStatus === "L" ? {
                                backgroundColor: "#2563eb",
                                color: "#ffffff"
                              } : displayStatus === "H" ? {
                                backgroundColor: "#fef08a",
                                color: "#854d0e"
                              } : { backgroundColor: "transparent" };
                              return /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "td",
                                {
                                  className: "border border-border text-center font-bold p-0",
                                  style: {
                                    minWidth: 26,
                                    height: 22,
                                    ...cellStyle
                                  },
                                  children: displayStatus ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 9, fontWeight: 700 }, children: displayStatus === "H" ? "H*" : displayStatus }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 8, color: "#d1d5db" }, children: "–" })
                                },
                                d.date
                              );
                            }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "td",
                              {
                                className: "border border-border text-center font-bold text-[10px]",
                                style: {
                                  backgroundColor: "#dcfce7",
                                  color: "#166534"
                                },
                                children: monthP[gi]
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "td",
                              {
                                className: "border border-border text-center font-bold text-[10px]",
                                style: {
                                  backgroundColor: "#fee2e2",
                                  color: "#991b1b"
                                },
                                children: monthA[gi]
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "td",
                              {
                                className: "border border-border text-center font-bold text-[10px]",
                                style: {
                                  backgroundColor: "#dbeafe",
                                  color: "#1e40af",
                                  minWidth: 34
                                },
                                children: monthPct[gi]
                              }
                            )
                          ] }, gi)
                        )),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "td",
                          {
                            className: "border border-border text-center font-bold text-[11px]",
                            style: { backgroundColor: "#dcfce7", color: "#166534" },
                            children: overallP
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "td",
                          {
                            className: "border border-border text-center font-bold text-[11px]",
                            style: { backgroundColor: "#fee2e2", color: "#991b1b" },
                            children: overallA
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "td",
                          {
                            className: "border border-border text-center font-bold text-[11px]",
                            style: { backgroundColor: "#dbeafe", color: "#1e3a5f" },
                            children: overallPct
                          }
                        )
                      ]
                    },
                    `${row.admNo}-${idx}`
                  );
                }),
                !isLoading && rows.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-primary/5 font-bold border-t-2 border-primary/20", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "td",
                    {
                      className: "sticky left-0 z-10 border border-border bg-primary/10 px-1 py-1.5",
                      style: { minWidth: 28 }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "td",
                    {
                      className: "sticky z-10 border border-border bg-primary/10 px-2 py-1.5",
                      style: { minWidth: 60, left: 28 }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "td",
                    {
                      className: "sticky z-10 border border-border bg-primary/10 px-2 py-1.5 font-bold text-[10px] text-foreground",
                      style: { minWidth: 140, left: 88 },
                      children: [
                        "TOTAL (",
                        rows.length,
                        " students)"
                      ]
                    }
                  ),
                  visibleGroups.map((g, gi) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: month groups have stable order
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(React.Fragment, { children: [
                      g.openDays.map((d) => {
                        if (d.isWeekend || d.isHoliday) {
                          return /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "td",
                            {
                              className: "border border-border text-center text-[9px]",
                              style: {
                                minWidth: 26,
                                backgroundColor: d.isHoliday ? "#fef3c7" : "#f3f4f6",
                                color: "#9ca3af"
                              },
                              children: "—"
                            },
                            d.date
                          );
                        }
                        const presentCount = rows.filter(
                          (r) => r.attendance[d.date] === "P"
                        ).length;
                        return /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "td",
                          {
                            className: "border border-border text-center text-[9px] font-semibold",
                            style: {
                              minWidth: 26,
                              backgroundColor: presentCount > 0 ? "#f0fdf4" : "#fafafa",
                              color: presentCount > 0 ? "#166534" : "#9ca3af"
                            },
                            children: presentCount > 0 ? presentCount : "–"
                          },
                          d.date
                        );
                      }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "td",
                        {
                          className: "border border-border text-center font-bold text-[10px]",
                          style: { backgroundColor: "#bbf7d0", color: "#166534" },
                          children: rows.reduce(
                            (s, r) => s + calcStudentTotals(r.attendance, [g]).monthP[0],
                            0
                          )
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "td",
                        {
                          className: "border border-border text-center font-bold text-[10px]",
                          style: { backgroundColor: "#fecaca", color: "#991b1b" },
                          children: rows.reduce(
                            (s, r) => s + calcStudentTotals(r.attendance, [g]).monthA[0],
                            0
                          )
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "td",
                        {
                          className: "border border-border text-center text-[10px]",
                          style: {
                            backgroundColor: "#bfdbfe",
                            color: "#1e40af",
                            minWidth: 34
                          },
                          children: (() => {
                            const totalP = rows.reduce(
                              (s, r) => s + calcStudentTotals(r.attendance, [g]).monthP[0],
                              0
                            );
                            const open = openCountPerGroup[gi] * rows.length;
                            return open > 0 ? `${(totalP / open * 100).toFixed(0)}%` : "–";
                          })()
                        }
                      )
                    ] }, gi)
                  )),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "td",
                    {
                      className: "border border-border text-center font-bold text-[11px]",
                      style: { backgroundColor: "#bbf7d0", color: "#166534" },
                      children: rows.reduce(
                        (s, r) => s + calcStudentTotals(r.attendance, visibleGroups).overallP,
                        0
                      )
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "td",
                    {
                      className: "border border-border text-center font-bold text-[11px]",
                      style: { backgroundColor: "#fecaca", color: "#991b1b" },
                      children: rows.reduce(
                        (s, r) => s + calcStudentTotals(r.attendance, visibleGroups).overallA,
                        0
                      )
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "td",
                    {
                      className: "border border-border text-center text-[11px]",
                      style: { backgroundColor: "#dbeafe", color: "#1e3a5f" },
                      children: (() => {
                        const totalP = rows.reduce(
                          (s, r) => s + calcStudentTotals(r.attendance, visibleGroups).overallP,
                          0
                        );
                        const open = allOpenDays.length * rows.length;
                        return open > 0 ? `${(totalP / open * 100).toFixed(1)}%` : "–";
                      })()
                    }
                  )
                ] })
              ] })
            ]
          }
        )
      }
    )
  ] });
}
function AttendanceRegisterTab({
  rows,
  isLoading,
  sessionStartYear: sessionStartYearProp,
  sessionEndDate,
  holidays,
  allRows
}) {
  const currentSession = useAppStore((s) => s.currentSession);
  const sessionStartYear = reactExports.useMemo(() => {
    if (sessionStartYearProp != null) return sessionStartYearProp;
    const y = Number.parseInt(currentSession.split("-")[0]);
    return Number.isFinite(y) ? y : (/* @__PURE__ */ new Date()).getFullYear();
  }, [sessionStartYearProp, currentSession]);
  const [localHolidays, setLocalHolidays] = reactExports.useState([]);
  const [monthFilter, setMonthFilter] = reactExports.useState(null);
  const [filterClass, setFilterClass] = reactExports.useState("");
  const [filterSection, setFilterSection] = reactExports.useState("");
  const [searchQuery, setSearchQuery] = React.useState("");
  const classOptions = reactExports.useMemo(() => {
    if (!allRows) return [];
    const seen = /* @__PURE__ */ new Set();
    const opts = [];
    for (const r of allRows) {
      if (!seen.has(r.classLabel)) {
        seen.add(r.classLabel);
        opts.push({ value: r.classLevel, label: r.classLabel });
      }
    }
    return opts.sort((a, b) => a.label.localeCompare(b.label));
  }, [allRows]);
  const sectionOptions = reactExports.useMemo(() => {
    if (!allRows) return [];
    const seen = /* @__PURE__ */ new Set();
    const opts = [];
    for (const r of allRows) {
      if (!filterClass || r.classLevel === filterClass) {
        if (!seen.has(r.sectionName)) {
          seen.add(r.sectionName);
          opts.push(r.sectionName);
        }
      }
    }
    return opts.sort();
  }, [allRows, filterClass]);
  const visibleRows = reactExports.useMemo(() => {
    const base = allRows ?? rows;
    return base.filter((r) => {
      if (filterClass && r.classLevel !== filterClass) return false;
      if (filterSection && r.sectionName !== filterSection) return false;
      return true;
    });
  }, [allRows, rows, filterClass, filterSection]);
  const filteredRows = reactExports.useMemo(() => {
    if (!searchQuery.trim()) return visibleRows;
    const q = searchQuery.toLowerCase();
    return visibleRows.filter(
      (r) => {
        var _a, _b;
        return ((_a = r.admNo) == null ? void 0 : _a.toLowerCase().includes(q)) || ((_b = r.studentName) == null ? void 0 : _b.toLowerCase().includes(q));
      }
    );
  }, [visibleRows, searchQuery]);
  const filterLabel = reactExports.useMemo(() => {
    if (!filterClass) return void 0;
    const cls = classOptions.find((c) => c.value === filterClass);
    if (!cls) return void 0;
    return filterSection ? `${cls.label} - ${filterSection}` : cls.label;
  }, [filterClass, filterSection, classOptions]);
  reactExports.useEffect(() => {
    if (holidays && holidays.length > 0) {
      setLocalHolidays(holidays);
      return;
    }
    try {
      const stored = localStorage.getItem("academicCalendarHolidays");
      if (stored) {
        const parsed = JSON.parse(stored);
        setLocalHolidays(parsed.map((d) => ({ date: d, name: "Holiday" })));
      }
    } catch {
    }
  }, [holidays]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
    allRows && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-muted-foreground", children: "Class:" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "select",
        {
          className: "border border-input rounded px-2 py-1 text-xs bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-ring",
          value: filterClass,
          onChange: (e) => {
            setFilterClass(e.target.value);
            setFilterSection("");
          },
          "data-ocid": "attendance_register.class.select",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "All Classes" }),
            classOptions.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c.value, children: c.label }, c.value))
          ]
        }
      ),
      filterClass && sectionOptions.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-muted-foreground", children: "Section:" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "select",
          {
            className: "border border-input rounded px-2 py-1 text-xs bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-ring",
            value: filterSection,
            onChange: (e) => setFilterSection(e.target.value),
            "data-ocid": "attendance_register.section.select",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "All Sections" }),
              sectionOptions.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s, children: s }, s))
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        type: "text",
        placeholder: "Search by name or Adm No...",
        value: searchQuery,
        onChange: (e) => setSearchQuery(e.target.value),
        className: "border border-input rounded px-3 py-2 text-sm w-full max-w-xs focus:outline-none focus:ring-2 focus:ring-ring bg-background text-foreground",
        "data-ocid": "attendance_register.search_input"
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-muted-foreground", children: "Month:" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => setMonthFilter(null),
          className: `px-2.5 py-1 rounded-full text-xs font-medium border transition-colors ${monthFilter === null ? "bg-primary text-primary-foreground border-primary" : "bg-background text-foreground border-border hover:border-primary"}`,
          "data-ocid": "attendance_register.month_filter.all",
          children: "All Months"
        }
      ),
      ACADEMIC_MONTHS.map(({ name, cal }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => setMonthFilter(cal),
          className: `px-2.5 py-1 rounded-full text-xs border transition-colors ${monthFilter === cal ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border hover:border-primary"}`,
          "data-ocid": `attendance_register.month_filter.${name.toLowerCase()}`,
          children: name
        },
        cal
      ))
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AttendanceRegister,
      {
        rows: filteredRows,
        isLoading,
        sessionStartYear,
        sessionEndDate,
        holidays: localHolidays,
        monthFilter,
        filterLabel
      }
    )
  ] });
}
function buildExcelCsvBlob(rows, days, monthName) {
  const openDays = days.filter((d) => !d.isWeekend && !d.isHoliday);
  const headers = [
    "Sr.",
    "Adm No.",
    "Student Name",
    "Class",
    "Section",
    ...openDays.map((d) => String(d.dayNum).padStart(2, "0")),
    "Total P",
    "Total A",
    "ATT % (of open days)"
  ];
  const dataLines = rows.map((row, idx) => {
    const totalP = openDays.filter(
      (d) => row.attendance[d.date] === "P"
    ).length;
    const totalA = openDays.filter(
      (d) => row.attendance[d.date] === "A"
    ).length;
    const pct = openDays.length > 0 ? (totalP / openDays.length * 100).toFixed(1) : "0.0";
    const cells = [
      String(idx + 1),
      `"${row.admNo}"`,
      `"${row.studentName.replace(/"/g, '""')}"`,
      `"${row.classLabel}"`,
      `"${row.sectionName}"`,
      ...openDays.map((d) => `"${row.attendance[d.date] ?? ""}"`),
      String(totalP),
      String(totalA),
      `"${pct}%"`
    ];
    return cells.join(",");
  });
  const csv = [
    `"Attendance Register — ${monthName} (Open School Days Only)"`,
    headers.map((h) => `"${h}"`).join(","),
    ...dataLines
  ].join("\n");
  return new Blob([csv], { type: "text/csv;charset=utf-8;" });
}
export {
  AttendanceRegisterTab as A,
  ExcelAttendanceGrid as E,
  buildExcelCsvBlob as b
};
