import {
  useAllFeePaymentsBySession,
  useAllStudentOldBalancesBySession,
  useFeeHeadings,
  useFeePlans,
  useSections,
  useSessions,
  useStudents,
} from "@/hooks/useBackend";
import { useAppStore } from "@/store/useAppStore";
import type { AcademicSession } from "@/types";
import { useMemo, useState } from "react";

// Full month names matching FeePaymentItem.month and FeePlan.applicableMonths
const SCHOOL_MONTHS = [
  { label: "April", key: "april" },
  { label: "May", key: "may" },
  { label: "June", key: "june" },
  { label: "July", key: "july" },
  { label: "August", key: "august" },
  { label: "September", key: "september" },
  { label: "October", key: "october" },
  { label: "November", key: "november" },
  { label: "December", key: "december" },
  { label: "January", key: "january" },
  { label: "February", key: "february" },
  { label: "March", key: "march" },
];

const ALL_MONTHS = SCHOOL_MONTHS.map((m) => m.label);

const CLASS_LABELS: Record<string, string> = {
  "play-way": "Play Way",
  lkg: "LKG",
  ukg: "UKG",
  "class-1": "Class 1",
  "class-2": "Class 2",
  "class-3": "Class 3",
  "class-4": "Class 4",
  "class-5": "Class 5",
  "class-6": "Class 6",
  "class-7": "Class 7",
  "class-8": "Class 8",
  "class-9": "Class 9",
  "class-10": "Class 10",
  "class-11": "Class 11",
  "class-12": "Class 12",
};

