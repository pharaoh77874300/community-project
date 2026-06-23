import {
  type CertificateTemplateBackend,
  useCertificateTemplates,
} from "@/hooks/useBackend";
import { useMemo } from "react";

// ─── Paper Size Dimensions (px at 96dpi) ─────────────────────────────────────
const PAPER_DIMS: Record<
  string,
  { w: number; h: number; mmW: number; mmH: number }
> = {
  A4: { w: 794, h: 1123, mmW: 210, mmH: 297 },
  A5: { w: 559, h: 794, mmW: 148, mmH: 210 },
  "Half-Page": { w: 794, h: 397, mmW: 210, mmH: 105 },
  "Quarter-Page": { w: 397, h: 559, mmW: 105, mmH: 148 },
  Letter: { w: 816, h: 1056, mmW: 216, mmH: 279 },
};

// ─── Types ────────────────────────────────────────────────────────────────────
export interface FeeItem {
  headingName: string;
  months: string[];
  amount: number;
}

export interface MarkItem {
  subject: string;
  maxMarks: number;
  obtained: number;
  grade?: string;
}

export interface ExamScheduleItem {
  subject: string;
  date: string;
  time: string;
}

export interface RendererDataContext {
  // Student
  studentName?: string;
  admNo?: string;
  srNo?: string;
  className?: string;
  section?: string;
  rollNo?: string;
  fatherName?: string;
  motherName?: string;
  dob?: string;
  currentAddress?: string;
  permanentAddress?: string;
  phone?: string;
  gender?: string;
  category?: string;
  religion?: string;
  bloodGroup?: string;
  aadhaarNo?: string;
  penNo?: string;
  apaarNo?: string;
  session?: string;
  sessionId?: string;
  feeBalance?: string;
  transportRoute?: string;
  pickupPoint?: string;
  studentPhoto?: string;
  // School
  schoolName?: string;
  schoolAddress?: string;
  schoolPhone?: string;
  schoolEmail?: string;
  schoolLogo?: string;
  principalName?: string;
  // Fees
  receiptNo?: string;
  paymentDate?: string;
  paymentMode?: string;
  receiverName?: string;
  totalFees?: string;
  totalPaid?: string;
  totalDue?: string;
  oldBalance?: string;
  previousYearDue?: string;
  discount?: string;
  lateFees?: string;
  monthsPaid?: string;
  monthsDue?: string;
  paidAmount?: string;
  amountInWords?: string;
  feeItems?: FeeItem[];
  // Exam
  examName?: string;
  seatNo?: string;
  examDate?: string;
  examTime?: string;
  examVenue?: string;
  percentage?: string;
  rank?: string;
  result?: string;
  marks?: MarkItem[];
  examSchedule?: ExamScheduleItem[];
  // TC/Bonafide specific
  purpose?: string;
  tcNumber?: string;
  lastDateAttended?: string;
  dateOfAdmission?: string;
  conduct?: string;
  reasonForLeaving?: string;
  // Demand slip
  dueItems?: FeeItem[];
  // Dates
  todayDate?: string;
  issueDate?: string;
  currentMonth?: string;
  academicYear?: string;
  classTeacher?: string;
  // Staff/Payroll
  staffName?: string;
  staffPhoto?: string;
  designation?: string;
  department?: string;
  staffCode?: string;
  empNo?: string;
  totalWorkingDays?: string;
  daysPresent?: string;
  daysAbsent?: string;
  // QR
  qrValue?: string;
}

interface DesignElement {
  id: string;
  type: "text" | "image" | "qr" | "table" | "field" | "box" | "line";
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  fontSize?: number;
  bold?: boolean;
  italic?: boolean;
  align?: "left" | "center" | "right";
  color?: string;
  fontFamily?: string;
  background?: string;
  borderColor?: string;
  subtype?: string;
}

interface CanvasState {
  elements: DesignElement[];
  paperSize: string;
  customW?: number;
  customH?: number;
  backgroundImage?: string;
  borderStyle?: string;
  borderWidth?: number;
  borderColor?: string;
}

