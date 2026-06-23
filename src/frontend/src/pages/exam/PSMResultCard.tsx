/**
 * PSM-style exam result card — matches the P S M Kinder Garten School template.
 * Renders a printable A4 result card with:
 *  - School header with logo + name
 *  - Record of Academic Performance title
 *  - Student info table
 *  - Scholastic Area table (multi-term columns)
 *  - Co-Scholastic Areas table (A/B/C grading)
 *  - Grading Reference table
 *  - Footer with signatures
 */
import type { ExamResultV2 } from "@/backend.d";
import { calcGrade } from "@/pages/exam/MarksEntryTab";

// Co-Scholastic activities default rows
const CO_SCHOLASTIC_ACTIVITIES = [
  "Discipline",
  "Physical Training",
  "Sports",
  "Conversation",
  "Musical Activity",
  "Drawing / Art",
];

// Grading reference scale
const GRADING_SCALE = [
  { grade: "A1", range: "91-100", label: "Outstanding" },
  { grade: "A2", range: "81-90", label: "Excellent" },
  { grade: "B1", range: "71-80", label: "Very Good" },
  { grade: "B2", range: "61-70", label: "Good" },
  { grade: "C1", range: "51-60", label: "Average" },
  { grade: "C2", range: "41-50", label: "Satisfactory" },
  { grade: "D", range: "33-40", label: "Needs Improvement" },
  { grade: "E", range: "32 & Below", label: "Fail" },
];

function gradeColorStyle(grade: string): React.CSSProperties {
  const map: Record<string, React.CSSProperties> = {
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
    C: { backgroundColor: "#dc2626", color: "#fff", fontWeight: 700 },
  };
  return map[grade] ?? { backgroundColor: "#f3f4f6", color: "#374151" };
}

export interface PSMResultCardProps {
  result: ExamResultV2;
  studentName: string;
  admNo: string;
  className: string;
  section?: string | null;
  rollNo?: string;
  fatherName?: string;
  motherName?: string;
  address?: string;
  photoUrl?: string;
  schoolName: string;
  schoolAddress?: string;
  schoolLogoUrl?: string;
  sessionId: string;
  /** Map of termName → ExamResultV2 for multi-term display */
  allTermResults?: ExamResultV2[];
}

import React from "react";

