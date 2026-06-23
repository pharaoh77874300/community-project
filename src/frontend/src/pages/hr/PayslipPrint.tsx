/**
 * PayslipPrint — Payslip generation & print modal for HR & Payroll.
 * Can be used inline or as a standalone dialog.
 */
import { CertificatePrintModal } from "@/components/CertificatePrintModal";
import {
  type PayslipData,
  StaffPayslipTemplate,
} from "@/components/certificates/StaffPayslipTemplate";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useSchoolInfo } from "@/hooks/useBackend";
import type { Staff } from "@/types";
import { Printer, X } from "lucide-react";
import { useState } from "react";

export interface PayslipPrintProps {
  open: boolean;
  onClose: () => void;
  staff: Staff;
  payslipData: PayslipData;
}

export function PayslipPrint({
  open,
  onClose,
  staff,
  payslipData,
}: PayslipPrintProps) {
  const { data: schoolInfo } = useSchoolInfo();

  const enrichedData: PayslipData = {
    ...payslipData,
    schoolName:
      payslipData.schoolName || schoolInfo?.name || "SHUBH PUBLIC SCHOOL",
    photoUrl: payslipData.photoUrl || staff.photoUrl || "",
  };

  const today = new Date();
  const todayStr = `${String(today.getDate()).padStart(2, "0")}/${String(today.getMonth() + 1).padStart(2, "0")}/${today.getFullYear()}`;

  const dataContext = {
    staffName: enrichedData.staffName,
    staffCode: enrichedData.staffCode,
    designation: enrichedData.designation,
    department: enrichedData.department,
    schoolName: enrichedData.schoolName,
    principalName: enrichedData.principalName || "Principal",
    staffPhoto: enrichedData.photoUrl || "",
    currentMonth: enrichedData.month,
    paymentDate: enrichedData.paymentDate || todayStr,
    paymentMode: enrichedData.paymentMode || "Cash",
    paidAmount: `\u20B9${enrichedData.amountPaid.toLocaleString("en-IN")}`,
    totalPaid: `\u20B9${enrichedData.amountPaid.toLocaleString("en-IN")}`,
    totalDue: `\u20B9${enrichedData.balanceDue.toLocaleString("en-IN")}`,
    totalFees: `\u20B9${enrichedData.basicSalary.toLocaleString("en-IN")}`,
    totalWorkingDays: String(enrichedData.workingDays),
    daysPresent: String(enrichedData.presentDays),
    daysAbsent: String(enrichedData.absentDays),
    todayDate: todayStr,
    issueDate: enrichedData.paymentDate || todayStr,
  };

  return (
    <CertificatePrintModal
      open={open}
      onClose={onClose}
      docType="Payslip"
      dataContext={dataContext}
      payslipFallback={
        <StaffPayslipTemplate data={enrichedData} printMode={false} />
      }
      title={`Payslip — ${staff.fullName} (${enrichedData.month})`}
    />
  );
}

export default PayslipPrint;