function parseCanvas(json: string): CanvasState {
  try {
    const parsed = JSON.parse(json) as {
      elements?: DesignElement[];
      paperSize?: string;
      customW?: number;
      customH?: number;
      backgroundImage?: string;
      borderStyle?: string;
      borderWidth?: number;
      borderColor?: string;
    };
    return {
      elements: parsed.elements ?? [],
      paperSize: parsed.paperSize ?? "A4",
      customW: parsed.customW,
      customH: parsed.customH,
      backgroundImage: parsed.backgroundImage,
      borderStyle: parsed.borderStyle ?? "none",
      borderWidth: parsed.borderWidth ?? 2,
      borderColor: parsed.borderColor ?? "#1a3a6b",
    };
  } catch {
    return { elements: [], paperSize: "A4" };
  }
}

// ─── Token resolver ───────────────────────────────────────────────────────────
const TOKEN_MAP: Record<string, keyof RendererDataContext> = {
  studentName: "studentName",
  student_name: "studentName",
  admNo: "admNo",
  admission_no: "admNo",
  srNo: "srNo",
  class: "className",
  className: "className",
  section: "section",
  rollNo: "rollNo",
  roll_no: "rollNo",
  fatherName: "fatherName",
  father_name: "fatherName",
  motherName: "motherName",
  mother_name: "motherName",
  dob: "dob",
  date_of_birth: "dob",
  currentAddress: "currentAddress",
  permanentAddress: "permanentAddress",
  phone: "phone",
  gender: "gender",
  category: "category",
  religion: "religion",
  bloodGroup: "bloodGroup",
  aadhaarNo: "aadhaarNo",
  penNo: "penNo",
  apaarNo: "apaarNo",
  session: "session",
  academicSession: "session",
  feeBalance: "feeBalance",
  transportRoute: "transportRoute",
  pickupPoint: "pickupPoint",
  schoolName: "schoolName",
  school_name: "schoolName",
  schoolAddress: "schoolAddress",
  schoolPhone: "schoolPhone",
  schoolEmail: "schoolEmail",
  principalName: "principalName",
  receiptNo: "receiptNo",
  paymentDate: "paymentDate",
  paymentMode: "paymentMode",
  receiverName: "receiverName",
  totalFees: "totalFees",
  totalPaid: "totalPaid",
  totalDue: "totalDue",
  oldBalance: "oldBalance",
  previousYearDue: "previousYearDue",
  discount: "discount",
  lateFees: "lateFees",
  monthsPaid: "monthsPaid",
  monthsDue: "monthsDue",
  paidAmount: "paidAmount",
  amountInWords: "amountInWords",
  todayDate: "todayDate",
  issueDate: "issueDate",
  currentMonth: "currentMonth",
  academicYear: "academicYear",
  classTeacher: "classTeacher",
  staffName: "staffName",
  staffPhoto: "staffPhoto",
  designation: "designation",
  department: "department",
  staffCode: "staffCode",
  empNo: "empNo",
  employee_no: "empNo",
  tcNumber: "tcNumber",
  purpose: "purpose",
  conduct: "conduct",
  reasonForLeaving: "reasonForLeaving",
  examName: "examName",
  seatNo: "seatNo",
  percentage: "percentage",
  rank: "rank",
  result: "result",
};

function resolveText(label: string, ctx: RendererDataContext): string {
  if (!label) return "";
  // Replace all {{token}} occurrences
  return label.replace(/\{\{([^}]+)\}\}/g, (_, raw: string) => {
    const key = raw.trim();
    const mapped = TOKEN_MAP[key];
    if (mapped && ctx[mapped] != null) return String(ctx[mapped]);
    // Try direct key access
    if (key in ctx) {
      const val = ctx[key as keyof RendererDataContext];
      if (val != null && typeof val !== "object") return String(val);
    }
    return "";
  });
}

