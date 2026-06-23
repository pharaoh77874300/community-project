// Excel-style attendance register component
// Supports two modes:
//   1. Single-month mode (legacy): receives rows + days as props
//   2. Multi-month register mode: renders Apr→Mar columns, open school days only
//      (skip Sundays, skip holidays from backend/localStorage)
//      Uses currentSession from useAppStore (no local session selector).

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useAppStore } from "@/store/useAppStore";
import { FileSpreadsheet, Users } from "lucide-react";
import React from "react";
import { useEffect, useMemo, useState } from "react";

export interface AttendanceCell {
  /** 'P' | 'A' | 'L' | '' */
  status: string;
}

export interface ExcelStudentRow {
  admNo: string;
  studentName: string;
  classLevel: string;
  classLabel: string;
  sectionName: string;
  /** key = 'YYYY-MM-DD', value = 'P'|'A'|'L'|'' */
  attendance: Record<string, string>;
}

export interface DayMeta {
  date: string; // 'YYYY-MM-DD'
  dayNum: number; // 1..31
  isWeekend: boolean;
  isHoliday: boolean;
  holidayName?: string;
}

interface ExcelAttendanceGridProps {
  year: number;
  month: number; // 1-based
  rows: ExcelStudentRow[];
  days: DayMeta[];
  isLoading: boolean;
  onExport: () => void;
  /** Optional label shown in header (e.g. class + section filter summary) */
  filterLabel?: string;
}

// ─── Academic month sequence Apr → Mar ──────────────────────────────────────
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
  { name: "Mar", cal: 3 },
];

const DAY_ABBR = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

export interface MonthColumnGroup {
  monthName: string; // 'Apr'
  calMonth: number; // 1..12
  calYear: number; // calendar year
  openDays: DayMeta[]; // ALL days (including Sunday/holiday, marked via isWeekend/isHoliday)
}

// ─── Build open school days per month for an academic year ──────────────────
export function buildAcademicMonthGroups(
  sessionStartYear: number, // e.g. 2025 for 2025-26
  holidaySet: Set<string>, // Set of 'YYYY-MM-DD'
  holidayNames: Map<string, string>,
  upToDate?: string, // 'YYYY-MM-DD' — cap current month at this date
): MonthColumnGroup[] {
  const groups: MonthColumnGroup[] = [];
  const today = upToDate ?? new Date().toISOString().split("T")[0];

  for (const { name, cal } of ACADEMIC_MONTHS) {
    // Academic year: Apr–Dec belong to startYear, Jan–Mar belong to startYear+1
    const calYear = cal >= 4 ? sessionStartYear : sessionStartYear + 1;
    const daysInMonth = new Date(calYear, cal, 0).getDate();
    const openDays: DayMeta[] = [];

    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${calYear}-${String(cal).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      // Skip future days in the current month
      if (dateStr > today) break;
      const dow = new Date(dateStr).getDay(); // 0=Sun
      const isWeekend = dow === 0;
      const isHoliday = holidaySet.has(dateStr);
      openDays.push({
        date: dateStr,
        dayNum: d,
        isWeekend,
        isHoliday,
        holidayName: holidayNames.get(dateStr),
      });
    }

    // Include months that have at least one day
    if (openDays.length > 0) {
      groups.push({ monthName: name, calMonth: cal, calYear, openDays });
    }
  }
  return groups;
}

// ─── Per-month + overall totals for a student ─────────────────────────────
function calcStudentTotals(
  attendance: Record<string, string>,
  groups: MonthColumnGroup[],
): {
  monthP: number[];
  monthA: number[];
  monthPct: string[];
  overallP: number;
  overallA: number;
  overallOpen: number;
  overallPct: string;
} {
  const monthP: number[] = [];
  const monthA: number[] = [];
  const monthPct: string[] = [];
  let overallP = 0;
  let overallA = 0;
  let overallOpen = 0;

  for (const g of groups) {
    const p = g.openDays.filter((d) => attendance[d.date] === "P").length;
    const a = g.openDays.filter((d) => attendance[d.date] === "A").length;
    const open = g.openDays.length;
    monthP.push(p);
    monthA.push(a);
    monthPct.push(open > 0 ? `${((p / open) * 100).toFixed(1)}%` : "–");
    overallP += p;
    overallA += a;
    overallOpen += open;
  }

  const overallPct =
    overallOpen > 0 ? `${((overallP / overallOpen) * 100).toFixed(1)}%` : "–";
  return {
    monthP,
    monthA,
    monthPct,
    overallP,
    overallA,
    overallOpen,
    overallPct,
  };
}

// ─── STATUS_STYLE kept for CSV builder ─────────────────────────────────────
const STATUS_STYLE: Record<string, string> = {
  P: "background-color:#16a34a;color:#fff;",
  A: "background-color:#dc2626;color:#fff;",
  L: "background-color:#2563eb;color:#fff;",
  H: "background-color:#fef08a;color:#854d0e;",
  "": "background-color:transparent;color:transparent;",
};