export function PSMResultCard({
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
  allTermResults = [],
}: PSMResultCardProps) {
  // Build term columns: use allTermResults if provided, otherwise just this single result
  const terms: ExamResultV2[] =
    allTermResults.length > 0 ? allTermResults : [result];

  // Collect all unique subject names across all terms, in order
  const subjectNames: string[] = [];
  const seenSubjects = new Set<string>();
  for (const term of terms) {
    for (const sm of term.subjectMarks) {
      if (!seenSubjects.has(sm.subjectName)) {
        seenSubjects.add(sm.subjectName);
        subjectNames.push(sm.subjectName);
      }
    }
  }
  // If single exam result, use its subjects
  if (subjectNames.length === 0) {
    for (const sm of result.subjectMarks) {
      if (!seenSubjects.has(sm.subjectName)) {
        seenSubjects.add(sm.subjectName);
        subjectNames.push(sm.subjectName);
      }
    }
  }

  // Compute Final Assessment (average across all terms per subject)
  function getSubjectMark(termResult: ExamResultV2, subjectName: string) {
    return termResult.subjectMarks.find((sm) => sm.subjectName === subjectName);
  }

  function getFinalAssessment(subjectName: string): {
    obtained: number;
    max: number;
    grade: string;
  } {
    const validMarks = terms
      .map((t) => getSubjectMark(t, subjectName))
      .filter(Boolean);
    const obtained = validMarks.reduce(
      (sum, sm) => sum + (sm?.marksObtained ?? 0),
      0,
    );
    const max = validMarks.reduce((sum, sm) => sum + (sm?.maxMarks ?? 0), 0);
    const { grade } = calcGrade(obtained, max);
    return { obtained, max, grade };
  }

  // Grand totals
  function getTermTotal(termResult: ExamResultV2): {
    obtained: number;
    max: number;
  } {
    return {
      obtained: termResult.totalObtained,
      max: termResult.totalMax,
    };
  }

  const finalTotalObtained = terms.reduce((s, t) => s + t.totalObtained, 0);
  const finalTotalMax = terms.reduce((s, t) => s + t.totalMax, 0);
  const { grade: finalOverallGrade } = calcGrade(
    finalTotalObtained,
    finalTotalMax,
  );
  const isPassed = terms.every((t) => t.overallPassed);

  // Co-scholastic: default B for all
  const coScholasticGrades: Record<string, string[]> = {};
  for (const act of CO_SCHOLASTIC_ACTIVITIES) {
    coScholasticGrades[act] = terms.map(() => "B");
  }

  const examLabel = result.examName;

  const tableStyle: React.CSSProperties = {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: "11px",
  };
  const thStyle: React.CSSProperties = {
    border: "1px solid #555",
    padding: "4px 6px",
    textAlign: "center",
    backgroundColor: "#1e293b",
    color: "#fff",
    fontWeight: 700,
    fontSize: "10px",
  };
  const tdStyle: React.CSSProperties = {
    border: "1px solid #555",
    padding: "4px 6px",
    textAlign: "center",
    fontSize: "10.5px",
  };
  const tdLeftStyle: React.CSSProperties = {
    ...tdStyle,
    textAlign: "left",
    fontWeight: 500,
  };

  return (
    <div
      style={{
        fontFamily: "'Arial', 'DejaVu Sans', sans-serif",
        width: "210mm",
        minHeight: "297mm",
        padding: "10mm 12mm",
        backgroundColor: "#fff",
        color: "#000",
        boxSizing: "border-box",
        position: "relative",
      }}
      className="psm-result-card"
    >
      {/* ── HEADER ────────────────────────────────────────────────────────── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          borderBottom: "3px double #8B0000",
          paddingBottom: "8px",
          marginBottom: "6px",
        }}
      >
        {/* Logo area */}
        <div
          style={{
            width: 60,
            height: 60,
            flexShrink: 0,
            borderRadius: "50%",
            overflow: "hidden",
            border: "2px solid #8B0000",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#fff5f5",
          }}
        >
          {schoolLogoUrl ? (
            <img
              src={schoolLogoUrl}
              alt="School Logo"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          ) : (
            <span style={{ fontSize: 22, color: "#8B0000", fontWeight: 900 }}>
              {(schoolName ?? "S").charAt(0)}
            </span>
          )}
        </div>

        {/* School name & address */}
        <div style={{ flex: 1, textAlign: "center" }}>
          <div
            style={{
              fontSize: 20,
              fontWeight: 900,
              color: "#8B0000",
              letterSpacing: "0.5px",
              textTransform: "uppercase",
            }}
          >
            {schoolName}
          </div>
          {schoolAddress && (
            <div style={{ fontSize: 10, color: "#555", marginTop: 2 }}>
              {schoolAddress}
            </div>
          )}
        </div>

        {/* Photo area */}
        <div
          style={{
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
            textAlign: "center",
          }}
        >
          {photoUrl ? (
            <img
              src={photoUrl}
              alt={studentName}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          ) : (
            <span>Photo</span>
          )}
        </div>
      </div>

      {/* ── TITLE ─────────────────────────────────────────────────────────── */}
      <div
        style={{
          textAlign: "center",
          fontSize: 13,
          fontWeight: 800,
          letterSpacing: "0.5px",
          backgroundColor: "#1e293b",
          color: "#fff",
          padding: "4px 0",
          marginBottom: 6,
          textTransform: "uppercase",
        }}
      >
        Record of Academic Performance {sessionId}
        {examLabel && (
          <span
            style={{
              fontSize: 10,
              fontWeight: 400,
              marginLeft: 8,
              opacity: 0.85,
            }}
          >
            — {examLabel}
          </span>
        )}
      </div>

      {/* ── STUDENT INFO ──────────────────────────────────────────────────── */}
      <table style={{ ...tableStyle, marginBottom: 6 }}>
        <tbody>
          <tr>
            <td
              style={{
                ...tdLeftStyle,
                width: "15%",
                backgroundColor: "#f1f5f9",
              }}
            >
              <strong>Reg. No.</strong>
            </td>
            <td style={{ ...tdLeftStyle, width: "22%" }}>{admNo}</td>
            <td
              style={{
                ...tdLeftStyle,
                width: "15%",
                backgroundColor: "#f1f5f9",
              }}
            >
              <strong>Name of Student</strong>
            </td>
            <td style={{ ...tdLeftStyle, width: "28%" }}>{studentName}</td>
            <td
              style={{
                ...tdLeftStyle,
                width: "8%",
                backgroundColor: "#f1f5f9",
              }}
            >
              <strong>Roll No.</strong>
            </td>
            <td style={{ ...tdLeftStyle, width: "12%" }}>{rollNo ?? "—"}</td>
          </tr>
          <tr>
            <td style={{ ...tdLeftStyle, backgroundColor: "#f1f5f9" }}>
              <strong>Class</strong>
            </td>
            <td style={tdLeftStyle}>
              {className}
              {section ? ` - ${section}` : ""}
            </td>
            <td style={{ ...tdLeftStyle, backgroundColor: "#f1f5f9" }}>
              <strong>Father's Name</strong>
            </td>
            <td style={tdLeftStyle}>{fatherName ?? "—"}</td>
            <td style={{ ...tdLeftStyle, backgroundColor: "#f1f5f9" }}>
              <strong>Mother's Name</strong>
            </td>
            <td style={tdLeftStyle}>{motherName ?? "—"}</td>
          </tr>
          {address && (
            <tr>
              <td style={{ ...tdLeftStyle, backgroundColor: "#f1f5f9" }}>
                <strong>Address</strong>
              </td>
              <td colSpan={5} style={tdLeftStyle}>
                {address}
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* ── SCHOLASTIC AREA TABLE ─────────────────────────────────────────── */}
      <table style={{ ...tableStyle, marginBottom: 2 }}>
        <thead>
          {/* Main header row */}
          <tr>
            <th
              rowSpan={2}
              style={{
                ...thStyle,
                textAlign: "left",
                width: "22%",
                verticalAlign: "middle",
                backgroundColor: "#8B0000",
              }}
            >
              SCHOLASTIC AREA
            </th>
            {terms.map((term) => (
              <th
                key={term.id}
                colSpan={2}
                style={{
                  ...thStyle,
                  backgroundColor: "#1e3a5f",
                }}
              >
                {term.examName.toUpperCase()}
              </th>
            ))}
            <th colSpan={3} style={{ ...thStyle, backgroundColor: "#1a5c2a" }}>
              FINAL ASSESSMENT
            </th>
          </tr>
          {/* Sub-header row */}
          <tr>
            {terms.map((term) => (
              <React.Fragment key={`sub-${term.id}`}>
                <th
                  style={{
                    ...thStyle,
                    backgroundColor: "#2d4a7a",
                    fontSize: 9,
                  }}
                >
                  Max M.
                </th>
                <th
                  style={{
                    ...thStyle,
                    backgroundColor: "#2d4a7a",
                    fontSize: 9,
                  }}
                >
                  Obtain
                </th>
              </React.Fragment>
            ))}
            <th style={{ ...thStyle, backgroundColor: "#1e7a36", fontSize: 9 }}>
              Max
            </th>
            <th style={{ ...thStyle, backgroundColor: "#1e7a36", fontSize: 9 }}>
              Obtain
            </th>
            <th style={{ ...thStyle, backgroundColor: "#1e7a36", fontSize: 9 }}>
              Grade
            </th>
          </tr>
        </thead>
        <tbody>
          {subjectNames.map((subj, si) => {
            const final = getFinalAssessment(subj);
            return (
              <tr
                key={subj}
                style={{ backgroundColor: si % 2 === 0 ? "#fff" : "#f8fafc" }}
              >
                <td style={tdLeftStyle}>{subj}</td>
                {terms.map((term) => {
                  const sm = getSubjectMark(term, subj);
                  return (
                    <React.Fragment key={`${subj}-${term.id}`}>
                      <td style={tdStyle}>{sm?.maxMarks ?? "—"}</td>
                      <td style={tdStyle}>{sm?.marksObtained ?? "—"}</td>
                    </React.Fragment>
                  );
                })}
                <td style={tdStyle}>{final.max}</td>
                <td style={tdStyle}>{final.obtained}</td>
                <td style={{ ...tdStyle, padding: "2px" }}>
                  <span
                    style={{
                      ...gradeColorStyle(final.grade),
                      display: "inline-block",
                      padding: "2px 6px",
                      borderRadius: 3,
                      fontSize: 10,
                      minWidth: 24,
                      textAlign: "center",
                    }}
                  >
                    {final.grade}
                  </span>
                </td>
              </tr>
            );
          })}
          {/* TOTAL row */}
          <tr style={{ backgroundColor: "#e2e8f0", fontWeight: 700 }}>
            <td
              style={{
                ...tdLeftStyle,
                fontWeight: 800,
                backgroundColor: "#cbd5e1",
              }}
            >
              TOTAL
            </td>
            {terms.map((term) => {
              const tot = getTermTotal(term);
              return (
                <React.Fragment key={`tot-${term.id}`}>
                  <td style={{ ...tdStyle, fontWeight: 700 }}>{tot.max}</td>
                  <td style={{ ...tdStyle, fontWeight: 700 }}>
                    {tot.obtained}
                  </td>
                </React.Fragment>
              );
            })}
            <td style={{ ...tdStyle, fontWeight: 700 }}>{finalTotalMax}</td>
            <td style={{ ...tdStyle, fontWeight: 700 }}>
              {finalTotalObtained}
            </td>
            <td style={{ ...tdStyle, padding: "2px" }}>
              <span
                style={{
                  ...gradeColorStyle(finalOverallGrade),
                  display: "inline-block",
                  padding: "2px 6px",
                  borderRadius: 3,
                  fontSize: 10,
                  minWidth: 24,
                  textAlign: "center",
                }}
              >
                {finalOverallGrade}
              </span>
            </td>
          </tr>
        </tbody>
      </table>

      {/* ── SUMMARY LINE ──────────────────────────────────────────────────── */}
      <div
        style={{
          display: "flex",
          gap: "24px",
          alignItems: "center",
          padding: "5px 8px",
          border: "1px solid #555",
          borderTop: "none",
          marginBottom: 8,
          backgroundColor: "#f8fafc",
          fontSize: 11,
        }}
      >
        <span>
          <strong>Total Marks:</strong> {finalTotalMax}
        </span>
        <span>
          <strong>Marks Obtained:</strong> {finalTotalObtained}
        </span>
        <span>
          <strong>Percentage:</strong>{" "}
          {finalTotalMax > 0
            ? ((finalTotalObtained / finalTotalMax) * 100).toFixed(1)
            : "0.0"}
          %
        </span>
        <span>
          <strong>Result:</strong>{" "}
          <span
            style={{
              backgroundColor: isPassed ? "#16a34a" : "#dc2626",
              color: "#fff",
              padding: "1px 8px",
              borderRadius: 3,
              fontWeight: 700,
              fontSize: 11,
            }}
          >
            {isPassed ? "PASS" : "FAIL"}
          </span>
        </span>
      </div>

      {/* ── CO-SCHOLASTIC + GRADING REFERENCE (side by side) ──────────────── */}
      <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
        {/* Co-Scholastic Table */}
        <div style={{ flex: 3 }}>
          <table style={tableStyle}>
            <thead>
              <tr>
                <th
                  colSpan={1 + terms.length}
                  style={{
                    ...thStyle,
                    backgroundColor: "#7B2D8B",
                    textAlign: "center",
                    fontSize: 11,
                    padding: "5px",
                  }}
                >
                  Co-Scholastic Areas
                </th>
              </tr>
              <tr>
                <th
                  colSpan={1 + terms.length}
                  style={{
                    ...thStyle,
                    backgroundColor: "#9c4cad",
                    fontWeight: 400,
                    fontSize: 9,
                    padding: "2px",
                  }}
                >
                  3 Point Grading Scale (A, B, C)
                </th>
              </tr>
              <tr>
                <th
                  style={{
                    ...thStyle,
                    backgroundColor: "#6b21a8",
                    textAlign: "left",
                  }}
                >
                  Activity
                </th>
                {terms.map((term) => (
                  <th
                    key={`co-${term.id}`}
                    style={{ ...thStyle, backgroundColor: "#6b21a8" }}
                  >
                    {term.examName}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {CO_SCHOLASTIC_ACTIVITIES.map((act, ai) => (
                <tr
                  key={act}
                  style={{
                    backgroundColor: ai % 2 === 0 ? "#fdf4ff" : "#f3e8ff",
                  }}
                >
                  <td style={tdLeftStyle}>{act}</td>
                  {terms.map((term, ti) => (
                    <td
                      key={`${act}-${term.id}`}
                      style={{ ...tdStyle, padding: "2px" }}
                    >
                      <span
                        style={{
                          ...gradeColorStyle(
                            coScholasticGrades[act]?.[ti] ?? "B",
                          ),
                          display: "inline-block",
                          padding: "1px 5px",
                          borderRadius: 3,
                          fontSize: 10,
                          minWidth: 20,
                          textAlign: "center",
                        }}
                      >
                        {coScholasticGrades[act]?.[ti] ?? "B"}
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Grading Reference Table */}
        <div style={{ flex: 1.2 }}>
          <table style={tableStyle}>
            <thead>
              <tr>
                <th
                  colSpan={3}
                  style={{
                    ...thStyle,
                    backgroundColor: "#374151",
                    fontSize: 10,
                    padding: "5px",
                  }}
                >
                  Grading on 8 Point Scale
                </th>
              </tr>
              <tr>
                <th
                  style={{
                    ...thStyle,
                    backgroundColor: "#4b5563",
                    fontSize: 9,
                  }}
                >
                  Grade
                </th>
                <th
                  style={{
                    ...thStyle,
                    backgroundColor: "#4b5563",
                    fontSize: 9,
                  }}
                >
                  Marks Range
                </th>
                <th
                  style={{
                    ...thStyle,
                    backgroundColor: "#4b5563",
                    fontSize: 9,
                  }}
                >
                  Remark
                </th>
              </tr>
            </thead>
            <tbody>
              {GRADING_SCALE.map((gs, gi) => (
                <tr
                  key={gs.grade}
                  style={{ backgroundColor: gi % 2 === 0 ? "#fff" : "#f9fafb" }}
                >
                  <td style={{ ...tdStyle, padding: "2px 4px" }}>
                    <span
                      style={{
                        ...gradeColorStyle(gs.grade),
                        display: "inline-block",
                        padding: "1px 5px",
                        borderRadius: 3,
                        fontSize: 10,
                        minWidth: 22,
                        textAlign: "center",
                      }}
                    >
                      {gs.grade}
                    </span>
                  </td>
                  <td style={{ ...tdStyle, fontSize: 9 }}>{gs.range}</td>
                  <td style={{ ...tdStyle, textAlign: "left", fontSize: 9 }}>
                    {gs.label}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Remarks */}
      {result.remarks && (
        <div
          style={{
            border: "1px solid #ccc",
            padding: "4px 8px",
            marginBottom: 8,
            fontSize: 10,
          }}
        >
          <strong>Remarks:</strong> {result.remarks}
        </div>
      )}

      {/* ── FOOTER ────────────────────────────────────────────────────────── */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          marginTop: "auto",
          paddingTop: 24,
          borderTop: "1px solid #ccc",
        }}
      >
        <div style={{ textAlign: "center", fontSize: 10 }}>
          <div
            style={{
              width: 120,
              borderTop: "1px solid #333",
              paddingTop: 3,
              marginTop: 24,
            }}
          >
            Class Teacher's Signature
          </div>
        </div>
        <div style={{ textAlign: "center", fontSize: 9, color: "#666" }}>
          <div>Result declared on: _______________</div>
        </div>
        <div style={{ textAlign: "center", fontSize: 10 }}>
          <div
            style={{
              width: 120,
              borderTop: "1px solid #333",
              paddingTop: 3,
              marginTop: 24,
            }}
          >
            Principal's Signature
          </div>
        </div>
      </div>
    </div>
  );
}