// ─── Table renderers ──────────────────────────────────────────────────────────
function FeeTableRenderer({
  items,
  w,
  fontSize = 11,
}: {
  items: FeeItem[];
  w: number;
  fontSize?: number;
}) {
  if (!items || items.length === 0) {
    return (
      <table style={{ width: w, borderCollapse: "collapse", fontSize }}>
        <thead>
          <tr style={{ background: "#1a3a6b", color: "#fff" }}>
            <th style={{ padding: "5px 8px", textAlign: "left" }}>Sr.</th>
            <th style={{ padding: "5px 8px", textAlign: "left" }}>
              Particulars
            </th>
            <th style={{ padding: "5px 8px", textAlign: "right" }}>Months</th>
            <th style={{ padding: "5px 8px", textAlign: "right" }}>Amount</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td
              colSpan={4}
              style={{ padding: "8px", textAlign: "center", color: "#888" }}
            >
              No fee items
            </td>
          </tr>
        </tbody>
      </table>
    );
  }
  const visible = items.filter((it) => it.amount > 0);
  const total = visible.reduce((s, it) => s + it.amount, 0);
  return (
    <table style={{ width: w, borderCollapse: "collapse", fontSize }}>
      <thead>
        <tr style={{ background: "#1a3a6b", color: "#fff" }}>
          <th style={{ padding: "4px 8px", textAlign: "center", width: 28 }}>
            Sr.
          </th>
          <th style={{ padding: "4px 8px", textAlign: "left" }}>Particulars</th>
          <th style={{ padding: "4px 8px", textAlign: "left", width: 120 }}>
            Months
          </th>
          <th style={{ padding: "4px 8px", textAlign: "right", width: 80 }}>
            Amount
          </th>
        </tr>
      </thead>
      <tbody>
        {visible.map((it, i) => (
          <tr
            key={`fi-${it.headingName}`}
            style={{
              background: i % 2 === 0 ? "#fff" : "#f7f9fd",
              borderBottom: "1px solid #c0c8d8",
            }}
          >
            <td style={{ padding: "3px 8px", textAlign: "center" }}>{i + 1}</td>
            <td style={{ padding: "3px 8px", fontWeight: 600 }}>
              {it.headingName}
            </td>
            <td style={{ padding: "3px 8px", color: "#555" }}>
              {it.months.length > 0 ? it.months.join(", ") : "—"}
            </td>
            <td style={{ padding: "3px 8px", textAlign: "right" }}>
              ₹{it.amount.toLocaleString("en-IN")}
            </td>
          </tr>
        ))}
        <tr
          style={{
            background: "#eef3fc",
            fontWeight: 700,
            borderTop: "2px solid #1a3a6b",
          }}
        >
          <td colSpan={3} style={{ padding: "4px 8px", textAlign: "right" }}>
            Total
          </td>
          <td style={{ padding: "4px 8px", textAlign: "right" }}>
            ₹{total.toLocaleString("en-IN")}
          </td>
        </tr>
      </tbody>
    </table>
  );
}

