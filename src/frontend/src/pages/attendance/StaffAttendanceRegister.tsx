import {
  useGetAllStaffAttendanceByMonth,
  useHolidays,
  useRecordStaffAttendance,
  useStaff,
} from "@/hooks/useBackend";
import { useAppStore } from "@/store/useAppStore";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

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

type StatusCode = "P" | "A" | "L" | "H" | "";

const STATUS_CYCLE: StatusCode[] = ["P", "A", "L", "H", ""];

const STATUS_CONFIG: Record<
  StatusCode,
  { bg: string; text: string; label: string; displayLabel: string }
> = {
  P: { bg: "#16a34a", text: "#ffffff", label: "Present", displayLabel: "P" },
  A: { bg: "#dc2626", text: "#ffffff", label: "Absent", displayLabel: "A" },
  L: { bg: "#2563eb", text: "#ffffff", label: "Leave", displayLabel: "L" },
  H: {
    bg: "#fef08a",
    text: "#854d0e",
    label: "Half Day (H*)",
    displayLabel: "H*",
  },
  "": { bg: "#f9fafb", text: "#9ca3af", label: "", displayLabel: "" },
};

function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate();
}

function formatDateKey(year: number, month: number, day: number): string {
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function isSunday(year: number, month: number, day: number): boolean {
  return new Date(year, month - 1, day).getDay() === 0;
}

export default function StaffAttendanceRegister() {
  const { activeSessionId, currentSession } = useAppStore();
  const now = new Date();
  const [selectedMonth, setSelectedMonth] = useState(now.getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(now.getFullYear());
  const [search, setSearch] = useState("");
  const [localAttendance, setLocalAttendance] = useState<
    Record<string, Record<string, StatusCode>>
  >({});
  const [saving, setSaving] = useState(false);

  const { data: staffList = [], isLoading: loadingStaff } = useStaff();
  const recordAttendance = useRecordStaffAttendance();

  // Resolve session: prefer activeSessionId, fall back to currentSession
  const resolvedSessionId = activeSessionId || currentSession || "";

  // Load holidays for the active session
  const { data: holidays = [] } = useHolidays(resolvedSessionId);
  const holidayDateSet = useMemo(() => {
    const set = new Set<string>();
    for (const h of holidays) {
      if (h.date) {
        set.add(h.date);
      }
    }
    return set;
  }, [holidays]);

  // Load backend attendance records for all staff in the selected month/year
  const { data: backendAttendance = [] } = useGetAllStaffAttendanceByMonth(
    selectedMonth,
    selectedYear,
  );

  // Merge backend records into localAttendance as base (local overrides for unsaved changes)
  useEffect(() => {
    if (!backendAttendance.length) return;
    setLocalAttendance((prev) => {
      const merged: Record<string, Record<string, StatusCode>> = {};
      // Start with backend data
      for (const rec of backendAttendance as {
        staffId: string;
        date: string;
        inTime?: string;
        deviceType?: string;
      }[]) {
        if (!rec.staffId || !rec.date) continue;
        const raw = rec.inTime ?? rec.deviceType ?? "";
        // Extract status code — manual records stored as "manual-P", "manual-A" etc.
        let status: StatusCode = "";
        if (raw.startsWith("manual-")) {
          const s = raw.replace("manual-", "").toUpperCase() as StatusCode;
          if (["P", "A", "L", "H"].includes(s)) status = s;
        } else if (["P", "A", "L", "H"].includes(raw.toUpperCase())) {
          status = raw.toUpperCase() as StatusCode;
        } else if (raw) {
          // Any device scan (QR, RFID, Face, ESSL) = Present
          status = "P";
        }
        if (!status) continue;
        if (!merged[rec.staffId]) merged[rec.staffId] = {};
        merged[rec.staffId][rec.date] = status;
      }
      // Layer local (unsaved) changes on top
      for (const [staffId, dates] of Object.entries(prev)) {
        if (!merged[staffId]) merged[staffId] = {};
        Object.assign(merged[staffId], dates);
      }
      return merged;
    });
  }, [backendAttendance]);

  const daysInMonth = getDaysInMonth(selectedYear, selectedMonth);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const filteredStaff = useMemo(() => {
    if (!search.trim()) return staffList;
    const q = search.toLowerCase();
    return staffList.filter(
      (s) =>
        s.fullName?.toLowerCase().includes(q) ||
        s.staffCode?.toLowerCase().includes(q),
    );
  }, [staffList, search]);

  function cycleStatus(
    staffId: string,
    dateKey: string,
    current: StatusCode,
  ): void {
    const idx = STATUS_CYCLE.indexOf(current);
    const next = STATUS_CYCLE[(idx + 1) % STATUS_CYCLE.length];
    setLocalAttendance((prev) => ({
      ...prev,
      [staffId]: {
        ...(prev[staffId] ?? {}),
        [dateKey]: next,
      },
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
            dateParts[0] ?? String(new Date().getFullYear()),
            10,
          );
          await recordAttendance.mutateAsync({
            staffId,
            staffName: staffMember.fullName,
            date,
            month,
            year,
            deviceType: `manual-${status}`,
            inTime: status,
          });
        }
      }
      toast.success("Staff attendance saved successfully");
      setLocalAttendance({});
    } catch {
      toast.error("Failed to save attendance");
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
      "H",
    ];
    const lines: string[] = [headers.map((h) => `"${h}"`).join(",")];
    filteredStaff.forEach((staff, i) => {
      const row: string[] = [
        String(i + 1),
        `"${staff.staffCode ?? ""}"`,
        `"${staff.fullName ?? ""}"`,
        `"${staff.designation ?? ""}"`,
      ];
      let p = 0;
      let a = 0;
      let l = 0;
      let h = 0;
      for (const day of days) {
        const dateKey = formatDateKey(selectedYear, selectedMonth, day);
        const status = localAttendance[staff.id]?.[dateKey] ?? "";
        row.push(`"${status}"`);
        if (status === "P") p++;
        else if (status === "A") a++;
        else if (status === "L") l++;
        else if (status === "H") h++;
      }
      row.push(String(p), String(a), String(l), String(h));
      lines.push(row.join(","));
    });
    const blob = new Blob([lines.join("\n")], {
      type: "text/csv;charset=utf-8;",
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
    now.getFullYear() + 1,
  ];

  return (
    <div className="p-4 space-y-4" data-ocid="staff_attendance_register.page">
      {/* Header controls */}
      <div className="bg-card border border-border rounded-lg px-4 py-3 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2">
          <label
            className="text-xs font-medium text-muted-foreground"
            htmlFor="staff-month"
          >
            Month
          </label>
          <select
            id="staff-month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(Number(e.target.value))}
            className="h-8 rounded border border-input bg-background px-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            data-ocid="staff_attendance_register.month_select"
          >
            {MONTH_NAMES.map((name, idx) => (
              <option key={name} value={idx + 1}>
                {name}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-2">
          <label
            className="text-xs font-medium text-muted-foreground"
            htmlFor="staff-year"
          >
            Year
          </label>
          <select
            id="staff-year"
            value={selectedYear}
            onChange={(e) => setSelectedYear(Number(e.target.value))}
            className="h-8 rounded border border-input bg-background px-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            data-ocid="staff_attendance_register.year_select"
          >
            {yearOptions.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>
        <div className="flex-1 min-w-[180px]">
          <input
            type="text"
            placeholder="Search staff by name or ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-8 rounded border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            data-ocid="staff_attendance_register.search_input"
          />
        </div>
        <div className="flex items-center gap-2 ml-auto">
          <button
            type="button"
            onClick={handleExportCSV}
            className="h-8 px-3 rounded border border-border bg-background text-xs font-medium text-foreground hover:bg-muted/50 transition-colors"
            data-ocid="staff_attendance_register.export_button"
          >
            Export CSV
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="h-8 px-4 rounded bg-primary text-primary-foreground text-xs font-semibold hover:opacity-90 transition-opacity disabled:opacity-60"
            data-ocid="staff_attendance_register.save_button"
          >
            {saving ? "Saving…" : "Save Attendance"}
          </button>
        </div>
      </div>

      {/* Color legend */}
      <div className="flex items-center gap-4 text-xs flex-wrap">
        {(["P", "A", "L", "H"] as StatusCode[]).map((s) => (
          <span key={s} className="flex items-center gap-1.5">
            <span
              className="inline-block size-4 rounded font-bold text-center leading-4 text-[10px]"
              style={{
                backgroundColor: STATUS_CONFIG[s].bg,
                color: STATUS_CONFIG[s].text,
              }}
            >
              {STATUS_CONFIG[s].displayLabel}
            </span>
            <span className="text-muted-foreground">
              {STATUS_CONFIG[s].label}
            </span>
          </span>
        ))}
        <span className="text-muted-foreground text-[11px] ml-2">
          Click any cell to cycle status
        </span>
      </div>

      {/* Register table */}
      {loadingStaff ? (
        <div
          className="py-16 flex items-center justify-center"
          data-ocid="staff_attendance_register.loading_state"
        >
          <div className="flex flex-col items-center gap-3">
            <div className="size-8 rounded-full border-4 border-primary border-t-transparent animate-spin" />
            <p className="text-sm text-muted-foreground">Loading staff...</p>
          </div>
        </div>
      ) : filteredStaff.length === 0 ? (
        <div
          className="py-16 flex flex-col items-center justify-center text-center gap-3 border-2 border-dashed border-border rounded-xl"
          data-ocid="staff_attendance_register.empty_state"
        >
          <div className="text-4xl">👤</div>
          <h3 className="text-base font-semibold text-foreground">
            No staff found
          </h3>
          <p className="text-sm text-muted-foreground">
            Add staff members in the Staff module first.
          </p>
        </div>
      ) : (
        <div
          className="overflow-auto rounded-md border border-border"
          style={{ maxHeight: "70vh" }}
          data-ocid="staff_attendance_register.grid"
        >
          <table
            className="text-xs border-collapse"
            style={{ minWidth: "max-content" }}
          >
            <thead>
              <tr className="sticky top-0 z-20 bg-primary/10">
                <th
                  className="sticky left-0 z-30 border border-border bg-primary/10 px-2 py-2 text-center text-[10px] font-semibold"
                  style={{ minWidth: 32 }}
                >
                  Sr
                </th>
                <th
                  className="sticky z-30 border border-border bg-primary/10 px-2 py-2 text-left text-[10px] font-semibold whitespace-nowrap"
                  style={{ minWidth: 70, left: 32 }}
                >
                  Staff ID
                </th>
                <th
                  className="sticky z-30 border border-border bg-primary/10 px-2 py-2 text-left text-[10px] font-semibold whitespace-nowrap"
                  style={{ minWidth: 130, left: 102 }}
                >
                  Name
                </th>
                <th
                  className="sticky z-30 border border-border bg-primary/10 px-2 py-2 text-left text-[10px] font-semibold whitespace-nowrap"
                  style={{ minWidth: 100, left: 232 }}
                >
                  Designation
                </th>
                {days.map((day) => {
                  const sun = isSunday(selectedYear, selectedMonth, day);
                  return (
                    <th
                      key={day}
                      className="border border-border text-center text-[10px] font-semibold"
                      style={{
                        minWidth: 26,
                        padding: "2px 1px",
                        backgroundColor: sun ? "#e5e7eb" : undefined,
                        color: sun ? "#9ca3af" : undefined,
                      }}
                    >
                      <span
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          lineHeight: 1,
                        }}
                      >
                        <span>{String(day).padStart(2, "0")}</span>
                        {sun && <span style={{ fontSize: 7 }}>Sun</span>}
                      </span>
                    </th>
                  );
                })}
                <th
                  className="border border-border text-center text-[10px] font-semibold px-1"
                  style={{
                    backgroundColor: "#dcfce7",
                    color: "#166534",
                    minWidth: 28,
                  }}
                >
                  P
                </th>
                <th
                  className="border border-border text-center text-[10px] font-semibold px-1"
                  style={{
                    backgroundColor: "#fee2e2",
                    color: "#991b1b",
                    minWidth: 28,
                  }}
                >
                  A
                </th>
                <th
                  className="border border-border text-center text-[10px] font-semibold px-1"
                  style={{
                    backgroundColor: "#dbeafe",
                    color: "#1e40af",
                    minWidth: 28,
                  }}
                >
                  L
                </th>
                <th
                  className="border border-border text-center text-[10px] font-semibold px-1"
                  style={{
                    backgroundColor: "#fef08a",
                    color: "#854d0e",
                    minWidth: 28,
                  }}
                >
                  H*
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredStaff.map((staff, idx) => {
                let p = 0;
                let a = 0;
                let l = 0;
                let h = 0;
                // Count totals from the days loop below
                const dayStatuses = days.map((day) => {
                  const dateKey = formatDateKey(
                    selectedYear,
                    selectedMonth,
                    day,
                  );
                  return (localAttendance[staff.id]?.[dateKey] ??
                    "") as StatusCode;
                });
                for (const s of dayStatuses) {
                  if (s === "P") p++;
                  else if (s === "A") a++;
                  else if (s === "L") l++;
                  else if (s === "H") h++;
                }
                // Absent count = only explicitly marked 'A' days (do not auto-add unmarked days)
                // This ensures the register shows real data, not inferred absences
                return (
                  <tr
                    key={staff.id}
                    className="hover:brightness-95"
                    data-ocid={`staff_attendance_register.row.${idx + 1}`}
                  >
                    <td
                      className="sticky left-0 z-10 border border-border bg-background px-1 py-0.5 text-center text-muted-foreground text-[10px]"
                      style={{ minWidth: 32 }}
                    >
                      {idx + 1}
                    </td>
                    <td
                      className="sticky z-10 border border-border bg-background px-1 py-0.5 font-mono text-muted-foreground text-[10px]"
                      style={{ minWidth: 70, left: 32 }}
                    >
                      {staff.staffCode ?? "—"}
                    </td>
                    <td
                      className="sticky z-10 border border-border bg-background px-2 py-0.5 font-medium whitespace-nowrap text-[10px]"
                      style={{ minWidth: 130, left: 102 }}
                    >
                      {staff.fullName}
                    </td>
                    <td
                      className="sticky z-10 border border-border bg-background px-2 py-0.5 text-muted-foreground whitespace-nowrap text-[10px]"
                      style={{ minWidth: 100, left: 232 }}
                    >
                      {staff.designation ?? "—"}
                    </td>
                    {days.map((day) => {
                      const dateKey = formatDateKey(
                        selectedYear,
                        selectedMonth,
                        day,
                      );
                      const status = (localAttendance[staff.id]?.[dateKey] ??
                        "") as StatusCode;
                      const sun = isSunday(selectedYear, selectedMonth, day);
                      if (holidayDateSet.has(dateKey)) {
                        return (
                          <td
                            key={dateKey}
                            className="border border-border text-center p-0 select-none"
                            style={{
                              minWidth: 26,
                              height: 22,
                              backgroundColor: "#fef3c7",
                              color: "#92400e",
                            }}
                            title="Holiday"
                            data-ocid={`staff_attendance_register.cell.${idx + 1}.${day}`}
                          >
                            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full text-[8px] font-bold bg-amber-100 text-amber-700 border border-amber-300">
                              H
                            </span>
                          </td>
                        );
                      }
                      if (sun) {
                        return (
                          <td
                            key={dateKey}
                            className="border border-border text-center p-0 select-none"
                            style={{
                              minWidth: 26,
                              height: 22,
                              backgroundColor: "#e5e7eb",
                              color: "#9ca3af",
                            }}
                            title="Sunday"
                            data-ocid={`staff_attendance_register.cell.${idx + 1}.${day}`}
                          >
                            <span style={{ fontSize: 8 }}>–</span>
                          </td>
                        );
                      }
                      return (
                        <td
                          key={dateKey}
                          className="border border-border text-center font-bold p-0 cursor-pointer select-none"
                          style={{
                            minWidth: 26,
                            height: 22,
                            backgroundColor: status
                              ? STATUS_CONFIG[status].bg
                              : "#f9fafb",
                            color: status
                              ? STATUS_CONFIG[status].text
                              : "#d1d5db",
                          }}
                          onClick={() => cycleStatus(staff.id, dateKey, status)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              cycleStatus(staff.id, dateKey, status);
                            }
                          }}
                          title={STATUS_CONFIG[status]?.label || ""}
                          data-ocid={`staff_attendance_register.cell.${idx + 1}.${day}`}
                        >
                          <span style={{ fontSize: 9 }}>
                            {status ? STATUS_CONFIG[status].displayLabel : "–"}
                          </span>
                        </td>
                      );
                    })}
                    <td
                      className="border border-border text-center font-bold text-[10px]"
                      style={{ backgroundColor: "#dcfce7", color: "#166534" }}
                    >
                      {p}
                    </td>
                    <td
                      className="border border-border text-center font-bold text-[10px]"
                      style={{ backgroundColor: "#fee2e2", color: "#991b1b" }}
                    >
                      {a}
                    </td>
                    <td
                      className="border border-border text-center font-bold text-[10px]"
                      style={{ backgroundColor: "#dbeafe", color: "#1e40af" }}
                    >
                      {l}
                    </td>
                    <td
                      className="border border-border text-center font-bold text-[10px]"
                      style={{ backgroundColor: "#fef08a", color: "#854d0e" }}
                    >
                      {h}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
