import {
  CertificateStudioRenderer,
  type RendererDataContext,
} from "@/components/certificates/CertificateStudioRenderer";

export interface PayslipData {
  staffName: string;
  staffCode: string;
  designation: string;
  department: string;
  month: string; // e.g. "April 2026"
  basicSalary: number;
  presentDays: number;
  workingDays: number;
  absentDays: number;
  paidLeave: number;
  deductionDays: number;
  perDaySalary: number;
  deductionAmount: number;
  incentiveAmount: number;
  advancePaid: number;
  netPayable: number;
  amountPaid: number;
  balanceDue: number;
  paymentMode?: string;
  paymentDate?: string;
  schoolName?: string;
  principalName?: string;
  photoUrl?: string;
}

export interface StaffPayslipTemplateProps {
  data: PayslipData;
  printMode?: boolean;
}

function inr(n: number): string {
  return `\u20B9${Math.abs(n).toLocaleString("en-IN")}`;
}

function Row({
  label,
  value,
  bold,
  highlight,
}: {
  label: string;
  value: string;
  bold?: boolean;
  highlight?: "deduct" | "green" | "blue";
}) {
  const color =
    highlight === "deduct"
      ? "#dc2626"
      : highlight === "green"
        ? "#166534"
        : highlight === "blue"
          ? "#1a3a6b"
          : "#222";
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "5px 12px",
        borderBottom: "1px solid #e5e7eb",
        fontSize: 12,
        fontWeight: bold ? 700 : 400,
        color,
      }}
    >
      <span style={{ color: bold ? color : "#555" }}>{label}</span>
      <span>{value}</span>
    </div>
  );
}

