import { ae as createLucideIcon, d as useAppStore, r as reactExports, bg as useGetExamConfigsByClass, a8 as useStudents, bh as useSaveExamMarks, bi as useGetExamMarksForClass, bj as useGetSubjectsForClass, j as jsxRuntimeExports, B as Button, m as LoaderCircle, C as CLASS_ORDER, k as CLASS_LABELS, X, S as Skeleton, bk as ClipboardList, I as Input, H as ue, a6 as useSessions, bl as useGetAcademicPerformanceReport, v as Badge, bm as useGetAllExamConfigs, bn as useSaveExamConfig, bo as useDeleteExamConfig, bp as useGetSubjectsForClassLevel, L as Label, a2 as generateId, a4 as React, bq as useGetExamResultsByStudent, br as useSchoolInfo, D as Dialog, g as DialogContent, h as DialogHeader, i as DialogTitle, bs as Award, aK as useCertificateTemplates, aJ as FileText, bt as useGetAllSubjectsV2, bu as useGetClassSubjectAssignments, bv as useGetSmartExamTimetables, bw as useCreateSmartExamTimetable, bx as useUpdateSmartExamTimetable, by as useDeleteSmartExamTimetable, bz as useGenerateSmartExamSchedule, bA as CalendarDays, l as DialogFooter, a1 as formatDate, at as downloadCSV } from "./index-texDnZy1.js";
import { G as GeneratePrintModal } from "./GeneratePrintModal-viEdA328.js";
import { D as DateInput } from "./DateInput-w8oMZP_l.js";
import { C as Checkbox } from "./checkbox-CdWJ7J0-.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-DO2xFOdm.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-BIMW7n3K.js";
import { T as Textarea } from "./textarea-DQ_qmlIz.js";
import { D as Download } from "./download-CjAo5tsC.js";
import { S as Save } from "./save-B5MIU2Je.js";
import { C as CircleAlert } from "./circle-alert-CqVFFH4A.js";
import { P as Printer } from "./printer-CdoznVDj.js";
import { C as ChartNoAxesColumn } from "./chart-no-axes-column-i8qO-4sf.js";
import { C as CircleCheck } from "./circle-check-DsC-TWN_.js";
import { C as CircleX } from "./circle-x-CYaxItkK.js";
import { P as Plus } from "./plus-CA5Rlt9A.js";
import { a as ChevronUp, C as ChevronDown } from "./index-DNk-Tdk1.js";
import { B as BookOpen } from "./book-open-Bq37fxes.js";
import { T as Trash2 } from "./trash-2-bka2WtUb.js";
import { S as Settings2 } from "./settings-2-PStd1oyC.js";
import { C as Clock } from "./clock-BG607Vod.js";
import { R as RefreshCw } from "./refresh-cw-CzH0PXqF.js";
import { P as Pencil } from "./pencil-QbFAxl7A.js";
import { G as GripVertical } from "./grip-vertical-DsDXYnik.js";
import { S as Sparkles } from "./sparkles-CMGNeaiU.js";
import { C as Circle } from "./circle-DZK5ChZD.js";
import "./FeeReceiptTemplate-D7SAZmfg.js";
import "./calendar-BoCxv1UQ.js";
import "./index-DsxXKWEK.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M12 12v6", key: "3ahymv" }],
  ["path", { d: "m15 15-3-3-3 3", key: "15xj92" }]
];
const FileUp = createLucideIcon("file-up", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]];
const Play = createLucideIcon("play", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18",
      key: "gugj83"
    }
  ]
];
const Table2 = createLucideIcon("table-2", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "10", x2: "14", y1: "2", y2: "2", key: "14vaq8" }],
  ["line", { x1: "12", x2: "15", y1: "14", y2: "11", key: "17fdiu" }],
  ["circle", { cx: "12", cy: "14", r: "8", key: "1e1u0o" }]
];
const Timer = createLucideIcon("timer", __iconNode);
function calcGrade(obtained, max) {
  if (max <= 0) return { grade: "—", label: "" };
  const pct = obtained / max * 100;
  if (pct >= 91) return { grade: "A1", label: "Outstanding" };
  if (pct >= 81) return { grade: "A2", label: "Excellent" };
  if (pct >= 71) return { grade: "B1", label: "Very Good" };
  if (pct >= 61) return { grade: "B2", label: "Good" };
  if (pct >= 51) return { grade: "C1", label: "Average" };
  if (pct >= 41) return { grade: "C2", label: "Satisfactory" };
  if (pct >= 33) return { grade: "D", label: "Needs Improvement" };
  return { grade: "E", label: "Fail" };
}
function GradeBadge({ obtained, max }) {
  const { grade } = calcGrade(obtained, max);
  const colorMap = {
    A1: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300",
    A2: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
    B1: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
    B2: "bg-sky-100 text-sky-800 dark:bg-sky-900/30 dark:text-sky-300",
    C1: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",
    C2: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300",
    D: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300",
    E: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: `inline-flex items-center px-1.5 py-0.5 rounded text-xs font-semibold ${colorMap[grade] ?? "bg-muted text-muted-foreground"}`,
      children: grade
    }
  );
}
function partKey(subjectId, partIdx) {
  return `${subjectId}_part${partIdx}`;
}
function parseCSV(text) {
  return text.split(/\r?\n/).map(
    (line) => line.split(",").map((cell) => cell.trim().replace(/^"|"$/g, "").trim())
  ).filter((row) => row.some((c) => c !== ""));
}
function MarksEntryTab() {
  const sessionId = useAppStore((s) => s.currentSession);
  const [classId, setClassId] = reactExports.useState("Class10");
  const [examConfigId, setExamConfigId] = reactExports.useState("");
  const { data: configs = [], isLoading: loadingConfigs } = useGetExamConfigsByClass(sessionId, classId);
  const { data: allStudents = [], isLoading: loadingStudents } = useStudents();
  const saveMutation = useSaveExamMarks();
  const { data: savedResults = [], isLoading: loadingMarks } = useGetExamMarksForClass(examConfigId, classId, sessionId);
  const students = reactExports.useMemo(
    () => allStudents.filter(
      (s) => s.classLevel === classId && s.sessionId === sessionId && !s.isDiscontinued
    ),
    [allStudents, classId, sessionId]
  );
  const selectedConfig = configs.find((c) => c.id === examConfigId);
  const [marks, setMarks] = reactExports.useState({});
  const [saving, setSaving] = reactExports.useState(false);
  const { data: subjectsV2 = [] } = useGetSubjectsForClass(classId);
  const subjectV2Map = reactExports.useMemo(() => {
    const m = /* @__PURE__ */ new Map();
    for (const s of subjectsV2) m.set(s.id, s);
    for (const s of subjectsV2) m.set(s.name.toLowerCase(), s);
    return m;
  }, [subjectsV2]);
  function getSubjectV2(sc) {
    return subjectV2Map.get(sc.subjectId) ?? subjectV2Map.get(sc.subjectName.toLowerCase());
  }
  const [importPreview, setImportPreview] = reactExports.useState(null);
  const [importError, setImportError] = reactExports.useState("");
  const fileInputRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (!savedResults.length || !selectedConfig) return;
    setMarks((prev) => {
      var _a;
      const next = { ...prev };
      for (const result of savedResults) {
        const studentMarks = {};
        for (const sm of result.subjectMarks) {
          const sv2 = subjectV2Map.get(sm.subjectId) ?? subjectV2Map.get(((_a = sm.subjectName) == null ? void 0 : _a.toLowerCase()) ?? "");
          if ((sv2 == null ? void 0 : sv2.hasParts) && sm.partMarks && sm.partMarks.length > 0) {
            sm.partMarks.forEach(
              (pm, idx) => {
                studentMarks[partKey(sm.subjectId, idx)] = pm.marksObtained;
              }
            );
          } else {
            studentMarks[sm.subjectId] = sm.marksObtained;
          }
        }
        next[result.studentId] = {
          ...next[result.studentId] ?? {},
          ...studentMarks
        };
      }
      return next;
    });
  }, [savedResults, selectedConfig, subjectV2Map]);
  reactExports.useEffect(() => {
    setMarks({});
  }, [classId, examConfigId]);
  function getMarks(studentId, subjectId) {
    var _a;
    return ((_a = marks[studentId]) == null ? void 0 : _a[subjectId]) ?? 0;
  }
  function setMark(studentId, subjectId, val) {
    setMarks((prev) => ({
      ...prev,
      [studentId]: { ...prev[studentId] ?? {}, [subjectId]: val }
    }));
  }
  function isOverMax(studentId, subjectId, max) {
    return getMarks(studentId, subjectId) > max;
  }
  async function handleSaveAll() {
    if (!selectedConfig) return;
    let hasErrors = false;
    for (const student of students) {
      for (const sc of selectedConfig.subjectConfigs) {
        const sv2 = getSubjectV2(sc);
        if (sv2 == null ? void 0 : sv2.hasParts) {
          const combined = sv2.parts.reduce(
            (sum, _p, idx) => {
              var _a;
              return sum + (((_a = marks[student.id]) == null ? void 0 : _a[partKey(sc.subjectId, idx)]) ?? 0);
            },
            0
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
      ue.error("Please fix marks exceeding maximum before saving.");
      return;
    }
    setSaving(true);
    let successCount = 0;
    let failCount = 0;
    for (const student of students) {
      const rawMarks = selectedConfig.subjectConfigs.map((sc) => {
        const sv2 = getSubjectV2(sc);
        if (sv2 == null ? void 0 : sv2.hasParts) {
          const partMarks = sv2.parts.map(
            (_p, idx) => {
              var _a;
              return ((_a = marks[student.id]) == null ? void 0 : _a[partKey(sc.subjectId, idx)]) ?? 0;
            }
          );
          const combined = partMarks.reduce((a, b) => a + b, 0);
          return {
            subjectId: sc.subjectId,
            subjectName: sc.subjectName,
            marksObtained: combined,
            maxMarks: sc.maxMarks,
            passingMarks: sc.passingMarks,
            partMarks
          };
        }
        return {
          subjectId: sc.subjectId,
          subjectName: sc.subjectName,
          marksObtained: getMarks(student.id, sc.subjectId),
          maxMarks: sc.maxMarks,
          passingMarks: sc.passingMarks
        };
      });
      try {
        await saveMutation.mutateAsync({
          examConfigId: selectedConfig.id,
          sessionId,
          classId,
          studentId: student.id,
          rawMarks
        });
        successCount++;
      } catch {
        failCount++;
      }
    }
    setSaving(false);
    if (failCount === 0) {
      ue.success(
        `Marks saved successfully for ${CLASS_LABELS[classId]} — ${selectedConfig.examName}`
      );
    } else {
      ue.warning(`Saved ${successCount} students, ${failCount} failed.`);
    }
  }
  function handleExport() {
    if (!selectedConfig || students.length === 0) return;
    const subjects = selectedConfig.subjectConfigs;
    const headerRow = [
      "Adm No",
      "Student Name",
      ...subjects.map((sc) => `${sc.subjectName} (${sc.maxMarks})`)
    ];
    const rows = students.map((s) => [
      s.admNo,
      s.fullName,
      ...subjects.map((sc) => String(getMarks(s.id, sc.subjectId) || ""))
    ]);
    const csv = [headerRow, ...rows].map((row) => row.map((c) => `"${c}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `marks_${CLASS_LABELS[classId]}_${selectedConfig.examName}_${sessionId}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    ue.success("Marks exported to CSV");
  }
  function handleDownloadTemplate() {
    var _a, _b;
    if (!selectedConfig || students.length === 0) return;
    const subjects = selectedConfig.subjectConfigs;
    const headerRow = [
      "Adm No",
      "Student Name",
      ...subjects.map((sc) => `${sc.subjectName} (${sc.maxMarks})`)
    ];
    const sampleRow = [
      ((_a = students[0]) == null ? void 0 : _a.admNo) ?? "ADM001",
      ((_b = students[0]) == null ? void 0 : _b.fullName) ?? "Sample Student",
      ...subjects.map((_sc) => "0")
    ];
    const csv = [headerRow, sampleRow].map((row) => row.map((c) => `"${c}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `marks_template_${CLASS_LABELS[classId]}_${selectedConfig.examName}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    ue.success("Template downloaded");
  }
  function handleImportFile(e) {
    var _a;
    const file = (_a = e.target.files) == null ? void 0 : _a[0];
    if (!file || !selectedConfig) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      var _a2;
      const text = (_a2 = ev.target) == null ? void 0 : _a2.result;
      processImportCSV(text);
    };
    reader.readAsText(file);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }
  function processImportCSV(text) {
    var _a, _b, _c, _d, _e;
    if (!selectedConfig) return;
    const rows = parseCSV(text);
    if (rows.length < 2) {
      setImportError("CSV appears to be empty or invalid.");
      return;
    }
    const header = rows[0];
    const subjects = selectedConfig.subjectConfigs;
    const subjectColMap = [];
    for (let i = 2; i < header.length; i++) {
      const cell = header[i];
      const nameMatch = ((_b = (_a = cell.match(/^(.+?)\s*\(/)) == null ? void 0 : _a[1]) == null ? void 0 : _b.trim()) ?? cell.trim();
      const found = subjects.find(
        (sc) => sc.subjectName.trim().toLowerCase() === nameMatch.toLowerCase()
      );
      if (found)
        subjectColMap.push({
          colIdx: i,
          subjectId: found.subjectId,
          max: found.maxMarks
        });
    }
    const admMap = new Map(
      students.map((s) => [s.admNo.trim().toLowerCase(), s])
    );
    const parsed = [];
    for (let i = 1; i < rows.length; i++) {
      const row = rows[i];
      const admNo = ((_c = row[0]) == null ? void 0 : _c.trim()) ?? "";
      const studentName = ((_d = row[1]) == null ? void 0 : _d.trim()) ?? "";
      if (!admNo) continue;
      const student = admMap.get(admNo.toLowerCase());
      const importRow = {
        admNo,
        studentName: (student == null ? void 0 : student.fullName) ?? studentName,
        marks: {}
      };
      if (!student) {
        importRow.error = `Unknown admission no: ${admNo}`;
        parsed.push(importRow);
        continue;
      }
      let rowError = "";
      for (const { colIdx, subjectId, max } of subjectColMap) {
        const raw = ((_e = row[colIdx]) == null ? void 0 : _e.trim()) ?? "";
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
      ue.error("No valid rows to import.");
      return;
    }
    const newMarks = { ...marks };
    const admMap = new Map(
      students.map((s) => [s.admNo.trim().toLowerCase(), s])
    );
    for (const row of validRows) {
      const student = admMap.get(row.admNo.toLowerCase());
      if (!student) continue;
      newMarks[student.id] = { ...newMarks[student.id] ?? {}, ...row.marks };
    }
    setMarks(newMarks);
    setSaving(true);
    let successCount = 0;
    let failCount = 0;
    for (const row of validRows) {
      const student = admMap.get(row.admNo.toLowerCase());
      if (!student) continue;
      const rawMarks = selectedConfig.subjectConfigs.map((sc) => {
        var _a;
        return {
          subjectId: sc.subjectId,
          subjectName: sc.subjectName,
          marksObtained: ((_a = newMarks[student.id]) == null ? void 0 : _a[sc.subjectId]) ?? 0,
          maxMarks: sc.maxMarks,
          passingMarks: sc.passingMarks
        };
      });
      try {
        await saveMutation.mutateAsync({
          examConfigId: selectedConfig.id,
          sessionId,
          classId,
          studentId: student.id,
          rawMarks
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
      failCount > 0 ? `${failCount} failed` : null
    ].filter(Boolean).join(", ");
    if (failCount === 0 && skippedCount === 0) ue.success(msg);
    else ue.warning(msg);
    setImportPreview(null);
  }
  const isLoading = loadingConfigs || loadingStudents;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-5 max-w-full", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between flex-wrap gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg text-foreground", children: "Marks Entry" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Enter marks per student — grades computed in real-time" })
      ] }),
      selectedConfig && students.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            variant: "outline",
            size: "sm",
            onClick: handleDownloadTemplate,
            "data-ocid": "marks.download_template_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Table2, { size: 14, className: "mr-1.5" }),
              "Template"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            variant: "outline",
            size: "sm",
            onClick: handleExport,
            "data-ocid": "marks.export_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 14, className: "mr-1.5" }),
              "Export CSV"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              ref: fileInputRef,
              type: "file",
              accept: ".csv",
              className: "hidden",
              onChange: handleImportFile,
              "aria-label": "Import marks CSV"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              variant: "outline",
              size: "sm",
              onClick: () => {
                var _a;
                return (_a = fileInputRef.current) == null ? void 0 : _a.click();
              },
              "data-ocid": "marks.import_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FileUp, { size: 14, className: "mr-1.5" }),
                "Import CSV"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            onClick: handleSaveAll,
            disabled: saving,
            "data-ocid": "marks.save_all_button",
            children: [
              saving ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 14, className: "mr-1.5 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { size: 14, className: "mr-1.5" }),
              "Save All Marks"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium", children: "Class" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: classId,
            onValueChange: (v) => {
              setClassId(v);
              setExamConfigId("");
              setImportPreview(null);
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "w-40", "data-ocid": "marks.class.select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { className: "max-h-60 overflow-y-auto", children: CLASS_ORDER.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c, children: CLASS_LABELS[c] }, c)) })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium", children: "Exam" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: examConfigId,
            onValueChange: (v) => {
              setExamConfigId(v);
              setImportPreview(null);
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "w-52", "data-ocid": "marks.exam.select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select exam…" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: loadingConfigs ? /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "__loading__", disabled: true, children: "Loading…" }) : configs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "__none__", disabled: true, children: "No exams configured" }) : configs.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c.id, children: c.examName }, c.id)) })
            ]
          }
        )
      ] }),
      examConfigId && loadingMarks && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-end pb-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 12, className: "animate-spin" }),
        " Loading saved marks…"
      ] }) })
    ] }),
    importError && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 rounded-lg bg-destructive/10 border border-destructive/20 p-3 text-sm text-destructive", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 16, className: "shrink-0" }),
      importError,
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "ml-auto",
          onClick: () => setImportError(""),
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 14 })
        }
      )
    ] }),
    importPreview && selectedConfig && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl border border-border bg-card overflow-hidden",
        "data-ocid": "marks.import_preview",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3 border-b border-border bg-muted/30 flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground", children: "Import Preview" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                importPreview.filter((r) => !r.error).length,
                " valid ·",
                " ",
                importPreview.filter((r) => r.error).length,
                " with errors"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "ghost",
                  size: "sm",
                  onClick: () => setImportPreview(null),
                  "data-ocid": "marks.import_cancel_button",
                  children: "Cancel"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  size: "sm",
                  onClick: handleConfirmImport,
                  disabled: saving || importPreview.filter((r) => !r.error).length === 0,
                  "data-ocid": "marks.import_confirm_button",
                  children: [
                    saving ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 12, className: "mr-1 animate-spin" }) : null,
                    "Confirm Import"
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-auto max-h-64", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs border-collapse", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-muted/20 border-b border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-2 font-medium text-muted-foreground", children: "Adm No" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-2 font-medium text-muted-foreground", children: "Student" }),
              selectedConfig.subjectConfigs.map((sc) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "th",
                {
                  className: "text-center px-2 py-2 font-medium text-muted-foreground",
                  children: sc.subjectName
                },
                sc.subjectId
              )),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-2 font-medium text-muted-foreground", children: "Status" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: importPreview.map((row, ri) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                className: `border-b border-border last:border-0 ${row.error ? "bg-destructive/5" : ri % 2 === 0 ? "bg-background" : "bg-muted/10"}`,
                "data-ocid": `marks.import_row.${ri + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 font-mono", children: row.admNo }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2", children: row.studentName }),
                  selectedConfig.subjectConfigs.map((sc) => /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "text-center px-2 py-2", children: row.marks[sc.subjectId] !== void 0 ? row.marks[sc.subjectId] : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "—" }) }, sc.subjectId)),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2", children: row.error ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-destructive flex items-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 12 }),
                    row.error
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-emerald-600", children: "✓ OK" }) })
                ]
              },
              ri
            )) })
          ] }) })
        ]
      }
    ),
    isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full" })
    ] }),
    !isLoading && !examConfigId && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl border border-border bg-card p-8 text-center",
        "data-ocid": "marks.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ClipboardList,
            {
              size: 32,
              className: "mx-auto text-muted-foreground/40 mb-2"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Select a class and exam to enter marks." })
        ]
      }
    ),
    !isLoading && examConfigId && !selectedConfig && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-border bg-card p-8 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Exam config not found." }) }),
    !isLoading && selectedConfig && students.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "rounded-xl border border-border bg-card p-8 text-center",
        "data-ocid": "marks.no_students_state",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
          "No active students found in ",
          CLASS_LABELS[classId],
          " for session",
          " ",
          sessionId,
          "."
        ] })
      }
    ),
    !isLoading && selectedConfig && students.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-border bg-card overflow-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "table",
      {
        className: "w-full text-sm border-collapse",
        style: {
          minWidth: `${selectedConfig.subjectConfigs.length * 140 + 220}px`
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-muted/40 border-b border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-3 font-semibold text-muted-foreground whitespace-nowrap sticky left-0 bg-muted/40 z-10", children: "#" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-3 font-semibold text-foreground whitespace-nowrap sticky left-8 bg-muted/40 z-10 min-w-[160px]", children: "Student" }),
            selectedConfig.subjectConfigs.map((sc) => {
              const sv2 = getSubjectV2(sc);
              if (sv2 == null ? void 0 : sv2.hasParts) {
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "th",
                  {
                    colSpan: sv2.parts.length,
                    className: "text-center px-2 py-3 font-semibold text-foreground whitespace-nowrap min-w-[130px] border-l border-border",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: sc.subjectName }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 justify-center mt-0.5", children: sv2.parts.map((p, pi) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "span",
                        {
                          className: "text-[10px] font-normal text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 px-1 rounded",
                          children: [
                            p.partName,
                            " (",
                            p.fullMarks,
                            ")"
                          ]
                        },
                        `hdr-${sc.subjectId}-${pi}`
                      )) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs font-normal text-muted-foreground", children: [
                        "Combined: Max ",
                        sc.maxMarks,
                        " | Pass ",
                        sc.passingMarks
                      ] })
                    ]
                  },
                  sc.subjectId
                );
              }
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "th",
                {
                  className: "text-center px-2 py-3 font-semibold text-foreground whitespace-nowrap min-w-[130px]",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: sc.subjectName }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs font-normal text-muted-foreground", children: [
                      "Max ",
                      sc.maxMarks,
                      " | Pass ",
                      sc.passingMarks
                    ] })
                  ]
                },
                sc.subjectId
              );
            }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center px-3 py-3 font-semibold text-foreground whitespace-nowrap min-w-[100px]", children: "Total" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center px-3 py-3 font-semibold text-foreground whitespace-nowrap min-w-[80px]", children: "Grade" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: students.map((student, si) => {
            const totalObtained = selectedConfig.subjectConfigs.reduce(
              (sum, sc) => {
                const sv2 = getSubjectV2(sc);
                if (sv2 == null ? void 0 : sv2.hasParts) {
                  return sum + sv2.parts.reduce(
                    (psum, _p, idx) => {
                      var _a;
                      return psum + (((_a = marks[student.id]) == null ? void 0 : _a[partKey(sc.subjectId, idx)]) ?? 0);
                    },
                    0
                  );
                }
                return sum + getMarks(student.id, sc.subjectId);
              },
              0
            );
            const totalMax = selectedConfig.subjectConfigs.reduce(
              (sum, sc) => sum + sc.maxMarks,
              0
            );
            const { grade } = calcGrade(totalObtained, totalMax);
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                className: `border-b border-border last:border-0 ${si % 2 === 0 ? "bg-background" : "bg-muted/10"}`,
                "data-ocid": `marks.row.${si + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-xs text-muted-foreground sticky left-0 bg-inherit z-[5]", children: si + 1 }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-3 py-2 sticky left-8 bg-inherit z-[5]", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground text-xs", children: student.fullName }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: student.admNo })
                  ] }),
                  selectedConfig.subjectConfigs.flatMap((sc, ci) => {
                    const sv2 = getSubjectV2(sc);
                    if (sv2 == null ? void 0 : sv2.hasParts) {
                      return sv2.parts.map((part, pi) => {
                        var _a;
                        const key0 = partKey(sc.subjectId, pi);
                        const val2 = ((_a = marks[student.id]) == null ? void 0 : _a[key0]) ?? 0;
                        const over2 = val2 > part.fullMarks;
                        return /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "td",
                          {
                            className: "px-2 py-1.5 text-center border-l border-border/50",
                            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-0.5", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] text-amber-600 dark:text-amber-400 font-medium", children: part.partName }),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative group", children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  Input,
                                  {
                                    type: "number",
                                    min: 0,
                                    max: part.fullMarks,
                                    value: val2 === 0 ? "" : val2,
                                    onChange: (e) => {
                                      const n = Math.max(
                                        0,
                                        Number(e.target.value) || 0
                                      );
                                      setMark(student.id, key0, n);
                                    },
                                    className: `h-7 w-14 text-center text-xs ${over2 ? "border-destructive ring-1 ring-destructive bg-destructive/5" : ""}`,
                                    placeholder: "0",
                                    "aria-invalid": over2,
                                    "aria-label": `${sc.subjectName} ${part.partName} marks for ${student.fullName}`,
                                    "data-ocid": `marks.cell.${si + 1}.${ci + 1}.part${pi + 1}`
                                  }
                                ),
                                over2 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-full left-1/2 -translate-x-1/2 mb-1 bg-destructive text-destructive-foreground text-[10px] rounded px-1.5 py-0.5 whitespace-nowrap pointer-events-none z-20 opacity-0 group-focus-within:opacity-100 group-hover:opacity-100 transition-opacity", children: [
                                  "Max ",
                                  part.fullMarks
                                ] })
                              ] })
                            ] })
                          },
                          `${sc.subjectId}-p${pi}`
                        );
                      });
                    }
                    const val = getMarks(student.id, sc.subjectId);
                    const over = isOverMax(
                      student.id,
                      sc.subjectId,
                      sc.maxMarks
                    );
                    return [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "td",
                        {
                          className: "px-2 py-1.5 text-center",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 justify-center", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative group", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                Input,
                                {
                                  type: "number",
                                  min: 0,
                                  max: sc.maxMarks,
                                  value: val === 0 ? "" : val,
                                  onChange: (e) => {
                                    const n = Math.max(
                                      0,
                                      Number(e.target.value) || 0
                                    );
                                    setMark(student.id, sc.subjectId, n);
                                  },
                                  className: `h-7 w-16 text-center text-xs ${over ? "border-destructive ring-1 ring-destructive bg-destructive/5" : ""}`,
                                  placeholder: "0",
                                  "aria-invalid": over,
                                  "aria-label": `${sc.subjectName} marks for ${student.fullName}`,
                                  "data-ocid": `marks.cell.${si + 1}.${ci + 1}`
                                }
                              ),
                              over && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-full left-1/2 -translate-x-1/2 mb-1 bg-destructive text-destructive-foreground text-[10px] rounded px-1.5 py-0.5 whitespace-nowrap pointer-events-none z-20 opacity-0 group-focus-within:opacity-100 group-hover:opacity-100 transition-opacity", children: [
                                "Cannot exceed max ",
                                sc.maxMarks
                              ] })
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(GradeBadge, { obtained: val, max: sc.maxMarks })
                          ] })
                        },
                        sc.subjectId
                      )
                    ];
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-3 py-2 text-center whitespace-nowrap", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-sm", children: totalObtained }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground text-xs", children: [
                      "/",
                      totalMax
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `font-bold text-sm ${grade === "E" ? "text-destructive" : grade.startsWith("A") ? "text-emerald-600" : "text-foreground"}`,
                      children: grade
                    }
                  ) })
                ]
              },
              student.id
            );
          }) })
        ]
      }
    ) })
  ] });
}
function GradeCell$1({ grade }) {
  const colorMap = {
    A1: "bg-emerald-100 text-emerald-800",
    A2: "bg-green-100 text-green-800",
    B1: "bg-blue-100 text-blue-800",
    B2: "bg-sky-100 text-sky-800",
    C1: "bg-yellow-100 text-yellow-800",
    C2: "bg-amber-100 text-amber-800",
    D: "bg-orange-100 text-orange-800",
    E: "bg-red-100 text-red-800"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: `inline-flex items-center px-1.5 py-0.5 rounded text-xs font-bold ${colorMap[grade] ?? "bg-muted text-muted-foreground"}`,
      children: grade
    }
  );
}
function AcademicPerformanceTab() {
  const currentSession = useAppStore((s) => s.currentSession);
  const [sessionId, setSessionId] = reactExports.useState(currentSession);
  const [studentId, setStudentId] = reactExports.useState("");
  const [searchQ, setSearchQ] = reactExports.useState("");
  const { data: sessions = [] } = useSessions();
  const { data: allStudents = [], isLoading: loadingStudents } = useStudents();
  const { data: report, isLoading: loadingReport } = useGetAcademicPerformanceReport(studentId, sessionId);
  const student = allStudents.find((s) => s.id === studentId);
  const filteredStudents = reactExports.useMemo(() => {
    const q = searchQ.trim().toLowerCase();
    if (!q) return allStudents.slice(0, 50);
    return allStudents.filter(
      (s) => s.fullName.toLowerCase().includes(q) || s.admNo.toLowerCase().includes(q)
    ).slice(0, 20);
  }, [allStudents, searchQ]);
  const allSubjects = reactExports.useMemo(() => {
    if (!report) return [];
    const seen = /* @__PURE__ */ new Set();
    const names = [];
    for (const exam of report.examSummaries) {
      for (const sm of exam.subjectMarks) {
        if (!seen.has(sm.subjectName)) {
          seen.add(sm.subjectName);
          names.push(sm.subjectName);
        }
      }
    }
    return names;
  }, [report]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-5 max-w-full", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between flex-wrap gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg text-foreground", children: "Academic Performance Report" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Year-end combined report across all exams" })
      ] }),
      report && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "outline",
          size: "sm",
          onClick: () => window.print(),
          "data-ocid": "academic.print_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { size: 14, className: "mr-1.5" }),
            " Print"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium", children: "Session" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: sessionId, onValueChange: setSessionId, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "w-36", "data-ocid": "academic.session.select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: sessions.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: s, children: s }, s)) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1 flex-1 min-w-[200px]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium", children: "Student" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              className: "flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
              placeholder: "Search by name or admission no…",
              value: searchQ,
              onChange: (e) => setSearchQ(e.target.value),
              "data-ocid": "academic.student_search.input"
            }
          ),
          searchQ && filteredStudents.length > 0 && !studentId && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-full left-0 right-0 z-50 mt-1 rounded-md border border-border bg-popover shadow-md max-h-60 overflow-auto", children: filteredStudents.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              className: "w-full text-left px-3 py-2 text-sm hover:bg-muted/50 flex items-center justify-between",
              onClick: () => {
                setStudentId(s.id);
                setSearchQ(s.fullName);
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: s.fullName }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                  s.admNo,
                  " ·",
                  " ",
                  CLASS_LABELS[s.classLevel] ?? s.classLevel
                ] })
              ]
            },
            s.id
          )) })
        ] })
      ] }),
      studentId && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-end", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "ghost",
          size: "sm",
          onClick: () => {
            setStudentId("");
            setSearchQ("");
          },
          "data-ocid": "academic.clear_button",
          children: "Clear"
        }
      ) })
    ] }),
    student && report && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-4 flex items-center justify-between gap-4 flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 overflow-hidden", children: student.photoUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: student.photoUrl,
            alt: student.fullName,
            className: "w-full h-full object-cover"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChartNoAxesColumn, { size: 20, className: "text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground", children: student.fullName }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
            CLASS_LABELS[student.classLevel] ?? student.classLevel,
            " ",
            "· Adm: ",
            student.admNo
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Overall %" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-bold text-foreground text-lg", children: [
            report.combinedPercentage.toFixed(1),
            "%"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Grade" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground text-lg", children: report.combinedGrade })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Session" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground", children: sessionId })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1", children: report.overallPassed ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 18, className: "text-emerald-500" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "default", children: "PASS" })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { size: 18, className: "text-red-500" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "destructive", children: "FAIL" })
        ] }) })
      ] })
    ] }),
    (loadingStudents || studentId && loadingReport) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 w-full" })
    ] }),
    !studentId && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl border border-border bg-card p-8 text-center",
        "data-ocid": "academic.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ChartNoAxesColumn,
            {
              size: 32,
              className: "mx-auto text-muted-foreground/40 mb-2"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Search and select a student to view their academic performance report." })
        ]
      }
    ),
    studentId && !loadingReport && !report && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "rounded-xl border border-border bg-card p-8 text-center",
        "data-ocid": "academic.no_report_state",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
          "No academic performance data found for session ",
          sessionId,
          "."
        ] })
      }
    ),
    studentId && !loadingReport && report && report.examSummaries.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "rounded-xl border border-border bg-card p-8 text-center",
        "data-ocid": "academic.no_exams_state",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No exams found in the report. Enter marks first via the Marks Entry tab." })
      }
    ),
    report && report.examSummaries.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl border border-border bg-card overflow-hidden print:border-black",
        "data-ocid": "academic.report.table",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border-b border-border px-5 py-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-bold text-foreground font-display", children: [
              "Academic Performance — Session ",
              sessionId
            ] }),
            student && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
              student.fullName,
              " ·",
              " ",
              CLASS_LABELS[student.classLevel] ?? student.classLevel,
              " ",
              "· Adm: ",
              student.admNo
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "table",
            {
              className: "w-full text-sm border-collapse",
              style: {
                minWidth: `${report.examSummaries.length * 120 + 180}px`
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-muted/30 border-b border-border", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-semibold text-foreground sticky left-0 bg-muted/30 z-10", children: "Subject" }),
                  report.examSummaries.map((exam) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "th",
                    {
                      className: "text-center px-3 py-3 font-semibold text-foreground whitespace-nowrap min-w-[110px]",
                      children: exam.examName
                    },
                    exam.examConfigId
                  )),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center px-3 py-3 font-semibold text-foreground whitespace-nowrap min-w-[100px]", children: "Final" })
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: allSubjects.map((subjectName, si) => {
                  const allMarks = report.examSummaries.map((exam) => {
                    const sm = exam.subjectMarks.find(
                      (s) => s.subjectName === subjectName
                    );
                    return sm ?? null;
                  });
                  const validMarks = allMarks.filter(Boolean);
                  const finalObtained = validMarks.reduce(
                    (sum, sm) => sum + ((sm == null ? void 0 : sm.marksObtained) ?? 0),
                    0
                  );
                  const finalMax = validMarks.reduce(
                    (sum, sm) => sum + ((sm == null ? void 0 : sm.maxMarks) ?? 0),
                    0
                  );
                  const { grade: finalGrade } = calcGrade(
                    finalObtained,
                    finalMax
                  );
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "tr",
                    {
                      className: `border-b border-border last:border-0 ${si % 2 === 0 ? "bg-background" : "bg-muted/10"}`,
                      "data-ocid": `academic.subject.${si + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 font-medium text-foreground sticky left-0 bg-inherit z-[5]", children: subjectName }),
                        allMarks.map((sm, ei) => (
                          // biome-ignore lint/suspicious/noArrayIndexKey: exam columns are ordered and stable
                          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "text-center px-3 py-2", children: sm ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-0.5", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-foreground", children: [
                              sm.marksObtained,
                              "/",
                              sm.maxMarks
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              GradeCell$1,
                              {
                                grade: sm.grade || calcGrade(sm.marksObtained, sm.maxMarks).grade
                              }
                            )
                          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/40 text-xs", children: "—" }) }, ei)
                        )),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "text-center px-3 py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-0.5", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-bold text-foreground", children: [
                            finalObtained,
                            "/",
                            finalMax
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(GradeCell$1, { grade: finalGrade })
                        ] }) })
                      ]
                    },
                    subjectName
                  );
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("tfoot", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-muted/20 border-t-2 border-border", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 font-bold text-foreground sticky left-0 bg-muted/20 z-[5]", children: "Overall" }),
                  report.examSummaries.map((exam) => {
                    const { grade } = calcGrade(
                      exam.subjectMarks.reduce(
                        (s, m) => s + m.marksObtained,
                        0
                      ),
                      exam.subjectMarks.reduce((s, m) => s + m.maxMarks, 0)
                    );
                    return /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "td",
                      {
                        className: "text-center px-3 py-2.5",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-0.5", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-bold text-sm text-foreground", children: [
                            exam.percentage.toFixed(1),
                            "%"
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(GradeCell$1, { grade: exam.overallGrade || grade })
                        ] })
                      },
                      exam.examConfigId
                    );
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "text-center px-3 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-bold text-foreground", children: [
                      report.combinedPercentage.toFixed(1),
                      "%"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(GradeCell$1, { grade: report.combinedGrade }),
                    report.overallPassed ? /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "default", className: "text-xs", children: "PASS" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "destructive", className: "text-xs", children: "FAIL" })
                  ] }) })
                ] }) })
              ]
            }
          ) })
        ]
      }
    )
  ] });
}
const EXAM_PRESETS = [
  "Quarterly",
  "Half Yearly",
  "Annual",
  "Unit Test",
  "Pre-Board"
];
function blankSubject() {
  return {
    id: generateId(),
    subjectId: generateId(),
    subjectName: "",
    maxMarks: 100,
    passingMarks: 33
  };
}
function blankDraft(classId = "Class10") {
  return {
    id: generateId(),
    examName: "",
    classId,
    subjects: [],
    includeInCombined: true,
    weightage: 100
  };
}
function mapSubjectV2ToDraft(s) {
  return {
    id: generateId(),
    subjectId: s.id,
    subjectName: s.name,
    maxMarks: s.hasParts ? s.parts.reduce((sum, p) => sum + p.fullMarks, 0) : 100,
    passingMarks: s.hasParts ? s.parts.reduce((sum, p) => sum + p.passMarks, 0) : 33,
    hasParts: s.hasParts,
    parts: s.hasParts ? s.parts : void 0
  };
}
function ExamConfigTab() {
  const sessionId = useAppStore((s) => s.currentSession);
  const { data: configs = [], isLoading } = useGetAllExamConfigs(sessionId);
  const saveMutation = useSaveExamConfig();
  const deleteMutation = useDeleteExamConfig();
  const [draft, setDraft] = reactExports.useState(null);
  const [expandedId, setExpandedId] = reactExports.useState(null);
  const [expandedPartRows, setExpandedPartRows] = reactExports.useState(
    /* @__PURE__ */ new Set()
  );
  const { data: classSubjectsData = [], isFetching: fetchingSubjects } = useGetSubjectsForClassLevel((draft == null ? void 0 : draft.classId) ?? "");
  const [lastLoadedClassId, setLastLoadedClassId] = reactExports.useState("");
  reactExports.useEffect(() => {
    if (!draft) return;
    if (draft.classId === lastLoadedClassId) return;
    if (fetchingSubjects) return;
    setLastLoadedClassId(draft.classId);
    if (classSubjectsData.length > 0) {
      setDraft(
        (d) => d ? { ...d, subjects: classSubjectsData.map(mapSubjectV2ToDraft) } : d
      );
    } else {
      setDraft(
        (d) => d && d.subjects.length === 0 ? { ...d, subjects: [blankSubject()] } : d
      );
    }
  }, [classSubjectsData, draft, fetchingSubjects, lastLoadedClassId]);
  function openNew() {
    setLastLoadedClassId("");
    setDraft(blankDraft("Class10"));
  }
  function togglePartRow(id) {
    setExpandedPartRows((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }
  function addSubject() {
    if (!draft) return;
    setDraft(
      (d) => d ? { ...d, subjects: [...d.subjects, blankSubject()] } : d
    );
  }
  function removeSubject(id) {
    if (!draft) return;
    setDraft(
      (d) => d ? { ...d, subjects: d.subjects.filter((s) => s.id !== id) } : d
    );
  }
  function updateSubject(id, field, value) {
    if (!draft) return;
    setDraft(
      (d) => d ? {
        ...d,
        subjects: d.subjects.map(
          (s) => s.id === id ? { ...s, [field]: value } : s
        )
      } : d
    );
  }
  async function handleSave() {
    if (!draft) return;
    if (!draft.examName.trim()) {
      ue.error("Enter an exam name.");
      return;
    }
    if (draft.subjects.length === 0) {
      ue.error("Add at least one subject.");
      return;
    }
    if (draft.subjects.some((s) => !s.subjectName.trim())) {
      ue.error("All subjects need a name.");
      return;
    }
    try {
      await saveMutation.mutateAsync({
        examName: draft.examName,
        sessionId,
        classId: draft.classId,
        subjectConfigs: draft.subjects.map((s) => ({
          subjectId: s.subjectId,
          subjectName: s.subjectName,
          maxMarks: s.maxMarks,
          passingMarks: s.passingMarks
        })),
        includeInCombined: draft.includeInCombined,
        weightage: draft.weightage
      });
      ue.success("Exam configuration saved!");
      setDraft(null);
    } catch (e) {
      ue.error(e instanceof Error ? e.message : "Failed to save.");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6 max-w-5xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg text-foreground", children: "Exam Configuration" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Define exam names, classes, and subject marks" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { size: "sm", onClick: openNew, "data-ocid": "exam.config.add_button", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 14, className: "mr-1.5" }),
        " New Exam Config"
      ] })
    ] }),
    draft && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl border border-primary/40 bg-card p-5 space-y-4",
        "data-ocid": "exam.config.form",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm font-display", children: "New Exam Configuration" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                className: "size-7",
                onClick: () => setDraft(null),
                "data-ocid": "exam.config.cancel_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 14 })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
                "Exam Name ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    value: draft.examName,
                    onChange: (e) => setDraft(
                      (d) => d ? { ...d, examName: e.target.value } : d
                    ),
                    placeholder: "e.g. Quarterly Exam",
                    "data-ocid": "exam.config.name.input"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Select,
                  {
                    onValueChange: (v) => setDraft((d) => d ? { ...d, examName: v } : d),
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        SelectTrigger,
                        {
                          className: "w-36 shrink-0",
                          "data-ocid": "exam.config.preset.select",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Presets" })
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: EXAM_PRESETS.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: p, children: p }, p)) })
                    ]
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
                "Class ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: draft.classId,
                  onValueChange: (v) => setDraft((d) => d ? { ...d, classId: v } : d),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "exam.config.class.select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { className: "max-h-60 overflow-y-auto", children: CLASS_ORDER.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c, children: CLASS_LABELS[c] }, c)) })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Weightage (%)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  type: "number",
                  min: 1,
                  max: 100,
                  value: draft.weightage,
                  onChange: (e) => setDraft(
                    (d) => d ? { ...d, weightage: Number(e.target.value) } : d
                  ),
                  "data-ocid": "exam.config.weightage.input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-end gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "label",
              {
                className: "flex items-center gap-2 cursor-pointer text-sm text-foreground",
                "data-ocid": "exam.config.combined.checkbox",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: draft.includeInCombined,
                      onChange: (e) => setDraft(
                        (d) => d ? { ...d, includeInCombined: e.target.checked } : d
                      ),
                      className: "accent-primary"
                    }
                  ),
                  "Include in Academic Performance Report"
                ]
              }
            ) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-sm flex items-center gap-2", children: [
                "Subjects & Marks",
                fetchingSubjects && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  LoaderCircle,
                  {
                    size: 12,
                    className: "animate-spin text-muted-foreground"
                  }
                ),
                classSubjectsData.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-emerald-600 font-normal", children: [
                  "Auto-loaded ",
                  classSubjectsData.length,
                  " subjects"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "sm",
                  variant: "outline",
                  onClick: addSubject,
                  "data-ocid": "exam.config.add_subject_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 13, className: "mr-1" }),
                    " Add Subject"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg border border-border overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-muted/40 border-b border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-2 font-medium text-muted-foreground", children: "Subject Name" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center px-3 py-2 font-medium text-muted-foreground w-28", children: "Max Marks" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center px-3 py-2 font-medium text-muted-foreground w-28", children: "Pass Marks" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "w-10" })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: draft.subjects.map((s, i) => {
                var _a, _b;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "tr",
                    {
                      className: "border-b border-border",
                      "data-ocid": `exam.config.subject.row.${i + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                          s.hasParts && /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "button",
                            {
                              type: "button",
                              onClick: () => togglePartRow(s.id),
                              className: "text-primary hover:text-primary/80 shrink-0",
                              title: "View parts",
                              "aria-label": "Toggle parts",
                              children: expandedPartRows.has(s.id) ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { size: 12 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 12 })
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Input,
                            {
                              value: s.subjectName,
                              onChange: (e) => updateSubject(
                                s.id,
                                "subjectName",
                                e.target.value
                              ),
                              placeholder: "e.g. Mathematics",
                              className: "h-7 text-xs",
                              "data-ocid": `exam.config.subject.name.${i + 1}`
                            }
                          ),
                          s.hasParts && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300 px-1.5 py-0.5 rounded font-medium whitespace-nowrap", children: [
                            ((_a = s.parts) == null ? void 0 : _a.length) ?? 0,
                            " parts"
                          ] })
                        ] }) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Input,
                          {
                            type: "number",
                            min: 1,
                            value: s.maxMarks,
                            onChange: (e) => updateSubject(
                              s.id,
                              "maxMarks",
                              Number(e.target.value)
                            ),
                            className: "h-7 text-xs text-center",
                            disabled: s.hasParts,
                            title: s.hasParts ? "Combined from parts" : void 0,
                            "data-ocid": `exam.config.subject.maxmarks.${i + 1}`
                          }
                        ) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Input,
                          {
                            type: "number",
                            min: 0,
                            value: s.passingMarks,
                            onChange: (e) => updateSubject(
                              s.id,
                              "passingMarks",
                              Number(e.target.value)
                            ),
                            className: "h-7 text-xs text-center",
                            disabled: s.hasParts,
                            title: s.hasParts ? "Combined from parts" : void 0,
                            "data-ocid": `exam.config.subject.passmarks.${i + 1}`
                          }
                        ) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Button,
                          {
                            variant: "ghost",
                            size: "icon",
                            className: "size-6 text-destructive hover:text-destructive",
                            onClick: () => removeSubject(s.id),
                            "data-ocid": `exam.config.subject.delete.${i + 1}`,
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 11 })
                          }
                        ) })
                      ]
                    },
                    s.id
                  ),
                  s.hasParts && expandedPartRows.has(s.id) && ((_b = s.parts) == null ? void 0 : _b.map((part, pi) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "tr",
                    {
                      className: "border-b border-border bg-amber-50/50 dark:bg-amber-900/10",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-1.5 pl-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-amber-700 dark:text-amber-300 font-medium", children: [
                          "↳ ",
                          part.partName
                        ] }) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-1.5 text-center text-xs text-muted-foreground", children: part.fullMarks }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-1.5 text-center text-xs text-muted-foreground", children: part.passMarks }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", {})
                      ]
                    },
                    `${s.id}-part-${pi}`
                  )))
                ] });
              }) })
            ] }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: handleSave,
              disabled: saveMutation.isPending,
              "data-ocid": "exam.config.save_button",
              children: [
                saveMutation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 14, className: "mr-1.5 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { size: 14, className: "mr-1.5" }),
                "Save Configuration"
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/30 border-b border-border px-5 py-3 flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground font-display text-sm", children: "Saved Exam Configurations" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", children: configs.length })
      ] }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full" })
      ] }) : configs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-8 text-center", "data-ocid": "exam.config.empty_state", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          BookOpen,
          {
            size: 32,
            className: "mx-auto text-muted-foreground/40 mb-2"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No exam configs yet. Create one above." })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: configs.map((cfg, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": `exam.config.item.${i + 1}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "w-full px-5 py-3 flex items-center justify-between gap-4 hover:bg-muted/10 cursor-pointer text-left",
            onClick: () => setExpandedId(expandedId === cfg.id ? null : cfg.id),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-8 rounded-md bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { size: 15, className: "text-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground truncate", children: cfg.examName }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                    CLASS_LABELS[cfg.classId] ?? cfg.classId,
                    " ",
                    "· ",
                    cfg.subjectConfigs.length,
                    " subjects · Session",
                    " ",
                    cfg.sessionId
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
                cfg.includeInCombined && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-xs", children: "Combined" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "ghost",
                    size: "icon",
                    className: "size-7 text-destructive hover:text-destructive",
                    onClick: (e) => {
                      e.stopPropagation();
                      deleteMutation.mutateAsync(cfg.id).then(() => ue.success("Deleted.")).catch(() => ue.error("Delete failed."));
                    },
                    "data-ocid": `exam.config.delete.${i + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 13 })
                  }
                ),
                expandedId === cfg.id ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { size: 14, className: "text-muted-foreground" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                  ChevronDown,
                  {
                    size: 14,
                    className: "text-muted-foreground"
                  }
                )
              ] })
            ]
          }
        ),
        expandedId === cfg.id && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs border border-border rounded-lg overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-muted/30", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-2 font-medium text-muted-foreground", children: "Subject" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center px-3 py-2 font-medium text-muted-foreground", children: "Max Marks" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center px-3 py-2 font-medium text-muted-foreground", children: "Pass Marks" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: cfg.subjectConfigs.map((sc) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              className: "border-t border-border",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-1.5", children: sc.subjectName }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "text-center px-3 py-1.5", children: sc.maxMarks }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "text-center px-3 py-1.5", children: sc.passingMarks })
              ]
            },
            sc.subjectId
          )) })
        ] }) })
      ] }, cfg.id)) })
    ] })
  ] });
}
const CO_SCHOLASTIC_ACTIVITIES = [
  "Discipline",
  "Physical Training",
  "Sports",
  "Conversation",
  "Musical Activity",
  "Drawing / Art"
];
const GRADING_SCALE = [
  { grade: "A1", range: "91-100", label: "Outstanding" },
  { grade: "A2", range: "81-90", label: "Excellent" },
  { grade: "B1", range: "71-80", label: "Very Good" },
  { grade: "B2", range: "61-70", label: "Good" },
  { grade: "C1", range: "51-60", label: "Average" },
  { grade: "C2", range: "41-50", label: "Satisfactory" },
  { grade: "D", range: "33-40", label: "Needs Improvement" },
  { grade: "E", range: "32 & Below", label: "Fail" }
];
function gradeColorStyle(grade) {
  const map = {
    A1: { backgroundColor: "#1a3a8f", color: "#fff", fontWeight: 700 },
    A2: { backgroundColor: "#2563eb", color: "#fff", fontWeight: 700 },
    B1: { backgroundColor: "#16a34a", color: "#fff", fontWeight: 700 },
    B2: { backgroundColor: "#22c55e", color: "#fff", fontWeight: 700 },
    C1: { backgroundColor: "#ca8a04", color: "#fff", fontWeight: 700 },
    C2: { backgroundColor: "#f59e0b", color: "#000", fontWeight: 700 },
    D: { backgroundColor: "#f97316", color: "#fff", fontWeight: 700 },
    E: { backgroundColor: "#dc2626", color: "#fff", fontWeight: 700 },
    // Co-Scholastic A/B/C
    A: { backgroundColor: "#16a34a", color: "#fff", fontWeight: 700 },
    B: { backgroundColor: "#ca8a04", color: "#fff", fontWeight: 700 },
    C: { backgroundColor: "#dc2626", color: "#fff", fontWeight: 700 }
  };
  return map[grade] ?? { backgroundColor: "#f3f4f6", color: "#374151" };
}
function PSMResultCard({
  result,
  studentName,
  admNo,
  className,
  section,
  rollNo,
  fatherName,
  motherName,
  address,
  photoUrl,
  schoolName,
  schoolAddress,
  schoolLogoUrl,
  sessionId,
  allTermResults = []
}) {
  const terms = allTermResults.length > 0 ? allTermResults : [result];
  const subjectNames = [];
  const seenSubjects = /* @__PURE__ */ new Set();
  for (const term of terms) {
    for (const sm of term.subjectMarks) {
      if (!seenSubjects.has(sm.subjectName)) {
        seenSubjects.add(sm.subjectName);
        subjectNames.push(sm.subjectName);
      }
    }
  }
  if (subjectNames.length === 0) {
    for (const sm of result.subjectMarks) {
      if (!seenSubjects.has(sm.subjectName)) {
        seenSubjects.add(sm.subjectName);
        subjectNames.push(sm.subjectName);
      }
    }
  }
  function getSubjectMark(termResult, subjectName) {
    return termResult.subjectMarks.find((sm) => sm.subjectName === subjectName);
  }
  function getFinalAssessment(subjectName) {
    const validMarks = terms.map((t) => getSubjectMark(t, subjectName)).filter(Boolean);
    const obtained = validMarks.reduce(
      (sum, sm) => sum + ((sm == null ? void 0 : sm.marksObtained) ?? 0),
      0
    );
    const max = validMarks.reduce((sum, sm) => sum + ((sm == null ? void 0 : sm.maxMarks) ?? 0), 0);
    const { grade } = calcGrade(obtained, max);
    return { obtained, max, grade };
  }
  function getTermTotal(termResult) {
    return {
      obtained: termResult.totalObtained,
      max: termResult.totalMax
    };
  }
  const finalTotalObtained = terms.reduce((s, t) => s + t.totalObtained, 0);
  const finalTotalMax = terms.reduce((s, t) => s + t.totalMax, 0);
  const { grade: finalOverallGrade } = calcGrade(
    finalTotalObtained,
    finalTotalMax
  );
  const isPassed = terms.every((t) => t.overallPassed);
  const coScholasticGrades = {};
  for (const act of CO_SCHOLASTIC_ACTIVITIES) {
    coScholasticGrades[act] = terms.map(() => "B");
  }
  const examLabel = result.examName;
  const tableStyle = {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: "11px"
  };
  const thStyle = {
    border: "1px solid #555",
    padding: "4px 6px",
    textAlign: "center",
    backgroundColor: "#1e293b",
    color: "#fff",
    fontWeight: 700,
    fontSize: "10px"
  };
  const tdStyle = {
    border: "1px solid #555",
    padding: "4px 6px",
    textAlign: "center",
    fontSize: "10.5px"
  };
  const tdLeftStyle = {
    ...tdStyle,
    textAlign: "left",
    fontWeight: 500
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      style: {
        fontFamily: "'Arial', 'DejaVu Sans', sans-serif",
        width: "210mm",
        minHeight: "297mm",
        padding: "10mm 12mm",
        backgroundColor: "#fff",
        color: "#000",
        boxSizing: "border-box",
        position: "relative"
      },
      className: "psm-result-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              gap: "12px",
              borderBottom: "3px double #8B0000",
              paddingBottom: "8px",
              marginBottom: "6px"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    width: 60,
                    height: 60,
                    flexShrink: 0,
                    borderRadius: "50%",
                    overflow: "hidden",
                    border: "2px solid #8B0000",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "#fff5f5"
                  },
                  children: schoolLogoUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: schoolLogoUrl,
                      alt: "School Logo",
                      style: { width: "100%", height: "100%", objectFit: "cover" }
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 22, color: "#8B0000", fontWeight: 900 }, children: (schoolName ?? "S").charAt(0) })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1, textAlign: "center" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    style: {
                      fontSize: 20,
                      fontWeight: 900,
                      color: "#8B0000",
                      letterSpacing: "0.5px",
                      textTransform: "uppercase"
                    },
                    children: schoolName
                  }
                ),
                schoolAddress && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 10, color: "#555", marginTop: 2 }, children: schoolAddress })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    width: 56,
                    height: 68,
                    border: "1px solid #999",
                    flexShrink: 0,
                    overflow: "hidden",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "#f9fafb",
                    fontSize: 10,
                    color: "#999",
                    textAlign: "center"
                  },
                  children: photoUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: photoUrl,
                      alt: studentName,
                      style: { width: "100%", height: "100%", objectFit: "cover" }
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Photo" })
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              textAlign: "center",
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: "0.5px",
              backgroundColor: "#1e293b",
              color: "#fff",
              padding: "4px 0",
              marginBottom: 6,
              textTransform: "uppercase"
            },
            children: [
              "Record of Academic Performance ",
              sessionId,
              examLabel && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  style: {
                    fontSize: 10,
                    fontWeight: 400,
                    marginLeft: 8,
                    opacity: 0.85
                  },
                  children: [
                    "— ",
                    examLabel
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("table", { style: { ...tableStyle, marginBottom: 6 }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "td",
              {
                style: {
                  ...tdLeftStyle,
                  width: "15%",
                  backgroundColor: "#f1f5f9"
                },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Reg. No." })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { ...tdLeftStyle, width: "22%" }, children: admNo }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "td",
              {
                style: {
                  ...tdLeftStyle,
                  width: "15%",
                  backgroundColor: "#f1f5f9"
                },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Name of Student" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { ...tdLeftStyle, width: "28%" }, children: studentName }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "td",
              {
                style: {
                  ...tdLeftStyle,
                  width: "8%",
                  backgroundColor: "#f1f5f9"
                },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Roll No." })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { ...tdLeftStyle, width: "12%" }, children: rollNo ?? "—" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { ...tdLeftStyle, backgroundColor: "#f1f5f9" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Class" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { style: tdLeftStyle, children: [
              className,
              section ? ` - ${section}` : ""
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { ...tdLeftStyle, backgroundColor: "#f1f5f9" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Father's Name" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: tdLeftStyle, children: fatherName ?? "—" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { ...tdLeftStyle, backgroundColor: "#f1f5f9" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Mother's Name" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: tdLeftStyle, children: motherName ?? "—" })
          ] }),
          address && /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { ...tdLeftStyle, backgroundColor: "#f1f5f9" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Address" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 5, style: tdLeftStyle, children: address })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { style: { ...tableStyle, marginBottom: 2 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("thead", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "th",
                {
                  rowSpan: 2,
                  style: {
                    ...thStyle,
                    textAlign: "left",
                    width: "22%",
                    verticalAlign: "middle",
                    backgroundColor: "#8B0000"
                  },
                  children: "SCHOLASTIC AREA"
                }
              ),
              terms.map((term) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "th",
                {
                  colSpan: 2,
                  style: {
                    ...thStyle,
                    backgroundColor: "#1e3a5f"
                  },
                  children: term.examName.toUpperCase()
                },
                term.id
              )),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { colSpan: 3, style: { ...thStyle, backgroundColor: "#1a5c2a" }, children: "FINAL ASSESSMENT" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
              terms.map((term) => /* @__PURE__ */ jsxRuntimeExports.jsxs(React.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    style: {
                      ...thStyle,
                      backgroundColor: "#2d4a7a",
                      fontSize: 9
                    },
                    children: "Max M."
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    style: {
                      ...thStyle,
                      backgroundColor: "#2d4a7a",
                      fontSize: 9
                    },
                    children: "Obtain"
                  }
                )
              ] }, `sub-${term.id}`)),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: { ...thStyle, backgroundColor: "#1e7a36", fontSize: 9 }, children: "Max" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: { ...thStyle, backgroundColor: "#1e7a36", fontSize: 9 }, children: "Obtain" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: { ...thStyle, backgroundColor: "#1e7a36", fontSize: 9 }, children: "Grade" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
            subjectNames.map((subj, si) => {
              const final = getFinalAssessment(subj);
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "tr",
                {
                  style: { backgroundColor: si % 2 === 0 ? "#fff" : "#f8fafc" },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: tdLeftStyle, children: subj }),
                    terms.map((term) => {
                      const sm = getSubjectMark(term, subj);
                      return /* @__PURE__ */ jsxRuntimeExports.jsxs(React.Fragment, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: tdStyle, children: (sm == null ? void 0 : sm.maxMarks) ?? "—" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: tdStyle, children: (sm == null ? void 0 : sm.marksObtained) ?? "—" })
                      ] }, `${subj}-${term.id}`);
                    }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: tdStyle, children: final.max }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: tdStyle, children: final.obtained }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { ...tdStyle, padding: "2px" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        style: {
                          ...gradeColorStyle(final.grade),
                          display: "inline-block",
                          padding: "2px 6px",
                          borderRadius: 3,
                          fontSize: 10,
                          minWidth: 24,
                          textAlign: "center"
                        },
                        children: final.grade
                      }
                    ) })
                  ]
                },
                subj
              );
            }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { backgroundColor: "#e2e8f0", fontWeight: 700 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "td",
                {
                  style: {
                    ...tdLeftStyle,
                    fontWeight: 800,
                    backgroundColor: "#cbd5e1"
                  },
                  children: "TOTAL"
                }
              ),
              terms.map((term) => {
                const tot = getTermTotal(term);
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(React.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { ...tdStyle, fontWeight: 700 }, children: tot.max }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { ...tdStyle, fontWeight: 700 }, children: tot.obtained })
                ] }, `tot-${term.id}`);
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { ...tdStyle, fontWeight: 700 }, children: finalTotalMax }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { ...tdStyle, fontWeight: 700 }, children: finalTotalObtained }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { ...tdStyle, padding: "2px" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  style: {
                    ...gradeColorStyle(finalOverallGrade),
                    display: "inline-block",
                    padding: "2px 6px",
                    borderRadius: 3,
                    fontSize: 10,
                    minWidth: 24,
                    textAlign: "center"
                  },
                  children: finalOverallGrade
                }
              ) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              display: "flex",
              gap: "24px",
              alignItems: "center",
              padding: "5px 8px",
              border: "1px solid #555",
              borderTop: "none",
              marginBottom: 8,
              backgroundColor: "#f8fafc",
              fontSize: 11
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Total Marks:" }),
                " ",
                finalTotalMax
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Marks Obtained:" }),
                " ",
                finalTotalObtained
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Percentage:" }),
                " ",
                finalTotalMax > 0 ? (finalTotalObtained / finalTotalMax * 100).toFixed(1) : "0.0",
                "%"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Result:" }),
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    style: {
                      backgroundColor: isPassed ? "#16a34a" : "#dc2626",
                      color: "#fff",
                      padding: "1px 8px",
                      borderRadius: 3,
                      fontWeight: 700,
                      fontSize: 11
                    },
                    children: isPassed ? "PASS" : "FAIL"
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 8, marginBottom: 8 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { flex: 3 }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { style: tableStyle, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("thead", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "th",
                {
                  colSpan: 1 + terms.length,
                  style: {
                    ...thStyle,
                    backgroundColor: "#7B2D8B",
                    textAlign: "center",
                    fontSize: 11,
                    padding: "5px"
                  },
                  children: "Co-Scholastic Areas"
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "th",
                {
                  colSpan: 1 + terms.length,
                  style: {
                    ...thStyle,
                    backgroundColor: "#9c4cad",
                    fontWeight: 400,
                    fontSize: 9,
                    padding: "2px"
                  },
                  children: "3 Point Grading Scale (A, B, C)"
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    style: {
                      ...thStyle,
                      backgroundColor: "#6b21a8",
                      textAlign: "left"
                    },
                    children: "Activity"
                  }
                ),
                terms.map((term) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    style: { ...thStyle, backgroundColor: "#6b21a8" },
                    children: term.examName
                  },
                  `co-${term.id}`
                ))
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: CO_SCHOLASTIC_ACTIVITIES.map((act, ai) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                style: {
                  backgroundColor: ai % 2 === 0 ? "#fdf4ff" : "#f3e8ff"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: tdLeftStyle, children: act }),
                  terms.map((term, ti) => {
                    var _a, _b;
                    return /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "td",
                      {
                        style: { ...tdStyle, padding: "2px" },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            style: {
                              ...gradeColorStyle(
                                ((_a = coScholasticGrades[act]) == null ? void 0 : _a[ti]) ?? "B"
                              ),
                              display: "inline-block",
                              padding: "1px 5px",
                              borderRadius: 3,
                              fontSize: 10,
                              minWidth: 20,
                              textAlign: "center"
                            },
                            children: ((_b = coScholasticGrades[act]) == null ? void 0 : _b[ti]) ?? "B"
                          }
                        )
                      },
                      `${act}-${term.id}`
                    );
                  })
                ]
              },
              act
            )) })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { flex: 1.2 }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { style: tableStyle, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("thead", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "th",
                {
                  colSpan: 3,
                  style: {
                    ...thStyle,
                    backgroundColor: "#374151",
                    fontSize: 10,
                    padding: "5px"
                  },
                  children: "Grading on 8 Point Scale"
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    style: {
                      ...thStyle,
                      backgroundColor: "#4b5563",
                      fontSize: 9
                    },
                    children: "Grade"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    style: {
                      ...thStyle,
                      backgroundColor: "#4b5563",
                      fontSize: 9
                    },
                    children: "Marks Range"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    style: {
                      ...thStyle,
                      backgroundColor: "#4b5563",
                      fontSize: 9
                    },
                    children: "Remark"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: GRADING_SCALE.map((gs, gi) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                style: { backgroundColor: gi % 2 === 0 ? "#fff" : "#f9fafb" },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { ...tdStyle, padding: "2px 4px" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      style: {
                        ...gradeColorStyle(gs.grade),
                        display: "inline-block",
                        padding: "1px 5px",
                        borderRadius: 3,
                        fontSize: 10,
                        minWidth: 22,
                        textAlign: "center"
                      },
                      children: gs.grade
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { ...tdStyle, fontSize: 9 }, children: gs.range }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { ...tdStyle, textAlign: "left", fontSize: 9 }, children: gs.label })
                ]
              },
              gs.grade
            )) })
          ] }) })
        ] }),
        result.remarks && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              border: "1px solid #ccc",
              padding: "4px 8px",
              marginBottom: 8,
              fontSize: 10
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Remarks:" }),
              " ",
              result.remarks
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              marginTop: "auto",
              paddingTop: 24,
              borderTop: "1px solid #ccc"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { textAlign: "center", fontSize: 10 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    width: 120,
                    borderTop: "1px solid #333",
                    paddingTop: 3,
                    marginTop: 24
                  },
                  children: "Class Teacher's Signature"
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { textAlign: "center", fontSize: 9, color: "#666" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: "Result declared on: _______________" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { textAlign: "center", fontSize: 10 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    width: 120,
                    borderTop: "1px solid #333",
                    paddingTop: 3,
                    marginTop: 24
                  },
                  children: "Principal's Signature"
                }
              ) })
            ]
          }
        )
      ]
    }
  );
}
function GradeCell({ grade }) {
  const colorMap = {
    A1: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300",
    A2: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
    B1: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
    B2: "bg-sky-100 text-sky-800 dark:bg-sky-900/30 dark:text-sky-300",
    C1: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",
    C2: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300",
    D: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300",
    E: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: `inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold ${colorMap[grade] ?? "bg-muted text-muted-foreground"}`,
      children: grade
    }
  );
}
function ExamResultsTab() {
  const currentSession = useAppStore((s) => s.currentSession);
  const [sessionId, setSessionId] = reactExports.useState(currentSession);
  const [studentId, setStudentId] = reactExports.useState("");
  const [searchQ, setSearchQ] = reactExports.useState("");
  const [previewResultId, setPreviewResultId] = reactExports.useState(null);
  const printRef = reactExports.useRef(null);
  const { data: sessions = [] } = useSessions();
  const { data: allStudents = [], isLoading: loadingStudents } = useStudents();
  const { data: results = [], isLoading: loadingResults } = useGetExamResultsByStudent(studentId, sessionId);
  const { data: schoolInfo } = useSchoolInfo();
  const student = allStudents.find((s) => s.id === studentId);
  const filteredStudents = reactExports.useMemo(() => {
    const q = searchQ.trim().toLowerCase();
    if (!q) return allStudents.slice(0, 50);
    return allStudents.filter(
      (s) => s.fullName.toLowerCase().includes(q) || s.admNo.toLowerCase().includes(q)
    ).slice(0, 20);
  }, [allStudents, searchQ]);
  const previewResult = previewResultId && previewResultId !== "__all__" ? results.find((r) => r.id === previewResultId) ?? null : null;
  function openPreview(resultId) {
    setPreviewResultId(resultId);
  }
  function openPreviewAll() {
    if (results.length === 0) return;
    setPreviewResultId("__all__");
  }
  function handlePrintFromPreview() {
    const el = printRef.current;
    if (!el) return;
    const win = window.open("", "_blank");
    if (!win) return;
    win.document.write(`
      <html><head><title>Result Card</title>
      <style>
        body { margin: 0; padding: 0; background: #fff; }
        @media print { @page { size: A4 portrait; margin: 0; } }
      </style></head>
      <body>${el.innerHTML}</body></html>
    `);
    win.document.close();
    win.focus();
    setTimeout(() => {
      win.print();
      win.close();
    }, 500);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: !!previewResultId,
        onOpenChange: (o) => !o && setPreviewResultId(null),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          DialogContent,
          {
            className: "max-w-5xl w-full max-h-[90vh] overflow-hidden flex flex-col p-0",
            "data-ocid": "results.preview.dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { className: "px-6 pt-4 pb-3 border-b border-border flex-shrink-0 bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "text-base font-display font-semibold", children: [
                  "Result Card Preview",
                  previewResultId === "__all__" ? " — All Terms" : previewResult ? ` — ${previewResult.examName}` : ""
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      size: "sm",
                      onClick: handlePrintFromPreview,
                      "data-ocid": "results.preview.print_button",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "size-3.5 mr-1.5" }),
                        " Print"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      size: "icon",
                      variant: "ghost",
                      onClick: () => setPreviewResultId(null),
                      "data-ocid": "results.preview.close_button",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" })
                    }
                  )
                ] })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-auto bg-muted/20 p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: printRef, children: previewResultId === "__all__" ? results.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    pageBreakAfter: "always",
                    breakAfter: "page",
                    marginBottom: 24
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    PSMResultCard,
                    {
                      result: r,
                      studentName: (student == null ? void 0 : student.fullName) ?? "",
                      admNo: (student == null ? void 0 : student.admNo) ?? "",
                      className: CLASS_LABELS[student == null ? void 0 : student.classLevel] ?? (student == null ? void 0 : student.classLevel) ?? "",
                      section: student == null ? void 0 : student.sectionId,
                      fatherName: student == null ? void 0 : student.fatherName,
                      motherName: student == null ? void 0 : student.motherName,
                      photoUrl: student == null ? void 0 : student.photoUrl,
                      schoolName: (schoolInfo == null ? void 0 : schoolInfo.name) ?? "School",
                      schoolAddress: schoolInfo == null ? void 0 : schoolInfo.address,
                      sessionId,
                      allTermResults: results
                    }
                  )
                },
                r.id
              )) : previewResult ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                PSMResultCard,
                {
                  result: previewResult,
                  studentName: (student == null ? void 0 : student.fullName) ?? "",
                  admNo: (student == null ? void 0 : student.admNo) ?? "",
                  className: CLASS_LABELS[student == null ? void 0 : student.classLevel] ?? (student == null ? void 0 : student.classLevel) ?? "",
                  section: student == null ? void 0 : student.sectionId,
                  fatherName: student == null ? void 0 : student.fatherName,
                  motherName: student == null ? void 0 : student.motherName,
                  photoUrl: student == null ? void 0 : student.photoUrl,
                  schoolName: (schoolInfo == null ? void 0 : schoolInfo.name) ?? "School",
                  schoolAddress: schoolInfo == null ? void 0 : schoolInfo.address,
                  sessionId,
                  allTermResults: results
                }
              ) : null }) })
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-5 max-w-5xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between flex-wrap gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg text-foreground", children: "Exam Results" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "View and print PSM-style student result cards" })
        ] }),
        results.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            onClick: openPreviewAll,
            "data-ocid": "results.print_all_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { size: 14, className: "mr-1.5" }),
              " Print All Terms"
            ]
          }
        ) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium", children: "Session" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: sessionId, onValueChange: setSessionId, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SelectTrigger,
              {
                className: "w-36",
                "data-ocid": "results.session.select",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: sessions.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: s, children: s }, s)) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1 flex-1 min-w-[200px]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium", children: "Student" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                className: "flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                placeholder: "Search by name or admission no\\u2026",
                value: searchQ,
                onChange: (e) => setSearchQ(e.target.value),
                "data-ocid": "results.student_search.input"
              }
            ),
            searchQ && filteredStudents.length > 0 && !studentId && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-full left-0 right-0 z-50 mt-1 rounded-md border border-border bg-popover shadow-md max-h-60 overflow-auto", children: filteredStudents.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                className: "w-full text-left px-3 py-2 text-sm hover:bg-muted/50 flex items-center justify-between",
                onClick: () => {
                  setStudentId(s.id);
                  setSearchQ(s.fullName);
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: s.fullName }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                    s.admNo,
                    " ·",
                    " ",
                    CLASS_LABELS[s.classLevel] ?? s.classLevel
                  ] })
                ]
              },
              s.id
            )) })
          ] })
        ] }),
        studentId && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-end", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "ghost",
            size: "sm",
            onClick: () => {
              setStudentId("");
              setSearchQ("");
              setPreviewResultId(null);
            },
            "data-ocid": "results.clear_button",
            children: "Clear"
          }
        ) })
      ] }),
      student && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-4 flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 overflow-hidden", children: student.photoUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: student.photoUrl,
            alt: student.fullName,
            className: "w-full h-full object-cover"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { size: 20, className: "text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground", children: student.fullName }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
            CLASS_LABELS[student.classLevel] ?? student.classLevel,
            " ",
            "· Adm: ",
            student.admNo,
            " · Session: ",
            sessionId
          ] })
        ] })
      ] }),
      (loadingStudents || studentId && loadingResults) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 w-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 w-full" })
      ] }),
      !studentId && !searchQ && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-xl border border-border bg-card p-8 text-center",
          "data-ocid": "results.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Award,
              {
                size: 32,
                className: "mx-auto text-muted-foreground/40 mb-2"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Search and select a student to view their results." })
          ]
        }
      ),
      studentId && !loadingResults && results.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "rounded-xl border border-border bg-card p-8 text-center",
          "data-ocid": "results.no_results_state",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
            "No exam results found for this student in session ",
            sessionId,
            "."
          ] })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: results.map((result, ri) => {
        const isPassed = result.overallPassed;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "rounded-xl border border-border bg-card overflow-hidden",
            "data-ocid": `results.card.${ri + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: `px-5 py-3 flex items-center justify-between border-b border-border ${isPassed ? "bg-emerald-50 dark:bg-emerald-900/10" : "bg-red-50 dark:bg-red-900/10"}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground text-sm", children: result.examName }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                        "Session: ",
                        result.sessionId
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Percentage" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-bold text-foreground", children: [
                          result.percentage.toFixed(1),
                          "%"
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(GradeCell, { grade: result.overallGrade }),
                      isPassed ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 18, className: "text-emerald-500" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { size: 18, className: "text-red-500" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Badge,
                        {
                          variant: isPassed ? "default" : "destructive",
                          className: "text-xs",
                          children: isPassed ? "PASS" : "FAIL"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Button,
                        {
                          variant: "outline",
                          size: "sm",
                          onClick: () => openPreview(result.id),
                          "data-ocid": `results.print_button.${ri + 1}`,
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { size: 13, className: "mr-1" }),
                            " Preview & Print"
                          ]
                        }
                      )
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm border-collapse", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-muted/30 border-b border-border", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-2 font-medium text-muted-foreground", children: "Subject" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center px-3 py-2 font-medium text-muted-foreground", children: "Max Marks" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center px-3 py-2 font-medium text-muted-foreground", children: "Pass Marks" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center px-3 py-2 font-medium text-muted-foreground", children: "Marks Obtained" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center px-3 py-2 font-medium text-muted-foreground", children: "Grade" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center px-3 py-2 font-medium text-muted-foreground", children: "Status" })
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: result.subjectMarks.map((sm, smi) => {
                  const { grade } = calcGrade(
                    sm.marksObtained,
                    sm.maxMarks
                  );
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "tr",
                    {
                      className: "border-b border-border last:border-0",
                      "data-ocid": `results.card.${ri + 1}.subject.${smi + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 font-medium text-foreground", children: sm.subjectName }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "text-center px-3 py-2.5 text-muted-foreground", children: sm.maxMarks }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "text-center px-3 py-2.5 text-muted-foreground", children: sm.passingMarks }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "text-center px-3 py-2.5 font-semibold text-foreground", children: sm.marksObtained }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "text-center px-3 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GradeCell, { grade: sm.grade || grade }) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "text-center px-3 py-2.5", children: sm.isPassed ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-emerald-600 font-semibold text-xs", children: "Pass" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-red-500 font-semibold text-xs", children: "Fail" }) })
                      ]
                    },
                    `${result.id}-${smi}`
                  );
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("tfoot", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-muted/20 border-t-2 border-border", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "td",
                    {
                      className: "px-4 py-2 font-bold text-foreground",
                      colSpan: 3,
                      children: "Total"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "text-center px-3 py-2 font-bold text-foreground", children: [
                    result.totalObtained,
                    "/",
                    result.totalMax
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "text-center px-3 py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GradeCell, { grade: result.overallGrade }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "text-center px-3 py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: isPassed ? "default" : "destructive",
                      className: "text-xs",
                      children: isPassed ? "PASS" : "FAIL"
                    }
                  ) })
                ] }) })
              ] }) }),
              result.remarks && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-2 border-t border-border text-xs text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: "Remarks:" }),
                " ",
                result.remarks
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-2 bg-muted/20 flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Result Card Preview" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      variant: "ghost",
                      size: "sm",
                      onClick: () => openPreview(result.id),
                      className: "text-xs h-7",
                      "data-ocid": `results.preview_print_button.${ri + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { size: 12, className: "mr-1" }),
                        " Preview & Print"
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-auto p-2 bg-muted/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    style: {
                      transform: "scale(0.7)",
                      transformOrigin: "top left",
                      width: "210mm",
                      pointerEvents: "none"
                    },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      PSMResultCard,
                      {
                        result,
                        studentName: (student == null ? void 0 : student.fullName) ?? "",
                        admNo: (student == null ? void 0 : student.admNo) ?? "",
                        className: CLASS_LABELS[student == null ? void 0 : student.classLevel] ?? (student == null ? void 0 : student.classLevel) ?? "",
                        section: student == null ? void 0 : student.sectionId,
                        fatherName: student == null ? void 0 : student.fatherName,
                        motherName: student == null ? void 0 : student.motherName,
                        photoUrl: student == null ? void 0 : student.photoUrl,
                        schoolName: (schoolInfo == null ? void 0 : schoolInfo.name) ?? "School",
                        schoolAddress: schoolInfo == null ? void 0 : schoolInfo.address,
                        sessionId,
                        allTermResults: results
                      }
                    )
                  }
                ) })
              ] })
            ]
          },
          result.id
        );
      }) })
    ] })
  ] });
}
const normalizeClassKey = (s) => s.replace(/\s+/g, "").replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
const DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday"
];
const SUBJECT_COLORS = [
  "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
  "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300",
  "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
  "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300",
  "bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-300",
  "bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-300",
  "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300",
  "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300"
];
function getSubjectColor(subject) {
  const hash = subject.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return SUBJECT_COLORS[hash % SUBJECT_COLORS.length];
}
function getDatesInRange(start, end) {
  const result = [];
  const cur = new Date(start);
  const endDate = new Date(end);
  while (cur <= endDate) {
    const dayIdx = cur.getDay();
    if (dayIdx !== 0) {
      result.push({
        date: cur.toISOString().slice(0, 10),
        day: DAYS[dayIdx]
      });
    }
    cur.setDate(cur.getDate() + 1);
  }
  return result;
}
function formatDateShort(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}
function buildSmartGrid(classes, classSubjects, dates) {
  const grid = {};
  const dateSubjectUsed = {};
  for (let i = 0; i < dates.length; i++) {
    dateSubjectUsed[i] = /* @__PURE__ */ new Set();
  }
  for (const cls of classes) {
    const subjects = [...classSubjects[cls] ?? []];
    if (subjects.length === 0) {
      grid[cls] = dates.map(() => "—");
      continue;
    }
    const assigned = new Array(dates.length).fill("");
    const subjectQueue = [...subjects];
    let qi = 0;
    for (let di = 0; di < dates.length; di++) {
      let found = false;
      for (let attempt = 0; attempt < subjectQueue.length; attempt++) {
        const candidate = subjectQueue[(qi + attempt) % subjectQueue.length];
        if (!dateSubjectUsed[di].has(candidate)) {
          assigned[di] = candidate;
          dateSubjectUsed[di].add(candidate);
          qi = (qi + attempt + 1) % subjectQueue.length;
          found = true;
          break;
        }
      }
      if (!found) {
        assigned[di] = subjectQueue[qi % subjectQueue.length];
        dateSubjectUsed[di].add(assigned[di]);
        qi = (qi + 1) % subjectQueue.length;
      }
    }
    grid[cls] = assigned;
  }
  return grid;
}
function SmartTimetableTab() {
  const sessionId = useAppStore((s) => s.currentSession);
  const [view, setView] = reactExports.useState("form");
  const [examName, setExamName] = reactExports.useState("");
  const [startDate, setStartDate] = reactExports.useState("");
  const [endDate, setEndDate] = reactExports.useState("");
  const [startTime, setStartTime] = reactExports.useState("09:00");
  const [endTime, setEndTime] = reactExports.useState("12:00");
  const [participatingClasses, setParticipatingClasses] = reactExports.useState([]);
  const { data: allSubjects = [], isLoading: loadingSubjects } = useGetAllSubjectsV2();
  const { data: classSubjectData = [] } = useGetClassSubjectAssignments();
  const { data: savedTimetables = [], isLoading: loadingList } = useGetSmartExamTimetables(sessionId);
  const createMutation = useCreateSmartExamTimetable();
  const updateMutation = useUpdateSmartExamTimetable();
  const deleteMutation = useDeleteSmartExamTimetable();
  const generateMutation = useGenerateSmartExamSchedule();
  const [classSubjects, setClassSubjects] = reactExports.useState({});
  const [newSubjectInputs, setNewSubjectInputs] = reactExports.useState({});
  const [dates, setDates] = reactExports.useState([]);
  const [grid, setGrid] = reactExports.useState({});
  const dragInfo = reactExports.useRef(null);
  const [dragOver, setDragOver] = reactExports.useState(null);
  const [editingId, setEditingId] = reactExports.useState("");
  reactExports.useRef([]);
  reactExports.useEffect(() => {
    if (loadingSubjects) return;
    if (!allSubjects || allSubjects.length === 0) return;
    if (participatingClasses.length === 0) return;
    setClassSubjects((cs) => {
      let changed = false;
      const next = { ...cs };
      for (const cls of participatingClasses) {
        const assignedEntry = classSubjectData.find(
          (c) => normalizeClassKey(c.className) === normalizeClassKey(cls) || normalizeClassKey(c.classId) === normalizeClassKey(cls)
        );
        const assignedSubjects = (assignedEntry == null ? void 0 : assignedEntry.subjects) ?? [];
        if (assignedEntry || !next[cls] || next[cls].subjects.length === 0) {
          const realSubjects = assignedSubjects.length > 0 ? assignedSubjects.map(
            (s) => typeof s === "string" ? s : s.name
          ) : allSubjects.filter(
            (s) => {
              var _a;
              return Array.isArray(s.classIds) ? s.classIds.includes(cls) : ((_a = s.classIds) == null ? void 0 : _a[0]) === cls;
            }
          ).map((s) => s.name);
          next[cls] = { subjects: realSubjects };
          changed = true;
        }
      }
      return changed ? next : cs;
    });
  }, [allSubjects, loadingSubjects, participatingClasses, classSubjectData]);
  function toggleClass(cls) {
    setParticipatingClasses((prev) => {
      if (prev.includes(cls)) return prev.filter((c) => c !== cls);
      const assignedEntry = classSubjectData.find(
        (c) => normalizeClassKey(c.className) === normalizeClassKey(cls) || normalizeClassKey(c.classId) === normalizeClassKey(cls)
      );
      const assignedSubjects = (assignedEntry == null ? void 0 : assignedEntry.subjects) ?? [];
      const realSubjects = assignedSubjects.length > 0 ? assignedSubjects.map(
        (s) => typeof s === "string" ? s : s.name
      ) : allSubjects.filter(
        (s) => {
          var _a;
          return Array.isArray(s.classIds) ? s.classIds.includes(cls) : ((_a = s.classIds) == null ? void 0 : _a[0]) === cls;
        }
      ).map((s) => s.name);
      setClassSubjects((cs) => ({
        ...cs,
        [cls]: { subjects: realSubjects }
      }));
      return [...prev, cls];
    });
  }
  function addSubject(cls) {
    const val = (newSubjectInputs[cls] ?? "").trim();
    if (!val) return;
    setClassSubjects((cs) => {
      var _a;
      return {
        ...cs,
        [cls]: { subjects: [...((_a = cs[cls]) == null ? void 0 : _a.subjects) ?? [], val] }
      };
    });
    setNewSubjectInputs((ni) => ({ ...ni, [cls]: "" }));
  }
  function removeSubject(cls, idx) {
    setClassSubjects((cs) => ({
      ...cs,
      [cls]: { subjects: cs[cls].subjects.filter((_, i) => i !== idx) }
    }));
  }
  async function generateTimetable() {
    var _a, _b;
    if (!examName || !startDate || !endDate || participatingClasses.length === 0) {
      ue.error(
        "Please fill all required fields and select at least one class."
      );
      return;
    }
    const d = getDatesInRange(startDate, endDate);
    if (d.length === 0) {
      ue.error("No valid exam dates in the selected range.");
      return;
    }
    setDates(d);
    const subjectsPerClass = {};
    for (const cls of participatingClasses) {
      subjectsPerClass[cls] = ((_a = classSubjects[cls]) == null ? void 0 : _a.subjects) ?? [];
    }
    let newGrid = null;
    try {
      const backendEntries = await generateMutation.mutateAsync({
        examName,
        examStartDate: startDate,
        examEndDate: endDate,
        startTime,
        endTime,
        participatingClasses,
        subjectsPerClass,
        sessionId
      });
      if (backendEntries && backendEntries.length > 0) {
        const g = {};
        for (const cls of participatingClasses) {
          const entriesForCls = backendEntries.filter((e) => e.classLevel === cls).sort((a, b) => a.position - b.position);
          if (entriesForCls.length > 0) {
            g[cls] = entriesForCls.map((e) => e.subjectName);
          }
        }
        if (Object.keys(g).length > 0) {
          newGrid = g;
        }
      }
    } catch {
    }
    if (!newGrid) {
      const subjectsOnly = {};
      for (const cls of participatingClasses) {
        subjectsOnly[cls] = ((_b = classSubjects[cls]) == null ? void 0 : _b.subjects) ?? [];
      }
      newGrid = buildSmartGrid(participatingClasses, subjectsOnly, d);
    }
    setGrid(newGrid);
    setView("generated");
  }
  function regenerateTimetable() {
    var _a;
    if (dates.length === 0) {
      void generateTimetable();
      return;
    }
    const subjectsOnly = {};
    for (const cls of participatingClasses) {
      subjectsOnly[cls] = ((_a = classSubjects[cls]) == null ? void 0 : _a.subjects) ?? [];
    }
    const newGrid = buildSmartGrid(participatingClasses, subjectsOnly, dates);
    setGrid(newGrid);
    ue.success("Timetable regenerated with new arrangement!");
  }
  const handleDragStart = reactExports.useCallback((cls, idx) => {
    dragInfo.current = { cls, fromIdx: idx };
  }, []);
  const handleDragOver = reactExports.useCallback(
    (e, cls, toIdx) => {
      e.preventDefault();
      setDragOver({ cls, toIdx });
    },
    []
  );
  const handleDrop = reactExports.useCallback((cls, toIdx) => {
    const info = dragInfo.current;
    if (!info || info.cls !== cls || info.fromIdx === toIdx) {
      setDragOver(null);
      dragInfo.current = null;
      return;
    }
    setGrid((g) => {
      const col = [...g[cls] ?? []];
      const [moved] = col.splice(info.fromIdx, 1);
      col.splice(toIdx, 0, moved);
      return { ...g, [cls]: col };
    });
    setDragOver(null);
    dragInfo.current = null;
  }, []);
  const handleDragEnd = reactExports.useCallback(() => {
    setDragOver(null);
    dragInfo.current = null;
  }, []);
  function buildEntries() {
    const entries = [];
    for (const cls of participatingClasses) {
      const col = grid[cls] ?? [];
      col.forEach((subjectName, pos) => {
        const d = dates[pos];
        if (!d) return;
        entries.push({
          date: d.date,
          day: d.day,
          classLevel: cls,
          subjectName,
          position: pos,
          isLocked: false
        });
      });
    }
    return entries;
  }
  async function saveTimetable() {
    const entries = buildEntries();
    const payload = {
      examName,
      startDate,
      endDate,
      startTime,
      endTime,
      participatingClasses,
      entries,
      status: "Saved"
    };
    if (editingId) {
      await updateMutation.mutateAsync({ ...payload, id: editingId });
      ue.success("Timetable updated successfully!");
    } else {
      const saved = await createMutation.mutateAsync(payload);
      setEditingId(saved.id);
      ue.success("Timetable saved successfully!");
    }
  }
  async function deleteTimetable(id) {
    await deleteMutation.mutateAsync(id);
    if (editingId === id) resetForm();
    ue.success("Timetable deleted.");
  }
  function exportTimetable(tt) {
    const dateSet = [];
    const dateDay = {};
    const dataMap = {};
    for (const entry of tt.entries) {
      if (!dateSet.includes(entry.date)) dateSet.push(entry.date);
      dateDay[entry.date] = entry.day;
      if (!dataMap[entry.date])
        dataMap[entry.date] = {};
      dataMap[entry.date][entry.classLevel] = entry.subjectName;
    }
    dateSet.sort();
    const rows = dateSet.map((d) => {
      var _a;
      const row = {
        Date: formatDateShort(d),
        Day: dateDay[d] ?? ""
      };
      for (const cls of tt.participatingClasses) {
        row[CLASS_LABELS[cls]] = ((_a = dataMap[d]) == null ? void 0 : _a[cls]) ?? "";
      }
      return row;
    });
    downloadCSV(rows, `exam-timetable-${tt.examName.replace(/\s+/g, "-")}.csv`);
    ue.success("Timetable exported as CSV!");
  }
  function exportCurrentGrid() {
    const entries = buildEntries();
    exportTimetable({
      examName,
      participatingClasses,
      entries
    });
  }
  function resetForm() {
    setExamName("");
    setStartDate("");
    setEndDate("");
    setStartTime("09:00");
    setEndTime("12:00");
    setParticipatingClasses([]);
    setClassSubjects({});
    setDates([]);
    setGrid({});
    setEditingId("");
    setView("form");
  }
  function loadTimetableForEdit(tt) {
    setExamName(tt.examName);
    setStartDate(tt.startDate);
    setEndDate(tt.endDate);
    setStartTime(tt.startTime);
    setEndTime(tt.endTime);
    setParticipatingClasses(tt.participatingClasses);
    const cs = {};
    for (const cls of tt.participatingClasses) {
      const subjects = [
        ...new Set(
          tt.entries.filter((e) => e.classLevel === cls).map((e) => e.subjectName)
        )
      ];
      cs[cls] = { subjects };
    }
    setClassSubjects(cs);
    const dMap = {};
    for (const e of tt.entries) dMap[e.date] = e.day;
    const sortedDates = Object.keys(dMap).sort();
    const d = sortedDates.map((date) => ({ date, day: dMap[date] }));
    setDates(d);
    const g = {};
    for (const cls of tt.participatingClasses) {
      const entriesForCls = tt.entries.filter((e) => e.classLevel === cls).sort((a, b) => a.position - b.position);
      g[cls] = entriesForCls.map((e) => e.subjectName);
    }
    setGrid(g);
    setEditingId(tt.id);
    setView("generated");
  }
  const isGenerating = generateMutation.isPending;
  const isSaving = createMutation.isPending || updateMutation.isPending;
  if (view === "form") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6 max-w-5xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg text-foreground", children: "Create Exam Timetable" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Configure exam details — AI will generate a conflict-free schedule" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            variant: "outline",
            onClick: resetForm,
            "data-ocid": "smart.timetable.reset_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { size: 14, className: "mr-1.5" }),
              " Reset"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-5 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-semibold text-foreground text-sm font-display flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { size: 15, className: "text-primary" }),
          " Exam Details"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 col-span-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
              "Exam Name ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: examName,
                onChange: (e) => setExamName(e.target.value),
                placeholder: "e.g. Annual Exam 2025-26",
                "data-ocid": "smart.timetable.name.input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            DateInput,
            {
              label: "Start Date",
              required: true,
              value: startDate,
              onChange: setStartDate,
              "data-ocid": "smart.timetable.start_date.input"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            DateInput,
            {
              label: "End Date",
              required: true,
              value: endDate,
              onChange: setEndDate,
              "data-ocid": "smart.timetable.end_date.input"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Exam Start Time" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "time",
                value: startTime,
                onChange: (e) => setStartTime(e.target.value),
                "data-ocid": "smart.timetable.start_time.input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Exam End Time" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "time",
                value: endTime,
                onChange: (e) => setEndTime(e.target.value),
                "data-ocid": "smart.timetable.end_time.input"
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-5 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-semibold text-foreground text-sm font-display flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { size: 15, className: "text-primary" }),
          " Participating Classes"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "grid grid-cols-3 sm:grid-cols-5 gap-3",
            "data-ocid": "smart.timetable.classes.list",
            children: CLASS_ORDER.map((cls) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => toggleClass(cls),
                className: `flex items-center gap-2 px-3 py-2 rounded-lg border cursor-pointer transition-all text-left ${participatingClasses.includes(cls) ? "border-primary bg-primary/10 text-primary font-medium" : "border-border hover:bg-muted/30 text-foreground"}`,
                "data-ocid": `smart.timetable.class.${cls}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Checkbox,
                    {
                      id: `cls-${cls}`,
                      checked: participatingClasses.includes(cls),
                      onCheckedChange: () => toggleClass(cls),
                      className: "shrink-0 pointer-events-none",
                      "aria-label": CLASS_LABELS[cls]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs truncate", children: CLASS_LABELS[cls] })
                ]
              },
              cls
            ))
          }
        ),
        participatingClasses.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
          participatingClasses.length,
          " class",
          participatingClasses.length > 1 ? "es" : "",
          " selected"
        ] })
      ] }),
      participatingClasses.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-5 space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-semibold text-foreground text-sm font-display flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 15, className: "text-primary" }),
            " Subjects Per Class",
            loadingSubjects && /* @__PURE__ */ jsxRuntimeExports.jsx(
              LoaderCircle,
              {
                size: 13,
                className: "animate-spin text-muted-foreground"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Pre-filled from real subject assignments — add or remove as needed" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-5", children: participatingClasses.map((cls) => {
          var _a;
          const subjects = ((_a = classSubjects[cls]) == null ? void 0 : _a.subjects) ?? [];
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "space-y-2 rounded-lg border border-border p-3 bg-muted/20",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-xs text-primary uppercase tracking-wide", children: CLASS_LABELS[cls] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1.5 min-h-8", children: [
                  subjects.map((subj, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "span",
                    {
                      className: `inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${getSubjectColor(subj)}`,
                      children: [
                        subj,
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "button",
                          {
                            type: "button",
                            onClick: () => removeSubject(cls, i),
                            className: "ml-0.5 opacity-60 hover:opacity-100",
                            "aria-label": `Remove ${subj}`,
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 10 })
                          }
                        )
                      ]
                    },
                    `${cls}-subj-${subj}`
                  )),
                  subjects.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground italic", children: "No subjects — add below" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      value: newSubjectInputs[cls] ?? "",
                      onChange: (e) => setNewSubjectInputs((ni) => ({
                        ...ni,
                        [cls]: e.target.value
                      })),
                      onKeyDown: (e) => {
                        if (e.key === "Enter") addSubject(cls);
                      },
                      placeholder: "Add subject…",
                      className: "h-7 text-xs",
                      "data-ocid": `smart.timetable.subject.input.${cls}`
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      size: "sm",
                      variant: "outline",
                      className: "h-7 px-2",
                      onClick: () => addSubject(cls),
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 12 })
                    }
                  )
                ] })
              ]
            },
            cls
          );
        }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-primary/5 border border-primary/20 px-4 py-3 flex items-start gap-3 text-xs text-primary", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { size: 14, className: "shrink-0 mt-0.5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "Smart Scheduling:" }),
          " Subjects will be automatically spread across exam dates (Mon–Sat), with teacher-level conflict detection — ensuring no two classes share the same teacher on the same day. You can drag subjects to rearrange after generation."
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          size: "lg",
          className: "w-full font-semibold",
          onClick: generateTimetable,
          disabled: !examName || !startDate || !endDate || participatingClasses.length === 0 || isGenerating,
          "data-ocid": "smart.timetable.generate_button",
          children: isGenerating ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { size: 16, className: "mr-2 animate-spin" }),
            " Generating…"
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { size: 16, className: "mr-2" }),
            " Generate Smart Timetable"
          ] })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/30 border-b border-border px-5 py-3 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground font-display", children: "Saved Exam Timetables" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", children: savedTimetables.length })
        ] }),
        loadingList ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" })
        ] }) : savedTimetables.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-center text-sm text-muted-foreground py-8",
            "data-ocid": "smart.timetable.saved.empty_state",
            children: "No saved timetables yet. Generate one above."
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: savedTimetables.map((tt, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "px-5 py-3 flex items-center justify-between gap-4 hover:bg-muted/10",
            "data-ocid": `smart.timetable.saved.item.${i + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground", children: tt.examName }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                  formatDateShort(tt.startDate),
                  " –",
                  " ",
                  formatDateShort(tt.endDate),
                  " ·",
                  " ",
                  tt.participatingClasses.length,
                  " classes"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", children: tt.status }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    size: "sm",
                    variant: "outline",
                    onClick: () => loadTimetableForEdit(tt),
                    "data-ocid": `smart.timetable.edit_button.${i + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { size: 12, className: "mr-1" }),
                      " View/Edit"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    size: "sm",
                    variant: "outline",
                    onClick: () => exportTimetable(tt),
                    "data-ocid": `smart.timetable.export_button.${i + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 12, className: "mr-1" }),
                      " Export"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    size: "sm",
                    variant: "ghost",
                    className: "text-destructive hover:text-destructive",
                    onClick: () => deleteTimetable(tt.id),
                    disabled: deleteMutation.isPending,
                    "data-ocid": `smart.timetable.delete_button.${i + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 12 })
                  }
                )
              ] })
            ]
          },
          tt.id
        )) })
      ] })
    ] });
  }
  const sortedClasses = participatingClasses.filter((c) => grid[c]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between flex-wrap gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg text-foreground", children: examName }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
          formatDateShort(startDate),
          " – ",
          formatDateShort(endDate),
          " ·",
          " ",
          startTime,
          "–",
          endTime,
          " · ",
          dates.length,
          " exam days ·",
          " ",
          sortedClasses.length,
          " classes"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            size: "sm",
            variant: "outline",
            onClick: () => setView("form"),
            "data-ocid": "smart.timetable.back_button",
            children: "← Back to Form"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            variant: "outline",
            onClick: regenerateTimetable,
            disabled: isGenerating,
            "data-ocid": "smart.timetable.regenerate_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                RefreshCw,
                {
                  size: 13,
                  className: `mr-1.5 ${isGenerating ? "animate-spin" : ""}`
                }
              ),
              " ",
              "Regenerate"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            variant: "outline",
            onClick: exportCurrentGrid,
            "data-ocid": "smart.timetable.export_current_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 13, className: "mr-1.5" }),
              " Export CSV"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            onClick: saveTimetable,
            disabled: isSaving,
            "data-ocid": "smart.timetable.save_button",
            children: [
              isSaving ? /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { size: 13, className: "mr-1.5 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { size: 13, className: "mr-1.5" }),
              editingId ? "Update Timetable" : "Save Timetable"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 rounded-lg bg-primary/5 border border-primary/20 px-4 py-2 text-xs text-primary", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(GripVertical, { size: 13 }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        "Drag subject cells up/down within each class column to rearrange. Date and Day columns are locked. Click ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "Save" }),
        " to persist changes."
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-border bg-card overflow-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm border-collapse min-w-[600px]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-muted/40 border-b border-border", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-semibold text-muted-foreground whitespace-nowrap sticky left-0 bg-muted/40 z-[5]", children: "Date" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-semibold text-muted-foreground whitespace-nowrap", children: "Day" }),
        sortedClasses.map((cls) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "th",
          {
            className: "text-center px-3 py-3 font-semibold text-foreground whitespace-nowrap min-w-[130px]",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-2 py-1 rounded-md bg-primary/10 text-primary text-xs", children: CLASS_LABELS[cls] })
          },
          cls
        ))
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: dates.map((d, rowIdx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "tr",
        {
          className: `border-b border-border last:border-0 ${rowIdx % 2 === 0 ? "bg-background" : "bg-muted/10"}`,
          "data-ocid": `smart.timetable.row.${rowIdx + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-muted-foreground text-xs font-mono whitespace-nowrap sticky left-0 bg-muted/20 border-r border-border z-[5]", children: formatDateShort(d.date) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-muted-foreground text-xs whitespace-nowrap bg-muted/10", children: d.day }),
            sortedClasses.map((cls) => {
              var _a;
              const subject = ((_a = grid[cls]) == null ? void 0 : _a[rowIdx]) ?? "—";
              const isDraggingOver = (dragOver == null ? void 0 : dragOver.cls) === cls && (dragOver == null ? void 0 : dragOver.toIdx) === rowIdx;
              const colorClass = subject !== "—" ? getSubjectColor(subject) : "text-muted-foreground";
              return /* @__PURE__ */ jsxRuntimeExports.jsx(
                "td",
                {
                  className: `px-3 py-2 text-center transition-colors ${isDraggingOver ? "bg-primary/10" : ""}`,
                  onDragOver: (e) => handleDragOver(e, cls, rowIdx),
                  onDrop: () => handleDrop(cls, rowIdx),
                  "data-ocid": `smart.timetable.cell.${cls}.${rowIdx + 1}`,
                  children: subject !== "—" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      draggable: true,
                      onDragStart: () => handleDragStart(cls, rowIdx),
                      onDragEnd: handleDragEnd,
                      className: `inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium cursor-grab active:cursor-grabbing select-none ${colorClass} border border-current/20 hover:shadow-sm transition-all`,
                      title: "Drag to reorder",
                      "data-ocid": `smart.timetable.subject.${cls}.${rowIdx + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          GripVertical,
                          {
                            size: 10,
                            className: "opacity-50 shrink-0"
                          }
                        ),
                        subject
                      ]
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/40 text-xs", children: "—" })
                },
                cls
              );
            })
          ]
        },
        d.date
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card overflow-hidden mt-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/30 border-b border-border px-5 py-3 flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground font-display text-sm", children: "Saved Timetables" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            variant: "ghost",
            onClick: resetForm,
            "data-ocid": "smart.timetable.new_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 13, className: "mr-1" }),
              " New Timetable"
            ]
          }
        )
      ] }),
      loadingList ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 space-y-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" }) }) : savedTimetables.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: "text-center text-sm text-muted-foreground py-6",
          "data-ocid": "smart.timetable.list.empty_state",
          children: "No other saved timetables."
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: savedTimetables.map((tt, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: `px-5 py-3 flex items-center justify-between gap-4 ${tt.id === editingId ? "bg-primary/5" : "hover:bg-muted/10"}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-medium text-sm text-foreground flex items-center gap-2", children: [
                tt.examName,
                tt.id === editingId && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "default", className: "text-xs", children: "Editing" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                formatDateShort(tt.startDate),
                " –",
                " ",
                formatDateShort(tt.endDate),
                " ·",
                " ",
                tt.participatingClasses.length,
                " classes"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "sm",
                  variant: "outline",
                  onClick: () => loadTimetableForEdit(tt),
                  "data-ocid": `smart.timetable.list.edit.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { size: 12, className: "mr-1" }),
                    " Edit"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "sm",
                  variant: "outline",
                  onClick: () => exportTimetable(tt),
                  "data-ocid": `smart.timetable.list.export.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 12, className: "mr-1" }),
                    " Export"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "sm",
                  variant: "ghost",
                  className: "text-destructive hover:text-destructive",
                  onClick: () => deleteTimetable(tt.id),
                  disabled: deleteMutation.isPending,
                  "data-ocid": `smart.timetable.list.delete.${i + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 12 })
                }
              )
            ] })
          ]
        },
        tt.id
      )) })
    ] })
  ] });
}
function getGrade(pct) {
  if (pct >= 90) return "A+";
  if (pct >= 80) return "A";
  if (pct >= 70) return "B+";
  if (pct >= 60) return "B";
  if (pct >= 50) return "C";
  return "D";
}
function generateQAFromText(text) {
  const sentences = text.split(/[.!?]+/).map((s) => s.trim()).filter((s) => s.length > 20);
  if (sentences.length === 0) return [];
  const pairs = [];
  for (const sent of sentences) {
    if (pairs.length >= 4) break;
    const defMatch = sent.match(
      /^([A-Z][^,]+?)\s+(?:is|are|refers to|means|defines?)\s+(.+)$/i
    );
    if (defMatch) {
      const subject = defMatch[1].trim();
      const definition = defMatch[2].trim();
      pairs.push({
        id: generateId(),
        question: `What is ${subject}?`,
        answer: `${subject} is ${definition}.`
      });
    }
  }
  for (const sent of sentences) {
    if (pairs.length >= 7) break;
    const factMatch = sent.match(
      /(?:The|A|An)\s+([a-z]+(?:\s+[a-z]+)?)\s+of\s+([^,]+?)\s+is\s+([^,]+)/i
    );
    if (factMatch) {
      const prop = factMatch[1];
      const entity = factMatch[2];
      const value = factMatch[3];
      pairs.push({
        id: generateId(),
        question: `What is the ${prop} of ${entity}?`,
        answer: `The ${prop} of ${entity} is ${value}.`
      });
    }
  }
  const verbs = [
    "Describe",
    "Explain",
    "Define",
    "Write about",
    "State",
    "Mention"
  ];
  const usedSentences = /* @__PURE__ */ new Set();
  for (const sent of sentences.slice(0, 12)) {
    if (pairs.length >= 10) break;
    if (usedSentences.has(sent)) continue;
    const words = sent.split(" ");
    const topic = words.slice(0, 4).join(" ");
    const verb = verbs[pairs.length % verbs.length];
    pairs.push({
      id: generateId(),
      question: `${verb}: "${topic}…"`,
      answer: `${sent}.`
    });
    usedSentences.add(sent);
  }
  return pairs.slice(0, 10);
}
function SyllabusQATab() {
  const [chapterTitle, setChapterTitle] = reactExports.useState("");
  const [contentText, setContentText] = reactExports.useState("");
  const [generatedQA, setGeneratedQA] = reactExports.useState([]);
  const [isGenerating, setIsGenerating] = reactExports.useState(false);
  const [editingId, setEditingId] = reactExports.useState(null);
  const [approvalStatus, setApprovalStatus] = reactExports.useState("draft");
  function handleGenerate() {
    if (!contentText.trim()) {
      ue.error("Please enter chapter content first.");
      return;
    }
    setIsGenerating(true);
    setTimeout(() => {
      const qa = generateQAFromText(contentText);
      setGeneratedQA(qa);
      setIsGenerating(false);
      ue.success(`${qa.length} Q&A pairs generated from chapter content!`);
    }, 800);
  }
  function updateQA(id, field, value) {
    setGeneratedQA(
      (prev) => prev.map((q) => q.id === id ? { ...q, [field]: value } : q)
    );
  }
  function removeQA(id) {
    setGeneratedQA((prev) => prev.filter((q) => q.id !== id));
  }
  function addManualQA() {
    setGeneratedQA((prev) => [
      ...prev,
      { id: generateId(), question: "", answer: "" }
    ]);
  }
  function submitForApproval() {
    if (!chapterTitle.trim()) {
      ue.error("Please enter a chapter title.");
      return;
    }
    if (generatedQA.length === 0) {
      ue.error("Generate or add at least one Q&A pair before submitting.");
      return;
    }
    setApprovalStatus("pending");
    ue.success(
      "Submitted for Principal approval. Students can view after approval."
    );
  }
  const statusBadge = {
    draft: { label: "Draft", variant: "secondary" },
    pending: { label: "Pending Approval", variant: "outline" },
    approved: { label: "Approved", variant: "default" }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6 max-w-4xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg text-foreground", children: "Syllabus Content & AI Q&A" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Upload chapter content — AI generates Q&A for students" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: statusBadge[approvalStatus].variant, children: statusBadge[approvalStatus].label })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-5 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-semibold text-foreground text-sm font-display flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { size: 15, className: "text-primary" }),
        " Chapter Details"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 col-span-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Chapter Title" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: chapterTitle,
              onChange: (e) => setChapterTitle(e.target.value),
              placeholder: "e.g. Chapter 3: Photosynthesis",
              "data-ocid": "syllabus.chapter_title.input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 col-span-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Chapter Content" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Textarea,
            {
              value: contentText,
              onChange: (e) => setContentText(e.target.value),
              rows: 8,
              placeholder: "Paste or type the chapter content here. The AI will generate questions and answers based on this text…",
              className: "resize-none font-body text-sm",
              "data-ocid": "syllabus.content.textarea"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            contentText.length,
            " characters ·",
            " ",
            contentText.trim().split(/\s+/).filter(Boolean).length,
            " words"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          onClick: handleGenerate,
          disabled: isGenerating || !contentText.trim(),
          "data-ocid": "syllabus.generate_button",
          children: isGenerating ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 15, className: "mr-2 animate-spin" }),
            " Generating…"
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { size: 15, className: "mr-2" }),
            " Generate Q&A with AI"
          ] })
        }
      )
    ] }),
    generatedQA.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/30 border-b border-border px-5 py-3 flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-semibold text-foreground font-display text-sm", children: [
          "Generated Q&A (",
          generatedQA.length,
          " pairs)"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            variant: "outline",
            onClick: addManualQA,
            "data-ocid": "syllabus.add_qa_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 13, className: "mr-1" }),
              " Add Manually"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: generatedQA.map((qa, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "p-4 space-y-3",
          "data-ocid": `syllabus.qa.item.${i + 1}`,
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 size-6 rounded-full bg-primary/10 text-primary text-xs font-semibold flex items-center justify-center mt-0.5", children: i + 1 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 space-y-2", children: editingId === qa.id ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Question" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    value: qa.question,
                    onChange: (e) => updateQA(qa.id, "question", e.target.value),
                    "data-ocid": `syllabus.qa.question.${i + 1}`
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Answer" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Textarea,
                  {
                    value: qa.answer,
                    onChange: (e) => updateQA(qa.id, "answer", e.target.value),
                    rows: 3,
                    "data-ocid": `syllabus.qa.answer.${i + 1}`
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", onClick: () => setEditingId(null), children: "Done" })
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold text-foreground", children: [
                "Q. ",
                qa.question
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground bg-muted/30 rounded-lg px-3 py-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-primary mr-1", children: "Ans:" }),
                qa.answer
              ] })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "ghost",
                  size: "icon",
                  className: "size-7",
                  onClick: () => setEditingId(editingId === qa.id ? null : qa.id),
                  "data-ocid": `syllabus.qa.edit_button.${i + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { size: 12 })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "ghost",
                  size: "icon",
                  className: "size-7 text-destructive hover:text-destructive",
                  onClick: () => removeQA(qa.id),
                  "data-ocid": `syllabus.qa.delete_button.${i + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 12 })
                }
              )
            ] })
          ] })
        },
        qa.id
      )) })
    ] }),
    generatedQA.length > 0 && approvalStatus === "draft" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        className: "w-full",
        onClick: submitForApproval,
        "data-ocid": "syllabus.submit_button",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 15, className: "mr-2" }),
          " Submit for Principal Approval"
        ]
      }
    ),
    approvalStatus === "pending" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700/40 px-4 py-3 flex items-center gap-3 text-sm text-amber-800 dark:text-amber-300", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 15, className: "shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "Awaiting Principal Approval." }),
        " Once approved, students can access this Q&A to verify their notebook answers."
      ] })
    ] })
  ] });
}
function OnlineExamsTab() {
  const [exams, setExams] = reactExports.useState([]);
  const [state, setState] = reactExports.useState({
    view: "list",
    selectedExam: null
  });
  const [examForm, setExamForm] = reactExports.useState({
    title: "",
    classLevel: "Class9",
    subject: "",
    duration: "30"
  });
  const [questions, setQuestions] = reactExports.useState([]);
  const [qForm, setQForm] = reactExports.useState({
    text: "",
    opts: ["", "", "", ""],
    correct: 0,
    marks: 2
  });
  const [addQOpen, setAddQOpen] = reactExports.useState(false);
  const [answers, setAnswers] = reactExports.useState([]);
  const [submitted, setSubmitted] = reactExports.useState(false);
  function startCreate() {
    setExamForm({
      title: "",
      classLevel: "Class9",
      subject: "",
      duration: "30"
    });
    setQuestions([]);
    setState({ view: "create", selectedExam: null });
  }
  function addQuestion() {
    if (!qForm.text) return;
    const q = {
      id: generateId(),
      questionText: qForm.text,
      options: qForm.opts,
      correctOption: qForm.correct,
      marks: qForm.marks
    };
    setQuestions((qs) => [...qs, q]);
    setQForm({ text: "", opts: ["", "", "", ""], correct: 0, marks: 2 });
    setAddQOpen(false);
  }
  function saveExam() {
    const exam = {
      id: generateId(),
      title: examForm.title,
      subjectId: generateId(),
      classLevel: examForm.classLevel,
      durationMinutes: Number(examForm.duration),
      questions,
      scheduledAt: (/* @__PURE__ */ new Date()).toISOString(),
      isActive: true,
      createdBy: "Admin"
    };
    setExams((e) => [...e, exam]);
    setState({ view: "list", selectedExam: null });
  }
  function takeExam(exam) {
    setAnswers(new Array(exam.questions.length).fill(-1));
    setSubmitted(false);
    setState({ view: "take", selectedExam: exam });
  }
  if (state.view === "take" && state.selectedExam) {
    const exam = state.selectedExam;
    const score = submitted ? exam.questions.reduce(
      (acc, q, i) => acc + (answers[i] === q.correctOption ? q.marks : 0),
      0
    ) : 0;
    const maxScore = exam.questions.reduce((acc, q) => acc + q.marks, 0);
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 max-w-2xl mx-auto space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-xl text-foreground", children: exam.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
            exam.questions.length,
            " questions · ",
            exam.durationMinutes,
            " min"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          !submitted && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-sm bg-accent/10 text-accent border border-accent/30 rounded-lg px-3 py-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Timer, { size: 14 }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono font-semibold", children: [
              exam.durationMinutes,
              ":00"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: () => setState({ view: "list", selectedExam: null }),
              "data-ocid": "exam.take.back_button",
              children: "Back"
            }
          )
        ] })
      ] }),
      submitted ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-8 text-center space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 40, className: "mx-auto text-green-500" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-bold text-foreground", children: "Exam Submitted!" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "You scored" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-4xl font-bold text-primary font-display", children: [
          score,
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xl text-muted-foreground", children: [
            "/",
            maxScore
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-lg font-semibold", children: [
          (score / maxScore * 100).toFixed(1),
          "% · Grade",
          " ",
          getGrade(score / maxScore * 100)
        ] })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        exam.questions.map((q, qi) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "rounded-lg border border-border bg-card p-4 space-y-3",
            "data-ocid": `exam.take.question.${qi + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-semibold text-foreground text-sm", children: [
                "Q",
                qi + 1,
                ". ",
                q.questionText,
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                  "(",
                  q.marks,
                  " marks)"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-2", children: q.options.map((opt, oi) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setAnswers((a) => {
                    const n = [...a];
                    n[qi] = oi;
                    return n;
                  }),
                  className: `flex items-center gap-2 px-3 py-2 rounded-lg border text-sm text-left transition-all ${answers[qi] === oi ? "border-primary bg-primary/10 text-primary font-medium" : "border-border hover:bg-muted/30"}`,
                  "data-ocid": `exam.take.option.${qi + 1}.${oi + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Circle,
                      {
                        size: 14,
                        className: answers[qi] === oi ? "fill-primary text-primary" : "text-muted-foreground"
                      }
                    ),
                    opt
                  ]
                },
                `${q.id}-opt-${oi}`
              )) })
            ]
          },
          q.id
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            className: "w-full",
            onClick: () => setSubmitted(true),
            "data-ocid": "exam.take.submit_button",
            children: "Submit Exam"
          }
        )
      ] })
    ] });
  }
  if (state.view === "create") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-5 max-w-3xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg text-foreground", children: "Create Online Exam" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            size: "sm",
            onClick: () => setState({ view: "list", selectedExam: null }),
            "data-ocid": "exam.create.back_button",
            children: "Cancel"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-border bg-card p-5 space-y-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 col-span-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Exam Title" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: examForm.title,
              onChange: (e) => setExamForm((f) => ({ ...f, title: e.target.value })),
              placeholder: "e.g. Math Quiz - Chapter 3",
              "data-ocid": "exam.create.title.input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Class" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Select,
            {
              value: examForm.classLevel,
              onValueChange: (v) => setExamForm((f) => ({ ...f, classLevel: v })),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "exam.create.class.select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: CLASS_ORDER.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c, children: CLASS_LABELS[c] }, c)) })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Subject" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: examForm.subject,
              onChange: (e) => setExamForm((f) => ({ ...f, subject: e.target.value })),
              placeholder: "e.g. Mathematics",
              "data-ocid": "exam.create.subject.input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Duration (minutes)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: examForm.duration,
              onChange: (e) => setExamForm((f) => ({ ...f, duration: e.target.value })),
              placeholder: "30",
              "data-ocid": "exam.create.duration.input"
            }
          )
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/30 border-b border-border px-5 py-3 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-semibold text-foreground", children: [
            questions.length,
            " Questions Added"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              onClick: () => setAddQOpen(true),
              "data-ocid": "exam.create.add_question_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 13, className: "mr-1" }),
                " Add MCQ"
              ]
            }
          )
        ] }),
        questions.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-center text-sm text-muted-foreground py-8",
            "data-ocid": "exam.create.questions.empty_state",
            children: "No questions yet. Add MCQ questions above."
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: questions.map((q, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "px-5 py-3 flex items-start justify-between gap-4",
            "data-ocid": `exam.create.question.${i + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium text-foreground", children: [
                  "Q",
                  i + 1,
                  ". ",
                  q.questionText
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-3 mt-1", children: q.options.map((o, oi) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `text-xs px-2 py-0.5 rounded ${oi === q.correctOption ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 font-semibold" : "text-muted-foreground"}`,
                    children: o
                  },
                  `${q.id}-opt-display-${oi}`
                )) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "ghost",
                  size: "icon",
                  className: "size-7 shrink-0 text-destructive hover:text-destructive",
                  onClick: () => setQuestions((qs) => qs.filter((x) => x.id !== q.id)),
                  "data-ocid": `exam.create.delete_question.${i + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 13 })
                }
              )
            ]
          },
          q.id
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          onClick: saveExam,
          disabled: !examForm.title || questions.length === 0,
          "data-ocid": "exam.create.submit_button",
          children: "Save & Publish Exam"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: addQOpen, onOpenChange: setAddQOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "z-[200]", "data-ocid": "exam.question.dialog", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Add MCQ Question" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 py-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Question" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                value: qForm.text,
                onChange: (e) => setQForm((f) => ({ ...f, text: e.target.value })),
                placeholder: "Enter question text",
                "data-ocid": "exam.question.text.textarea"
              }
            )
          ] }),
          ["A", "B", "C", "D"].map((label, oi) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "radio",
                name: "correct",
                checked: qForm.correct === oi,
                onChange: () => setQForm((f) => ({ ...f, correct: oi })),
                className: "accent-primary",
                "data-ocid": `exam.question.correct.${oi + 1}`
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: qForm.opts[oi],
                onChange: (e) => {
                  const opts = [...qForm.opts];
                  opts[oi] = e.target.value;
                  setQForm((f) => ({ ...f, opts }));
                },
                placeholder: `Option ${oi + 1}`,
                "data-ocid": `exam.question.option.${oi + 1}`
              }
            )
          ] }, label)),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Marks" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: qForm.marks,
                onChange: (e) => setQForm((f) => ({ ...f, marks: Number(e.target.value) })),
                placeholder: "2",
                "data-ocid": "exam.question.marks.input"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              onClick: () => setAddQOpen(false),
              "data-ocid": "exam.question.cancel_button",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              onClick: addQuestion,
              "data-ocid": "exam.question.submit_button",
              children: "Add Question"
            }
          )
        ] })
      ] }) })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
        exams.length,
        " exams configured"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          onClick: startCreate,
          "data-ocid": "exam.online.create_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 14, className: "mr-1.5" }),
            " Create Exam"
          ]
        }
      )
    ] }),
    exams.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl border border-border bg-card p-8 text-center",
        "data-ocid": "exam.online.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { size: 36, className: "mx-auto text-muted-foreground/40 mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: "No online exams yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Create your first exam using the button above." })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-4", children: exams.map((exam, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl border border-border bg-card p-4 flex items-center justify-between",
        "data-ocid": `exam.online.item.${i + 1}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { size: 18, className: "text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: exam.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
                CLASS_LABELS[exam.classLevel],
                " · ",
                exam.questions.length,
                " ",
                "questions · ",
                exam.durationMinutes,
                " min"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: exam.isActive ? "default" : "secondary", children: exam.isActive ? "Active" : "Inactive" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                variant: "outline",
                onClick: () => takeExam(exam),
                "data-ocid": `exam.online.take.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { size: 13, className: "mr-1" }),
                  " Take Exam"
                ]
              }
            )
          ] })
        ]
      },
      exam.id
    )) })
  ] });
}
function PaperMakerTab() {
  const [paper, setPaper] = reactExports.useState({
    schoolName: "Shubh Public School",
    subject: "Mathematics",
    classLevel: "Class10",
    date: "",
    duration: "3 Hours",
    maxMarks: "100",
    instructions: "All questions are compulsory. Write clearly."
  });
  const [sections, setSections] = reactExports.useState([
    {
      id: "sec1",
      title: "Section A – MCQ",
      type: "MCQ",
      questions: [
        "Which of the following is a prime number?",
        "Solve: x² − 5x + 6 = 0"
      ],
      marks: 20
    },
    {
      id: "sec2",
      title: "Section B – Short Answer",
      type: "ShortAnswer",
      questions: [
        "Find the HCF and LCM of 24 and 36.",
        "Prove that √2 is irrational."
      ],
      marks: 30
    },
    {
      id: "sec3",
      title: "Section C – Long Answer",
      type: "LongAnswer",
      questions: [
        "A train travels 360 km in 4 hours. Find its speed in m/s.",
        "Construct a triangle ABC with AB = 5 cm, BC = 7 cm, CA = 6 cm."
      ],
      marks: 50
    }
  ]);
  const [addSecOpen, setAddSecOpen] = reactExports.useState(false);
  const [secForm, setSecForm] = reactExports.useState({
    title: "",
    type: "ShortAnswer",
    marks: "10"
  });
  const [preview, setPreview] = reactExports.useState(false);
  function addSection() {
    setSections((s) => [
      ...s,
      {
        id: generateId(),
        title: secForm.title,
        type: secForm.type,
        questions: [],
        marks: Number(secForm.marks)
      }
    ]);
    setAddSecOpen(false);
    setSecForm({ title: "", type: "ShortAnswer", marks: "10" });
  }
  function addQuestion(secId, q) {
    setSections(
      (ss) => ss.map(
        (s) => s.id === secId ? { ...s, questions: [...s.questions, q] } : s
      )
    );
  }
  function removeQuestion(secId, qi) {
    setSections(
      (ss) => ss.map(
        (s) => s.id === secId ? { ...s, questions: s.questions.filter((_, i) => i !== qi) } : s
      )
    );
  }
  if (preview) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground", children: "Print Preview" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: () => setPreview(false),
              "data-ocid": "exam.paper.back_button",
              children: "Back to Editor"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              onClick: () => window.print(),
              "data-ocid": "exam.paper.print_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { size: 14, className: "mr-1.5" }),
                " Print"
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-background text-foreground rounded-xl border border-border shadow-sm p-10 max-w-3xl mx-auto font-serif text-sm",
          "data-ocid": "exam.paper.preview",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center border-b-2 border-foreground pb-3 mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-bold uppercase tracking-wide", children: paper.schoolName }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-base font-semibold mt-1", children: "Examination Paper" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "Subject:" }),
                " ",
                paper.subject
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "Class:" }),
                " ",
                CLASS_LABELS[paper.classLevel]
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "Date:" }),
                " ",
                paper.date ? formatDate(paper.date) : "________"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "Time:" }),
                " ",
                paper.duration
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "Max Marks:" }),
                " ",
                paper.maxMarks
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border border-border rounded p-2 text-xs mb-4 italic", children: paper.instructions }),
            sections.map((_sec, _si) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-bold text-sm border-b border-border pb-1 mb-2", children: [
                _sec.title,
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "float-right", children: [
                  "[",
                  _sec.marks,
                  " Marks]"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("ol", { className: "list-decimal pl-5 space-y-2", children: [
                _sec.questions.map((q) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "text-xs", children: [
                  q,
                  _sec.type === "FillInBlank" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-2 inline-block w-36 border-b border-foreground align-bottom", children: " " }),
                  _sec.type === "TrueFalse" && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-3 text-xs font-normal", children: [
                    "True",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block size-3 rounded-full border border-foreground align-middle" }),
                    "  ",
                    "False",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block size-3 rounded-full border border-foreground align-middle" })
                  ] })
                ] }, q)),
                _sec.questions.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("li", { className: "text-xs text-muted-foreground", children: "No questions added." })
              ] })
            ] }, _sec.id)),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border mt-6 pt-2 text-xs text-center text-muted-foreground", children: "— End of Paper —" })
          ]
        }
      )
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground", children: "Examination Paper Maker" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          onClick: () => setPreview(true),
          "data-ocid": "exam.paper.preview_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 14, className: "mr-1.5" }),
            " Preview & Print"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-5 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm font-display", children: "Paper Details" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 col-span-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "School Name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: paper.schoolName,
              onChange: (e) => setPaper((p) => ({ ...p, schoolName: e.target.value })),
              "data-ocid": "exam.paper.school.input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Subject" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: paper.subject,
              onChange: (e) => setPaper((p) => ({ ...p, subject: e.target.value })),
              "data-ocid": "exam.paper.subject.input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Class" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Select,
            {
              value: paper.classLevel,
              onValueChange: (v) => setPaper((p) => ({ ...p, classLevel: v })),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "exam.paper.class.select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: CLASS_ORDER.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c, children: CLASS_LABELS[c] }, c)) })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          DateInput,
          {
            label: "Exam Date",
            value: paper.date,
            onChange: (iso) => setPaper((p) => ({ ...p, date: iso })),
            "data-ocid": "exam.paper.date.input"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Duration" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: paper.duration,
              onChange: (e) => setPaper((p) => ({ ...p, duration: e.target.value })),
              placeholder: "3 Hours",
              "data-ocid": "exam.paper.duration.input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 col-span-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Instructions" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Textarea,
            {
              value: paper.instructions,
              onChange: (e) => setPaper((p) => ({ ...p, instructions: e.target.value })),
              rows: 2,
              "data-ocid": "exam.paper.instructions.textarea"
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: sections.map((sec, si) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      PaperSectionEditor,
      {
        section: sec,
        index: si,
        onAddQuestion: addQuestion,
        onRemoveQuestion: removeQuestion,
        onRemoveSection: (id) => setSections((ss) => ss.filter((s) => s.id !== id))
      },
      sec.id
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        variant: "outline",
        onClick: () => setAddSecOpen(true),
        "data-ocid": "exam.paper.add_section_button",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 14, className: "mr-1.5" }),
          " Add Section"
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: addSecOpen, onOpenChange: setAddSecOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      DialogContent,
      {
        className: "z-[200]",
        "data-ocid": "exam.paper.section.dialog",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Add Section" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Section Title" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  value: secForm.title,
                  onChange: (e) => setSecForm((f) => ({ ...f, title: e.target.value })),
                  placeholder: "e.g. Section A – MCQ",
                  "data-ocid": "exam.paper.section.title.input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Type" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: secForm.type,
                  onValueChange: (v) => setSecForm((f) => ({ ...f, type: v })),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "exam.paper.section.type.select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "MCQ", children: "MCQ" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "ShortAnswer", children: "Short Answer" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "LongAnswer", children: "Long Answer" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "FillInBlank", children: "Fill in the Blank" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "TrueFalse", children: "True / False" })
                    ] })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Total Marks" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  value: secForm.marks,
                  onChange: (e) => setSecForm((f) => ({ ...f, marks: e.target.value })),
                  placeholder: "10",
                  "data-ocid": "exam.paper.section.marks.input"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                onClick: () => setAddSecOpen(false),
                "data-ocid": "exam.paper.section.cancel_button",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                onClick: addSection,
                "data-ocid": "exam.paper.section.submit_button",
                children: "Add Section"
              }
            )
          ] })
        ]
      }
    ) })
  ] });
}
function PaperSectionEditor({
  section,
  index,
  onAddQuestion,
  onRemoveQuestion,
  onRemoveSection
}) {
  const [newQ, setNewQ] = reactExports.useState("");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-xl border border-border bg-card overflow-hidden",
      "data-ocid": `exam.paper.section.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/30 border-b border-border px-5 py-3 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: section.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              section.type,
              " · ",
              section.marks,
              " marks"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              className: "size-8 text-destructive hover:text-destructive",
              onClick: () => onRemoveSection(section.id),
              "data-ocid": `exam.paper.delete_section.${index + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 13 })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-2", children: [
          section.questions.map((q, qi) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-2 group",
              "data-ocid": `exam.paper.section.question.${index + 1}.${qi + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground w-5 shrink-0", children: [
                  qi + 1,
                  "."
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground flex-1", children: q }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "ghost",
                    size: "icon",
                    className: "size-6 opacity-0 group-hover:opacity-100 text-destructive hover:text-destructive",
                    onClick: () => onRemoveQuestion(section.id, qi),
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 11 })
                  }
                )
              ]
            },
            `${section.id}-q-${qi}`
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 mt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: newQ,
                onChange: (e) => setNewQ(e.target.value),
                placeholder: "Type a question and press Add",
                className: "text-sm",
                onKeyDown: (e) => {
                  if (e.key === "Enter" && newQ) {
                    onAddQuestion(section.id, newQ);
                    setNewQ("");
                  }
                },
                "data-ocid": `exam.paper.section.new_question.${index + 1}`
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                variant: "outline",
                onClick: () => {
                  if (newQ) {
                    onAddQuestion(section.id, newQ);
                    setNewQ("");
                  }
                },
                "data-ocid": `exam.paper.section.add_question.${index + 1}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 13 })
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function BulkAdmitCardModal({ onClose }) {
  const sessionId = useAppStore((s) => s.currentSession);
  const { data: timetables = [] } = useGetSmartExamTimetables(sessionId);
  const { data: students = [] } = useStudents();
  const [selectedExam, setSelectedExam] = reactExports.useState("");
  const [classFilter, setClassFilter] = reactExports.useState("all");
  const exam = timetables.find((t) => t.id === selectedExam);
  const filteredStudents = students.filter(
    (s) => classFilter === "all" || s.classLevel === classFilter
  );
  function handlePrint() {
    window.print();
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: true, onOpenChange: onClose, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-2xl max-h-[90vh] overflow-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Bulk Print Admit Cards" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Exam" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: selectedExam, onValueChange: setSelectedExam, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "examinations.bulk_admit.exam_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select exam" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: timetables.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: t.id, children: t.examName }, t.id)) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Class Filter" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: classFilter, onValueChange: setClassFilter, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "examinations.bulk_admit.class_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All Classes" }),
              CLASS_ORDER.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c, children: CLASS_LABELS[c] }, c))
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
        filteredStudents.length,
        " student(s) will be printed."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "print-content hidden", children: filteredStudents.map((stu, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: idx > 0 ? "print-break" : "", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          style: {
            padding: 16,
            border: "1px solid #ccc",
            marginBottom: 8
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { style: { fontSize: 14, fontWeight: "bold" }, children: "ADMIT CARD" }),
            exam && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { style: { fontSize: 12 }, children: [
              "Exam: ",
              exam.examName
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { style: { fontSize: 12 }, children: [
              "Adm No: ",
              stu.admNo
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { style: { fontSize: 12 }, children: [
              "Name: ",
              stu.fullName
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { style: { fontSize: 12 }, children: [
              "Class:",
              " ",
              CLASS_LABELS[stu.classLevel] ?? stu.classLevel,
              " ",
              "– ",
              stu.sectionId
            ] }),
            exam && exam.entries.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "table",
              {
                style: {
                  width: "100%",
                  fontSize: 11,
                  marginTop: 8,
                  borderCollapse: "collapse"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "th",
                      {
                        style: {
                          border: "1px solid #999",
                          padding: "2px 4px",
                          textAlign: "left"
                        },
                        children: "Subject"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "th",
                      {
                        style: {
                          border: "1px solid #999",
                          padding: "2px 4px"
                        },
                        children: "Date"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "th",
                      {
                        style: {
                          border: "1px solid #999",
                          padding: "2px 4px"
                        },
                        children: "Day"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "th",
                      {
                        style: {
                          border: "1px solid #999",
                          padding: "2px 4px"
                        },
                        children: "Time"
                      }
                    )
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: exam.entries.map((e, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "td",
                      {
                        style: {
                          border: "1px solid #999",
                          padding: "2px 4px"
                        },
                        children: e.subjectName
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "td",
                      {
                        style: {
                          border: "1px solid #999",
                          padding: "2px 4px",
                          textAlign: "center"
                        },
                        children: formatDate(e.date)
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "td",
                      {
                        style: {
                          border: "1px solid #999",
                          padding: "2px 4px",
                          textAlign: "center"
                        },
                        children: e.day
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "td",
                      {
                        style: {
                          border: "1px solid #999",
                          padding: "2px 4px",
                          textAlign: "center"
                        },
                        children: [
                          exam.startTime,
                          "–",
                          exam.endTime
                        ]
                      }
                    )
                  ] }, `entry-${i}-${e.subjectName}`)) })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                style: {
                  marginTop: 16,
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 11
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Class Teacher Signature: __________" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Principal Signature: __________" })
                ]
              }
            )
          ]
        }
      ) }, stu.id)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", onClick: onClose, children: "Cancel" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: handlePrint,
          disabled: !selectedExam,
          "data-ocid": "examinations.bulk_admit.print_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { size: 14, className: "mr-1" }),
            "Print All (",
            filteredStudents.length,
            ")"
          ]
        }
      )
    ] })
  ] }) });
}
function BulkDeskSlipModal({ onClose }) {
  const sessionId = useAppStore((s) => s.currentSession);
  const { data: timetables = [] } = useGetSmartExamTimetables(sessionId);
  const { data: students = [] } = useStudents();
  const [selectedExam, setSelectedExam] = reactExports.useState("");
  const [classFilter, setClassFilter] = reactExports.useState("all");
  const exam = timetables.find((t) => t.id === selectedExam);
  const filteredStudents = students.filter(
    (s) => classFilter === "all" || s.classLevel === classFilter
  );
  function handlePrint() {
    window.print();
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: true, onOpenChange: onClose, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-2xl max-h-[90vh] overflow-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Bulk Print Desk Slips" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Exam" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: selectedExam, onValueChange: setSelectedExam, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "examinations.bulk_desk.exam_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select exam" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: timetables.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: t.id, children: t.examName }, t.id)) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Class Filter" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: classFilter, onValueChange: setClassFilter, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "examinations.bulk_desk.class_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All Classes" }),
              CLASS_ORDER.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c, children: CLASS_LABELS[c] }, c))
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
        filteredStudents.length,
        " student(s) will be printed."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "print-content hidden", children: filteredStudents.map((stu, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: idx > 0 ? "print-break" : "", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          style: {
            padding: 10,
            border: "2px solid #333",
            width: 240,
            marginBottom: 8,
            fontSize: 11
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: {
                  fontWeight: "bold",
                  fontSize: 13,
                  marginBottom: 4
                },
                children: "DESK SLIP"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Name:" }),
              " ",
              stu.fullName
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Adm No:" }),
              " ",
              stu.admNo
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Class:" }),
              " ",
              CLASS_LABELS[stu.classLevel] ?? stu.classLevel,
              " ",
              "– ",
              stu.sectionId
            ] }),
            exam && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { marginTop: 4, fontWeight: "bold" }, children: exam.examName }),
              exam.entries.slice(0, 5).map((e, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                e.subjectName,
                ": ",
                formatDate(e.date)
              ] }, `preview-${i}-${e.subjectName}`)),
              exam.entries.length > 5 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                "+",
                exam.entries.length - 5,
                " more…"
              ] })
            ] })
          ]
        }
      ) }, stu.id)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", onClick: onClose, children: "Cancel" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: handlePrint,
          disabled: !selectedExam,
          "data-ocid": "examinations.bulk_desk.print_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { size: 14, className: "mr-1" }),
            "Print All (",
            filteredStudents.length,
            ")"
          ]
        }
      )
    ] })
  ] }) });
}
function ExaminationsPage() {
  const [activeTab, setActiveTab] = reactExports.useState("timetable");
  const [showAdmitPrint, setShowAdmitPrint] = reactExports.useState(false);
  const [showBulkAdmit, setShowBulkAdmit] = reactExports.useState(false);
  const [showBulkDesk, setShowBulkDesk] = reactExports.useState(false);
  const { data: allCertTemplates = [] } = useCertificateTemplates();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col h-full min-h-0", "data-ocid": "examinations.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b px-6 py-4 flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-9 rounded-lg bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "size-5 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "Examinations" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Configure exams, enter marks, view results & performance reports" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Tabs,
      {
        value: activeTab,
        onValueChange: setActiveTab,
        className: "flex flex-col flex-1 min-h-0",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b px-4 flex-shrink-0 overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            TabsList,
            {
              className: "h-11 bg-transparent p-0 gap-0.5 flex-nowrap",
              "data-ocid": "examinations.tabs",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  TabsTrigger,
                  {
                    value: "config",
                    className: "gap-1.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-md px-3 text-xs whitespace-nowrap",
                    "data-ocid": "examinations.config.tab",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Settings2, { size: 13 }),
                      " Exam Config"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  TabsTrigger,
                  {
                    value: "marks",
                    className: "gap-1.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-md px-3 text-xs whitespace-nowrap",
                    "data-ocid": "examinations.marks.tab",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { size: 13 }),
                      " Marks Entry"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  TabsTrigger,
                  {
                    value: "results",
                    className: "gap-1.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-md px-3 text-xs whitespace-nowrap",
                    "data-ocid": "examinations.results.tab",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { size: 13 }),
                      " Results"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  TabsTrigger,
                  {
                    value: "academic",
                    className: "gap-1.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-md px-3 text-xs whitespace-nowrap",
                    "data-ocid": "examinations.academic.tab",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ChartNoAxesColumn, { size: 13 }),
                      " Performance"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  TabsTrigger,
                  {
                    value: "timetable",
                    className: "gap-1.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-md px-3 text-xs whitespace-nowrap",
                    "data-ocid": "examinations.timetable.tab",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 13 }),
                      " Exam Timetable"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  TabsTrigger,
                  {
                    value: "syllabus",
                    className: "gap-1.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-md px-3 text-xs whitespace-nowrap",
                    "data-ocid": "examinations.syllabus.tab",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { size: 13 }),
                      " Syllabus Q&A"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  TabsTrigger,
                  {
                    value: "online",
                    className: "gap-1.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-md px-3 text-xs whitespace-nowrap",
                    "data-ocid": "examinations.online.tab",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { size: 13 }),
                      " Online Exams"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  TabsTrigger,
                  {
                    value: "paper",
                    className: "gap-1.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-md px-3 text-xs whitespace-nowrap",
                    "data-ocid": "examinations.paper.tab",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 13 }),
                      " Paper Maker"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  TabsTrigger,
                  {
                    value: "admitcards",
                    className: "gap-1.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-md px-3 text-xs whitespace-nowrap",
                    "data-ocid": "examinations.admitcards.tab",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { size: 13 }),
                      " Admit Cards"
                    ]
                  }
                )
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-h-0 overflow-auto bg-background", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "config", className: "m-0 p-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ExamConfigTab, {}) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "marks", className: "m-0 p-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MarksEntryTab, {}) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "results", className: "m-0 p-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ExamResultsTab, {}) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "academic", className: "m-0 p-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AcademicPerformanceTab, {}) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "timetable", className: "m-0 p-0 h-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SmartTimetableTab, {}) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "syllabus", className: "m-0 p-0 h-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SyllabusQATab, {}) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "online", className: "m-0 p-0 h-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(OnlineExamsTab, {}) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "paper", className: "m-0 p-0 h-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PaperMakerTab, {}) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "admitcards", className: "m-0 p-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-xl space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-display font-bold text-foreground", children: "Print Admit Cards" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Generate and print admit cards for any student using your Certificate Studio template." })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-5 space-y-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-foreground", children: [
                  "Admit cards auto-fill student details and exam schedule from the saved timetable. Customize the template in",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Certificate Studio → Admit Card" }),
                  "."
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      onClick: () => setShowBulkAdmit(true),
                      "data-ocid": "examinations.bulk_admit_card.open_modal_button",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { size: 15, className: "mr-2" }),
                        "Bulk Print Admit Cards"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      variant: "outline",
                      onClick: () => setShowBulkDesk(true),
                      "data-ocid": "examinations.bulk_desk_slip.open_modal_button",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { size: 15, className: "mr-2" }),
                        "Bulk Print Desk Slips"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      variant: "ghost",
                      onClick: () => setShowAdmitPrint(true),
                      "data-ocid": "examinations.admit_card.print_button",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { size: 15, className: "mr-2" }),
                        "Select Student & Print"
                      ]
                    }
                  )
                ] })
              ] })
            ] }) })
          ] })
        ]
      }
    ),
    showBulkAdmit && /* @__PURE__ */ jsxRuntimeExports.jsx(BulkAdmitCardModal, { onClose: () => setShowBulkAdmit(false) }),
    showBulkDesk && /* @__PURE__ */ jsxRuntimeExports.jsx(BulkDeskSlipModal, { onClose: () => setShowBulkDesk(false) }),
    showAdmitPrint && (() => {
      const tmpl = allCertTemplates.find(
        (t) => t.templateType === "AdmitCard" && t.isDefault
      ) ?? allCertTemplates.find((t) => t.templateType === "AdmitCard") ?? null;
      return /* @__PURE__ */ jsxRuntimeExports.jsx(
        GeneratePrintModal,
        {
          template: tmpl,
          forcedType: "AdmitCard",
          onClose: () => setShowAdmitPrint(false)
        }
      );
    })()
  ] });
}
export {
  ExaminationsPage as default
};
