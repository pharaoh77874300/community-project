import DayWiseAttendanceGraph from "@/components/DayWiseAttendanceGraph";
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
import {
  useDashboardKPIs,
  useGetAttendanceBreakdown,
  useGetFeeCollectionSummaryToday,
  useGetStaffAttendanceBreakdown,
  useListPromiseDates,
  useNotifications,
  useSections,
  useSetActiveSession,
  useStudentSearch,
  useStudents,
} from "@/hooks/useBackend";
import { CLASS_LABELS } from "@/lib/utils";
import { DEFAULT_WIDGET_ORDER, useAppStore } from "@/store/useAppStore";
import { useNavigate } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import {
  Activity,
  AlertCircle,
  BookOpen,
  Briefcase,
  Cake,
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  ExternalLink,
  GripVertical,
  IndianRupee,
  Layers,
  Phone,
  Plus,
  Search,
  TrendingUp,
  Users,
  X,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import type React from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

// ─── INR formatter (Indian number system: 1,23,456) ──────────────────────────
// Helper type for staff rows that may have a mobile field
interface StaffRowWithMobile {
  mobile?: string;
}
function formatINR(amount: number): string {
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

// ─── Fees Collected Today Modal ──────────────────────────────────────────────
function FeesTodayModal({
  sessionId,
  onClose,
}: {
  sessionId: string;
  onClose: () => void;
}) {
  const { data, isLoading } = useGetFeeCollectionSummaryToday(sessionId);
  const rows = data?.rows ?? [];
  const displayTotal = Number(data?.totalAmount ?? 0n);

  return (
    <div
      className="fixed inset-0 flex items-center justify-center p-4"
      style={{ zIndex: 9999 }}
      data-ocid="fees_today_modal.dialog"
    >
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
        onKeyDown={(e) => e.key === "Escape" && onClose()}
        aria-hidden="true"
        role="presentation"
      />
      <div className="relative bg-card border border-border rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border shrink-0">
          <div>
            <h2 className="text-base font-bold font-display text-foreground">
              Fees Collected Today
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              {Number(data?.studentCount ?? 0n)} students paid today &middot;
              Total:{" "}
              <span className="font-semibold text-emerald-600">
                {formatINR(displayTotal)}
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="size-8 rounded-full hover:bg-muted/60 flex items-center justify-center transition-colors"
            aria-label="Close"
            data-ocid="fees_today_modal.close_button"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-auto flex-1 p-1">
          {isLoading ? (
            <div className="p-8 flex flex-col items-center justify-center gap-3 text-muted-foreground text-sm">
              <div className="size-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
              Loading fee collections…
            </div>
          ) : (
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-muted/80 border-b border-border">
                <tr>
                  <th className="text-left px-3 py-2.5 text-xs font-semibold text-muted-foreground">
                    Receipt No
                  </th>
                  <th className="text-left px-3 py-2.5 text-xs font-semibold text-muted-foreground">
                    Student Name
                  </th>
                  <th className="text-left px-3 py-2.5 text-xs font-semibold text-muted-foreground">
                    Adm No
                  </th>
                  <th className="text-left px-3 py-2.5 text-xs font-semibold text-muted-foreground">
                    Class
                  </th>
                  <th className="text-left px-3 py-2.5 text-xs font-semibold text-muted-foreground">
                    Section
                  </th>
                  <th className="text-left px-3 py-2.5 text-xs font-semibold text-muted-foreground">
                    Fee Heads
                  </th>
                  <th className="text-right px-3 py-2.5 text-xs font-semibold text-muted-foreground">
                    Amount
                  </th>
                  <th className="text-left px-3 py-2.5 text-xs font-semibold text-muted-foreground">
                    Mode
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {rows.length === 0 ? (
                  <tr>
                    <td
                      colSpan={8}
                      className="text-center py-10 text-muted-foreground"
                      data-ocid="fees_today_modal.empty_state"
                    >
                      No fee collections recorded today.
                    </td>
                  </tr>
                ) : (
                  rows.map((row, i) => (
                    <tr
                      key={`${row.receiptNo}-${i}`}
                      className="hover:bg-muted/30 transition-colors"
                      data-ocid={`fees_today_modal.row.${i + 1}`}
                    >
                      <td className="px-3 py-2.5 font-mono text-xs text-muted-foreground">
                        {row.receiptNo || "—"}
                      </td>
                      <td className="px-3 py-2.5 font-medium">
                        {row.studentName || row.studentId}
                      </td>
                      <td className="px-3 py-2.5 text-xs text-muted-foreground tabular-nums">
                        {row.admissionNo || "—"}
                      </td>
                      <td className="px-3 py-2.5 text-muted-foreground">
                        {row.className || "N/A"}
                      </td>
                      <td className="px-3 py-2.5 text-muted-foreground">
                        {row.sectionName || "—"}
                      </td>
                      <td className="px-3 py-2.5 text-xs text-muted-foreground max-w-[140px] truncate">
                        {Array.isArray(row.feeHeads)
                          ? row.feeHeads.join(", ") || "—"
                          : "—"}
                      </td>
                      <td className="px-3 py-2.5 text-right font-semibold text-emerald-600">
                        {formatINR(Number(row.amountPaid ?? 0n))}
                      </td>
                      <td className="px-3 py-2.5">
                        <span className="inline-flex items-center text-xs font-medium px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                          {row.paymentMode}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
              {rows.length > 0 && (
                <tfoot className="border-t-2 border-border bg-muted/50 sticky bottom-0">
                  <tr>
                    <td
                      colSpan={6}
                      className="px-3 py-2.5 font-semibold text-sm"
                    >
                      Total ({rows.length} transaction
                      {rows.length !== 1 ? "s" : ""})
                    </td>
                    <td className="px-3 py-2.5 text-right text-emerald-600 font-bold">
                      {formatINR(Number(data?.totalAmount ?? 0n))}
                    </td>
                    <td />
                  </tr>
                </tfoot>
              )}
            </table>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 p-4 border-t border-border shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium"
            data-ocid="fees_today_modal.close_button"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Attendance Breakdown Modal ───────────────────────────────────────────────
function AttendanceBreakdownModal({
  date,
  session,
  onClose,
  onDetails,
}: {
  date: string;
  session: string;
  onClose: () => void;
  onDetails: () => void;
}) {
  const { data, isLoading } = useGetAttendanceBreakdown(date, session);
  const { data: allStudents = [] } = useStudents();
  const { data: sections = [] } = useSections();
  const [drillRow, setDrillRow] = useState<{
    classLevel: string;
    classLabel: string;
    sectionName: string;
  } | null>(null);

  const dd = date.split("-");
  const displayDate = dd.length === 3 ? `${dd[2]}/${dd[1]}/${dd[0]}` : date;

  // Students for drill-down row
  // Map sectionName ("A", "B") → sectionId for the drillRow's class
  const drillSectionId = drillRow
    ? (sections.find(
        (sec) =>
          sec.classLevel === drillRow.classLevel &&
          sec.name === drillRow.sectionName,
      )?.id ?? null)
    : null;

  const drillStudents = drillRow
    ? allStudents.filter(
        (s) =>
          s.classLevel === drillRow.classLevel &&
          (!drillSectionId || s.sectionId === drillSectionId) &&
          !s.isDiscontinued,
      )
    : [];

  if (drillRow) {
    return (
      <div
        className="fixed inset-0 flex items-center justify-center p-4"
        style={{ zIndex: 9999 }}
        data-ocid="attendance_drill.dialog"
      >
        <div
          className="absolute inset-0 bg-black/50"
          onClick={() => setDrillRow(null)}
          onKeyDown={(e) => e.key === "Escape" && setDrillRow(null)}
          aria-hidden="true"
          role="presentation"
        />
        <div className="relative bg-card border border-border rounded-xl shadow-2xl w-full max-w-xl max-h-[90vh] flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-border shrink-0">
            <div>
              <h2 className="text-base font-bold font-display text-foreground">
                {drillRow.classLabel} — Section {drillRow.sectionName}
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                {displayDate} &middot; Click student to call
              </p>
            </div>
            <button
              type="button"
              onClick={() => setDrillRow(null)}
              className="size-8 rounded-full hover:bg-muted/60 flex items-center justify-center transition-colors"
              aria-label="Back to summary"
              data-ocid="attendance_drill.close_button"
            >
              <X className="size-4" />
            </button>
          </div>
          <div className="overflow-auto flex-1 p-1">
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-muted/80 border-b border-border">
                <tr>
                  <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground">
                    Adm No
                  </th>
                  <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground">
                    Name
                  </th>
                  <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground">
                    Father
                  </th>
                  <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground">
                    Mobile
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {drillStudents.length === 0 ? (
                  <tr>
                    <td
                      colSpan={4}
                      className="text-center py-8 text-muted-foreground text-sm"
                    >
                      No students found.
                    </td>
                  </tr>
                ) : (
                  drillStudents.map((s, i) => (
                    <tr
                      key={s.id}
                      className="hover:bg-muted/30 transition-colors"
                      data-ocid={`attendance_drill.student.${i + 1}`}
                    >
                      <td className="px-4 py-2.5 text-xs text-muted-foreground tabular-nums">
                        {s.admNo}
                      </td>
                      <td className="px-4 py-2.5 font-medium">{s.fullName}</td>
                      <td className="px-4 py-2.5 text-muted-foreground text-sm">
                        {s.fatherName}
                      </td>
                      <td className="px-4 py-2.5">
                        {s.fatherMobile ? (
                          <a
                            href={`tel:${s.fatherMobile}`}
                            className="inline-flex items-center gap-1 text-xs text-primary hover:text-primary/80 font-medium transition-colors"
                            data-ocid={`attendance_drill.call_button.${i + 1}`}
                          >
                            <Phone className="size-3" />
                            {s.fatherMobile}
                          </a>
                        ) : (
                          <span className="text-xs text-muted-foreground">
                            —
                          </span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-end p-4 border-t border-border shrink-0">
            <button
              type="button"
              onClick={() => setDrillRow(null)}
              className="px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium"
              data-ocid="attendance_drill.back_button"
            >
              Back to Summary
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 flex items-center justify-center p-4"
      style={{ zIndex: 9999 }}
      data-ocid="attendance_modal.dialog"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
        onKeyDown={(e) => e.key === "Escape" && onClose()}
        aria-hidden="true"
        role="presentation"
      />
      <div className="relative bg-card border border-border rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border shrink-0">
          <div>
            <h2 className="text-base font-bold font-display text-foreground">
              Today's Attendance
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              {displayDate} &middot; Session {session} &middot; Click a row to
              see students
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="size-8 rounded-full hover:bg-muted/60 flex items-center justify-center transition-colors"
            aria-label="Close"
            data-ocid="attendance_modal.close_button"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-auto flex-1 p-1">
          {isLoading ? (
            <div className="p-8 text-center text-muted-foreground text-sm">
              Loading attendance data…
            </div>
          ) : (
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-muted/80 border-b border-border">
                <tr>
                  <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground">
                    Class
                  </th>
                  <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground">
                    Section
                  </th>
                  <th className="text-right px-4 py-2.5 text-xs font-semibold text-muted-foreground">
                    Present
                  </th>
                  <th className="text-right px-4 py-2.5 text-xs font-semibold text-muted-foreground">
                    Absent
                  </th>
                  <th className="text-right px-4 py-2.5 text-xs font-semibold text-muted-foreground">
                    Total
                  </th>
                  <th className="text-right px-4 py-2.5 text-xs font-semibold text-muted-foreground">
                    %
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {(data?.rows ?? []).length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="text-center py-10 text-muted-foreground"
                      data-ocid="attendance_modal.empty_state"
                    >
                      No attendance data for today.
                    </td>
                  </tr>
                ) : (
                  (data?.rows ?? []).map((row, i) => {
                    const pct = row.percent;
                    const pctColor =
                      pct >= 75
                        ? "text-emerald-600"
                        : pct >= 50
                          ? "text-amber-600"
                          : "text-red-500";
                    return (
                      <tr
                        key={`${row.classLevel}-${row.sectionName}`}
                        className="hover:bg-muted/30 transition-colors cursor-pointer"
                        tabIndex={0}
                        onClick={() =>
                          setDrillRow({
                            classLevel: row.classLevel,
                            classLabel: row.classLabel,
                            sectionName: row.sectionName,
                          })
                        }
                        onKeyDown={(e) =>
                          e.key === "Enter" &&
                          setDrillRow({
                            classLevel: row.classLevel,
                            classLabel: row.classLabel,
                            sectionName: row.sectionName,
                          })
                        }
                        data-ocid={`attendance_modal.row.${i + 1}`}
                      >
                        <td className="px-4 py-2.5 font-medium">
                          {row.classLabel}
                        </td>
                        <td className="px-4 py-2.5 text-muted-foreground">
                          {row.sectionName}
                        </td>
                        <td className="px-4 py-2.5 text-right text-emerald-600 font-medium">
                          {row.present}
                        </td>
                        <td className="px-4 py-2.5 text-right text-red-500 font-medium">
                          {row.absent}
                        </td>
                        <td className="px-4 py-2.5 text-right">{row.total}</td>
                        <td
                          className={`px-4 py-2.5 text-right font-semibold ${pctColor}`}
                        >
                          {pct.toFixed(1)}%
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
              {(data?.rows ?? []).length > 0 && (
                <tfoot className="border-t-2 border-border bg-muted/50 sticky bottom-0">
                  <tr>
                    <td
                      colSpan={2}
                      className="px-4 py-2.5 font-semibold text-sm"
                    >
                      Total
                    </td>
                    <td className="px-4 py-2.5 text-right text-emerald-600 font-bold">
                      {data?.totalPresent}
                    </td>
                    <td className="px-4 py-2.5 text-right text-red-500 font-bold">
                      {data?.totalAbsent}
                    </td>
                    <td className="px-4 py-2.5 text-right font-bold">
                      {data?.totalStudents}
                    </td>
                    <td
                      className={`px-4 py-2.5 text-right font-bold ${
                        (data?.overallPercent ?? 0) >= 75
                          ? "text-emerald-600"
                          : (data?.overallPercent ?? 0) >= 50
                            ? "text-amber-600"
                            : "text-red-500"
                      }`}
                    >
                      {(data?.overallPercent ?? 0).toFixed(1)}%
                    </td>
                  </tr>
                </tfoot>
              )}
            </table>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 p-4 border-t border-border shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm rounded-lg border border-border hover:bg-muted/40 transition-colors"
            data-ocid="attendance_modal.cancel_button"
          >
            Close
          </button>
          <button
            type="button"
            onClick={onDetails}
            className="px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium"
            data-ocid="attendance_modal.details_button"
          >
            Details
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Staff Attendance Breakdown Modal ─────────────────────────────────────────
function StaffAttendanceModal({
  date,
  onClose,
  onDetails,
}: {
  date: string;
  onClose: () => void;
  onDetails: () => void;
}) {
  const { data, isLoading } = useGetStaffAttendanceBreakdown(date);

  const dd = date.split("-");
  const displayDate = dd.length === 3 ? `${dd[2]}/${dd[1]}/${dd[0]}` : date;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center p-4"
      style={{ zIndex: 9999 }}
      data-ocid="staff_modal.dialog"
    >
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
        onKeyDown={(e) => e.key === "Escape" && onClose()}
        aria-hidden="true"
        role="presentation"
      />
      <div className="relative bg-card border border-border rounded-xl shadow-2xl w-full max-w-xl max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-border shrink-0">
          <div>
            <h2 className="text-base font-bold font-display text-foreground">
              Staff Attendance
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              {displayDate} &middot; {data?.presentCount ?? 0}/
              {data?.totalCount ?? 0} Present
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="size-8 rounded-full hover:bg-muted/60 flex items-center justify-center transition-colors"
            aria-label="Close"
            data-ocid="staff_modal.close_button"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="overflow-auto flex-1 p-1">
          {isLoading ? (
            <div className="p-8 text-center text-muted-foreground text-sm">
              Loading…
            </div>
          ) : (
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-muted/80 border-b border-border">
                <tr>
                  <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground">
                    Name
                  </th>
                  <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground">
                    Status
                  </th>
                  <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground">
                    In Time
                  </th>
                  <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground">
                    Out Time
                  </th>
                  <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground">
                    Call
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {(data?.rows ?? []).length === 0 ? (
                  <tr>
                    <td
                      colSpan={4}
                      className="text-center py-10 text-muted-foreground"
                      data-ocid="staff_modal.empty_state"
                    >
                      No staff attendance data for today.
                    </td>
                  </tr>
                ) : (
                  (data?.rows ?? []).map((row, i) => (
                    <tr
                      key={row.staffId}
                      className="hover:bg-muted/30 transition-colors"
                      data-ocid={`staff_modal.row.${i + 1}`}
                    >
                      <td className="px-4 py-2.5 font-medium">
                        {row.staffName}
                      </td>
                      <td className="px-4 py-2.5">
                        <span
                          className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full ${
                            row.status === "Present"
                              ? "bg-emerald-100 text-emerald-700"
                              : row.status === "Late"
                                ? "bg-amber-100 text-amber-700"
                                : "bg-red-100 text-red-700"
                          }`}
                        >
                          {row.status === "Present" ? (
                            <CheckCircle2 className="size-3" />
                          ) : (
                            <XCircle className="size-3" />
                          )}
                          {row.status}
                        </span>
                      </td>
                      <td className="px-4 py-2.5 text-muted-foreground">
                        {row.inTime ?? "—"}
                      </td>
                      <td className="px-4 py-2.5 text-muted-foreground">
                        {row.outTime ?? "—"}
                      </td>
                      <td className="px-4 py-2.5">
                        {(row as StaffRowWithMobile).mobile ? (
                          <a
                            href={`tel:${(row as StaffRowWithMobile).mobile}`}
                            className="inline-flex items-center gap-1 text-xs text-primary hover:text-primary/80 font-medium transition-colors"
                            data-ocid={`staff_modal.call_button.${i + 1}`}
                          >
                            <Phone className="size-3" />
                            {(row as StaffRowWithMobile).mobile}
                          </a>
                        ) : null}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>

        <div className="flex items-center justify-end gap-2 p-4 border-t border-border shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm rounded-lg border border-border hover:bg-muted/40 transition-colors"
            data-ocid="staff_modal.cancel_button"
          >
            Close
          </button>
          <button
            type="button"
            onClick={onDetails}
            className="px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium"
            data-ocid="staff_modal.details_button"
          >
            Details
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Pending Promises Widget ─────────────────────────────────────────────────────────────
function PendingPromisesWidget() {
  const { data: promises = [] } = useListPromiseDates("all");
  const navigate = useNavigate();

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  function parseDate(ddmmyyyy: string): Date | null {
    const parts = ddmmyyyy.split("/");
    if (parts.length !== 3) return null;
    return new Date(`${parts[2]}-${parts[1]}-${parts[0]}`);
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
      (d.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
    );
    return diff > 0 && diff <= 7;
  }).length;

  const total = overdue + dueToday + upcoming;

  if (total === 0) {
    return (
      <p className="text-xs text-muted-foreground">No pending promises.</p>
    );
  }

  return (
    <div className="space-y-2">
      {overdue > 0 && (
        <div className="flex items-center justify-between py-1">
          <span className="text-xs text-red-600 font-medium flex items-center gap-1">
            🔴 Overdue
          </span>
          <span className="text-xs font-bold text-red-700">{overdue}</span>
        </div>
      )}
      {dueToday > 0 && (
        <div className="flex items-center justify-between py-1 border-t border-border">
          <span className="text-xs text-yellow-700 font-medium flex items-center gap-1">
            🟡 Due Today
          </span>
          <span className="text-xs font-bold text-yellow-800">{dueToday}</span>
        </div>
      )}
      {upcoming > 0 && (
        <div className="flex items-center justify-between py-1 border-t border-border">
          <span className="text-xs text-blue-700 font-medium flex items-center gap-1">
            🔵 This Week
          </span>
          <span className="text-xs font-bold text-blue-800">{upcoming}</span>
        </div>
      )}
      <div className="pt-1 border-t border-border">
        <button
          type="button"
          onClick={() => navigate({ to: "/fees" })}
          className="text-xs text-primary underline hover:no-underline"
          data-ocid="dashboard.pending_promises.view_all_link"
        >
          View All → Follow-Up Tab
        </button>
      </div>
    </div>
  );
}

// ─── Student Search Bar ────────────────────────────────────────────────────────
// ─── Student Quick-View Modal ─────────────────────────────────────────────────
function StudentQuickViewModal({
  student,
  onClose,
}: {
  student: {
    id: string;
    admNo: string;
    fullName: string;
    classLevel: string;
    sectionId: string;
    fatherName: string;
    motherName: string;
    fatherMobile: string;
    motherMobile?: string;
    dateOfBirth?: string;
    gender?: string;
    currentAddress?: string;
    category?: string;
    bloodGroup?: string;
    session?: string;
  };
  onClose: () => void;
}) {
  const navigate = useNavigate();

  return (
    <div
      className="fixed inset-0 flex items-center justify-center p-4"
      style={{ zIndex: 10000 }}
      data-ocid="student_quick_view.dialog"
    >
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
        onKeyDown={(e) => e.key === "Escape" && onClose()}
        aria-hidden="true"
        role="presentation"
      />
      <div className="relative bg-card border border-border rounded-xl shadow-2xl w-full max-w-md flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-lg font-bold text-primary shrink-0">
              {student.fullName.charAt(0)}
            </div>
            <div className="min-w-0">
              <h2 className="text-base font-bold text-foreground truncate">
                {student.fullName}
              </h2>
              <p className="text-xs text-muted-foreground">
                #{student.admNo} ·{" "}
                {CLASS_LABELS[student.classLevel] ?? student.classLevel}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="size-8 rounded-full hover:bg-muted/60 flex items-center justify-center transition-colors ml-2"
            aria-label="Close"
            data-ocid="student_quick_view.close_button"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-muted/40 rounded-lg p-3">
              <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wide mb-1">
                Father
              </p>
              <p className="text-sm font-medium text-foreground truncate">
                {student.fatherName || "—"}
              </p>
              {student.fatherMobile && (
                <a
                  href={`tel:${student.fatherMobile}`}
                  className="text-xs text-primary hover:underline flex items-center gap-1 mt-0.5"
                  data-ocid="student_quick_view.father_call"
                >
                  <Phone className="size-3" />
                  {student.fatherMobile}
                </a>
              )}
            </div>
            <div className="bg-muted/40 rounded-lg p-3">
              <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wide mb-1">
                Mother
              </p>
              <p className="text-sm font-medium text-foreground truncate">
                {student.motherName || "—"}
              </p>
              {student.motherMobile && (
                <a
                  href={`tel:${student.motherMobile}`}
                  className="text-xs text-primary hover:underline flex items-center gap-1 mt-0.5"
                  data-ocid="student_quick_view.mother_call"
                >
                  <Phone className="size-3" />
                  {student.motherMobile}
                </a>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {student.gender && (
              <div>
                <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wide">
                  Gender
                </p>
                <p className="text-sm text-foreground mt-0.5">
                  {student.gender}
                </p>
              </div>
            )}
            {student.dateOfBirth && (
              <div>
                <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wide">
                  Date of Birth
                </p>
                <p className="text-sm text-foreground mt-0.5">
                  {student.dateOfBirth}
                </p>
              </div>
            )}
            {student.bloodGroup && (
              <div>
                <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wide">
                  Blood Group
                </p>
                <p className="text-sm text-foreground mt-0.5">
                  {student.bloodGroup}
                </p>
              </div>
            )}
            {student.category && (
              <div>
                <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wide">
                  Category
                </p>
                <p className="text-sm text-foreground mt-0.5">
                  {student.category}
                </p>
              </div>
            )}
          </div>

          {student.currentAddress && (
            <div>
              <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wide">
                Address
              </p>
              <p className="text-sm text-foreground mt-0.5 leading-snug">
                {student.currentAddress}
              </p>
            </div>
          )}

          {student.session && (
            <div>
              <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wide">
                Session
              </p>
              <p className="text-sm text-foreground mt-0.5">
                {student.session}
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 p-4 border-t border-border">
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-2 text-sm rounded-lg border border-border hover:bg-muted/40 transition-colors"
            data-ocid="student_quick_view.cancel_button"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              navigate({ to: "/students" });
            }}
            className="px-3 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium flex items-center gap-1.5"
            data-ocid="student_quick_view.open_profile_button"
          >
            <ExternalLink className="size-3.5" />
            Full Profile
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Student Search Bar ────────────────────────────────────────────────────────
function StudentSearchBar({ compact = false }: { compact?: boolean }) {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<
    ReturnType<typeof useStudentSearch>[number] | null
  >(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const results = useStudentSearch(debouncedQuery);

  // Debounce
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 300);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    setOpen(debouncedQuery.length > 0);
  }, [debouncedQuery]);

  // Close on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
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

  return (
    <>
      <div
        ref={containerRef}
        className="relative w-full"
        data-ocid="dashboard.search_bar"
      >
        <div className="relative flex items-center">
          <Search className="absolute left-3 size-4 text-muted-foreground pointer-events-none" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              compact
                ? "Search students…"
                : "Search students by name, mobile, village, father or mother name…"
            }
            className="pl-9 pr-9 h-9 text-sm bg-card border-border shadow-sm"
            data-ocid="dashboard.student_search.input"
            onFocus={() => debouncedQuery.length > 0 && setOpen(true)}
          />
          {query.length > 0 && (
            <button
              type="button"
              onClick={clearSearch}
              className="absolute right-3 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Clear search"
              data-ocid="dashboard.student_search.clear_button"
            >
              <X className="size-4" />
            </button>
          )}
        </div>

        {open && (
          <div
            className="absolute top-full mt-1.5 w-full z-dropdown bg-card border border-border rounded-xl shadow-lg overflow-hidden"
            data-ocid="dashboard.student_search.popover"
          >
            {results.length === 0 ? (
              <div
                className="px-4 py-6 text-center text-sm text-muted-foreground"
                data-ocid="dashboard.student_search.empty_state"
              >
                No students found for "{debouncedQuery}"
              </div>
            ) : (
              <div className="divide-y divide-border max-h-80 overflow-y-auto">
                {results.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      setSelectedStudent(s);
                    }}
                    data-ocid={`dashboard.student_search.item.${i + 1}`}
                    className="w-full flex items-center justify-between px-4 py-3 hover:bg-muted/40 transition-colors group text-left"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-xs font-bold text-primary">
                        {s.fullName.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                          {s.fullName}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          #{s.admNo} · {CLASS_LABELS[s.classLevel]} · Father:{" "}
                          {s.fatherName}
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="size-4 text-muted-foreground shrink-0 group-hover:text-primary transition-colors" />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {selectedStudent && (
        <StudentQuickViewModal
          student={selectedStudent}
          onClose={() => setSelectedStudent(null)}
        />
      )}
    </>
  );
}

// ─── Session Selector ─────────────────────────────────────────────────────────
function SessionSelector() {
  const { currentSession, sessions } = useAppStore();
  const { mutate: setActiveSession, isPending } = useSetActiveSession();
  const sortedSessions = [...sessions].sort(
    (a, b) => b.startYear - a.startYear,
  );

  const handleChange = (sessionName: string) => {
    const session = sessions.find((s) => s.name === sessionName);
    if (session) {
      // Backend call (actor.setActiveSession) happens inside the mutation.
      // The Zustand store is updated in onSuccess only after the backend confirms.
      setActiveSession(session.id);
    }
  };

  return (
    <div
      className="flex items-center gap-2"
      data-ocid="dashboard.session_selector"
    >
      <span className="text-xs text-muted-foreground hidden sm:block">
        Session:
      </span>
      <Select
        value={currentSession || ""}
        onValueChange={handleChange}
        disabled={isPending}
      >
        <SelectTrigger
          className="h-9 w-[140px] text-sm border-primary/40 bg-primary/5 text-primary font-semibold focus:ring-primary/30"
          data-ocid="dashboard.session_selector.select"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="z-[200]">
          {sortedSessions.map((s) => (
            <SelectItem key={s.id} value={s.name}>
              <div className="flex items-center gap-2">
                {s.name === currentSession ? (
                  <span className="size-2 rounded-full bg-primary shrink-0" />
                ) : s.isActive ? (
                  <span className="size-2 rounded-full bg-emerald-500 shrink-0" />
                ) : (
                  <span className="size-2 rounded-full bg-muted-foreground/30 shrink-0" />
                )}
                <span
                  className={
                    s.name === currentSession
                      ? "font-semibold text-primary"
                      : ""
                  }
                >
                  {s.name}
                </span>
                {s.isArchived && (
                  <span className="text-[10px] text-muted-foreground">
                    (Archived)
                  </span>
                )}
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
export default function DashboardPage() {
  const {
    currentSession,
    currentUser,
    dashboardWidgetOrder,
    setDashboardWidgetOrder,
  } = useAppStore();
  const effectiveSession = currentSession;
  const isSessionReady = Boolean(
    effectiveSession &&
      effectiveSession.trim().length > 0 &&
      effectiveSession !== "No Active Session",
  );

  // Loading guard: don't render dashboard until session is known.
  // We show a spinner for up to 8 seconds.  Only after that do we
  // show the "No active session" message — this gives the slower
  // update-call backend enough time to respond.
  const [sessionTimedOut, setSessionTimedOut] = useState(false);
  const sessions = useAppStore((s) => s.sessions);
  useEffect(() => {
    if (isSessionReady) {
      setSessionTimedOut(false);
      return;
    }
    const t = setTimeout(() => {
      setSessionTimedOut(true);
    }, 8000);
    return () => clearTimeout(t);
  }, [isSessionReady]);

  // Pass effectiveSession so KPIs filter by the selected academic year.
  // The queryKey inside useDashboardKPIs includes sessionId, so data
  // refreshes automatically whenever the session selector changes.
  const { data: kpis, isLoading } = useDashboardKPIs(effectiveSession);
  const hasSession =
    typeof currentSession === "string" && currentSession.length > 0;
  const feeSessionId = currentSession || "";
  const { data: feeSummaryToday, isLoading: isFeesTodayLoading } =
    useGetFeeCollectionSummaryToday(feeSessionId);
  const { data: notifications } = useNotifications();
  const navigate = useNavigate();

  // setSession is used for manual overrides (e.g. session selector), already synced via useInitActiveSession

  const [showAttModal, setShowAttModal] = useState(false);
  const [showStaffModal, setShowStaffModal] = useState(false);
  const [showFeesTodayModal, setShowFeesTodayModal] = useState(false);

  // ─── Role-based dashboard views ───────────────────────────────────────────
  const userRole = currentUser?.role ?? "";

  // Drag-and-drop state (admin only)
  const isAdmin = userRole === "Admin" || userRole === "";
  const widgetOrder =
    dashboardWidgetOrder?.length === DEFAULT_WIDGET_ORDER.length
      ? dashboardWidgetOrder
      : DEFAULT_WIDGET_ORDER;
  const [dragOverId, setDragOverId] = useState<string | null>(null);
  const dragSourceId = useRef<string | null>(null);

  // Widget resize (per-widget height, persisted in localStorage)
  const [widgetHeights, setWidgetHeights] = useState<Record<string, number>>(
    () => {
      try {
        const saved = localStorage.getItem("dashboard-widget-heights");
        return saved ? (JSON.parse(saved) as Record<string, number>) : {};
      } catch {
        return {};
      }
    },
  );

  const handleResizeStart = useCallback(
    (e: React.MouseEvent, widgetId: string) => {
      e.preventDefault();
      e.stopPropagation();
      const startY = e.clientY;
      const startH = widgetHeights[widgetId] ?? 128;

      function onMove(me: MouseEvent) {
        const delta = me.clientY - startY;
        const newH = Math.max(80, Math.min(320, startH + delta));
        setWidgetHeights((prev) => {
          const next = { ...prev, [widgetId]: newH };
          try {
            localStorage.setItem(
              "dashboard-widget-heights",
              JSON.stringify(next),
            );
          } catch {}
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
    [widgetHeights],
  );

  const todayISO = new Date().toISOString().split("T")[0];

  const v2 = kpis?.v2 ?? null;
  // All v2/kpis accesses below use optional chaining to prevent crashes

  // Loading guard: don't render dashboard until session is known
  if (!isSessionReady) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          {sessionTimedOut ? (
            <>
              <AlertCircle className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
              <p className="text-foreground text-sm font-medium mb-1">
                {sessions.length === 0
                  ? "No sessions found"
                  : "No active session"}
              </p>
              <p className="text-muted-foreground text-xs">
                Please go to{" "}
                <Link to="/settings" className="underline text-primary">
                  Settings → Sessions
                </Link>{" "}
                to {sessions.length === 0 ? "create" : "activate"} one.
              </p>
            </>
          ) : (
            <>
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-3" />
              <p className="text-muted-foreground text-sm">Loading session…</p>
            </>
          )}
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="p-6 space-y-6" data-ocid="dashboard.loading_state">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <Skeleton key={i} className="h-32 rounded-lg" />
          ))}
        </div>
        <Skeleton className="h-72 rounded-lg" />
        <Skeleton className="h-48 rounded-lg" />
      </div>
    );
  }

  if (userRole === "Student") {
    return (
      <div
        className="min-h-screen bg-background flex items-center justify-center p-6"
        data-ocid="dashboard.student_view"
      >
        <div className="max-w-md w-full space-y-6">
          <Card className="bg-card border-border shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-xl font-bold text-foreground flex items-center gap-2">
                <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
                  <BookOpen size={18} className="text-primary" />
                </div>
                Welcome, {currentUser?.fullName ?? "Student"}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground text-sm leading-relaxed">
                Your attendance records and fee details are available in the My
                Fees section.
              </p>
              <div className="grid grid-cols-1 gap-3">
                <Link to="/my-fees">
                  <Button
                    className="w-full"
                    data-ocid="dashboard.student_fees_button"
                  >
                    <IndianRupee size={16} className="mr-2" />
                    View My Fees
                  </Button>
                </Link>
                <Link to="/attendance">
                  <Button
                    variant="outline"
                    className="w-full"
                    data-ocid="dashboard.student_attendance_button"
                  >
                    <ClipboardCheck size={16} className="mr-2" />
                    View Attendance
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (userRole === "Parent") {
    return (
      <div
        className="min-h-screen bg-background flex items-center justify-center p-6"
        data-ocid="dashboard.parent_view"
      >
        <div className="max-w-md w-full space-y-6">
          <Card className="bg-card border-border shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-xl font-bold text-foreground flex items-center gap-2">
                <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
                  <Users size={18} className="text-primary" />
                </div>
                Welcome, {currentUser?.fullName ?? "Parent"}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground text-sm leading-relaxed">
                View your children's attendance records, fee status, and school
                updates.
              </p>
              <div className="grid grid-cols-1 gap-3">
                <Link to="/my-fees">
                  <Button
                    className="w-full"
                    data-ocid="dashboard.parent_fees_button"
                  >
                    <IndianRupee size={16} className="mr-2" />
                    Children's Fees
                  </Button>
                </Link>
                <Link to="/attendance">
                  <Button
                    variant="outline"
                    className="w-full"
                    data-ocid="dashboard.parent_attendance_button"
                  >
                    <ClipboardCheck size={16} className="mr-2" />
                    Children's Attendance
                  </Button>
                </Link>
                <Link to="/parent-portal">
                  <Button
                    variant="secondary"
                    className="w-full"
                    data-ocid="dashboard.parent_portal_button"
                  >
                    <ExternalLink size={16} className="mr-2" />
                    View Parent Portal
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (userRole === "Accountant") {
    return (
      <div
        className="p-4 sm:p-6 space-y-6 animate-fade-in"
        data-ocid="dashboard.accountant_view"
      >
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold text-foreground">
            Finance Dashboard
          </h1>
          <p className="text-muted-foreground text-sm">
            Fee collections and financial overview
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Fees Collected Today */}
          <Card
            className="bg-card border-border shadow-sm"
            data-ocid="dashboard.accountant_fees_today_kpi"
          >
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <IndianRupee size={15} className="text-primary" />
                Fees Collected Today
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">
                {isFeesTodayLoading
                  ? "…"
                  : formatINR(Number(feeSummaryToday?.totalAmount ?? 0n))}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {Number(feeSummaryToday?.studentCount ?? 0n)} students paid
                today
              </p>
            </CardContent>
          </Card>
          {/* Fees This Year */}
          <Card
            className="bg-card border-border shadow-sm"
            data-ocid="dashboard.accountant_fees_year_kpi"
          >
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <TrendingUp size={15} className="text-primary" />
                Fees This Year
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">
                {formatINR(v2?.feesCollectedThisYear ?? 0)}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Session {currentSession}
              </p>
            </CardContent>
          </Card>
          {/* Pending Fees */}
          <Card
            className="bg-card border-border shadow-sm"
            data-ocid="dashboard.accountant_pending_kpi"
          >
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <AlertCircle
                  size={15}
                  className={
                    (v2?.pendingFeesTotal ?? 0) > 0
                      ? "text-destructive"
                      : "text-primary"
                  }
                />
                Pending Fees
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div
                className={`text-2xl font-bold ${(v2?.pendingFeesTotal ?? 0) > 0 ? "text-destructive" : "text-foreground"}`}
              >
                {formatINR(v2?.pendingFeesTotal ?? 0)}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {(v2?.pendingFeesTotal ?? 0) > 0
                  ? "Outstanding dues"
                  : "No pending dues"}
              </p>
            </CardContent>
          </Card>
        </div>
        {/* Quick links */}
        <Card className="bg-card border-border shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold text-foreground">
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            <Link to="/fees">
              <Button
                variant="outline"
                size="sm"
                data-ocid="dashboard.accountant_fees_link"
              >
                <IndianRupee size={14} className="mr-1" /> Fee Collection
              </Button>
            </Link>
            <Link to="/reports">
              <Button
                variant="outline"
                size="sm"
                data-ocid="dashboard.accountant_reports_link"
              >
                <TrendingUp size={14} className="mr-1" /> Reports
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  // 15th-of-month rule: if today <= 15th, exclude current month from pending
  // The backend already applies this; we surface its value directly.
  const todayDay = new Date().getDate();
  const rawPending = v2?.pendingFeesTotal ?? kpis?.pendingFees ?? 0;
  // If backend returned 0 but we suspect it hasn't applied the rule,
  // we trust the backend value (it owns the computation).
  const pendingAmt = rawPending;
  void todayDay; // rule is backend-side
  const attendancePct =
    v2?.attendanceTodayPercent ?? kpis?.attendancePercent ?? null;

  // X/Y format for attendance cards
  const attPresent = v2?.attendanceTodayPresent ?? null;
  const attTotal = v2?.attendanceTodayTotal ?? null;
  const attDisplayValue =
    attPresent != null && attTotal != null && attTotal > 0
      ? `${attPresent} / ${attTotal}`
      : attendancePct != null
        ? `${attendancePct.toFixed(1)}%`
        : "—";

  const staffPresent = v2?.staffAttendanceTodayPresent ?? null;
  const staffTotal = v2?.staffAttendanceTodayTotal ?? null;
  const staffTotalCount = v2?.totalStaff ?? kpis?.totalStaff ?? 0;
  const staffDisplayValue =
    staffPresent != null && staffTotal != null && staffTotal > 0
      ? `${staffPresent} / ${staffTotal}`
      : staffTotalCount.toLocaleString("en-IN");

  const kpiCards: Array<{
    id: string;
    title: string;
    value: string;
    sub?: string;
    icon: React.ElementType;
    ocid: string;
    highlight: boolean;
    clickable?: string;
    disabled?: boolean;
  }> = [
    {
      id: "total_students",
      title: "Total Students",
      value: (v2?.totalStudents ?? kpis?.totalStudents ?? 0).toLocaleString(
        "en-IN",
      ),
      sub: v2
        ? `${v2.totalClasses ?? 0} classes · ${v2.totalSections ?? 0} sections`
        : undefined,
      icon: Users,
      ocid: "dashboard.students_kpi",
      highlight: false,
      clickable: "students",
    },
    {
      id: "total_staff",
      title: "Staff Attendance",
      value: staffDisplayValue,
      sub:
        staffPresent != null
          ? "Present / Total · Click for details"
          : "Click to see attendance",
      icon: Briefcase,
      ocid: "dashboard.staff_kpi",
      highlight: false,
      clickable: "staff",
    },
    {
      id: "fees_today",
      title: "Fees Collected Today",
      value: !hasSession
        ? "—"
        : isFeesTodayLoading
          ? "…"
          : formatINR(Number(feeSummaryToday?.totalAmount ?? 0n)),
      sub: !hasSession
        ? "Select a session"
        : isFeesTodayLoading
          ? "Loading…"
          : `${Number(feeSummaryToday?.studentCount ?? 0n)} students paid today`,
      disabled: !hasSession,
      icon: IndianRupee,
      ocid: "dashboard.fees_today_kpi",
      highlight: false,
      clickable: "feesToday",
    },
    {
      id: "fees_year",
      title: "Fees This Year",
      value: formatINR(v2?.feesCollectedThisYear ?? 0),
      sub: `Session ${currentSession}`,
      icon: TrendingUp,
      ocid: "dashboard.fees_year_kpi",
      highlight: false,
    },
    {
      id: "pending_fees",
      title: "Pending Fees",
      value: formatINR(pendingAmt),
      sub: pendingAmt > 0 ? "Outstanding dues" : "No pending dues",
      icon: AlertCircle,
      ocid: "dashboard.pending_fees_kpi",
      highlight: pendingAmt > 0,
    },
    {
      id: "attendance_today",
      title: "Today's Attendance",
      value: attDisplayValue,
      sub:
        attPresent != null
          ? "Present / Total · Click for breakdown"
          : attendancePct != null
            ? "Click to see breakdown"
            : "No data yet today",
      icon: ClipboardCheck,
      ocid: "dashboard.attendance_kpi",
      highlight: false,
      clickable: "attendance",
    },
    {
      id: "classes",
      title: "Classes",
      value: (v2?.totalClasses ?? 0).toLocaleString("en-IN"),
      sub: `${v2?.totalSections ?? 0} sections total`,
      icon: BookOpen,
      ocid: "dashboard.classes_kpi",
      highlight: false,
    },
    {
      id: "sessions",
      title: "Sessions",
      value: currentSession,
      sub: "Active academic session",
      icon: Layers,
      ocid: "dashboard.session_kpi",
      highlight: false,
    },
  ];

  // Recent activity from v2 (last 10)
  const recentActivity = (v2?.recentActivity ?? []).slice(0, 10);

  function formatActivityTime(ts: bigint): string {
    const ms = Number(ts) / 1_000_000;
    const d = new Date(ms);
    const dd = String(d.getDate()).padStart(2, "0");
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const yyyy = d.getFullYear();
    const HH = String(d.getHours()).padStart(2, "0");
    const MM = String(d.getMinutes()).padStart(2, "0");
    return `${dd}/${mm}/${yyyy} ${HH}:${MM}`;
  }

  const activityBadgeColor: Record<string, string> = {
    Payment: "border-green-500 text-green-600 bg-green-50",
    Student: "border-blue-500 text-blue-600 bg-blue-50",
    Attendance: "border-yellow-500 text-yellow-700 bg-yellow-50",
    Staff: "border-purple-500 text-purple-600 bg-purple-50",
    Fee: "border-orange-500 text-orange-600 bg-orange-50",
    Exam: "border-pink-500 text-pink-600 bg-pink-50",
    Transport: "border-cyan-500 text-cyan-600 bg-cyan-50",
  };

  function getBadgeColor(actionType: string): string {
    for (const [key, cls] of Object.entries(activityBadgeColor)) {
      if (actionType.toLowerCase().includes(key.toLowerCase())) return cls;
    }
    return "border-border text-muted-foreground bg-muted/40";
  }

  return (
    <div
      className="p-4 sm:p-6 space-y-6 animate-fade-in"
      data-ocid="dashboard.page"
    >
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="shrink-0">
          <h1 className="text-2xl font-bold font-display text-foreground">
            Dashboard
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Session:{" "}
            <span className="font-semibold text-foreground">
              {currentSession}
            </span>
          </p>
        </div>
        <div className="flex items-center gap-2 flex-1 sm:justify-end flex-wrap">
          <div
            className="flex-1 sm:flex-none sm:w-64 md:w-72"
            data-ocid="dashboard.search_section"
          >
            <StudentSearchBar compact />
          </div>
          <SessionSelector />
          <Link to="/students">
            <Button size="sm" data-ocid="dashboard.add_student_button">
              <Plus className="size-4" />
              Add Student
            </Button>
          </Link>
        </div>
      </div>

      {/* KPI Cards — draggable for admin */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        data-ocid="dashboard.widgets_grid"
      >
        {widgetOrder
          .map((wid) => kpiCards.find((c) => c.id === wid))
          .filter(Boolean)
          .map((card, i) => {
            if (!card) return null;
            const Icon = card.icon;
            const isDragOver = dragOverId === card.id;
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                draggable={isAdmin}
                onDragStart={() => {
                  dragSourceId.current = card.id;
                }}
                onDragEnd={() => {
                  dragSourceId.current = null;
                  setDragOverId(null);
                }}
                onDragOver={(e) => {
                  if (isAdmin) {
                    e.preventDefault();
                    setDragOverId(card.id);
                  }
                }}
                onDragLeave={() => setDragOverId(null)}
                onDrop={(e) => {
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
                        JSON.stringify(newOrder),
                      );
                    } catch {}
                  }
                  setDragOverId(null);
                }}
                className={`transition-transform ${
                  isDragOver ? "scale-[1.03] opacity-80" : ""
                }`}
                style={{ cursor: isAdmin ? "grab" : "default" }}
              >
                <Card
                  className={`card-metric relative overflow-hidden ${
                    card.highlight
                      ? "border-orange-400 bg-orange-50/60 dark:bg-orange-950/20"
                      : ""
                  } ${
                    card.clickable
                      ? "cursor-pointer hover:shadow-md hover:border-primary/40 transition-all"
                      : ""
                  } ${
                    isDragOver ? "ring-2 ring-primary/40 border-primary/40" : ""
                  }`}
                  style={{
                    minHeight: widgetHeights[card.id]
                      ? `${widgetHeights[card.id]}px`
                      : undefined,
                  }}
                  data-ocid={card.ocid}
                  onClick={
                    card.clickable === "attendance"
                      ? () => setShowAttModal(true)
                      : card.clickable === "staff"
                        ? () => setShowStaffModal(true)
                        : card.clickable === "feesToday"
                          ? () => setShowFeesTodayModal(true)
                          : card.clickable === "students"
                            ? () => navigate({ to: "/students" })
                            : undefined
                  }
                >
                  {isAdmin && (
                    <div
                      className="absolute top-2 right-2 text-muted-foreground/40 hover:text-muted-foreground transition-colors"
                      aria-label="Drag to reorder"
                      data-ocid={`dashboard.widget_handle.${card.id}`}
                    >
                      <GripVertical className="size-3.5" />
                    </div>
                  )}
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between">
                      <div className="min-w-0">
                        <p className="text-xs text-muted-foreground font-medium">
                          {card.title}
                        </p>
                        <p
                          className={`text-xl font-bold font-display mt-1 truncate ${
                            card.highlight
                              ? "text-orange-600"
                              : "text-foreground"
                          }`}
                        >
                          {card.value}
                        </p>
                        {card.sub && (
                          <p className="text-[11px] text-muted-foreground mt-0.5 truncate">
                            {card.sub}
                          </p>
                        )}
                      </div>
                      <div
                        className={`size-9 rounded-lg flex items-center justify-center shrink-0 ${
                          card.highlight
                            ? "bg-orange-100 dark:bg-orange-900/40"
                            : "bg-primary/10"
                        }`}
                      >
                        <Icon
                          className={`size-4 ${
                            card.highlight ? "text-orange-500" : "text-primary"
                          }`}
                        />
                      </div>
                    </div>
                  </CardContent>
                  {isAdmin && (
                    <div
                      className="absolute bottom-0 left-0 right-0 h-2 cursor-s-resize flex items-center justify-center group"
                      onMouseDown={(e) => handleResizeStart(e, card.id)}
                      data-ocid={`dashboard.widget_resize.${card.id}`}
                      title="Drag to resize"
                    >
                      <div className="w-8 h-0.5 rounded-full bg-muted-foreground/20 group-hover:bg-primary/40 transition-colors" />
                    </div>
                  )}
                </Card>
              </motion.div>
            );
          })}
      </div>

      {/* Day-wise Attendance Graph */}
      {isAdmin && (
        <Card
          className="border border-border"
          data-ocid="dashboard.daywise_attendance_card"
        >
          <CardContent className="pt-5 pb-4">
            <DayWiseAttendanceGraph />
          </CardContent>
        </Card>
      )}

      {/* Charts + Widgets Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Fee Bar Chart */}
        <Card
          className="lg:col-span-2 border border-border"
          data-ocid="dashboard.fee_chart"
        >
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-display flex items-center gap-2">
              <IndianRupee className="size-4 text-accent" />
              Fee Collection — Monthly
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart
                data={kpis?.v2?.monthlyFeeData ?? kpis?.monthlyFeeChart ?? []}
                margin={{ top: 4, right: 4, bottom: 0, left: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="oklch(var(--border))"
                />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  tick={{ fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v: number) => `₹${(v / 1000).toFixed(0)}K`}
                />
                <Tooltip
                  formatter={(value: number) => [formatINR(value), "Fees"]}
                  contentStyle={{
                    backgroundColor: "oklch(var(--card))",
                    border: "1px solid oklch(var(--border))",
                    borderRadius: "8px",
                    fontSize: 12,
                  }}
                />
                <Bar
                  dataKey="amount"
                  fill="oklch(var(--accent))"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Sidebar widgets */}
        <div className="space-y-4">
          {/* Pending Promises Widget */}
          <Card
            className="border border-border"
            data-ocid="dashboard.pending_promises_card"
          >
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-display flex items-center gap-2">
                <CalendarClock className="size-4 text-yellow-600" />
                Pending Promises
              </CardTitle>
            </CardHeader>
            <CardContent>
              <PendingPromisesWidget />
            </CardContent>
          </Card>

          {/* Today's Birthdays */}
          <Card
            className="border border-border"
            data-ocid="dashboard.birthdays_card"
          >
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-display flex items-center gap-2">
                <Cake className="size-4 text-accent" />
                Today's Birthdays
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {(kpis?.todayBirthdays ?? []).length === 0 ? (
                <p className="text-xs text-muted-foreground">
                  No birthdays today.
                </p>
              ) : (
                (kpis?.todayBirthdays ?? []).map((b, i) => (
                  <div
                    key={b.admNo}
                    className="flex items-center gap-3 py-1.5 border-b border-border last:border-0"
                    data-ocid={`dashboard.birthday.item.${i + 1}`}
                  >
                    <div className="size-8 rounded-full bg-accent/20 flex items-center justify-center text-sm font-bold text-accent">
                      🎂
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">
                        {b.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {b.classLabel} · #{b.admNo}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          {/* Notifications */}
          <Card
            className="border border-border"
            data-ocid="dashboard.notifications_card"
          >
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-display flex items-center gap-2">
                <AlertCircle className="size-4 text-primary" />
                Recent Alerts
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {(notifications ?? []).length === 0 ? (
                <p
                  className="text-xs text-muted-foreground"
                  data-ocid="dashboard.notifications.empty_state"
                >
                  No announcements yet.
                </p>
              ) : (
                (notifications ?? []).slice(0, 3).map((n, i) => (
                  <div
                    key={n.id}
                    className="flex items-start gap-2 py-1.5 border-b border-border last:border-0"
                    data-ocid={`dashboard.notification.item.${i + 1}`}
                  >
                    <Badge
                      variant="outline"
                      className={`text-[10px] shrink-0 mt-0.5 ${!n.isRead ? "border-accent text-accent" : ""}`}
                    >
                      {n.type}
                    </Badge>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-foreground">
                        {n.title}
                      </p>
                      <p className="text-[10px] text-muted-foreground leading-tight mt-0.5 line-clamp-2">
                        {n.message}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Quick Actions */}
      <div
        className="grid grid-cols-2 sm:grid-cols-4 gap-3"
        data-ocid="dashboard.quick_actions"
      >
        {[
          { label: "Collect Fee", href: "/fees", icon: IndianRupee },
          {
            label: "Mark Attendance",
            href: "/attendance",
            icon: ClipboardCheck,
          },
          { label: "Add Student", href: "/students", icon: Users },
          { label: "View Reports", href: "/reports", icon: TrendingUp },
        ].map((action, i) => {
          const Icon = action.icon;
          return (
            <Link key={action.label} to={action.href}>
              <Button
                variant="outline"
                className="w-full h-auto py-4 flex flex-col gap-2 font-medium"
                data-ocid={`dashboard.quick_action.${i + 1}`}
              >
                <Icon className="size-5 text-primary" />
                <span className="text-xs">{action.label}</span>
              </Button>
            </Link>
          );
        })}
      </div>

      {/* Fees Today Modal */}
      {showFeesTodayModal && (
        <FeesTodayModal
          sessionId={feeSessionId}
          onClose={() => setShowFeesTodayModal(false)}
        />
      )}

      {/* Attendance Breakdown Modals */}
      {showAttModal && (
        <AttendanceBreakdownModal
          date={todayISO}
          session={currentSession}
          onClose={() => setShowAttModal(false)}
          onDetails={() => {
            setShowAttModal(false);
            navigate({ to: "/attendance-report" });
          }}
        />
      )}
      {showStaffModal && (
        <StaffAttendanceModal
          date={todayISO}
          onClose={() => setShowStaffModal(false)}
          onDetails={() => {
            setShowStaffModal(false);
            navigate({ to: "/staff-attendance-report" });
          }}
        />
      )}

      {/* Recent Activity Feed */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card
          className="border border-border"
          data-ocid="dashboard.recent_activity"
        >
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-display flex items-center gap-2">
              <Activity className="size-4 text-primary" />
              Recent Activity
              <Badge
                variant="secondary"
                className="ml-auto text-xs font-normal"
              >
                Last 10 actions
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {recentActivity.length === 0 ? (
              <div
                className="flex flex-col items-center justify-center py-8 text-center"
                data-ocid="dashboard.recent_activity.empty_state"
              >
                <Activity className="size-8 text-muted-foreground/40 mb-2" />
                <p className="text-sm text-muted-foreground">
                  No recent activity
                </p>
                <p className="text-xs text-muted-foreground/60 mt-1">
                  Actions like fee payments, student additions, and attendance
                  marks will appear here.
                </p>
              </div>
            ) : (
              <div className="relative">
                {/* Timeline line */}
                <div
                  className="absolute left-[11px] top-2 bottom-2 w-px bg-border"
                  aria-hidden
                />
                <div
                  className="space-y-4"
                  data-ocid="dashboard.recent_activity.list"
                >
                  {recentActivity.map((entry, i) => (
                    <div
                      key={`${Number(entry.timestamp)}-${i}`}
                      className="relative flex items-start gap-4 pl-8"
                      data-ocid={`dashboard.recent_activity.item.${i + 1}`}
                    >
                      {/* Dot */}
                      <span className="absolute left-0 top-1.5 size-[10px] rounded-full bg-primary/60 border-2 border-background ring-1 ring-primary/30" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <Badge
                            variant="outline"
                            className={`text-[10px] px-1.5 py-0 shrink-0 ${getBadgeColor(entry.actionType)}`}
                          >
                            {entry.actionType}
                          </Badge>
                          <span className="text-[11px] text-muted-foreground">
                            {formatActivityTime(entry.timestamp)}
                          </span>
                          {entry.userName && (
                            <span className="text-[11px] text-muted-foreground">
                              · {entry.userName}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-foreground mt-0.5 leading-snug">
                          {entry.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