function MarksTableRenderer({
  marks,
  w,
  fontSize = 11,
}: {
  marks: MarkItem[];
  w: number;
  fontSize?: number;
}) {
  if (!marks || marks.length === 0) {
    return (
      <table style={{ width: w, borderCollapse: "collapse", fontSize }}>
        <thead>
          <tr style={{ background: "#1a3a6b", color: "#fff" }}>
            <th style={{ padding: "4px 8px", textAlign: "left" }}>Subject</th>
            <th style={{ padding: "4px 8px", textAlign: "right" }}>Max</th>
            <th style={{ padding: "4px 8px", textAlign: "right" }}>Obtained</th>
            <th style={{ padding: "4px 8px", textAlign: "left" }}>Grade</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td
              colSpan={4}
              style={{ padding: "8px", textAlign: "center", color: "#888" }}
            >
              No marks data
            </td>
          </tr>
        </tbody>
      </table>
    );
  }
  return (
    <table style={{ width: w, borderCollapse: "collapse", fontSize }}>
      <thead>
        <tr style={{ background: "#1a3a6b", color: "#fff" }}>
          <th style={{ padding: "4px 8px", textAlign: "left" }}>Subject</th>
          <th style={{ padding: "4px 8px", textAlign: "right" }}>Max</th>
          <th style={{ padding: "4px 8px", textAlign: "right" }}>Obtained</th>
          <th style={{ padding: "4px 8px", textAlign: "left" }}>Grade</th>
        </tr>
      </thead>
      <tbody>
        {marks.map((m, i) => (
          <tr
            key={`mk-${m.subject}`}
            style={{
              background: i % 2 === 0 ? "#fff" : "#f7f9fd",
              borderBottom: "1px solid #c0c8d8",
            }}
          >
            <td style={{ padding: "3px 8px" }}>{m.subject}</td>
            <td style={{ padding: "3px 8px", textAlign: "right" }}>
              {m.maxMarks}
            </td>
            <td
              style={{
                padding: "3px 8px",
                textAlign: "right",
                fontWeight: 600,
              }}
            >
              {m.obtained}
            </td>
            <td style={{ padding: "3px 8px" }}>{m.grade ?? "—"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function ExamScheduleTableRenderer({
  schedule,
  w,
  fontSize = 11,
}: {
  schedule: ExamScheduleItem[];
  w: number;
  fontSize?: number;
}) {
  if (!schedule || schedule.length === 0) {
    return (
      <table style={{ width: w, borderCollapse: "collapse", fontSize }}>
        <thead>
          <tr style={{ background: "#1a3a6b", color: "#fff" }}>
            <th style={{ padding: "4px 8px", textAlign: "left" }}>Subject</th>
            <th style={{ padding: "4px 8px", textAlign: "left" }}>Date</th>
            <th style={{ padding: "4px 8px", textAlign: "left" }}>Time</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td
              colSpan={3}
              style={{ padding: "8px", textAlign: "center", color: "#888" }}
            >
              No exam schedule
            </td>
          </tr>
        </tbody>
      </table>
    );
  }
  return (
    <table style={{ width: w, borderCollapse: "collapse", fontSize }}>
      <thead>
        <tr style={{ background: "#1a3a6b", color: "#fff" }}>
          <th style={{ padding: "4px 8px", textAlign: "left" }}>Subject</th>
          <th style={{ padding: "4px 8px", textAlign: "left" }}>Date</th>
          <th style={{ padding: "4px 8px", textAlign: "left" }}>Time</th>
        </tr>
      </thead>
      <tbody>
        {schedule.map((s, i) => (
          <tr
            key={`es-${s.subject}-${s.date}`}
            style={{
              background: i % 2 === 0 ? "#fff" : "#f7f9fd",
              borderBottom: "1px solid #c0c8d8",
            }}
          >
            <td style={{ padding: "3px 8px" }}>{s.subject}</td>
            <td style={{ padding: "3px 8px" }}>{s.date}</td>
            <td style={{ padding: "3px 8px" }}>{s.time}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function TCDetailsTableRenderer({
  ctx,
  w,
  fontSize = 11,
}: {
  ctx: RendererDataContext;
  w: number;
  fontSize?: number;
}) {
  const rows: [string, string][] = [
    ["Name of Pupil", ctx.studentName ?? "—"],
    ["Mother's Name", ctx.motherName ?? "—"],
    ["Father's / Guardian's Name", ctx.fatherName ?? "—"],
    ["Admission No.", ctx.admNo ?? "—"],
    ["Date of Birth", ctx.dob ?? "—"],
    ["Class at Time of Leaving", ctx.className ?? "—"],
    ["Date of Admission", ctx.dateOfAdmission ?? "—"],
    ["Last Date Attended", ctx.lastDateAttended ?? "—"],
    ["Conduct & Character", ctx.conduct ?? "Good"],
    ["Reason for Leaving", ctx.reasonForLeaving ?? "—"],
    ["T.C. No.", ctx.tcNumber ?? "—"],
  ];
  return (
    <table style={{ width: w, borderCollapse: "collapse", fontSize }}>
      <tbody>
        {rows.map(([label, value]) => (
          <tr key={label} style={{ borderBottom: "1px solid #ccc" }}>
            <td
              style={{
                padding: "4px 10px",
                width: 260,
                color: "#555",
                borderRight: "1px solid #ccc",
              }}
            >
              {label}
            </td>
            <td style={{ padding: "4px 10px", fontWeight: 600 }}>{value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// ─── Single Element Renderer ──────────────────────────────────────────────────
function RenderElement({
  el,
  ctx,
}: {
  el: DesignElement;
  ctx: RendererDataContext;
}) {
  const baseStyle: React.CSSProperties = {
    position: "absolute",
    left: el.x,
    top: el.y,
    width: el.w,
    height: el.h,
    fontSize: el.fontSize ?? 12,
    fontWeight: el.bold ? 700 : 400,
    fontStyle: el.italic ? "italic" : "normal",
    textAlign: el.align ?? "left",
    color: el.color ?? "#222",
    fontFamily: el.fontFamily ?? "Arial, sans-serif",
    overflow: "hidden",
    boxSizing: "border-box",
  };

  if (el.type === "text") {
    return <div style={baseStyle}>{resolveText(el.label, ctx)}</div>;
  }

  if (el.type === "field") {
    const resolved = resolveText(el.label, ctx);
    return <div style={baseStyle}>{resolved}</div>;
  }

  if (el.type === "image") {
    const imgSrc =
      el.label === "{{photo}}" || el.label === "{{studentPhoto}}"
        ? ctx.studentPhoto
        : el.label === "{{staffPhoto}}"
          ? ctx.staffPhoto
          : el.label === "{{schoolLogo}}"
            ? ctx.schoolLogo
            : undefined;
    return (
      <div
        style={{ ...baseStyle, background: imgSrc ? "transparent" : "#eee" }}
      >
        {imgSrc ? (
          <img
            src={imgSrc}
            alt=""
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        ) : (
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 9,
              color: "#aaa",
              border: "1px solid #ddd",
            }}
          >
            PHOTO
          </div>
        )}
      </div>
    );
  }

  if (el.type === "table") {
    const subtype = el.subtype ?? "";
    const feeItems = ctx.feeItems ?? ctx.dueItems ?? [];
    const marks = ctx.marks ?? [];
    const examSched = ctx.examSchedule ?? [];

    const isFeeTable =
      subtype === "feeTable" ||
      el.label.toLowerCase().includes("fee") ||
      el.label.toLowerCase().includes("particulars");
    const isMarksTable =
      subtype === "marksTable" || el.label.toLowerCase().includes("marks");
    const isExamTable =
      subtype === "examTable" ||
      el.label.toLowerCase().includes("exam schedule");
    const isTCTable =
      subtype === "tcTable" ||
      el.label.toLowerCase().includes("tc details") ||
      el.label.toLowerCase().includes("transfer");

    return (
      <div
        style={{
          ...baseStyle,
          height: "auto",
          minHeight: el.h,
          overflow: "visible",
        }}
      >
        {isTCTable ? (
          <TCDetailsTableRenderer
            ctx={ctx}
            w={el.w}
            fontSize={el.fontSize ?? 11}
          />
        ) : isExamTable ? (
          <ExamScheduleTableRenderer
            schedule={examSched}
            w={el.w}
            fontSize={el.fontSize ?? 11}
          />
        ) : isMarksTable ? (
          <MarksTableRenderer
            marks={marks}
            w={el.w}
            fontSize={el.fontSize ?? 11}
          />
        ) : isFeeTable ? (
          <FeeTableRenderer
            items={feeItems}
            w={el.w}
            fontSize={el.fontSize ?? 11}
          />
        ) : (
          <FeeTableRenderer
            items={feeItems}
            w={el.w}
            fontSize={el.fontSize ?? 11}
          />
        )}
      </div>
    );
  }

  if (el.type === "box") {
    return (
      <div
        style={{
          ...baseStyle,
          border: `1px solid ${el.borderColor ?? "#333"}`,
          background: el.background ?? "transparent",
        }}
      />
    );
  }

  if (el.type === "line") {
    return (
      <div
        style={{
          position: "absolute",
          left: el.x,
          top: el.y + el.h / 2,
          width: el.w,
          height: 1,
          background: el.borderColor ?? el.color ?? "#333",
        }}
      />
    );
  }

  if (el.type === "qr") {
    return (
      <div
        style={{
          ...baseStyle,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 4,
        }}
      >
        <QRPatternSVG size={Math.min(el.w, el.h) - 8} />
        {ctx.receiptNo && (
          <div style={{ fontSize: 8, color: "#555", textAlign: "center" }}>
            {ctx.receiptNo}
          </div>
        )}
      </div>
    );
  }

  return null;
}

// ─── Minimal decorative QR ────────────────────────────────────────────────────
function QRPatternSVG({ size = 60 }: { size?: number }) {
  const s = Math.max(size, 20);
  return (
    <svg
      width={s}
      height={s}
      viewBox="0 0 60 60"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>QR Code</title>
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        fill="none"
        stroke="#1a3a6b"
        strokeWidth="2"
      />
      <rect x="7" y="7" width="10" height="10" fill="#1a3a6b" />
      <rect
        x="39"
        y="3"
        width="18"
        height="18"
        fill="none"
        stroke="#1a3a6b"
        strokeWidth="2"
      />
      <rect x="43" y="7" width="10" height="10" fill="#1a3a6b" />
      <rect
        x="3"
        y="39"
        width="18"
        height="18"
        fill="none"
        stroke="#1a3a6b"
        strokeWidth="2"
      />
      <rect x="7" y="43" width="10" height="10" fill="#1a3a6b" />
      <rect x="26" y="26" width="4" height="4" fill="#1a3a6b" />
      <rect x="32" y="26" width="4" height="4" fill="#1a3a6b" />
      <rect x="26" y="32" width="4" height="4" fill="#1a3a6b" />
      <rect x="38" y="26" width="4" height="4" fill="#1a3a6b" />
      <rect x="44" y="32" width="4" height="4" fill="#1a3a6b" />
    </svg>
  );
}

// ─── Print style injection ────────────────────────────────────────────────────
function getPrintStyle(
  paperSize: string,
  customW?: number,
  customH?: number,
): string {
  if (paperSize === "Custom" && customW && customH) {
    const mmW = Math.round((customW / 96) * 25.4);
    const mmH = Math.round((customH / 96) * 25.4);
    return `@media print { @page { size: ${mmW}mm ${mmH}mm; margin: 0; } body { margin: 0; } }`;
  }
  const dims = PAPER_DIMS[paperSize];
  if (!dims)
    return "@media print { @page { size: A4; margin: 0; } body { margin: 0; } }";
  return `@media print { @page { size: ${dims.mmW}mm ${dims.mmH}mm; margin: 0; } body { margin: 0; } }`;
}

// ─── Props ────────────────────────────────────────────────────────────────────
export interface CertificateStudioRendererProps {
  /** Template type to look up (e.g. "FeeReceipt", "Bonafide", "Transfer") */
  templateType: string;
  /** Data context — all placeholder values */
  dataContext: RendererDataContext;
  /** Print mode: injects @page CSS when true */
  printMode?: boolean;
  /** Fallback rendered when no default template found */
  fallback?: React.ReactNode;
  /** Optional override: use a specific template instead of the default */
  templateOverride?: CertificateTemplateBackend;
}

// ─── Main Component ───────────────────────────────────────────────────────────
export function CertificateStudioRenderer({
  templateType,
  dataContext,
  printMode = false,
  fallback,
  templateOverride,
}: CertificateStudioRendererProps) {
  const { data: allTemplates = [], isLoading } = useCertificateTemplates();

  const template = useMemo(() => {
    if (templateOverride) return templateOverride;
    return (
      allTemplates.find(
        (t) => t.templateType === templateType && t.isDefault,
      ) ?? null
    );
  }, [allTemplates, templateType, templateOverride]);

  const canvas = useMemo(() => {
    if (!template) return null;
    return parseCanvas(template.elementsJson);
  }, [template]);

  // Still loading — show nothing (caller will show its own loading state)
  if (isLoading) return null;

  // No default template for this type — use fallback
  if (!canvas) return <>{fallback ?? null}</>;

  const dims =
    canvas.paperSize === "Custom"
      ? { w: canvas.customW ?? 595, h: canvas.customH ?? 842 }
      : (PAPER_DIMS[canvas.paperSize] ?? PAPER_DIMS.A4);

  const printStyle = printMode
    ? getPrintStyle(canvas.paperSize, canvas.customW, canvas.customH)
    : null;

  return (
    <>
      {printStyle && <style>{printStyle}</style>}
      <style>{`
        #certificate-studio-print {
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }
        @media print {
          #certificate-studio-print {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
        }
      `}</style>
      <div
        id="certificate-studio-print"
        data-ocid="certificate_studio.renderer.panel"
        style={{
          position: "relative",
          width: dims.w,
          minHeight: dims.h,
          background: canvas.backgroundImage ? "transparent" : "#fff",
          backgroundImage: canvas.backgroundImage
            ? `url(${canvas.backgroundImage})`
            : undefined,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          fontFamily: "Arial, sans-serif",
          fontSize: 12,
          color: "#222",
          overflow: "visible",
          boxSizing: "border-box",
          border:
            canvas.borderStyle === "solid"
              ? `${canvas.borderWidth ?? 2}px solid ${canvas.borderColor ?? "#1a3a6b"}`
              : canvas.borderStyle === "double"
                ? `${canvas.borderWidth ?? 2}px double ${canvas.borderColor ?? "#1a3a6b"}`
                : canvas.borderStyle === "ornamental"
                  ? `${canvas.borderWidth ?? 2}px solid ${canvas.borderColor ?? "#1a3a6b"}`
                  : undefined,
        }}
      >
        {canvas.elements.map((el) => (
          <RenderElement key={el.id} el={el} ctx={dataContext} />
        ))}
      </div>
    </>
  );
}

// ─── Hook: does a default template exist for this type? ───────────────────────
export function useHasDefaultTemplate(templateType: string): {
  hasTemplate: boolean;
  isLoading: boolean;
  template: CertificateTemplateBackend | null;
} {
  const { data: allTemplates = [], isLoading } = useCertificateTemplates();
  const template =
    allTemplates.find((t) => t.templateType === templateType && t.isDefault) ??
    null;
  return { hasTemplate: !!template, isLoading, template };
}
