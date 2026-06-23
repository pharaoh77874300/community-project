/**
 * CertificatePrintModal — unified print preview & print dialog.
 * Uses CertificateStudioRenderer to render the selected template type
 * with auto-filled data. Opens a new window for clean printing.
 */
import {
  CertificateStudioRenderer,
  type RendererDataContext,
  useHasDefaultTemplate,
} from "@/components/certificates/CertificateStudioRenderer";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Printer, X } from "lucide-react";
import { useRef } from "react";

export type CertDocType =
  | "FeeReceipt"
  | "Bonafide"
  | "Transfer"
  | "IDCard"
  | "StaffIDCard"
  | "AdmitCard"
  | "Payslip"
  | "DemandSlip"
  | "Result";

export interface CertificatePrintModalProps {
  open: boolean;
  onClose: () => void;
  docType: CertDocType;
  dataContext: RendererDataContext;
  /** Provided when docType is FeeReceipt and no CSR template found */
  feeReceiptFallback?: React.ReactNode;
  /** Provided when docType is Bonafide */
  bonafideFallback?: React.ReactNode;
  /** Provided when docType is Transfer */
  tcFallback?: React.ReactNode;
  /** Provided when docType is IDCard */
  idCardFallback?: React.ReactNode;
  /** Provided when docType is StaffIDCard */
  staffIdCardFallback?: React.ReactNode;
  /** Provided when docType is AdmitCard */
  admitCardFallback?: React.ReactNode;
  /** Provided when docType is Payslip */
  payslipFallback?: React.ReactNode;
  /** Provided when docType is Result */
  resultFallback?: React.ReactNode;
  title?: string;
}

const DOC_TYPE_LABELS: Record<CertDocType, string> = {
  FeeReceipt: "Fee Receipt",
  Bonafide: "Bonafide Certificate",
  Transfer: "Transfer Certificate",
  IDCard: "Student ID Card",
  StaffIDCard: "Staff ID Card",
  AdmitCard: "Admit Card",
  Payslip: "Staff Payslip",
  DemandSlip: "Demand Notice",
  Result: "Result Card",
};

export function CertificatePrintModal({
  open,
  onClose,
  docType,
  dataContext,
  feeReceiptFallback,
  bonafideFallback,
  tcFallback,
  idCardFallback,
  staffIdCardFallback,
  admitCardFallback,
  payslipFallback,
  resultFallback,
  title,
}: CertificatePrintModalProps) {
  const printRef = useRef<HTMLDivElement>(null);
  const { hasTemplate } = useHasDefaultTemplate(docType);

  function handlePrint() {
    const el = printRef.current;
    if (!el) return;
    const win = window.open("", "_blank");
    if (!win) return;
    // Capture all styles from the current page
    const styles = Array.from(
      document.querySelectorAll("style, link[rel='stylesheet']"),
    )
      .map((node) => node.outerHTML)
      .join("\n");
    win.document.write(`
      <html><head><title>Print — ${DOC_TYPE_LABELS[docType]}</title>
      ${styles}
      <style>
        body { margin: 0; display: flex; justify-content: center; padding: 0; background: #fff; }
        @media print { body { padding: 0; background: white; } @page { margin: 0; } }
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

  function getFallback(): React.ReactNode {
    switch (docType) {
      case "FeeReceipt":
        return feeReceiptFallback ?? null;
      case "Bonafide":
        return bonafideFallback ?? null;
      case "Transfer":
        return tcFallback ?? null;
      case "IDCard":
        return idCardFallback ?? null;
      case "StaffIDCard":
        return staffIdCardFallback ?? null;
      case "AdmitCard":
        return admitCardFallback ?? null;
      case "Payslip":
        return payslipFallback ?? null;
      case "Result":
        return resultFallback ?? null;
      default:
        return null;
    }
  }

  return (
    <Dialog open={open} onOpenChange={() => onClose()}>
      <DialogContent
        className="max-w-5xl w-full max-h-[90vh] overflow-hidden flex flex-col p-0"
        data-ocid="cert_print_modal.dialog"
      >
        <DialogHeader className="px-6 pt-5 pb-3 border-b border-border flex-shrink-0 bg-card">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-base font-display font-semibold">
              {title ?? `Print Preview — ${DOC_TYPE_LABELS[docType]}`}
            </DialogTitle>
            <div className="flex items-center gap-2">
              {!hasTemplate && (
                <span className="text-xs text-muted-foreground">
                  Using built-in template
                </span>
              )}
              <Button
                size="sm"
                onClick={handlePrint}
                data-ocid="cert_print_modal.print_button"
              >
                <Printer className="size-3.5 mr-1.5" />
                Print
              </Button>
              <Button
                size="icon"
                variant="ghost"
                onClick={onClose}
                data-ocid="cert_print_modal.close_button"
              >
                <X className="size-4" />
              </Button>
            </div>
          </div>
        </DialogHeader>

        <div
          className="flex-1 overflow-auto bg-muted/20 p-6"
          data-ocid="cert_print_modal.preview.panel"
        >
          <div
            ref={printRef}
            className="mx-auto"
            style={{ display: "inline-block", minWidth: 0 }}
          >
            <CertificateStudioRenderer
              templateType={docType}
              dataContext={dataContext}
              fallback={getFallback()}
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// Re-export for convenience
export { useHasDefaultTemplate } from "@/components/certificates/CertificateStudioRenderer";
