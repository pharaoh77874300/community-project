import { Button } from "@/components/ui/button";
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
  useGetExamConfigsByClass,
  useGetExamMarksForClass,
  useGetSubjectsForClass,
  useSaveExamMarks,
  useStudents,
} from "@/hooks/useBackend";
import type { SubjectV2Frontend } from "@/hooks/useBackend";
import { CLASS_LABELS, CLASS_ORDER } from "@/lib/utils";
import { useAppStore } from "@/store/useAppStore";
import type { ClassLevel } from "@/types";
import {
  AlertCircle,
  ClipboardList,
  Download,
  FileUp,
  Loader2,
  Save,
  Table2,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";

// 8-point grading scale (CBSE)
export function calcGrade(
  obtained: number,
  max: number,
): { grade: string; label: string } {
  if (max <= 0) return { grade: "—", label: "" };
  const pct = (obtained / max) * 100;
  if (pct >= 91) return { grade: "A1", label: "Outstanding" };
  if (pct >= 81) return { grade: "A2", label: "Excellent" };
  if (pct >= 71) return { grade: "B1", label: "Very Good" };
  if (pct >= 61) return { grade: "B2", label: "Good" };
  if (pct >= 51) return { grade: "C1", label: "Average" };
  if (pct >= 41) return { grade: "C2", label: "Satisfactory" };
  if (pct >= 33) return { grade: "D", label: "Needs Improvement" };
  return { grade: "E", label: "Fail" };
}

function GradeBadge({ obtained, max }: { obtained: number; max: number }) {
  const { grade } = calcGrade(obtained, max);
  const colorMap: Record<string, string> = {
    A1: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300",
    A2: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
    B1: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
    B2: "bg-sky-100 text-sky-800 dark:bg-sky-900/30 dark:text-sky-300",
    C1: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",
    C2: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300",
    D: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300",
    E: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
  };
  return (
    <span
      className={`inline-flex items-center px-1.5 py-0.5 rounded text-xs font-semibold ${
        colorMap[grade] ?? "bg-muted text-muted-foreground"
      }`}
    >
      {grade}
    </span>
  );
}

// marks[studentId][subjectId] or marks[studentId][subjectId_part0], marks[studentId][subjectId_part1]
type MarksState = Record<string, Record<string, number>>;

// Helper: get part key
function partKey(subjectId: string, partIdx: number): string {
  return `${subjectId}_part${partIdx}`;
}

interface ImportRow {
  admNo: string;
  studentName: string;
  marks: Record<string, number>;
  error?: string;
}

function parseCSV(text: string): string[][] {
  return text
    .split(/\r?\n/)
    .map((line) =>
      line.split(",").map((cell) => cell.trim().replace(/^"|"$/g, "").trim()),
    )
    .filter((row) => row.some((c) => c !== ""));
}

export default function MarksEntryTab() {
  const sessionId = useAppStore((s) => s.currentSession);
  const [classId, setClassId] = useState<ClassLevel>("Class10");
  const [examConfigId, setExamConfigId] = useState("");

  const { data: configs = [], isLoading: loadingConfigs } =
    useGetExamConfigsByClass(sessionId, classId);
  const { data: allStudents = [], isLoading: loadingStudents } = useStudents();
  const saveMutation = useSaveExamMarks();

  const { data: savedResults = [], isLoading: loadingMarks } =
    useGetExamMarksForClass(examConfigId, classId, sessionId);

  const students = useMemo(
    () =>
      allStudents.filter(
        (s) =>
          s.classLevel === classId &&
          s.sessionId === sessionId &&
          !s.isDiscontinued,
      ),
    [allStudents, classId, sessionId],
  );

  const selectedConfig = configs.find((c) => c.id === examConfigId);
  const [marks, setMarks] = useState<MarksState>({});
  const [saving, setSaving] = useState(false);

  // Fetch SubjectV2 for hasParts info
  const { data: subjectsV2 = [] } = useGetSubjectsForClass(classId);
  const subjectV2Map = useMemo(() => {
    const m = new Map<string, SubjectV2Frontend>();
    for (const s of subjectsV2) m.set(s.id, s);
    // Also try matching by name since exam config subjectId might differ
    for (const s of subjectsV2) m.set(s.name.toLowerCase(), s);
    return m;
  }, [subjectsV2]);

  function getSubjectV2(sc: { subjectId: string; subjectName: string }):
    | SubjectV2Frontend
    | undefined {
    return (
      subjectV2Map.get(sc.subjectId) ??
      subjectV2Map.get(sc.subjectName.toLowerCase())
    );
  }

  // Import state
  const [importPreview, setImportPreview] = useState<ImportRow[] | null>(null);
  const [importError, setImportError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!savedResults.length || !selectedConfig) return;
    setMarks((prev) => {
      const next: MarksState = { ...prev };
      for (const result of savedResults) {
        const studentMarks: Record<string, number> = {};
        for (const sm of result.subjectMarks) {
          // Check if subject has parts — try to find part keys first
          const sv2 =
            subjectV2Map.get(sm.subjectId) ??
            subjectV2Map.get(sm.subjectName?.toLowerCase() ?? "");
          if (sv2?.hasParts && sm.partMarks && sm.partMarks.length > 0) {
            sm.partMarks.forEach(
              (
                pm: {
                  marksObtained: number;
                  partName: string;
                  maxMarks: number;
                },
                idx: number,
              ) => {
                studentMarks[partKey(sm.subjectId, idx)] = pm.marksObtained;
              },
            );
          } else {
            studentMarks[sm.subjectId] = sm.marksObtained;
          }
        }
        next[result.studentId] = {
          ...(next[result.studentId] ?? {}),
          ...studentMarks,
        };
      }
      return next;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [savedResults, selectedConfig, subjectV2Map]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional reset when class/exam changes
  useEffect(() => {
    setMarks({});
  }, [classId, examConfigId]);

  function getMarks(studentId: string, subjectId: string): number {
    return marks[studentId]?.[subjectId] ?? 0;
  }

  function setMark(studentId: string, subjectId: string, val: number) {
    setMarks((prev) => ({
      ...prev,
      [studentId]: { ...(prev[studentId] ?? {}), [subjectId]: val },
    }));
  }

  function isOverMax(studentId: string, subjectId: string, max: number) {
    return getMarks(studentId, subjectId) > max;
  }

  async function handleSaveAll() {
    if (!selectedConfig) return;
    // Validate all cells
    let hasErrors = false;
    for (const student of students) {
      for (const sc of selectedConfig.subjectConfigs) {
        const sv2 = getSubjectV2(sc);
        if (sv2?.hasParts) {
          const combined = sv2.parts.reduce(
            (sum, _p, idx) =>
              sum + (marks[student.id]?.[partKey(sc.subjectId, idx)] ?? 0),
            0,
          );
          if (combined > sc.maxMarks) {
            hasErrors = true;
            break;
          }
        } else if (getMarks(student.id, sc.subjectId) > sc.maxMarks) {
          hasErrors = true;
          break;
        }
      }
      if (hasErrors) break;
    }
    if (hasErrors) {
      toast.error("Please fix marks exceeding maximum before saving.");
      return;
    }

    setSaving(true);
    let successCount = 0;
    let failCount = 0;
    for (const student of students) {
      const rawMarks = selectedConfig.subjectConfigs.map((sc) => {
        const sv2 = getSubjectV2(sc);
        if (sv2?.hasParts) {
          const partMarks = sv2.parts.map(
            (_p, idx) => marks[student.id]?.[partKey(sc.subjectId, idx)] ?? 0,
          );
          const combined = partMarks.reduce((a, b) => a + b, 0);
          return {
            subjectId: sc.subjectId,
            subjectName: sc.subjectName,
            marksObtained: combined,
            maxMarks: sc.maxMarks,
            passingMarks: sc.passingMarks,
            partMarks,
          };
        }
        return {
          subjectId: sc.subjectId,
          subjectName: sc.subjectName,
          marksObtained: getMarks(student.id, sc.subjectId),
          maxMarks: sc.maxMarks,
          passingMarks: sc.passingMarks,
        };
      });
      try {
        await saveMutation.mutateAsync({
          examConfigId: selectedConfig.id,
          sessionId,
          classId,
          studentId: student.id,
          rawMarks,
        });
        successCount++;
      } catch {
        failCount++;
      }
    }
    setSaving(false);
    if (failCount === 0) {
      toast.success(
        `Marks saved successfully for ${CLASS_LABELS[classId]} — ${selectedConfig.examName}`,
      );
    } else {
      toast.warning(`Saved ${successCount} students, ${failCount} failed.`);
    }
  }

  // ── EXPORT ──────────────────────────────────────────────────────────────────
  function handleExport() {
    if (!selectedConfig || students.length === 0) return;
    const subjects = selectedConfig.subjectConfigs;
    const headerRow = [
      "Adm No",
      "Student Name",
      ...subjects.map((sc) => `${sc.subjectName} (${sc.maxMarks})`),
    ];
    const rows = students.map((s) => [
      s.admNo,
      s.fullName,
      ...subjects.map((sc) => String(getMarks(s.id, sc.subjectId) || "")),
    ]);
    const csv = [headerRow, ...rows]
      .map((row) => row.map((c) => `"${c}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `marks_${CLASS_LABELS[classId]}_${selectedConfig.examName}_${sessionId}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Marks exported to CSV");
  }

  // ── DOWNLOAD TEMPLATE ───────────────────────────────────────────────────────
  function handleDownloadTemplate() {
    if (!selectedConfig || students.length === 0) return;
    const subjects = selectedConfig.subjectConfigs;
    const headerRow = [
      "Adm No",
      "Student Name",
      ...subjects.map((sc) => `${sc.subjectName} (${sc.maxMarks})`),
    ];
    // One sample row showing format
    const sampleRow = [
      students[0]?.admNo ?? "ADM001",
      students[0]?.fullName ?? "Sample Student",
      ...subjects.map((_sc) => "0"),
    ];
    const csv = [headerRow, sampleRow]
      .map((row) => row.map((c) => `"${c}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `marks_template_${CLASS_LABELS[classId]}_${selectedConfig.examName}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Template downloaded");
  }

  // ── IMPORT ───────────────────────────────────────────────────────────────────
  function handleImportFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !selectedConfig) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = ev.target?.result as string;
      processImportCSV(text);
    };
    reader.readAsText(file);
    // Reset input so same file can be re-selected
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function processImportCSV(text: string) {
    if (!selectedConfig) return;
    const rows = parseCSV(text);
    if (rows.length < 2) {
      setImportError("CSV appears to be empty or invalid.");
      return;
    }
    const header = rows[0];
    // Map subject columns: find subject names in header (index >= 2)
    const subjects = selectedConfig.subjectConfigs;
    // header format: Adm No, Student Name, SubjectName (MaxMarks), ...
    const subjectColMap: Array<{
      colIdx: number;
      subjectId: string;
      max: number;
    }> = [];
    for (let i = 2; i < header.length; i++) {
      const cell = header[i];
      // Match by subject name (before the space-parenthesis)
      const nameMatch = cell.match(/^(.+?)\s*\(/)?.[1]?.trim() ?? cell.trim();
      const found = subjects.find(
        (sc) => sc.subjectName.trim().toLowerCase() === nameMatch.toLowerCase(),
      );
      if (found)
        subjectColMap.push({
          colIdx: i,
          subjectId: found.subjectId,
          max: found.maxMarks,
        });
    }

    // Build admission-number to student map
    const admMap = new Map(
      students.map((s) => [s.admNo.trim().toLowerCase(), s]),
    );

    const parsed: ImportRow[] = [];
    for (let i = 1; i < rows.length; i++) {
      const row = rows[i];
      const admNo = row[0]?.trim() ?? "";
      const studentName = row[1]?.trim() ?? "";
      if (!admNo) continue;
      const student = admMap.get(admNo.toLowerCase());
      const importRow: ImportRow = {
        admNo,
        studentName: student?.fullName ?? studentName,
        marks: {},
      };
      if (!student) {
        importRow.error = `Unknown admission no: ${admNo}`;
        parsed.push(importRow);
        continue;
      }
      let rowError = "";
      for (const { colIdx, subjectId, max } of subjectColMap) {
        const raw = row[colIdx]?.trim() ?? "";
        const val = raw === "" ? 0 : Number(raw);
        if (Number.isNaN(val) || val < 0) {
          rowError = `Invalid marks in column ${colIdx + 1}`;
          break;
        }
        if (val > max) {
          rowError = `Marks ${val} exceed max ${max} for subject`;
          break;
        }
        importRow.marks[subjectId] = val;
      }
      if (rowError) importRow.error = rowError;
      parsed.push(importRow);
    }

    setImportError("");
    setImportPreview(parsed);
  }

  async function handleConfirmImport() {
    if (!importPreview || !selectedConfig) return;
    const validRows = importPreview.filter((r) => !r.error);
    if (validRows.length === 0) {
      toast.error("No valid rows to import.");
      return;
    }

    // Apply to marks state
    const newMarks: MarksState = { ...marks };
    const admMap = new Map(
      students.map((s) => [s.admNo.trim().toLowerCase(), s]),
    );
    for (const row of validRows) {
      const student = admMap.get(row.admNo.toLowerCase());
      if (!student) continue;
      newMarks[student.id] = { ...(newMarks[student.id] ?? {}), ...row.marks };
    }
    setMarks(newMarks);

    // Save to backend
    setSaving(true);
    let successCount = 0;
    let failCount = 0;
    for (const row of validRows) {
      const student = admMap.get(row.admNo.toLowerCase());
      if (!student) continue;
      const rawMarks = selectedConfig.subjectConfigs.map((sc) => ({
        subjectId: sc.subjectId,
        subjectName: sc.subjectName,
        marksObtained: newMarks[student.id]?.[sc.subjectId] ?? 0,
        maxMarks: sc.maxMarks,
        passingMarks: sc.passingMarks,
      }));
      try {
        await saveMutation.mutateAsync({
          examConfigId: selectedConfig.id,
          sessionId,
          classId,
          studentId: student.id,
          rawMarks,
        });
        successCount++;
      } catch {
        failCount++;
      }
    }
    setSaving(false);

    const skippedCount = importPreview.length - validRows.length;
    const msg = [
      `${successCount} rows imported`,
      skippedCount > 0 ? `${skippedCount} skipped (invalid data)` : null,
      failCount > 0 ? `${failCount} failed` : null,
    ]
      .filter(Boolean)
      .join(", ");
    if (failCount === 0 && skippedCount === 0) toast.success(msg);
    else toast.warning(msg);
    setImportPreview(null);
  }

  const isLoading = loadingConfigs || loadingStudents;

  return (
    <div className="p-6 space-y-5 max-w-full">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="font-display font-bold text-lg text-foreground">
            Marks Entry
          </h2>
          <p className="text-sm text-muted-foreground">
            Enter marks per student — grades computed in real-time
          </p>
        </div>

        {selectedConfig && students.length > 0 && (
          <div className="flex items-center gap-2 flex-wrap">
            {/* Download template */}
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleDownloadTemplate}
              data-ocid="marks.download_template_button"
            >
              <Table2 size={14} className="mr-1.5" />
              Template
            </Button>

            {/* Export */}
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleExport}
              data-ocid="marks.export_button"
            >
              <Download size={14} className="mr-1.5" />
              Export CSV
            </Button>

            {/* Import */}
            <>
              <input
                ref={fileInputRef}
                type="file"
                accept=".csv"
                className="hidden"
                onChange={handleImportFile}
                aria-label="Import marks CSV"
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
                data-ocid="marks.import_button"
              >
                <FileUp size={14} className="mr-1.5" />
                Import CSV
              </Button>
            </>

            {/* Save */}
            <Button
              type="button"
              onClick={handleSaveAll}
              disabled={saving}
              data-ocid="marks.save_all_button"
            >
              {saving ? (
                <Loader2 size={14} className="mr-1.5 animate-spin" />
              ) : (
                <Save size={14} className="mr-1.5" />
              )}
              Save All Marks
            </Button>
          </div>
        )}
      </div>

      {/* Selectors */}
      <div className="flex flex-wrap gap-3">
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground font-medium">Class</p>
          <Select
            value={classId}
            onValueChange={(v) => {
              setClassId(v as ClassLevel);
              setExamConfigId("");
              setImportPreview(null);
            }}
          >
            <SelectTrigger className="w-40" data-ocid="marks.class.select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="max-h-60 overflow-y-auto">
              {CLASS_ORDER.map((c) => (
                <SelectItem key={c} value={c}>
                  {CLASS_LABELS[c]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground font-medium">Exam</p>
          <Select
            value={examConfigId}
            onValueChange={(v) => {
              setExamConfigId(v);
              setImportPreview(null);
            }}
          >
            <SelectTrigger className="w-52" data-ocid="marks.exam.select">
              <SelectValue placeholder="Select exam…" />
            </SelectTrigger>
            <SelectContent>
              {loadingConfigs ? (
                <SelectItem value="__loading__" disabled>
                  Loading…
                </SelectItem>
              ) : configs.length === 0 ? (
                <SelectItem value="__none__" disabled>
                  No exams configured
                </SelectItem>
              ) : (
                configs.map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    {c.examName}
                  </SelectItem>
                ))
              )}
            </SelectContent>
          </Select>
        </div>
        {examConfigId && loadingMarks && (
          <div className="flex items-end pb-1">
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <Loader2 size={12} className="animate-spin" /> Loading saved
              marks…
            </span>
          </div>
        )}
      </div>

      {/* Import error banner */}
      {importError && (
        <div className="flex items-center gap-2 rounded-lg bg-destructive/10 border border-destructive/20 p-3 text-sm text-destructive">
          <AlertCircle size={16} className="shrink-0" />
          {importError}
          <button
            type="button"
            className="ml-auto"
            onClick={() => setImportError("")}
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* Import Preview Dialog */}
      {importPreview && selectedConfig && (
        <div
          className="rounded-xl border border-border bg-card overflow-hidden"
          data-ocid="marks.import_preview"
        >
          <div className="px-4 py-3 border-b border-border bg-muted/30 flex items-center justify-between">
            <div>
              <p className="font-semibold text-sm text-foreground">
                Import Preview
              </p>
              <p className="text-xs text-muted-foreground">
                {importPreview.filter((r) => !r.error).length} valid ·{" "}
                {importPreview.filter((r) => r.error).length} with errors
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setImportPreview(null)}
                data-ocid="marks.import_cancel_button"
              >
                Cancel
              </Button>
              <Button
                type="button"
                size="sm"
                onClick={handleConfirmImport}
                disabled={
                  saving || importPreview.filter((r) => !r.error).length === 0
                }
                data-ocid="marks.import_confirm_button"
              >
                {saving ? (
                  <Loader2 size={12} className="mr-1 animate-spin" />
                ) : null}
                Confirm Import
              </Button>
            </div>
          </div>
          <div className="overflow-auto max-h-64">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="bg-muted/20 border-b border-border">
                  <th className="text-left px-3 py-2 font-medium text-muted-foreground">
                    Adm No
                  </th>
                  <th className="text-left px-3 py-2 font-medium text-muted-foreground">
                    Student
                  </th>
                  {selectedConfig.subjectConfigs.map((sc) => (
                    <th
                      key={sc.subjectId}
                      className="text-center px-2 py-2 font-medium text-muted-foreground"
                    >
                      {sc.subjectName}
                    </th>
                  ))}
                  <th className="text-left px-3 py-2 font-medium text-muted-foreground">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {importPreview.map((row, ri) => (
                  <tr
                    // biome-ignore lint/suspicious/noArrayIndexKey: import preview rows are position-stable
                    key={ri}
                    className={`border-b border-border last:border-0 ${
                      row.error
                        ? "bg-destructive/5"
                        : ri % 2 === 0
                          ? "bg-background"
                          : "bg-muted/10"
                    }`}
                    data-ocid={`marks.import_row.${ri + 1}`}
                  >
                    <td className="px-3 py-2 font-mono">{row.admNo}</td>
                    <td className="px-3 py-2">{row.studentName}</td>
                    {selectedConfig.subjectConfigs.map((sc) => (
                      <td key={sc.subjectId} className="text-center px-2 py-2">
                        {row.marks[sc.subjectId] !== undefined ? (
                          row.marks[sc.subjectId]
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </td>
                    ))}
                    <td className="px-3 py-2">
                      {row.error ? (
                        <span className="text-destructive flex items-center gap-1">
                          <AlertCircle size={12} />
                          {row.error}
                        </span>
                      ) : (
                        <span className="text-emerald-600">✓ OK</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Loading / empty states */}
      {isLoading && (
        <div className="space-y-2">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      )}

      {!isLoading && !examConfigId && (
        <div
          className="rounded-xl border border-border bg-card p-8 text-center"
          data-ocid="marks.empty_state"
        >
          <ClipboardList
            size={32}
            className="mx-auto text-muted-foreground/40 mb-2"
          />
          <p className="text-sm text-muted-foreground">
            Select a class and exam to enter marks.
          </p>
        </div>
      )}

      {!isLoading && examConfigId && !selectedConfig && (
        <div className="rounded-xl border border-border bg-card p-8 text-center">
          <p className="text-sm text-muted-foreground">
            Exam config not found.
          </p>
        </div>
      )}

      {!isLoading && selectedConfig && students.length === 0 && (
        <div
          className="rounded-xl border border-border bg-card p-8 text-center"
          data-ocid="marks.no_students_state"
        >
          <p className="text-sm text-muted-foreground">
            No active students found in {CLASS_LABELS[classId]} for session{" "}
            {sessionId}.
          </p>
        </div>
      )}

      {/* Marks Grid */}
      {!isLoading && selectedConfig && students.length > 0 && (
        <div className="rounded-xl border border-border bg-card overflow-auto">
          <table
            className="w-full text-sm border-collapse"
            style={{
              minWidth: `${selectedConfig.subjectConfigs.length * 140 + 220}px`,
            }}
          >
            <thead>
              <tr className="bg-muted/40 border-b border-border">
                <th className="text-left px-3 py-3 font-semibold text-muted-foreground whitespace-nowrap sticky left-0 bg-muted/40 z-10">
                  #
                </th>
                <th className="text-left px-3 py-3 font-semibold text-foreground whitespace-nowrap sticky left-8 bg-muted/40 z-10 min-w-[160px]">
                  Student
                </th>
                {selectedConfig.subjectConfigs.map((sc) => {
                  const sv2 = getSubjectV2(sc);
                  if (sv2?.hasParts) {
                    return (
                      <th
                        key={sc.subjectId}
                        colSpan={sv2.parts.length}
                        className="text-center px-2 py-3 font-semibold text-foreground whitespace-nowrap min-w-[130px] border-l border-border"
                      >
                        <div>{sc.subjectName}</div>
                        <div className="flex gap-1 justify-center mt-0.5">
                          {sv2.parts.map((p, pi) => (
                            <span
                              key={`hdr-${sc.subjectId}-${pi}`}
                              className="text-[10px] font-normal text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 px-1 rounded"
                            >
                              {p.partName} ({p.fullMarks})
                            </span>
                          ))}
                        </div>
                        <div className="text-xs font-normal text-muted-foreground">
                          Combined: Max {sc.maxMarks} | Pass {sc.passingMarks}
                        </div>
                      </th>
                    );
                  }
                  return (
                    <th
                      key={sc.subjectId}
                      className="text-center px-2 py-3 font-semibold text-foreground whitespace-nowrap min-w-[130px]"
                    >
                      <div>{sc.subjectName}</div>
                      <div className="text-xs font-normal text-muted-foreground">
                        Max {sc.maxMarks} | Pass {sc.passingMarks}
                      </div>
                    </th>
                  );
                })}
                <th className="text-center px-3 py-3 font-semibold text-foreground whitespace-nowrap min-w-[100px]">
                  Total
                </th>
                <th className="text-center px-3 py-3 font-semibold text-foreground whitespace-nowrap min-w-[80px]">
                  Grade
                </th>
              </tr>
            </thead>
            <tbody>
              {students.map((student, si) => {
                const totalObtained = selectedConfig.subjectConfigs.reduce(
                  (sum, sc) => {
                    const sv2 = getSubjectV2(sc);
                    if (sv2?.hasParts) {
                      return (
                        sum +
                        sv2.parts.reduce(
                          (psum, _p, idx) =>
                            psum +
                            (marks[student.id]?.[partKey(sc.subjectId, idx)] ??
                              0),
                          0,
                        )
                      );
                    }
                    return sum + getMarks(student.id, sc.subjectId);
                  },
                  0,
                );
                const totalMax = selectedConfig.subjectConfigs.reduce(
                  (sum, sc) => sum + sc.maxMarks,
                  0,
                );
                const { grade } = calcGrade(totalObtained, totalMax);
                return (
                  <tr
                    key={student.id}
                    className={`border-b border-border last:border-0 ${
                      si % 2 === 0 ? "bg-background" : "bg-muted/10"
                    }`}
                    data-ocid={`marks.row.${si + 1}`}
                  >
                    <td className="px-3 py-2 text-xs text-muted-foreground sticky left-0 bg-inherit z-[5]">
                      {si + 1}
                    </td>
                    <td className="px-3 py-2 sticky left-8 bg-inherit z-[5]">
                      <p className="font-medium text-foreground text-xs">
                        {student.fullName}
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        {student.admNo}
                      </p>
                    </td>
                    {selectedConfig.subjectConfigs.flatMap((sc, ci) => {
                      const sv2 = getSubjectV2(sc);
                      if (sv2?.hasParts) {
                        // Render one cell per part
                        return sv2.parts.map((part, pi) => {
                          const key0 = partKey(sc.subjectId, pi);
                          const val = marks[student.id]?.[key0] ?? 0;
                          const over = val > part.fullMarks;
                          return (
                            <td
                              key={`${sc.subjectId}-p${pi}`}
                              className="px-2 py-1.5 text-center border-l border-border/50"
                            >
                              <div className="flex flex-col items-center gap-0.5">
                                <span className="text-[9px] text-amber-600 dark:text-amber-400 font-medium">
                                  {part.partName}
                                </span>
                                <div className="relative group">
                                  <Input
                                    type="number"
                                    min={0}
                                    max={part.fullMarks}
                                    value={val === 0 ? "" : val}
                                    onChange={(e) => {
                                      const n = Math.max(
                                        0,
                                        Number(e.target.value) || 0,
                                      );
                                      setMark(student.id, key0, n);
                                    }}
                                    className={`h-7 w-14 text-center text-xs ${
                                      over
                                        ? "border-destructive ring-1 ring-destructive bg-destructive/5"
                                        : ""
                                    }`}
                                    placeholder="0"
                                    aria-invalid={over}
                                    aria-label={`${sc.subjectName} ${part.partName} marks for ${student.fullName}`}
                                    data-ocid={`marks.cell.${si + 1}.${ci + 1}.part${pi + 1}`}
                                  />
                                  {over && (
                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 bg-destructive text-destructive-foreground text-[10px] rounded px-1.5 py-0.5 whitespace-nowrap pointer-events-none z-20 opacity-0 group-focus-within:opacity-100 group-hover:opacity-100 transition-opacity">
                                      Max {part.fullMarks}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </td>
                          );
                        });
                      }
                      // Normal single cell
                      const val = getMarks(student.id, sc.subjectId);
                      const over = isOverMax(
                        student.id,
                        sc.subjectId,
                        sc.maxMarks,
                      );
                      return [
                        <td
                          key={sc.subjectId}
                          className="px-2 py-1.5 text-center"
                        >
                          <div className="flex items-center gap-1 justify-center">
                            <div className="relative group">
                              <Input
                                type="number"
                                min={0}
                                max={sc.maxMarks}
                                value={val === 0 ? "" : val}
                                onChange={(e) => {
                                  const n = Math.max(
                                    0,
                                    Number(e.target.value) || 0,
                                  );
                                  setMark(student.id, sc.subjectId, n);
                                }}
                                className={`h-7 w-16 text-center text-xs ${
                                  over
                                    ? "border-destructive ring-1 ring-destructive bg-destructive/5"
                                    : ""
                                }`}
                                placeholder="0"
                                aria-invalid={over}
                                aria-label={`${sc.subjectName} marks for ${student.fullName}`}
                                data-ocid={`marks.cell.${si + 1}.${ci + 1}`}
                              />
                              {over && (
                                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 bg-destructive text-destructive-foreground text-[10px] rounded px-1.5 py-0.5 whitespace-nowrap pointer-events-none z-20 opacity-0 group-focus-within:opacity-100 group-hover:opacity-100 transition-opacity">
                                  Cannot exceed max {sc.maxMarks}
                                </div>
                              )}
                            </div>
                            <GradeBadge obtained={val} max={sc.maxMarks} />
                          </div>
                        </td>,
                      ];
                    })}
                    <td className="px-3 py-2 text-center whitespace-nowrap">
                      <span className="font-semibold text-sm">
                        {totalObtained}
                      </span>
                      <span className="text-muted-foreground text-xs">
                        /{totalMax}
                      </span>
                    </td>
                    <td className="px-3 py-2 text-center">
                      <span
                        className={`font-bold text-sm ${
                          grade === "E"
                            ? "text-destructive"
                            : grade.startsWith("A")
                              ? "text-emerald-600"
                              : "text-foreground"
                        }`}
                      >
                        {grade}
                      </span>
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