// ─── Single-month Excel Grid (legacy — kept for backward compat) ────────────
export function ExcelAttendanceGrid({
  year,
  month,
  rows,
  days,
  isLoading,
  onExport,
  filterLabel,
}: ExcelAttendanceGridProps) {
  const monthName = useMemo(
    () =>
      new Date(year, month - 1, 1).toLocaleString("en-IN", {
        month: "long",
        year: "numeric",
      }),
    [year, month],
  );

  // Include all days — weekends and holidays get special non-clickable cells
  const openDays = useMemo(() => days, [days]);

  return (
    <div className="space-y-3">
      {/* Header row */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <FileSpreadsheet className="size-4 text-primary" />
          <span className="font-semibold text-sm text-foreground">
            Excel Register — {monthName}
          </span>
          {filterLabel && (
            <Badge variant="secondary" className="text-xs">
              {filterLabel}
            </Badge>
          )}
          <Badge variant="outline" className="text-xs">
            {rows.length} student{rows.length !== 1 ? "s" : ""}
          </Badge>
          <Badge variant="outline" className="text-xs">
            {openDays.length} open day{openDays.length !== 1 ? "s" : ""}
          </Badge>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={onExport}
          data-ocid="excel_attendance.export_button"
        >
          <FileSpreadsheet className="size-4 mr-1" />
          Export CSV
        </Button>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-3 flex-wrap text-xs">
        {[
          { label: "P = Present", bg: "#16a34a" },
          { label: "A = Absent", bg: "#dc2626" },
          { label: "L = Leave", bg: "#2563eb" },
          { label: "H* = Half Day", bg: "#fef08a" },
          { label: "Sunday/Holiday skipped", bg: "#9ca3af" },
        ].map(({ label, bg }) => (
          <span key={label} className="flex items-center gap-1">
            <span
              className="inline-block size-3 rounded-sm"
              style={{ backgroundColor: bg }}
            />
            <span className="text-muted-foreground">{label}</span>
          </span>
        ))}
      </div>

      {/* Scrollable table */}
      <div
        className="overflow-auto rounded-md border border-border"
        style={{ maxHeight: "65vh" }}
        data-ocid="excel_attendance.grid"
      >
        <table
          className="text-xs border-collapse"
          style={{ minWidth: "max-content" }}
        >
          <thead>
            <tr className="sticky top-0 z-10">
              <th
                className="sticky left-0 z-20 border border-border bg-muted/80 px-1 py-1 text-center font-semibold text-muted-foreground"
                style={{ minWidth: 32 }}
              >
                Sr.
              </th>
              <th
                className="sticky z-20 border border-border bg-muted/80 px-2 py-1 text-left font-semibold text-muted-foreground whitespace-nowrap"
                style={{ minWidth: 64, left: 32 }}
              >
                Adm No.
              </th>
              <th
                className="sticky z-20 border border-border bg-muted/80 px-2 py-1 text-left font-semibold text-muted-foreground whitespace-nowrap"
                style={{ minWidth: 140, left: 96 }}
              >
                Student Name
              </th>
              {/* Open day columns only */}
              {openDays.map((d) => {
                const dow = new Date(d.date).getDay();
                return (
                  <th
                    key={d.date}
                    className="border border-border text-center font-semibold"
                    style={{ minWidth: 30, padding: "2px 1px" }}
                    title={d.isHoliday ? d.holidayName : undefined}
                  >
                    <span
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        lineHeight: 1.1,
                        padding: "2px 0",
                      }}
                    >
                      <span style={{ fontSize: 10, fontWeight: 700 }}>
                        {String(d.dayNum).padStart(2, "0")}
                      </span>
                      <span
                        style={{
                          fontSize: 8,
                          color: "var(--muted-foreground)",
                          fontWeight: 400,
                        }}
                      >
                        {DAY_ABBR[dow]}
                      </span>
                    </span>
                  </th>
                );
              })}
              <th
                className="border border-border text-center font-semibold whitespace-nowrap"
                style={{
                  minWidth: 40,
                  backgroundColor: "#166534",
                  color: "#fff",
                  padding: "4px 4px",
                  fontSize: 10,
                }}
              >
                Total P
              </th>
              <th
                className="border border-border text-center font-semibold whitespace-nowrap"
                style={{
                  minWidth: 40,
                  backgroundColor: "#991b1b",
                  color: "#fff",
                  padding: "4px 4px",
                  fontSize: 10,
                }}
              >
                Total A
              </th>
              <th
                className="border border-border text-center font-semibold whitespace-nowrap"
                style={{
                  minWidth: 52,
                  backgroundColor: "#1e3a5f",
                  color: "#fff",
                  padding: "4px 4px",
                  fontSize: 10,
                }}
              >
                ATT %
              </th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              Array.from({ length: 8 }).map((_, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: skeleton placeholder rows
                <tr key={`skel-${i}`}>
                  {[0, 1, 2].map((j) => (
                    <td key={j} className="border border-border px-2 py-1">
                      <Skeleton className="h-4 w-full" />
                    </td>
                  ))}
                  {openDays.map((d) => (
                    <td key={d.date} className="border border-border p-0">
                      <Skeleton className="h-5 w-full" />
                    </td>
                  ))}
                  <td className="border border-border p-0">
                    <Skeleton className="h-5 w-full" />
                  </td>
                  <td className="border border-border p-0">
                    <Skeleton className="h-5 w-full" />
                  </td>
                  <td className="border border-border p-0">
                    <Skeleton className="h-5 w-full" />
                  </td>
                </tr>
              ))
            ) : rows.length === 0 ? (
              <tr>
                <td
                  colSpan={3 + openDays.length + 3}
                  className="text-center py-12 text-muted-foreground"
                  data-ocid="excel_attendance.empty_state"
                >
                  <Users className="size-8 mx-auto mb-2 opacity-30" />
                  No attendance records found for this class and month.
                </td>
              </tr>
            ) : (
              rows.map((row, idx) => {
                const totalP = openDays.filter(
                  (d) => row.attendance[d.date] === "P",
                ).length;
                const totalA = openDays.filter(
                  (d) => row.attendance[d.date] === "A",
                ).length;
                const attPct =
                  openDays.length > 0
                    ? `${((totalP / openDays.length) * 100).toFixed(1)}%`
                    : "–";
                return (
                  <tr
                    key={`${row.admNo}-${idx}`}
                    className="hover:brightness-95"
                    data-ocid={`excel_attendance.row.${idx + 1}`}
                  >
                    <td
                      className="sticky left-0 z-10 border border-border bg-background px-1 py-0.5 text-center text-muted-foreground"
                      style={{ minWidth: 32 }}
                    >
                      {idx + 1}
                    </td>
                    <td
                      className="sticky z-10 border border-border bg-background px-2 py-0.5 font-mono text-muted-foreground"
                      style={{ minWidth: 64, left: 32 }}
                    >
                      {row.admNo}
                    </td>
                    <td
                      className="sticky z-10 border border-border bg-background px-2 py-0.5 font-medium whitespace-nowrap overflow-hidden text-ellipsis"
                      style={{ minWidth: 140, maxWidth: 180, left: 96 }}
                      title={row.studentName}
                    >
                      {row.studentName}
                    </td>
                    {openDays.map((d) => {
                      // Non-clickable Sunday cell
                      if (d.isWeekend) {
                        return (
                          <td
                            key={d.date}
                            className="border border-border text-center p-0"
                            style={{
                              minWidth: 30,
                              height: 24,
                              backgroundColor: "#e5e7eb",
                              color: "#9ca3af",
                              cursor: "default",
                            }}
                          >
                            <span style={{ fontSize: 9, fontWeight: 600 }}>
                              —
                            </span>
                          </td>
                        );
                      }
                      // Non-clickable holiday cell
                      if (d.isHoliday) {
                        return (
                          <td
                            key={d.date}
                            className="border border-border text-center p-0"
                            style={{
                              minWidth: 30,
                              height: 24,
                              backgroundColor: "#fef3c7",
                              color: "#92400e",
                              cursor: "default",
                            }}
                            title={d.holidayName ?? "Holiday"}
                          >
                            <span style={{ fontSize: 9, fontWeight: 600 }}>
                              {d.holidayName?.substring(0, 2) ?? "H"}
                            </span>
                          </td>
                        );
                      }
                      const status = row.attendance[d.date] ?? "";
                      return (
                        <td
                          key={d.date}
                          className="border border-border text-center font-bold p-0"
                          style={{
                            minWidth: 30,
                            height: 24,
                            ...(status === "P"
                              ? { backgroundColor: "#16a34a", color: "#ffffff" }
                              : status === "A"
                                ? {
                                    backgroundColor: "#dc2626",
                                    color: "#ffffff",
                                  }
                                : status === "L"
                                  ? {
                                      backgroundColor: "#2563eb",
                                      color: "#ffffff",
                                    }
                                  : status === "H"
                                    ? {
                                        backgroundColor: "#fef08a",
                                        color: "#854d0e",
                                      }
                                    : { backgroundColor: "#f9fafb" }),
                          }}
                        >
                          {status ? (
                            <span style={{ fontSize: 10, fontWeight: 700 }}>
                              {status === "H" ? "H*" : status}
                            </span>
                          ) : (
                            <span style={{ fontSize: 9, color: "#9ca3af" }}>
                              –
                            </span>
                          )}
                        </td>
                      );
                    })}
                    <td
                      className="border border-border text-center font-bold"
                      style={{
                        backgroundColor: "#16a34a",
                        color: "#ffffff",
                        fontSize: 11,
                      }}
                    >
                      {totalP}
                    </td>
                    <td
                      className="border border-border text-center font-bold"
                      style={{
                        backgroundColor: "#dc2626",
                        color: "#ffffff",
                        fontSize: 11,
                      }}
                    >
                      {totalA}
                    </td>
                    <td
                      className="border border-border text-center font-bold"
                      style={{
                        backgroundColor: "#2563eb",
                        color: "#ffffff",
                        fontSize: 11,
                      }}
                    >
                      {attPct}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Multi-Month Attendance Register ────────────────────────────────────────
// Full academic year register: Apr–Mar, only open school days as columns.

interface AttendanceRegisterProps {
  rows: ExcelStudentRow[];
  isLoading: boolean;
  sessionStartYear: number;
  sessionEndDate?: string; // YYYY-MM-DD cap for the register
  holidays?: { date: string; name: string }[];
  monthFilter?: number | null;
  onExport?: () => void;
  filterLabel?: string;
}

export function AttendanceRegister({
  rows,
  isLoading,
  sessionStartYear,
  sessionEndDate,
  holidays = [],
  monthFilter = null,
  onExport,
  filterLabel,
}: AttendanceRegisterProps) {
  const holidaySet = useMemo(
    () => new Set(holidays.map((h) => h.date)),
    [holidays],
  );
  const holidayNames = useMemo(
    () => new Map(holidays.map((h) => [h.date, h.name])),
    [holidays],
  );

  const monthGroups = useMemo(
    () =>
      buildAcademicMonthGroups(
        sessionStartYear,
        holidaySet,
        holidayNames,
        sessionEndDate,
      ),
    [sessionStartYear, holidaySet, holidayNames, sessionEndDate],
  );

  const visibleGroups = useMemo(() => {
    if (monthFilter == null) return monthGroups;
    return monthGroups.filter((g) => g.calMonth === monthFilter);
  }, [monthGroups, monthFilter]);

  const allOpenDays = useMemo(
    () => visibleGroups.flatMap((g) => g.openDays),
    [visibleGroups],
  );

  const openCountPerGroup = useMemo(
    () => visibleGroups.map((g) => g.openDays.length),
    [visibleGroups],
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
        `${g.monthName} %`,
      );
    }
    headerCols.push("Overall P", "Open Days", "Overall %");
    const lines: string[] = [headerCols.map((h) => `"${h}"`).join(",")];
    rows.forEach((row, i) => {
      const { monthP, monthA, monthPct, overallP, overallOpen, overallPct } =
        calcStudentTotals(row.attendance, visibleGroups);
      const cells = [
        String(i + 1),
        `"${row.admNo}"`,
        `"${row.studentName.replace(/"/g, '""')}"`,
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
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `attendance-register-${sessionStartYear}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <FileSpreadsheet className="size-4 text-primary" />
          <span className="font-semibold text-sm text-foreground">
            Attendance Register — {sessionStartYear}-
            {String(sessionStartYear + 1).slice(-2)}
          </span>
          {filterLabel && (
            <Badge variant="secondary" className="text-xs">
              {filterLabel}
            </Badge>
          )}
          <Badge variant="outline" className="text-xs">
            {rows.length} student{rows.length !== 1 ? "s" : ""}
          </Badge>
          <Badge variant="outline" className="text-xs text-muted-foreground">
            {allOpenDays.length} open school day
            {allOpenDays.length !== 1 ? "s" : ""}
          </Badge>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={handleExportCsv}
          data-ocid="attendance_register.export_button"
        >
          <FileSpreadsheet className="size-4 mr-1" />
          Export CSV
        </Button>
      </div>

      <div className="flex items-center gap-3 flex-wrap text-xs">
        {[
          { label: "P = Present", bg: "#16a34a" },
          { label: "A = Absent", bg: "#dc2626" },
          { label: "H* = Half Day", bg: "#fef08a" },
          { label: "L = Leave", bg: "#2563eb" },
        ].map(({ label, bg }) => (
          <span key={label} className="flex items-center gap-1">
            <span
              className="inline-block size-3 rounded-sm"
              style={{ backgroundColor: bg }}
            />
            <span className="text-muted-foreground">{label}</span>
          </span>
        ))}
        <span className="text-muted-foreground text-[10px]">
          Sundays &amp; holidays excluded — only open school days shown
        </span>
      </div>

      <div
        className="overflow-auto rounded-md border border-border"
        style={{ maxHeight: "70vh" }}
        data-ocid="attendance_register.grid"
      >
        <table
          className="text-xs border-collapse"
          style={{ minWidth: "max-content" }}
        >
          <thead>
            {/* Row 1: Month group headers */}
            <tr className="sticky top-0 z-20">
              <th
                className="sticky left-0 z-30 border border-border bg-primary/10 px-1 py-1.5 text-center text-[10px] font-semibold text-foreground"
                style={{ minWidth: 28 }}
                rowSpan={2}
              >
                Sr.
              </th>
              <th
                className="sticky z-30 border border-border bg-primary/10 px-2 py-1.5 text-left text-[10px] font-semibold text-foreground whitespace-nowrap"
                style={{ minWidth: 60, left: 28 }}
                rowSpan={2}
              >
                Adm No
              </th>
              <th
                className="sticky z-30 border border-border bg-primary/10 px-2 py-1.5 text-left text-[10px] font-semibold text-foreground whitespace-nowrap"
                style={{ minWidth: 140, left: 88 }}
                rowSpan={2}
              >
                Student Name
              </th>
              {visibleGroups.map((g) => (
                <th
                  key={`${g.monthName}-${g.calYear}`}
                  colSpan={g.openDays.length + 3}
                  className="border border-border text-center text-[10px] font-bold bg-primary/20 text-primary"
                  style={{ padding: "3px 4px" }}
                >
                  {g.monthName} {g.calYear}
                  <span className="text-[9px] font-normal ml-1 opacity-70">
                    ({g.openDays.length}d)
                  </span>
                </th>
              ))}
              <th
                className="border border-border text-center text-[10px] font-bold whitespace-nowrap"
                style={{
                  backgroundColor: "#166534",
                  color: "#fff",
                  padding: "3px 4px",
                  minWidth: 48,
                }}
                rowSpan={2}
              >
                Overall P
              </th>
              <th
                className="border border-border text-center text-[10px] font-bold whitespace-nowrap"
                style={{
                  backgroundColor: "#991b1b",
                  color: "#fff",
                  padding: "3px 4px",
                  minWidth: 48,
                }}
                rowSpan={2}
              >
                Overall A
              </th>
              <th
                className="border border-border text-center text-[10px] font-bold whitespace-nowrap"
                style={{
                  backgroundColor: "#1e3a5f",
                  color: "#fff",
                  padding: "3px 4px",
                  minWidth: 48,
                }}
                rowSpan={2}
              >
                Overall %
              </th>
            </tr>
            {/* Row 2: Day columns + P/A/% per month */}
            <tr className="sticky z-10" style={{ top: 30 }}>
              {visibleGroups.map((g, gi) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: month groups have stable order
                <React.Fragment key={gi}>
                  {g.openDays.map((d) => {
                    const dow = new Date(d.date).getDay();
                    return (
                      <th
                        key={d.date}
                        className="border border-border text-center bg-muted/60"
                        style={{ minWidth: 26, padding: "1px" }}
                        title={`${d.date} (${DAY_ABBR[dow]})`}
                      >
                        <span
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            lineHeight: 1,
                          }}
                        >
                          <span style={{ fontSize: 9, fontWeight: 700 }}>
                            {String(d.dayNum).padStart(2, "0")}
                          </span>
                          <span
                            style={{
                              fontSize: 7,
                              color: "var(--muted-foreground)",
                            }}
                          >
                            {DAY_ABBR[dow]}
                          </span>
                        </span>
                      </th>
                    );
                  })}
                  <th
                    className="border border-border text-center text-[9px] font-semibold"
                    style={{
                      backgroundColor: "#bbf7d0",
                      color: "#166534",
                      minWidth: 26,
                      padding: "2px",
                    }}
                  >
                    P
                  </th>
                  <th
                    className="border border-border text-center text-[9px] font-semibold"
                    style={{
                      backgroundColor: "#fecaca",
                      color: "#991b1b",
                      minWidth: 26,
                      padding: "2px",
                    }}
                  >
                    A
                  </th>
                  <th
                    className="border border-border text-center text-[9px] font-semibold"
                    style={{
                      backgroundColor: "#bfdbfe",
                      color: "#1e40af",
                      minWidth: 34,
                      padding: "2px",
                    }}
                  >
                    %
                  </th>
                </React.Fragment>
              ))}
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              Array.from({ length: 6 }).map((_, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
                <tr key={`skel-${i}`}>
                  {Array.from({
                    length:
                      3 + allOpenDays.length + visibleGroups.length * 3 + 2,
                  }).map((__, j) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
                    <td key={j} className="border border-border p-1">
                      <Skeleton className="h-4 w-full" />
                    </td>
                  ))}
                </tr>
              ))
            ) : rows.length === 0 ? (
              <tr>
                <td
                  colSpan={
                    3 + allOpenDays.length + visibleGroups.length * 3 + 2
                  }
                  className="text-center py-12 text-muted-foreground"
                  data-ocid="attendance_register.empty_state"
                >
                  <Users className="size-8 mx-auto mb-2 opacity-30" />
                  No attendance records found. Select a class and generate the
                  report.
                </td>
              </tr>
            ) : (
              rows.map((row, idx) => {
                const {
                  monthP,
                  monthA,
                  monthPct,
                  overallP,
                  overallA,
                  overallPct,
                } = calcStudentTotals(row.attendance, visibleGroups);
                return (
                  <tr
                    key={`${row.admNo}-${idx}`}
                    className="hover:brightness-95"
                    data-ocid={`attendance_register.row.${idx + 1}`}
                  >
                    <td
                      className="sticky left-0 z-10 border border-border bg-background px-1 py-0.5 text-center text-muted-foreground text-[10px]"
                      style={{ minWidth: 28 }}
                    >
                      {idx + 1}
                    </td>
                    <td
                      className="sticky z-10 border border-border bg-background px-1 py-0.5 font-mono text-muted-foreground text-[10px]"
                      style={{ minWidth: 60, left: 28 }}
                    >
                      {row.admNo}
                    </td>
                    <td
                      className="sticky z-10 border border-border bg-background px-2 py-0.5 font-medium whitespace-nowrap overflow-hidden text-ellipsis text-[10px]"
                      style={{ minWidth: 140, maxWidth: 180, left: 88 }}
                      title={row.studentName}
                    >
                      {row.studentName}
                    </td>
                    {visibleGroups.map((g, gi) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: month groups have stable order
                      <React.Fragment key={gi}>
                        {g.openDays.map((d) => {
                          if (d.isWeekend) {
                            return (
                              <td
                                key={d.date}
                                className="border border-border text-center p-0"
                                style={{
                                  minWidth: 26,
                                  height: 22,
                                  backgroundColor: "#e5e7eb",
                                  color: "#9ca3af",
                                }}
                              >
                                <span style={{ fontSize: 8 }}>—</span>
                              </td>
                            );
                          }
                          if (d.isHoliday) {
                            return (
                              <td
                                key={d.date}
                                className="border border-border text-center p-0"
                                style={{
                                  minWidth: 26,
                                  height: 22,
                                  backgroundColor: "#fef3c7",
                                  color: "#b45309",
                                }}
                              >
                                <span style={{ fontSize: 8, fontWeight: 700 }}>
                                  {d.holidayName?.substring(0, 2) ?? "H"}
                                </span>
                              </td>
                            );
                          }
                          const today = new Date().toISOString().split("T")[0];
                          const currentStatus = row.attendance[d.date] ?? "";
                          const displayStatus =
                            currentStatus === "" && d.date < today
                              ? "A"
                              : currentStatus;
                          const cellStyle: React.CSSProperties =
                            displayStatus === "P"
                              ? { backgroundColor: "#16a34a", color: "#ffffff" }
                              : displayStatus === "A"
                                ? {
                                    backgroundColor: "#dc2626",
                                    color: "#ffffff",
                                  }
                                : displayStatus === "L"
                                  ? {
                                      backgroundColor: "#2563eb",
                                      color: "#ffffff",
                                    }
                                  : displayStatus === "H"
                                    ? {
                                        backgroundColor: "#fef08a",
                                        color: "#854d0e",
                                      }
                                    : { backgroundColor: "transparent" };
                          return (
                            <td
                              key={d.date}
                              className="border border-border text-center font-bold p-0"
                              style={{
                                minWidth: 26,
                                height: 22,
                                ...cellStyle,
                              }}
                            >
                              {displayStatus ? (
                                <span style={{ fontSize: 9, fontWeight: 700 }}>
                                  {displayStatus === "H" ? "H*" : displayStatus}
                                </span>
                              ) : (
                                <span style={{ fontSize: 8, color: "#d1d5db" }}>
                                  –
                                </span>
                              )}
                            </td>
                          );
                        })}
                        <td
                          className="border border-border text-center font-bold text-[10px]"
                          style={{
                            backgroundColor: "#dcfce7",
                            color: "#166534",
                          }}
                        >
                          {monthP[gi]}
                        </td>
                        <td
                          className="border border-border text-center font-bold text-[10px]"
                          style={{
                            backgroundColor: "#fee2e2",
                            color: "#991b1b",
                          }}
                        >
                          {monthA[gi]}
                        </td>
                        <td
                          className="border border-border text-center font-bold text-[10px]"
                          style={{
                            backgroundColor: "#dbeafe",
                            color: "#1e40af",
                            minWidth: 34,
                          }}
                        >
                          {monthPct[gi]}
                        </td>
                      </React.Fragment>
                    ))}
                    <td
                      className="border border-border text-center font-bold text-[11px]"
                      style={{ backgroundColor: "#dcfce7", color: "#166534" }}
                    >
                      {overallP}
                    </td>
                    <td
                      className="border border-border text-center font-bold text-[11px]"
                      style={{ backgroundColor: "#fee2e2", color: "#991b1b" }}
                    >
                      {overallA}
                    </td>
                    <td
                      className="border border-border text-center font-bold text-[11px]"
                      style={{ backgroundColor: "#dbeafe", color: "#1e3a5f" }}
                    >
                      {overallPct}
                    </td>
                  </tr>
                );
              })
            )}
            {/* Summary totals row */}
            {!isLoading && rows.length > 0 && (
              <tr className="bg-primary/5 font-bold border-t-2 border-primary/20">
                <td
                  className="sticky left-0 z-10 border border-border bg-primary/10 px-1 py-1.5"
                  style={{ minWidth: 28 }}
                />
                <td
                  className="sticky z-10 border border-border bg-primary/10 px-2 py-1.5"
                  style={{ minWidth: 60, left: 28 }}
                />
                <td
                  className="sticky z-10 border border-border bg-primary/10 px-2 py-1.5 font-bold text-[10px] text-foreground"
                  style={{ minWidth: 140, left: 88 }}
                >
                  TOTAL ({rows.length} students)
                </td>
                {visibleGroups.map((g, gi) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: month groups have stable order
                  <React.Fragment key={gi}>
                    {g.openDays.map((d) => {
                      if (d.isWeekend || d.isHoliday) {
                        return (
                          <td
                            key={d.date}
                            className="border border-border text-center text-[9px]"
                            style={{
                              minWidth: 26,
                              backgroundColor: d.isHoliday
                                ? "#fef3c7"
                                : "#f3f4f6",
                              color: "#9ca3af",
                            }}
                          >
                            —
                          </td>
                        );
                      }
                      const presentCount = rows.filter(
                        (r) => r.attendance[d.date] === "P",
                      ).length;
                      return (
                        <td
                          key={d.date}
                          className="border border-border text-center text-[9px] font-semibold"
                          style={{
                            minWidth: 26,
                            backgroundColor:
                              presentCount > 0 ? "#f0fdf4" : "#fafafa",
                            color: presentCount > 0 ? "#166534" : "#9ca3af",
                          }}
                        >
                          {presentCount > 0 ? presentCount : "–"}
                        </td>
                      );
                    })}
                    <td
                      className="border border-border text-center font-bold text-[10px]"
                      style={{ backgroundColor: "#bbf7d0", color: "#166534" }}
                    >
                      {rows.reduce(
                        (s, r) =>
                          s + calcStudentTotals(r.attendance, [g]).monthP[0],
                        0,
                      )}
                    </td>
                    <td
                      className="border border-border text-center font-bold text-[10px]"
                      style={{ backgroundColor: "#fecaca", color: "#991b1b" }}
                    >
                      {rows.reduce(
                        (s, r) =>
                          s + calcStudentTotals(r.attendance, [g]).monthA[0],
                        0,
                      )}
                    </td>
                    <td
                      className="border border-border text-center text-[10px]"
                      style={{
                        backgroundColor: "#bfdbfe",
                        color: "#1e40af",
                        minWidth: 34,
                      }}
                    >
                      {(() => {
                        const totalP = rows.reduce(
                          (s, r) =>
                            s + calcStudentTotals(r.attendance, [g]).monthP[0],
                          0,
                        );
                        const open = openCountPerGroup[gi] * rows.length;
                        return open > 0
                          ? `${((totalP / open) * 100).toFixed(0)}%`
                          : "–";
                      })()}
                    </td>
                  </React.Fragment>
                ))}
                <td
                  className="border border-border text-center font-bold text-[11px]"
                  style={{ backgroundColor: "#bbf7d0", color: "#166534" }}
                >
                  {rows.reduce(
                    (s, r) =>
                      s +
                      calcStudentTotals(r.attendance, visibleGroups).overallP,
                    0,
                  )}
                </td>
                <td
                  className="border border-border text-center font-bold text-[11px]"
                  style={{ backgroundColor: "#fecaca", color: "#991b1b" }}
                >
                  {rows.reduce(
                    (s, r) =>
                      s +
                      calcStudentTotals(r.attendance, visibleGroups).overallA,
                    0,
                  )}
                </td>
                <td
                  className="border border-border text-center text-[11px]"
                  style={{ backgroundColor: "#dbeafe", color: "#1e3a5f" }}
                >
                  {(() => {
                    const totalP = rows.reduce(
                      (s, r) =>
                        s +
                        calcStudentTotals(r.attendance, visibleGroups).overallP,
                      0,
                    );
                    const open = allOpenDays.length * rows.length;
                    return open > 0
                      ? `${((totalP / open) * 100).toFixed(1)}%`
                      : "–";
                  })()}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function AttendanceRegisterTab({
  rows,
  isLoading,
  sessionStartYear: sessionStartYearProp,
  sessionEndDate,
  holidays,
  allRows,
}: {
  rows: ExcelStudentRow[];
  isLoading: boolean;
  /** Derived from currentSession in the store if not provided */
  sessionStartYear?: number;
  /** Cap the register at this date (YYYY-MM-DD). Defaults to today if omitted. */
  sessionEndDate?: string;
  holidays?: { date: string; name: string }[];
  /** All rows across all classes — used when class/section dropdowns are managed internally */
  allRows?: ExcelStudentRow[];
}) {
  // Get global session directly — no dynamic require hack
  const currentSession = useAppStore((s) => s.currentSession);

  // Parse sessionStartYear from either prop or global store
  const sessionStartYear = useMemo(() => {
    if (sessionStartYearProp != null) return sessionStartYearProp;
    // e.g. "2025-26" -> 2025
    const y = Number.parseInt(currentSession.split("-")[0]);
    return Number.isFinite(y) ? y : new Date().getFullYear();
  }, [sessionStartYearProp, currentSession]);

  const [localHolidays, setLocalHolidays] = useState<
    { date: string; name: string }[]
  >([]);
  const [monthFilter, setMonthFilter] = useState<number | null>(null);

  // Class / section filter — only active when allRows is provided by parent
  const [filterClass, setFilterClass] = useState<string>("");
  const [filterSection, setFilterSection] = useState<string>("");
  const [searchQuery, setSearchQuery] = React.useState("");

  // Build class and section lists from allRows
  const classOptions = useMemo(() => {
    if (!allRows) return [];
    const seen = new Set<string>();
    const opts: { value: string; label: string }[] = [];
    for (const r of allRows) {
      if (!seen.has(r.classLabel)) {
        seen.add(r.classLabel);
        opts.push({ value: r.classLevel, label: r.classLabel });
      }
    }
    return opts.sort((a, b) => a.label.localeCompare(b.label));
  }, [allRows]);

  const sectionOptions = useMemo(() => {
    if (!allRows) return [];
    const seen = new Set<string>();
    const opts: string[] = [];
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

  // Apply class/section filters on top of whatever rows parent gives
  const visibleRows = useMemo(() => {
    const base = allRows ?? rows;
    return base.filter((r) => {
      if (filterClass && r.classLevel !== filterClass) return false;
      if (filterSection && r.sectionName !== filterSection) return false;
      return true;
    });
  }, [allRows, rows, filterClass, filterSection]);

  // Filtered rows by search query
  const filteredRows = useMemo(() => {
    if (!searchQuery.trim()) return visibleRows;
    const q = searchQuery.toLowerCase();
    return visibleRows.filter(
      (r) =>
        r.admNo?.toLowerCase().includes(q) ||
        r.studentName?.toLowerCase().includes(q),
    );
  }, [visibleRows, searchQuery]);

  // Filter label for badge
  const filterLabel = useMemo(() => {
    if (!filterClass) return undefined;
    const cls = classOptions.find((c) => c.value === filterClass);
    if (!cls) return undefined;
    return filterSection ? `${cls.label} - ${filterSection}` : cls.label;
  }, [filterClass, filterSection, classOptions]);

  useEffect(() => {
    if (holidays && holidays.length > 0) {
      setLocalHolidays(holidays);
      return;
    }
    try {
      const stored = localStorage.getItem("academicCalendarHolidays");
      if (stored) {
        const parsed = JSON.parse(stored) as string[];
        setLocalHolidays(parsed.map((d) => ({ date: d, name: "Holiday" })));
      }
    } catch {
      /* ignore */
    }
  }, [holidays]);

  return (
    <div className="space-y-3">
      {/* Class / Section dropdowns — only shown when allRows provided */}
      {allRows && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground">
            Class:
          </span>
          <select
            className="border border-input rounded px-2 py-1 text-xs bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
            value={filterClass}
            onChange={(e) => {
              setFilterClass(e.target.value);
              setFilterSection("");
            }}
            data-ocid="attendance_register.class.select"
          >
            <option value="">All Classes</option>
            {classOptions.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>

          {filterClass && sectionOptions.length > 1 && (
            <>
              <span className="text-xs font-medium text-muted-foreground">
                Section:
              </span>
              <select
                className="border border-input rounded px-2 py-1 text-xs bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                value={filterSection}
                onChange={(e) => setFilterSection(e.target.value)}
                data-ocid="attendance_register.section.select"
              >
                <option value="">All Sections</option>
                {sectionOptions.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </>
          )}
        </div>
      )}

      {/* Student search */}
      <div className="mb-3">
        <input
          type="text"
          placeholder="Search by name or Adm No..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="border border-input rounded px-3 py-2 text-sm w-full max-w-xs focus:outline-none focus:ring-2 focus:ring-ring bg-background text-foreground"
          data-ocid="attendance_register.search_input"
        />
      </div>

      {/* Month filter pills */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-muted-foreground">
          Month:
        </span>
        <button
          type="button"
          onClick={() => setMonthFilter(null)}
          className={`px-2.5 py-1 rounded-full text-xs font-medium border transition-colors ${
            monthFilter === null
              ? "bg-primary text-primary-foreground border-primary"
              : "bg-background text-foreground border-border hover:border-primary"
          }`}
          data-ocid="attendance_register.month_filter.all"
        >
          All Months
        </button>
        {ACADEMIC_MONTHS.map(({ name, cal }) => (
          <button
            key={cal}
            type="button"
            onClick={() => setMonthFilter(cal)}
            className={`px-2.5 py-1 rounded-full text-xs border transition-colors ${
              monthFilter === cal
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-background border-border hover:border-primary"
            }`}
            data-ocid={`attendance_register.month_filter.${name.toLowerCase()}`}
          >
            {name}
          </button>
        ))}
      </div>

      <AttendanceRegister
        rows={filteredRows}
        isLoading={isLoading}
        sessionStartYear={sessionStartYear}
        sessionEndDate={sessionEndDate}
        holidays={localHolidays}
        monthFilter={monthFilter}
        filterLabel={filterLabel}
      />
    </div>
  );
}

/** Generates downloadable CSV data from the single-month Excel grid */
export function buildExcelCsvBlob(
  rows: ExcelStudentRow[],
  days: DayMeta[],
  monthName: string,
): Blob {
  const statusStyle = STATUS_STYLE;
  void statusStyle;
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
    "ATT % (of open days)",
  ];

  const dataLines = rows.map((row, idx) => {
    const totalP = openDays.filter(
      (d) => row.attendance[d.date] === "P",
    ).length;
    const totalA = openDays.filter(
      (d) => row.attendance[d.date] === "A",
    ).length;
    const pct =
      openDays.length > 0
        ? ((totalP / openDays.length) * 100).toFixed(1)
        : "0.0";
    const cells = [
      String(idx + 1),
      `"${row.admNo}"`,
      `"${row.studentName.replace(/"/g, '""')}"`,
      `"${row.classLabel}"`,
      `"${row.sectionName}"`,
      ...openDays.map((d) => `"${row.attendance[d.date] ?? ""}"`),
      String(totalP),
      String(totalA),
      `"${pct}%"`,
    ];
    return cells.join(",");
  });

  const csv = [
    `"Attendance Register \u2014 ${monthName} (Open School Days Only)"`,
    headers.map((h) => `"${h}"`).join(","),
    ...dataLines,
  ].join("\n");

  return new Blob([csv], { type: "text/csv;charset=utf-8;" });
}