function downloadCSV(rows: Record<string, string>[], filename: string) {
  if (rows.length === 0) return;
  const headers = Object.keys(rows[0]);
  const lines = [headers.map((h) => `"${h}"`).join(",")];
  for (const row of rows) {
    lines.push(
      headers
        .map((h) => `"${String(row[h] ?? "").replace(/"/g, '""')}"`)
        .join(","),
    );
  }
  const blob = new Blob([lines.join("\n")], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function FeesPendingReportTab() {
  const { currentSession } = useAppStore();
  const [filterSession, setFilterSession] = useState(currentSession ?? "");
  const [filterClass, setFilterClass] = useState("");
  const [filterSection, setFilterSection] = useState("");
  const [search, setSearch] = useState("");
  const [selectedMonths, setSelectedMonths] = useState<string[]>([
    ...ALL_MONTHS,
  ]);

  const { data: sessions = [] } = useSessions();
  const { data: allStudents = [], isLoading: loadingStudents } = useStudents();
  const { data: allPayments = [], isLoading: loadingPayments } =
    useAllFeePaymentsBySession(filterSession || currentSession || "");
  const { data: feePlans = [] } = useFeePlans(filterSession || currentSession);
  const { data: allSections = [] } = useSections();
  const { data: feeHeadings = [] } = useFeeHeadings();

  const sectionNameById = useMemo(
    () => new Map(allSections.map((s) => [String(s.id), s.name])),
    [allSections],
  );

  const activeSession = filterSession || currentSession || "";

  const sessionStudents = useMemo(
    () =>
      allStudents.filter(
        (s) =>
          s.sessionId === activeSession ||
          (!s.sessionId && !allStudents.some((x) => x.sessionId)),
      ),
    [allStudents, activeSession],
  );

  const sessionStudentIds = useMemo(
    () => sessionStudents.map((s) => s.id),
    [sessionStudents],
  );
  const { data: oldBalancesMap = {} } = useAllStudentOldBalancesBySession(
    sessionStudentIds,
    activeSession,
  );

  const uniqueClasses = useMemo(
    () => [...new Set(sessionStudents.map((s) => s.classLevel))].sort(),
    [sessionStudents],
  );

  const uniqueSections = useMemo(() => {
    const base = filterClass
      ? sessionStudents.filter((s) => s.classLevel === filterClass)
      : sessionStudents;
    const sectionIds = [
      ...new Set(base.map((s) => String(s.sectionId ?? "")).filter(Boolean)),
    ];
    return sectionIds.map((id) => ({
      id,
      name: sectionNameById.get(id) ?? id,
    }));
  }, [filterClass, sessionStudents, sectionNameById]);

  // Paid amounts per student per month (using the month field from payment items)
  const paidByStudentMonth = useMemo(() => {
    const map = new Map<string, Map<string, number>>();
    for (const payment of allPayments) {
      if (!map.has(payment.studentId)) map.set(payment.studentId, new Map());
      const studentMap = map.get(payment.studentId)!;
      for (const item of payment.items) {
        const month = item.month ?? "";
        if (!month) continue;
        const current = studentMap.get(month) ?? 0;
        studentMap.set(month, current + item.amount);
      }
    }
    return map;
  }, [allPayments]);

  // Build heading id → applicableMonths map from FeeHeading records
  // If a FeeHeading has applicableMonths defined and non-empty, that heading only
  // applies to those months (e.g. bus fee only July–March).
  const headingApplicableMonths = useMemo(() => {
    const map = new Map<string, string[]>();
    for (const h of feeHeadings) {
      if (h.applicableMonths && h.applicableMonths.length > 0) {
        // Normalise to Title Case to match SCHOOL_MONTHS labels
        map.set(
          h.id,
          h.applicableMonths.map(
            (m) => m.charAt(0).toUpperCase() + m.slice(1).toLowerCase(),
          ),
        );
      }
    }
    return map;
  }, [feeHeadings]);

  // Variable monthly due per class.
  // For each fee plan entry (classLevel + headingId + monthlyAmount):
  //   1. If the heading itself has applicableMonths → only include for those months.
  //   2. Else if the plan has applicableMonths → only include for those months.
  //   3. Otherwise include for all 12 school months.
  // This lets July = ₹850 (tuition ₹650 + bus ₹200) while August = ₹550 (tuition only).
  // Deduplication: if duplicate fee plans exist for the same classLevel + headingId,
  // keep only the last entry so amounts are not doubled.
  const duePlanByClass = useMemo(() => {
    const deduped = new Map<string, (typeof feePlans)[number]>();
    for (const plan of feePlans) {
      if (!plan.classLevel) continue;
      const key = `${plan.classLevel}-${plan.feeHeadingId}`;
      deduped.set(key, plan);
    }

    const map = new Map<string, Map<string, number>>();
    for (const plan of deduped.values()) {
      if (!plan.classLevel) continue;
      if (!map.has(plan.classLevel)) map.set(plan.classLevel, new Map());
      const classMap = map.get(plan.classLevel)!;

      // Determine which months this plan entry applies to
      let applicableMonths: string[];
      if (headingApplicableMonths.has(plan.feeHeadingId)) {
        // Heading-level restriction takes highest priority
        applicableMonths = headingApplicableMonths.get(plan.feeHeadingId)!;
      } else if (plan.applicableMonths && plan.applicableMonths.length > 0) {
        // Plan-level restriction
        applicableMonths = plan.applicableMonths.map(
          (m) => m.charAt(0).toUpperCase() + m.slice(1).toLowerCase(),
        );
      } else {
        // No restriction — applies to all 12 months
        applicableMonths = ALL_MONTHS;
      }

      for (const month of applicableMonths) {
        const current = classMap.get(month) ?? 0;
        classMap.set(month, current + (plan.monthlyAmount ?? 0));
      }
    }
    return map;
  }, [feePlans, headingApplicableMonths]);

  const filteredStudents = useMemo(() => {
    let list = sessionStudents;
    if (filterClass) list = list.filter((s) => s.classLevel === filterClass);
    if (filterSection)
      list = list.filter((s) => String(s.sectionId ?? "") === filterSection);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (s) =>
          s.fullName?.toLowerCase().includes(q) ||
          s.admNo?.toLowerCase().includes(q),
      );
    }
    return list;
  }, [sessionStudents, filterClass, filterSection, search]);

  const tableData = useMemo(() => {
    return filteredStudents.map((student) => {
      const paid =
        paidByStudentMonth.get(student.id) ?? new Map<string, number>();
      const due =
        duePlanByClass.get(student.classLevel) ?? new Map<string, number>();
      let totalDue = 0;
      let totalPaid = 0;
      const monthStatus: Record<
        string,
        { paid: number; due: number; balance: number }
      > = {};
      for (const m of selectedMonths) {
        const d = due.get(m) ?? 0;
        const p = paid.get(m) ?? 0;
        const balance = d - p;
        monthStatus[m] = { paid: p, due: d, balance };
        totalDue += d;
        totalPaid += p;
      }
      const oldYearDue = oldBalancesMap[student.id] ?? 0;
      const totalBalance = totalDue - totalPaid + oldYearDue;
      return {
        student,
        monthStatus,
        totalDue,
        totalPaid,
        totalBalance,
        oldYearDue,
      };
    });
  }, [
    filteredStudents,
    paidByStudentMonth,
    duePlanByClass,
    selectedMonths,
    oldBalancesMap,
  ]);

  function toggleMonth(monthLabel: string) {
    setSelectedMonths((prev) =>
      prev.includes(monthLabel)
        ? prev.filter((m) => m !== monthLabel)
        : [...prev, monthLabel],
    );
  }

  function toggleAllMonths() {
    if (selectedMonths.length === ALL_MONTHS.length) {
      setSelectedMonths([]);
    } else {
      setSelectedMonths([...ALL_MONTHS]);
    }
  }

  function handleExportCSV() {
    const rows = tableData.map((row, i) => {
      const r: Record<string, string> = {
        "Sr No": String(i + 1),
        "Adm No": row.student.admNo ?? "",
        "Student Name": row.student.fullName ?? "",
        "Father Name": row.student.fatherName ?? "",
        Mobile: row.student.fatherMobile ?? "",
        Class: CLASS_LABELS[row.student.classLevel] ?? row.student.classLevel,
        Section: sectionNameById.get(String(row.student.sectionId ?? "")) ?? "",
        Balance: String(row.totalBalance),
      };
      for (const m of selectedMonths) {
        const ms = row.monthStatus[m];
        r[m] = ms.balance <= 0 ? `Paid(${ms.paid})` : `Due(${ms.balance})`;
      }
      r["Total Due"] = String(row.totalDue);
      r["Total Paid"] = String(row.totalPaid);
      return r;
    });
    downloadCSV(rows, `fees-pending-report-${activeSession}.csv`);
  }

  const isLoading = loadingStudents || loadingPayments;

  const grandTotalDue = tableData.reduce((s, r) => s + r.totalDue, 0);
  const grandTotalPaid = tableData.reduce((s, r) => s + r.totalPaid, 0);
  const grandBalance = tableData.reduce((s, r) => s + r.totalBalance, 0);

  return (
    <div className="p-4 space-y-4" data-ocid="fees.pending_report.page">
      {/* Filters */}
      <div className="bg-card border border-border rounded-lg px-4 py-3 flex flex-wrap items-center gap-3">
        {/* Session selector */}
        <select
          value={filterSession}
          onChange={(e) => {
            setFilterSession(e.target.value);
            setFilterClass("");
            setFilterSection("");
          }}
          className="h-8 rounded border border-input bg-background px-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          data-ocid="fees.pending_report.session_select"
        >
          {(sessions as unknown as AcademicSession[]).map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
        <select
          value={filterClass}
          onChange={(e) => {
            setFilterClass(e.target.value);
            setFilterSection("");
          }}
          className="h-8 rounded border border-input bg-background px-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          data-ocid="fees.pending_report.class_select"
        >
          <option value="">All Classes</option>
          {uniqueClasses.map((c) => (
            <option key={c} value={c}>
              {CLASS_LABELS[c] ?? c}
            </option>
          ))}
        </select>
        <select
          value={filterSection}
          onChange={(e) => setFilterSection(e.target.value)}
          className="h-8 rounded border border-input bg-background px-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          data-ocid="fees.pending_report.section_select"
        >
          <option value="">All Sections</option>
          {uniqueSections.map((sec) => (
            <option key={sec.id} value={sec.id}>
              {sec.name}
            </option>
          ))}
        </select>
        <input
          type="text"
          placeholder="Search name or adm no..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-8 flex-1 min-w-[180px] rounded border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          data-ocid="fees.pending_report.search_input"
        />
        <button
          type="button"
          onClick={handleExportCSV}
          className="h-8 px-3 rounded border border-border bg-background text-xs font-medium hover:bg-muted/50 transition-colors"
          data-ocid="fees.pending_report.export_button"
        >
          Export CSV
        </button>
      </div>

      {/* Month checkboxes */}
      <div className="bg-card border border-border rounded-lg px-4 py-3">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-semibold text-muted-foreground mr-1">
            Months:
          </span>
          <label className="flex items-center gap-1.5 text-xs cursor-pointer select-none">
            <input
              type="checkbox"
              checked={selectedMonths.length === ALL_MONTHS.length}
              onChange={toggleAllMonths}
              className="rounded"
              data-ocid="fees.pending_report.select_all_months"
            />
            <span className="font-medium">All</span>
          </label>
          {SCHOOL_MONTHS.map((m) => (
            <label
              key={m.key}
              className="flex items-center gap-1.5 text-xs cursor-pointer select-none"
            >
              <input
                type="checkbox"
                checked={selectedMonths.includes(m.label)}
                onChange={() => toggleMonth(m.label)}
                className="rounded"
                data-ocid={`fees.pending_report.month.${m.key}`}
              />
              <span>{m.label.slice(0, 3)}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Table */}
      {isLoading ? (
        <div
          className="py-16 flex items-center justify-center"
          data-ocid="fees.pending_report.loading_state"
        >
          <div className="flex flex-col items-center gap-3">
            <div className="size-8 rounded-full border-4 border-primary border-t-transparent animate-spin" />
            <p className="text-sm text-muted-foreground">Loading fee data...</p>
          </div>
        </div>
      ) : tableData.length === 0 ? (
        <div
          className="py-16 flex flex-col items-center justify-center gap-3 border-2 border-dashed border-border rounded-xl"
          data-ocid="fees.pending_report.empty_state"
        >
          <div className="text-4xl">💳</div>
          <h3 className="text-base font-semibold text-foreground">
            No students found
          </h3>
          <p className="text-sm text-muted-foreground">
            Adjust filters to see fee pending data.
          </p>
        </div>
      ) : (
        <div
          className="overflow-auto rounded-md border border-border"
          style={{ maxHeight: "65vh" }}
        >
          <table
            className="text-xs border-collapse w-full"
            style={{ minWidth: "max-content" }}
          >
            <thead>
              <tr className="sticky top-0 z-20 bg-muted/70">
                <th
                  className="border border-border px-2 py-2 text-left font-semibold text-[10px] whitespace-nowrap sticky left-0 bg-muted/70 z-30"
                  style={{ minWidth: 32 }}
                >
                  Sr
                </th>
                <th
                  className="border border-border px-2 py-2 text-left font-semibold text-[10px] whitespace-nowrap"
                  style={{ minWidth: 60 }}
                >
                  Adm No
                </th>
                <th
                  className="border border-border px-2 py-2 text-left font-semibold text-[10px] whitespace-nowrap"
                  style={{ minWidth: 130 }}
                >
                  Name
                </th>
                <th
                  className="border border-border px-2 py-2 text-left font-semibold text-[10px] whitespace-nowrap"
                  style={{ minWidth: 110 }}
                >
                  Father Name
                </th>
                <th
                  className="border border-border px-2 py-2 text-left font-semibold text-[10px] whitespace-nowrap"
                  style={{ minWidth: 90 }}
                >
                  Mobile
                </th>
                <th
                  className="border border-border px-2 py-2 text-left font-semibold text-[10px] whitespace-nowrap"
                  style={{ minWidth: 70 }}
                >
                  Class
                </th>
                <th
                  className="border border-border px-2 py-2 text-left font-semibold text-[10px] whitespace-nowrap"
                  style={{ minWidth: 60 }}
                >
                  Section
                </th>
                <th
                  className="border border-border px-2 py-2 text-right font-semibold text-[10px] whitespace-nowrap"
                  style={{ minWidth: 70 }}
                >
                  Balance
                </th>
                <th
                  className="border border-border px-2 py-2 text-right font-semibold text-[10px] whitespace-nowrap"
                  style={{ minWidth: 80, color: "#92400e" }}
                >
                  Prev. Year Due
                </th>
                {selectedMonths.map((m) => (
                  <th
                    key={m}
                    className="border border-border px-1 py-2 text-center font-semibold text-[10px]"
                    style={{ minWidth: 50 }}
                  >
                    {m}
                  </th>
                ))}
                <th
                  className="border border-border px-2 py-2 text-right font-semibold text-[10px] whitespace-nowrap"
                  style={{ minWidth: 70 }}
                >
                  Total Due
                </th>
                <th
                  className="border border-border px-2 py-2 text-right font-semibold text-[10px] whitespace-nowrap"
                  style={{ minWidth: 70 }}
                >
                  Total Paid
                </th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((row, i) => (
                <tr
                  key={row.student.id}
                  className="hover:bg-muted/30 transition-colors"
                  data-ocid={`fees.pending_report.item.${i + 1}`}
                >
                  <td className="border border-border px-2 py-1 text-muted-foreground text-[10px] sticky left-0 bg-background z-10">
                    {i + 1}
                  </td>
                  <td className="border border-border px-2 py-1 font-mono text-[10px]">
                    {row.student.admNo}
                  </td>
                  <td className="border border-border px-2 py-1 font-medium text-[10px] whitespace-nowrap max-w-[130px] truncate">
                    {row.student.fullName}
                  </td>
                  <td className="border border-border px-2 py-1 text-[10px] whitespace-nowrap">
                    {row.student.fatherName ?? "—"}
                  </td>
                  <td className="border border-border px-2 py-1 text-[10px]">
                    {row.student.fatherMobile ?? "—"}
                  </td>
                  <td className="border border-border px-2 py-1 text-[10px] whitespace-nowrap">
                    {CLASS_LABELS[row.student.classLevel] ??
                      row.student.classLevel}
                  </td>
                  <td className="border border-border px-2 py-1 text-[10px]">
                    {sectionNameById.get(String(row.student.sectionId ?? "")) ??
                      "—"}
                  </td>
                  <td className="border border-border px-2 py-1 text-right font-semibold text-[10px]">
                    <span
                      className={
                        row.totalBalance > 0 ? "text-red-600" : "text-green-600"
                      }
                    >
                      &#8377;{row.totalBalance.toLocaleString("en-IN")}
                    </span>
                  </td>
                  <td className="border border-border px-2 py-1 text-right font-semibold text-[10px] text-amber-600">
                    {row.oldYearDue > 0 ? (
                      `\u20B9${row.oldYearDue.toLocaleString("en-IN")}`
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </td>
                  {selectedMonths.map((m) => {
                    const ms = row.monthStatus[m];
                    const isPaid = ms.balance <= 0;
                    return (
                      <td
                        key={m}
                        className="border border-border px-1 py-1 text-center text-[10px]"
                      >
                        {ms.due === 0 ? (
                          <span className="text-muted-foreground">—</span>
                        ) : isPaid ? (
                          <span className="font-semibold text-green-700">
                            &#8377;{ms.paid.toLocaleString("en-IN")}
                          </span>
                        ) : (
                          <span className="font-semibold text-red-700">
                            &#8377;{ms.balance.toLocaleString("en-IN")}
                          </span>
                        )}
                      </td>
                    );
                  })}
                  <td className="border border-border px-2 py-1 text-right font-semibold text-[10px] text-foreground">
                    &#8377;{row.totalDue.toLocaleString("en-IN")}
                  </td>
                  <td className="border border-border px-2 py-1 text-right font-semibold text-[10px] text-green-700">
                    &#8377;{row.totalPaid.toLocaleString("en-IN")}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-muted/50 border-t-2 border-border font-bold">
                <td
                  colSpan={7}
                  className="border border-border px-2 py-2 text-xs font-semibold"
                >
                  Total ({tableData.length} students)
                </td>
                <td className="border border-border px-2 py-2 text-right text-xs">
                  <span
                    className={
                      grandBalance > 0 ? "text-red-600" : "text-green-600"
                    }
                  >
                    &#8377;{grandBalance.toLocaleString("en-IN")}
                  </span>
                </td>
                <td className="border border-border px-2 py-2 text-right text-xs font-bold text-amber-600">
                  &#8377;
                  {tableData
                    .reduce((s, r) => s + r.oldYearDue, 0)
                    .toLocaleString("en-IN")}
                </td>
                {selectedMonths.map((m) => {
                  const monthTotal = tableData.reduce(
                    (s, r) => s + (r.monthStatus[m]?.balance ?? 0),
                    0,
                  );
                  return (
                    <td
                      key={m}
                      className="border border-border px-1 py-2 text-center text-[10px] font-semibold"
                    >
                      <span
                        className={
                          monthTotal > 0 ? "text-red-600" : "text-green-600"
                        }
                      >
                        &#8377;{Math.abs(monthTotal).toLocaleString("en-IN")}
                      </span>
                    </td>
                  );
                })}
                <td className="border border-border px-2 py-2 text-right text-xs font-bold">
                  &#8377;{grandTotalDue.toLocaleString("en-IN")}
                </td>
                <td className="border border-border px-2 py-2 text-right text-xs font-bold text-green-700">
                  &#8377;{grandTotalPaid.toLocaleString("en-IN")}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      )}
    </div>
  );
}
