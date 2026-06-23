import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  usePaymentsByStudentAndSession,
  useTotalDueByStudentAndSession,
} from "@/hooks/useBackend";
import { formatCurrency } from "@/lib/utils";
import { useAppStore } from "@/store/useAppStore";
import { AlertCircle, CheckCircle2, IndianRupee } from "lucide-react";

interface Props {
  studentId: string;
}

export default function FeeStatementTab({ studentId }: Props) {
  const currentSession = useAppStore((s) => s.currentSession);
  const { data: balance, isLoading: loadingBal } =
    useTotalDueByStudentAndSession(studentId, currentSession);
  const { data: payments, isLoading: loadingPay } =
    usePaymentsByStudentAndSession(studentId, currentSession);

  const isLoading = loadingBal || loadingPay;

  return (
    <div className="space-y-4" data-ocid="parent.fees.tab">
      {/* Balance summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Card className="border-border">
          <CardContent className="pt-4 pb-3">
            <div className="flex items-center gap-2 mb-1">
              <IndianRupee size={15} className="text-muted-foreground" />
              <span className="text-xs text-muted-foreground font-medium">
                Total Fees
              </span>
            </div>
            {loadingBal ? (
              <Skeleton className="h-8 w-24" />
            ) : (
              <p className="text-2xl font-bold text-foreground">
                {formatCurrency(balance?.totalFees ?? 0)}
              </p>
            )}
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="pt-4 pb-3">
            <div className="flex items-center gap-2 mb-1">
              <CheckCircle2 size={15} className="text-emerald-600" />
              <span className="text-xs text-muted-foreground font-medium">
                Paid
              </span>
            </div>
            {loadingBal ? (
              <Skeleton className="h-8 w-24" />
            ) : (
              <p className="text-2xl font-bold text-foreground">
                {formatCurrency(balance?.totalPaid ?? 0)}
              </p>
            )}
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="pt-4 pb-3">
            <div className="flex items-center gap-2 mb-1">
              <AlertCircle
                size={15}
                className={
                  balance?.totalDue
                    ? "text-destructive"
                    : "text-muted-foreground"
                }
              />
              <span className="text-xs text-muted-foreground font-medium">
                Due
              </span>
            </div>
            {loadingBal ? (
              <Skeleton className="h-8 w-24" />
            ) : (
              <p
                className={`text-2xl font-bold ${balance?.totalDue ? "text-destructive" : "text-foreground"}`}
              >
                {formatCurrency(balance?.totalDue ?? 0)}
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Payment history */}
      <Card className="border-border">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">
            Payment History — {currentSession}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-4 space-y-2">
              {["a", "b", "c", "d", "e"].map((k) => (
                <Skeleton key={k} className="h-9 w-full" />
              ))}
            </div>
          ) : (payments ?? []).length === 0 ? (
            <div
              className="py-12 text-center text-muted-foreground text-sm"
              data-ocid="parent.fees.empty_state"
            >
              No payment records for this session
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>#</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Receipt No</TableHead>
                  <TableHead>Months</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(payments ?? []).map((p, i) => (
                  <TableRow key={p.id} data-ocid={`parent.fees.item.${i + 1}`}>
                    <TableCell className="text-muted-foreground text-xs">
                      {i + 1}
                    </TableCell>
                    <TableCell className="font-mono text-sm">
                      {p.paymentDate}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-xs">
                        {p.receiptNo || "—"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm">
                      {[...new Set(p.items.map((it) => it.month))].join(", ") ||
                        "—"}
                    </TableCell>
                    <TableCell className="text-right font-semibold text-sm">
                      {formatCurrency(p.totalAmount)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
