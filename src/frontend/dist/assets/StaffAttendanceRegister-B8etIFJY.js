import { d as useAppStore, r as reactExports, cd as useStaff, cC as useRecordStaffAttendance, aQ as useHolidays, dM as useGetAllStaffAttendanceByMonth, j as jsxRuntimeExports, P as ue } from "./index-DqslTFsJ.js";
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
  "December"
];
const STATUS_CYCLE = ["P", "A", "L", "H", ""];
const STATUS_CONFIG = {
  P: { bg: "#16a34a", text: "#ffffff", label: "Present", displayLabel: "P" },
  A: { bg: "#dc2626", text: "#ffffff", label: "Absent", displayLabel: "A" },
  L: { bg: "#2563eb", text: "#ffffff", label: "Leave", displayLabel: "L" },
  H: {
    bg: "#fef08a",
    text: "#854d0e",
    label: "Half Day (H*)",
    displayLabel: "H*"
  },
  "": { bg: "#f9fafb", text: "#9ca3af", label: "", displayLabel: "" }
};
function getDaysInMonth(year, month) {
  return new Date(year, month, 0).getDate();
}
function formatDateKey(year, month, day) {
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}
function isSunday(year, month, day) {
  return new Date(year, month - 1, day).getDay() === 0;
}
function StaffAttendanceRegister() {
  const { activeSessionId, currentSession } = useAppStore();
  const now = /* @__PURE__ */ new Date();
  const [selectedMonth, setSelectedMonth] = reactExports.useState(now.getMonth() + 1);
  const [selectedYear, setSelectedYear] = reactExports.useState(now.getFullYear());
  const [search, setSearch] = reactExports.useState("");
  const [localAttendance, setLocalAttendance] = reactExports.useState({});
  const [saving, setSaving] = reactExports.useState(false);
  const { data: staffList = [], isLoading: loadingStaff } = useStaff();
  const recordAttendance = useRecordStaffAttendance();
  const resolvedSessionId = activeSessionId || currentSession || "";
  const { data: holidays = [] } = useHolidays(resolvedSessionId);
  const holidayDateSet = reactExports.useMemo(() => {
    const set = /* @__PURE__ */ new Set();
    for (const h of holidays) {
      if (h.date) {
        set.add(h.date);
      }
    }
    return set;
  }, [holidays]);
  const { data: backendAttendance = [] } = useGetAllStaffAttendanceByMonth(
    selectedMonth,
    selectedYear
  );
  reactExports.useEffect(() => {
    if (!backendAttendance.length) return;
    setLocalAttendance((prev) => {
      const merged = {};
      for (const rec of backendAttendance) {
        if (!rec.staffId || !rec.date) continue;
        const raw = rec.inTime ?? rec.deviceType ?? "";
        let status = "";
        if (raw.startsWith("manual-")) {
          const s = raw.replace("manual-", "").toUpperCase();
          if (["P", "A", "L", "H"].includes(s)) status = s;
        } else if (["P", "A", "L", "H"].includes(raw.toUpperCase())) {
          status = raw.toUpperCase();
        } else if (raw) {
          status = "P";
        }
        if (!status) continue;
        if (!merged[rec.staffId]) merged[rec.staffId] = {};
        merged[rec.staffId][rec.date] = status;
      }
      for (const [staffId, dates] of Object.entries(prev)) {
        if (!merged[staffId]) merged[staffId] = {};
        Object.assign(merged[staffId], dates);
      }
      return merged;
    });
  }, [backendAttendance]);
  const daysInMonth = getDaysInMonth(selectedYear, selectedMonth);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const filteredStaff = reactExports.useMemo(() => {
    if (!search.trim()) return staffList;
    const q = search.toLowerCase();
    return staffList.filter(
      (s) => {
        var _a, _b;
        return ((_a = s.fullName) == null ? void 0 : _a.toLowerCase().includes(q)) || ((_b = s.staffCode) == null ? void 0 : _b.toLowerCase().includes(q));
      }
    );
  }, [staffList, search]);
  function cycleStatus(staffId, dateKey, current) {
    const idx = STATUS_CYCLE.indexOf(current);
    const next = STATUS_CYCLE[(idx + 1) % STATUS_CYCLE.length];
    setLocalAttendance((prev) => ({
      ...prev,
      [staffId]: {
        ...prev[staffId] ?? {},
        [dateKey]: next
      }
    }));
  }
  async function handleSave() {
    setSaving(true);
    try {
      for (const [staffId, dates] of Object.entries(localAttendance)) {
        const staffMember = staffList.find((s) => s.id === staffId);
        if (!staffMember) continue;
        for (const [date, status] of Object.entries(dates)) {
          if (!status) continue;
          const dateParts = date.split("-");
          const month = Number.parseInt(dateParts[1] ?? "1", 10);
          const year = Number.parseInt(
            dateParts[0] ?? String((/* @__PURE__ */ new Date()).getFullYear()),
            10
          );
          await recordAttendance.mutateAsync({
            staffId,
            staffName: staffMember.fullName,
            date,
            month,
            year,
            deviceType: `manual-${status}`,
            inTime: status
          });
        }
      }
      ue.success("Staff attendance saved successfully");
      setLocalAttendance({});
    } catch {
      ue.error("Failed to save attendance");
    } finally {
      setSaving(false);
    }
  }
  function handleExportCSV() {
    const headers = [
      "Sr",
      "Staff Code",
      "Name",
      "Designation",
      ...days.map(String),
      "P",
      "A",
      "L",
      "H"
    ];
    const lines = [headers.map((h) => `"${h}"`).join(",")];
    filteredStaff.forEach((staff, i) => {
      var _a;
      const row = [
        String(i + 1),
        `"${staff.staffCode ?? ""}"`,
        `"${staff.fullName ?? ""}"`,
        `"${staff.designation ?? ""}"`
      ];
      let p = 0;
      let a2 = 0;
      let l = 0;
      let h = 0;
      for (const day of days) {
        const dateKey = formatDateKey(selectedYear, selectedMonth, day);
        const status = ((_a = localAttendance[staff.id]) == null ? void 0 : _a[dateKey]) ?? "";
        row.push(`"${status}"`);
        if (status === "P") p++;
        else if (status === "A") a2++;
        else if (status === "L") l++;
        else if (status === "H") h++;
      }
      row.push(String(p), String(a2), String(l), String(h));
      lines.push(row.join(","));
    });
    const blob = new Blob([lines.join("\n")], {
      type: "text/csv;charset=utf-8;"
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `staff-attendance-${selectedYear}-${String(selectedMonth).padStart(2, "0")}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }
  const yearOptions = [
    now.getFullYear() - 1,
    now.getFullYear(),
    now.getFullYear() + 1
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-4", "data-ocid": "staff_attendance_register.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-lg px-4 py-3 flex flex-wrap items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            className: "text-xs font-medium text-muted-foreground",
            htmlFor: "staff-month",
            children: "Month"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "select",
          {
            id: "staff-month",
            value: selectedMonth,
            onChange: (e) => setSelectedMonth(Number(e.target.value)),
            className: "h-8 rounded border border-input bg-background px-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring",
            "data-ocid": "staff_attendance_register.month_select",
            children: MONTH_NAMES.map((name, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: idx + 1, children: name }, name))
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            className: "text-xs font-medium text-muted-foreground",
            htmlFor: "staff-year",
            children: "Year"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "select",
          {
            id: "staff-year",
            value: selectedYear,
            onChange: (e) => setSelectedYear(Number(e.target.value)),
            className: "h-8 rounded border border-input bg-background px-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring",
            "data-ocid": "staff_attendance_register.year_select",
            children: yearOptions.map((y) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: y, children: y }, y))
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-w-[180px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "text",
          placeholder: "Search staff by name or ID...",
          value: search,
          onChange: (e) => setSearch(e.target.value),
          className: "w-full h-8 rounded border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring",
          "data-ocid": "staff_attendance_register.search_input"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 ml-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: handleExportCSV,
            className: "h-8 px-3 rounded border border-border bg-background text-xs font-medium text-foreground hover:bg-muted/50 transition-colors",
            "data-ocid": "staff_attendance_register.export_button",
            children: "Export CSV"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: handleSave,
            disabled: saving,
            className: "h-8 px-4 rounded bg-primary text-primary-foreground text-xs font-semibold hover:opacity-90 transition-opacity disabled:opacity-60",
            "data-ocid": "staff_attendance_register.save_button",
            children: saving ? "Saving…" : "Save Attendance"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 text-xs flex-wrap", children: [
      ["P", "A", "L", "H"].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "inline-block size-4 rounded font-bold text-center leading-4 text-[10px]",
            style: {
              backgroundColor: STATUS_CONFIG[s].bg,
              color: STATUS_CONFIG[s].text
            },
            children: STATUS_CONFIG[s].displayLabel
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: STATUS_CONFIG[s].label })
      ] }, s)),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-[11px] ml-2", children: "Click any cell to cycle status" })
    ] }),
    loadingStaff ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "py-16 flex items-center justify-center",
        "data-ocid": "staff_attendance_register.loading_state",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-8 rounded-full border-4 border-primary border-t-transparent animate-spin" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Loading staff..." })
        ] })
      }
    ) : filteredStaff.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "py-16 flex flex-col items-center justify-center text-center gap-3 border-2 border-dashed border-border rounded-xl",
        "data-ocid": "staff_attendance_register.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-4xl", children: "👤" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-base font-semibold text-foreground", children: "No staff found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Add staff members in the Staff module first." })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "overflow-auto rounded-md border border-border",
        style: { maxHeight: "70vh" },
        "data-ocid": "staff_attendance_register.grid",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "table",
          {
            className: "text-xs border-collapse",
            style: { minWidth: "max-content" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "sticky top-0 z-20 bg-primary/10", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    className: "sticky left-0 z-30 border border-border bg-primary/10 px-2 py-2 text-center text-[10px] font-semibold",
                    style: { minWidth: 32 },
                    children: "Sr"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    className: "sticky z-30 border border-border bg-primary/10 px-2 py-2 text-left text-[10px] font-semibold whitespace-nowrap",
                    style: { minWidth: 70, left: 32 },
                    children: "Staff ID"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    className: "sticky z-30 border border-border bg-primary/10 px-2 py-2 text-left text-[10px] font-semibold whitespace-nowrap",
                    style: { minWidth: 130, left: 102 },
                    children: "Name"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    className: "sticky z-30 border border-border bg-primary/10 px-2 py-2 text-left text-[10px] font-semibold whitespace-nowrap",
                    style: { minWidth: 100, left: 232 },
                    children: "Designation"
                  }
                ),
                days.map((day) => {
                  const sun = isSunday(selectedYear, selectedMonth, day);
                  return /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "th",
                    {
                      className: "border border-border text-center text-[10px] font-semibold",
                      style: {
                        minWidth: 26,
                        padding: "2px 1px",
                        backgroundColor: sun ? "#e5e7eb" : void 0,
                        color: sun ? "#9ca3af" : void 0
                      },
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
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: String(day).padStart(2, "0") }),
                            sun && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 7 }, children: "Sun" })
                          ]
                        }
                      )
                    },
                    day
                  );
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    className: "border border-border text-center text-[10px] font-semibold px-1",
                    style: {
                      backgroundColor: "#dcfce7",
                      color: "#166534",
                      minWidth: 28
                    },
                    children: "P"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    className: "border border-border text-center text-[10px] font-semibold px-1",
                    style: {
                      backgroundColor: "#fee2e2",
                      color: "#991b1b",
                      minWidth: 28
                    },
                    children: "A"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    className: "border border-border text-center text-[10px] font-semibold px-1",
                    style: {
                      backgroundColor: "#dbeafe",
                      color: "#1e40af",
                      minWidth: 28
                    },
                    children: "L"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    className: "border border-border text-center text-[10px] font-semibold px-1",
                    style: {
                      backgroundColor: "#fef08a",
                      color: "#854d0e",
                      minWidth: 28
                    },
                    children: "H*"
                  }
                )
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: filteredStaff.map((staff, idx) => {
                let p = 0;
                let a = 0;
                let l = 0;
                let h = 0;
                const dayStatuses = days.map((day) => {
                  var _a;
                  const dateKey = formatDateKey(
                    selectedYear,
                    selectedMonth,
                    day
                  );
                  return ((_a = localAttendance[staff.id]) == null ? void 0 : _a[dateKey]) ?? "";
                });
                for (const s of dayStatuses) {
                  if (s === "P") p++;
                  else if (s === "A") a++;
                  else if (s === "L") l++;
                  else if (s === "H") h++;
                }
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "tr",
                  {
                    className: "hover:brightness-95",
                    "data-ocid": `staff_attendance_register.row.${idx + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "td",
                        {
                          className: "sticky left-0 z-10 border border-border bg-background px-1 py-0.5 text-center text-muted-foreground text-[10px]",
                          style: { minWidth: 32 },
                          children: idx + 1
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "td",
                        {
                          className: "sticky z-10 border border-border bg-background px-1 py-0.5 font-mono text-muted-foreground text-[10px]",
                          style: { minWidth: 70, left: 32 },
                          children: staff.staffCode ?? "—"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "td",
                        {
                          className: "sticky z-10 border border-border bg-background px-2 py-0.5 font-medium whitespace-nowrap text-[10px]",
                          style: { minWidth: 130, left: 102 },
                          children: staff.fullName
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "td",
                        {
                          className: "sticky z-10 border border-border bg-background px-2 py-0.5 text-muted-foreground whitespace-nowrap text-[10px]",
                          style: { minWidth: 100, left: 232 },
                          children: staff.designation ?? "—"
                        }
                      ),
                      days.map((day) => {
                        var _a, _b;
                        const dateKey = formatDateKey(
                          selectedYear,
                          selectedMonth,
                          day
                        );
                        const status = ((_a = localAttendance[staff.id]) == null ? void 0 : _a[dateKey]) ?? "";
                        const sun = isSunday(selectedYear, selectedMonth, day);
                        if (holidayDateSet.has(dateKey)) {
                          return /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "td",
                            {
                              className: "border border-border text-center p-0 select-none",
                              style: {
                                minWidth: 26,
                                height: 22,
                                backgroundColor: "#fef3c7",
                                color: "#92400e"
                              },
                              title: "Holiday",
                              "data-ocid": `staff_attendance_register.cell.${idx + 1}.${day}`,
                              children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center justify-center w-5 h-5 rounded-full text-[8px] font-bold bg-amber-100 text-amber-700 border border-amber-300", children: "H" })
                            },
                            dateKey
                          );
                        }
                        if (sun) {
                          return /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "td",
                            {
                              className: "border border-border text-center p-0 select-none",
                              style: {
                                minWidth: 26,
                                height: 22,
                                backgroundColor: "#e5e7eb",
                                color: "#9ca3af"
                              },
                              title: "Sunday",
                              "data-ocid": `staff_attendance_register.cell.${idx + 1}.${day}`,
                              children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 8 }, children: "–" })
                            },
                            dateKey
                          );
                        }
                        return /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "td",
                          {
                            className: "border border-border text-center font-bold p-0 cursor-pointer select-none",
                            style: {
                              minWidth: 26,
                              height: 22,
                              backgroundColor: status ? STATUS_CONFIG[status].bg : "#f9fafb",
                              color: status ? STATUS_CONFIG[status].text : "#d1d5db"
                            },
                            onClick: () => cycleStatus(staff.id, dateKey, status),
                            onKeyDown: (e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                cycleStatus(staff.id, dateKey, status);
                              }
                            },
                            title: ((_b = STATUS_CONFIG[status]) == null ? void 0 : _b.label) || "",
                            "data-ocid": `staff_attendance_register.cell.${idx + 1}.${day}`,
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 9 }, children: status ? STATUS_CONFIG[status].displayLabel : "–" })
                          },
                          dateKey
                        );
                      }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "td",
                        {
                          className: "border border-border text-center font-bold text-[10px]",
                          style: { backgroundColor: "#dcfce7", color: "#166534" },
                          children: p
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "td",
                        {
                          className: "border border-border text-center font-bold text-[10px]",
                          style: { backgroundColor: "#fee2e2", color: "#991b1b" },
                          children: a
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "td",
                        {
                          className: "border border-border text-center font-bold text-[10px]",
                          style: { backgroundColor: "#dbeafe", color: "#1e40af" },
                          children: l
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "td",
                        {
                          className: "border border-border text-center font-bold text-[10px]",
                          style: { backgroundColor: "#fef08a", color: "#854d0e" },
                          children: h
                        }
                      )
                    ]
                  },
                  staff.id
                );
              }) })
            ]
          }
        )
      }
    )
  ] });
}
export {
  StaffAttendanceRegister as S
};