function HardcodedPayslip({ data }: { data: PayslipData }) {
  const school = data.schoolName || "SHUBH PUBLIC SCHOOL";
  const principal = data.principalName || "Principal";

  return (
    <div
      id="staff-payslip-print"
      style={{
        width: 794,
        fontFamily: "Arial, sans-serif",
        fontSize: 12,
        color: "#222",
        background: "#fff",
        border: "2px solid #1a3a6b",
        boxSizing: "border-box",
      }}
      data-ocid="staff_payslip.panel"
    >
      {/* HEADER */}
      <div
        style={{
          background: "#1a3a6b",
          color: "#fff",
          padding: "14px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: 1 }}>
            {school.toUpperCase()}
          </div>
          <div style={{ fontSize: 11, opacity: 0.8, marginTop: 2 }}>
            Staff Salary Payslip
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div
            style={{
              background: "rgba(255,255,255,0.2)",
              padding: "6px 14px",
              borderRadius: 4,
              fontSize: 13,
              fontWeight: 700,
            }}
          >
            {data.month}
          </div>
        </div>
      </div>

      {/* STAFF INFO */}
      <div
        style={{
          display: "flex",
          borderBottom: "1px solid #c0c8d8",
          background: "#f7f9fd",
        }}
      >
        <div
          style={{
            flex: 1,
            padding: "12px 20px",
            borderRight: "1px solid #c0c8d8",
          }}
        >
          {[
            ["Staff Name", data.staffName],
            ["Staff Code", data.staffCode],
            ["Designation", data.designation],
            ["Department", data.department],
          ].map(([label, value]) => (
            <div
              key={label}
              style={{ display: "flex", marginBottom: 5, fontSize: 12 }}
            >
              <span
                style={{
                  width: 110,
                  color: "#555",
                  flexShrink: 0,
                  fontWeight: 600,
                }}
              >
                {label}:
              </span>
              <span style={{ color: "#222" }}>{value}</span>
            </div>
          ))}
        </div>
        <div style={{ flex: 1, padding: "12px 20px" }}>
          {[
            ["Month", data.month],
            ["Payment Date", data.paymentDate || "\u2014"],
            ["Payment Mode", data.paymentMode || "Cash"],
            ["Basic Salary", inr(data.basicSalary)],
          ].map(([label, value]) => (
            <div
              key={label}
              style={{ display: "flex", marginBottom: 5, fontSize: 12 }}
            >
              <span
                style={{
                  width: 110,
                  color: "#555",
                  flexShrink: 0,
                  fontWeight: 600,
                }}
              >
                {label}:
              </span>
              <span style={{ color: "#222" }}>{value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ATTENDANCE SUMMARY */}
      <div
        style={{
          display: "flex",
          background: "#eef3fc",
          borderBottom: "1px solid #c0c8d8",
          padding: "8px 0",
          fontSize: 12,
        }}
      >
        {[
          {
            label: "Working Days",
            value: data.workingDays,
            color: "#1a3a6b",
          },
          { label: "Days Present", value: data.presentDays, color: "#166534" },
          { label: "Days Absent", value: data.absentDays, color: "#dc2626" },
          {
            label: "Paid Leave (allowed)",
            value: data.paidLeave,
            color: "#7c3aed",
          },
          {
            label: "Deduction Days",
            value: data.deductionDays,
            color: "#b45309",
          },
        ].map(({ label, value, color }) => (
          <div
            key={label}
            style={{
              flex: 1,
              textAlign: "center",
              borderRight: "1px solid #c0c8d8",
              padding: "4px 8px",
            }}
          >
            <div style={{ fontSize: 18, fontWeight: 700, color }}>{value}</div>
            <div style={{ fontSize: 10, color: "#555", marginTop: 2 }}>
              {label}
            </div>
          </div>
        ))}
      </div>

      {/* EARNINGS & DEDUCTIONS */}
      <div
        style={{
          display: "flex",
          borderBottom: "1px solid #c0c8d8",
        }}
      >
        {/* EARNINGS */}
        <div style={{ flex: 1, borderRight: "1px solid #c0c8d8" }}>
          <div
            style={{
              background: "#1a3a6b",
              color: "#fff",
              padding: "6px 12px",
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            EARNINGS
          </div>
          <Row label="Basic Salary" value={inr(data.basicSalary)} />
          {data.incentiveAmount > 0 && (
            <Row
              label="Incentive / Bonus"
              value={inr(data.incentiveAmount)}
              highlight="green"
            />
          )}
          <Row
            label="Gross Earnings"
            value={inr(data.basicSalary + data.incentiveAmount)}
            bold
            highlight="blue"
          />
        </div>

        {/* DEDUCTIONS */}
        <div style={{ flex: 1 }}>
          <div
            style={{
              background: "#1a3a6b",
              color: "#fff",
              padding: "6px 12px",
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            DEDUCTIONS
          </div>
          <Row
            label={`Absence Deduction (${data.deductionDays} days @ ${inr(data.perDaySalary)}/day)`}
            value={`\u2212 ${inr(data.deductionAmount)}`}
            highlight="deduct"
          />
          {data.advancePaid > 0 && (
            <Row
              label="Advance Paid"
              value={`\u2212 ${inr(data.advancePaid)}`}
              highlight="deduct"
            />
          )}
          <Row
            label="Total Deductions"
            value={`\u2212 ${inr(data.deductionAmount + data.advancePaid)}`}
            bold
            highlight="deduct"
          />
        </div>
      </div>

      {/* NET PAY */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "12px 20px",
          background: "#f7f9fd",
          borderBottom: "1px solid #c0c8d8",
        }}
      >
        <div>
          <div style={{ fontSize: 11, color: "#555" }}>Net Payable</div>
          <div style={{ fontSize: 22, fontWeight: 700, color: "#1a3a6b" }}>
            {inr(data.netPayable)}
          </div>
        </div>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 11, color: "#555" }}>Amount Paid</div>
          <div style={{ fontSize: 22, fontWeight: 700, color: "#166534" }}>
            {inr(data.amountPaid)}
          </div>
        </div>
        {data.balanceDue > 0 && (
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 11, color: "#555" }}>Balance Due</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: "#dc2626" }}>
              {inr(data.balanceDue)}
            </div>
          </div>
        )}
      </div>

      {/* FOOTER */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          padding: "12px 24px 16px",
          background: "#eef3fc",
        }}
      >
        <div style={{ fontSize: 10, color: "#666" }}>
          <div>Computer-generated payslip. Retain for your records.</div>
          <div style={{ marginTop: 2 }}>
            Date: {data.paymentDate || "\u2014"}
          </div>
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
            <div style={{ fontWeight: 700 }}>{principal}</div>
            <div style={{ color: "#555" }}>
              Principal / Authorised Signatory
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function StaffPayslipTemplate({
  data,
  printMode = false,
}: StaffPayslipTemplateProps) {
  const today = new Date();
  const todayStr = `${String(today.getDate()).padStart(2, "0")}/${String(today.getMonth() + 1).padStart(2, "0")}/${today.getFullYear()}`;

  const dataContext: RendererDataContext = {
    staffName: data.staffName,
    staffCode: data.staffCode,
    designation: data.designation,
    department: data.department,
    schoolName: data.schoolName || "SHUBH PUBLIC SCHOOL",
    principalName: data.principalName || "Principal",
    staffPhoto: data.photoUrl || "",
    currentMonth: data.month,
    paymentDate: data.paymentDate || todayStr,
    paymentMode: data.paymentMode || "Cash",
    paidAmount: `\u20B9${data.amountPaid.toLocaleString("en-IN")}`,
    totalPaid: `\u20B9${data.amountPaid.toLocaleString("en-IN")}`,
    totalDue: `\u20B9${data.balanceDue.toLocaleString("en-IN")}`,
    totalFees: `\u20B9${data.basicSalary.toLocaleString("en-IN")}`,
    totalWorkingDays: String(data.workingDays),
    daysPresent: String(data.presentDays),
    daysAbsent: String(data.absentDays),
    todayDate: todayStr,
    issueDate: data.paymentDate || todayStr,
  };

  return (
    <CertificateStudioRenderer
      templateType="Payslip"
      dataContext={dataContext}
      printMode={printMode}
      fallback={<HardcodedPayslip data={data} />}
    />
  );
}
