import {
  CertificateStudioRenderer,
  type RendererDataContext,
} from "@/components/certificates/CertificateStudioRenderer";

export interface DemandNoticeItem {
  headingName: string;
  monthsDue: string[]; // only months assigned to this heading
  amountDue: number;
}

export interface DemandNoticeData {
  studentName: string;
  admNo: string;
  className: string;
  section: string;
  fatherName: string;
  phone: string;
  oldBalance?: number;
  dueItems: DemandNoticeItem[];
  totalDue: number;
  schoolName?: string;
  schoolAddress?: string;
  principalName?: string;
  date?: string;
  studentPhoto?: string;
}

const BLUE = "#1a3a6b";
const BORDER = "#c0c8d8";

function inr(n: number): string {
  return `\u20B9${n.toLocaleString("en-IN")}`;
}

function HardcodedDemandNotice({ data }: { data: DemandNoticeData }) {
  const today = new Date();
  const dateStr =
    data.date ||
    `${String(today.getDate()).padStart(2, "0")}/${String(today.getMonth() + 1).padStart(2, "0")}/${today.getFullYear()}`;

  return (
    <div
      id="demand-notice-print"
      style={{
        width: 794,
        fontFamily: "Arial, sans-serif",
        fontSize: 12,
        color: "#222",
        background: "#fff",
        border: `2px solid ${BLUE}`,
        boxSizing: "border-box",
      }}
      data-ocid="demand_notice.panel"
    >
      {/* HEADER */}
      <div
        style={{
          background: BLUE,
          color: "#fff",
          padding: "14px 24px",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: 1 }}>
          {(data.schoolName || "SHUBH PUBLIC SCHOOL").toUpperCase()}
        </div>
        {data.schoolAddress && (
          <div style={{ fontSize: 11, opacity: 0.85, marginTop: 3 }}>
            {data.schoolAddress}
          </div>
        )}
        <div
          style={{
            marginTop: 10,
            display: "inline-block",
            background: "rgba(255,255,255,0.2)",
            padding: "4px 20px",
            borderRadius: 4,
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: 2,
          }}
        >
          DEMAND NOTICE / FEES DUE SLIP
        </div>
      </div>

      {/* DATE + STUDENT INFO */}
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          padding: "8px 20px 0",
        }}
      >
        <span style={{ fontSize: 12, color: "#555" }}>
          Date: <strong>{dateStr}</strong>
        </span>
      </div>
      <div
        style={{
          display: "flex",
          borderBottom: `1px solid ${BORDER}`,
          background: "#f7f9fd",
          padding: "10px 20px 12px",
          gap: 20,
          alignItems: "flex-start",
        }}
      >
        <div style={{ flex: 1 }}>
          {[
            ["Student Name", data.studentName],
            ["Admission No.", data.admNo],
            ["Class & Section", `${data.className} - ${data.section}`],
          ].map(([label, value]) => (
            <div
              key={label}
              style={{ display: "flex", marginBottom: 5, fontSize: 12 }}
            >
              <span
                style={{
                  width: 120,
                  color: "#555",
                  flexShrink: 0,
                  fontWeight: 600,
                }}
              >
                {label}:
              </span>
              <span
                style={{ fontWeight: label === "Student Name" ? 700 : 400 }}
              >
                {value}
              </span>
            </div>
          ))}
        </div>
        <div style={{ flex: 1 }}>
          {[
            ["Father's Name", data.fatherName],
            ["Phone", data.phone],
          ].map(([label, value]) => (
            <div
              key={label}
              style={{ display: "flex", marginBottom: 5, fontSize: 12 }}
            >
              <span
                style={{
                  width: 120,
                  color: "#555",
                  flexShrink: 0,
                  fontWeight: 600,
                }}
              >
                {label}:
              </span>
              <span>{value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* FEE DUES TABLE — heading × months × amount */}
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: 12,
        }}
      >
        <thead>
          <tr style={{ background: BLUE, color: "#fff" }}>
            <th style={{ padding: "7px 12px", textAlign: "center", width: 40 }}>
              Sr.
            </th>
            <th style={{ padding: "7px 12px", textAlign: "left" }}>
              Fee Heading
            </th>
            <th style={{ padding: "7px 12px", textAlign: "left", width: 240 }}>
              Months Due
            </th>
            <th style={{ padding: "7px 12px", textAlign: "right", width: 110 }}>
              Amount Due
            </th>
          </tr>
        </thead>
        <tbody>
          {data.dueItems.map((item, i) => (
            <tr
              key={`di-${item.headingName}-${i}`}
              style={{
                background: i % 2 === 0 ? "#fff" : "#f7f9fd",
                borderBottom: `1px solid ${BORDER}`,
              }}
            >
              <td
                style={{
                  padding: "6px 12px",
                  textAlign: "center",
                  color: "#555",
                }}
              >
                {i + 1}
              </td>
              <td style={{ padding: "6px 12px", fontWeight: 600, color: BLUE }}>
                {item.headingName}
              </td>
              <td style={{ padding: "6px 12px", color: "#555" }}>
                {item.monthsDue.length > 0
                  ? item.monthsDue.join(", ")
                  : "\u2014"}
              </td>
              <td
                style={{
                  padding: "6px 12px",
                  textAlign: "right",
                  fontWeight: 600,
                  color: "#dc2626",
                }}
              >
                {inr(item.amountDue)}
              </td>
            </tr>
          ))}
          {(data.oldBalance ?? 0) > 0 && (
            <tr
              style={{
                background: "#fff8ec",
                borderBottom: `1px solid ${BORDER}`,
              }}
            >
              <td
                style={{
                  padding: "6px 12px",
                  textAlign: "center",
                  color: "#b45309",
                }}
              >
                {data.dueItems.length + 1}
              </td>
              <td
                style={{
                  padding: "6px 12px",
                  fontWeight: 600,
                  color: "#b45309",
                }}
              >
                Previous Session Balance
              </td>
              <td style={{ padding: "6px 12px", color: "#b45309" }}>\u2014</td>
              <td
                style={{
                  padding: "6px 12px",
                  textAlign: "right",
                  fontWeight: 600,
                  color: "#b45309",
                }}
              >
                {inr(data.oldBalance ?? 0)}
              </td>
            </tr>
          )}
          {/* Filler rows */}
          {Array.from(
            { length: Math.max(0, 4 - data.dueItems.length) },
            (_, k) => `dr-fill-${k}`,
          ).map((key) => (
            <tr key={key} style={{ borderBottom: `1px solid ${BORDER}` }}>
              <td style={{ padding: "6px 12px" }} />
              <td style={{ padding: "6px 12px" }} />
              <td style={{ padding: "6px 12px" }} />
              <td style={{ padding: "6px 12px" }} />
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr style={{ background: "#eef3fc", borderTop: `2px solid ${BLUE}` }}>
            <td
              colSpan={3}
              style={{
                padding: "8px 12px",
                textAlign: "right",
                fontWeight: 700,
                fontSize: 13,
                color: BLUE,
              }}
            >
              TOTAL DUE:
            </td>
            <td
              style={{
                padding: "8px 12px",
                textAlign: "right",
                fontWeight: 700,
                fontSize: 14,
                color: "#dc2626",
              }}
            >
              {inr(data.totalDue)}
            </td>
          </tr>
        </tfoot>
      </table>

      {/* NOTE + SIGNATURE */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          padding: "12px 24px 16px",
          background: "#f7f9fd",
          borderTop: `1px solid ${BORDER}`,
        }}
      >
        <div style={{ fontSize: 11, color: "#666", maxWidth: 420 }}>
          <div style={{ fontWeight: 600, color: "#dc2626", marginBottom: 3 }}>
            Important Notice
          </div>
          Please clear the above outstanding dues at the earliest to avoid late
          fee charges. For queries, contact the school accounts office.
        </div>
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              borderTop: "1px solid #333",
              paddingTop: 6,
              width: 200,
              fontSize: 12,
              textAlign: "center",
            }}
          >
            <div style={{ fontWeight: 700 }}>
              {data.principalName || "Principal"}
            </div>
            <div style={{ color: "#555" }}>Principal / Accountant</div>
            <div style={{ color: "#555", fontSize: 10 }}>
              Signature &amp; Stamp
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DemandNoticeTemplate({
  data,
  printMode = false,
}: {
  data: DemandNoticeData;
  printMode?: boolean;
}) {
  const today = new Date();
  const todayStr = `${String(today.getDate()).padStart(2, "0")}/${String(today.getMonth() + 1).padStart(2, "0")}/${today.getFullYear()}`;

  const dueItems = data.dueItems.map((it) => ({
    headingName: it.headingName,
    months: it.monthsDue,
    amount: it.amountDue,
  }));

  const dataContext: RendererDataContext = {
    studentName: data.studentName,
    admNo: data.admNo,
    className: data.className,
    section: data.section,
    fatherName: data.fatherName,
    phone: data.phone,
    schoolName: data.schoolName || "SHUBH PUBLIC SCHOOL",
    schoolAddress: data.schoolAddress || "",
    principalName: data.principalName || "Principal",
    todayDate: data.date || todayStr,
    oldBalance:
      (data.oldBalance ?? 0) > 0
        ? `\u20B9${(data.oldBalance ?? 0).toLocaleString("en-IN")}`
        : "",
    totalDue: `\u20B9${data.totalDue.toLocaleString("en-IN")}`,
    monthsDue: data.dueItems.flatMap((it) => it.monthsDue).join(", "),
    dueItems,
    studentPhoto: data.studentPhoto || "",
  };

  return (
    <CertificateStudioRenderer
      templateType="DemandSlip"
      dataContext={dataContext}
      printMode={printMode}
      fallback={<HardcodedDemandNotice data={data} />}
    />
  );
}
