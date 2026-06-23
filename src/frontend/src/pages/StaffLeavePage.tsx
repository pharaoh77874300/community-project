import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  useApplyForLeave,
  useApproveLeave,
  useGetLeaveApplications,
  useGetLeavesByStaff,
  useGetPendingLeaves,
  useRejectLeave,
} from "@/hooks/useBackend";
import { useAppStore } from "@/store/useAppStore";
import {
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Clock,
  Loader2,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

type LeaveStatus = "Pending" | "Approved" | "Rejected";

const STATUS_COLORS: Record<LeaveStatus, string> = {
  Pending: "bg-amber-100 text-amber-700 border-amber-200",
  Approved: "bg-emerald-100 text-emerald-700 border-emerald-200",
  Rejected: "bg-red-100 text-red-700 border-red-200",
};

const STATUS_ICONS: Record<LeaveStatus, React.ReactNode> = {
  Pending: <Clock className="h-3 w-3" />,
  Approved: <CheckCircle2 className="h-3 w-3" />,
  Rejected: <XCircle className="h-3 w-3" />,
};

function getStatusKey(status: unknown): LeaveStatus {
  if (status && typeof status === "object") {
    if ("Pending" in status) return "Pending";
    if ("Approved" in status) return "Approved";
    if ("Rejected" in status) return "Rejected";
  }
  if (typeof status === "string") {
    if (status === "Pending" || status === "Approved" || status === "Rejected")
      return status;
  }
  return "Pending";
}

function StatusBadge({ status }: { status: unknown }) {
  const key = getStatusKey(status);
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-xs font-medium ${
        STATUS_COLORS[key]
      }`}
    >
      {STATUS_ICONS[key]}
      {key}
    </span>
  );
}

interface LeaveRowProps {
  leave: {
    id: bigint | number;
    staffName: string;
    startDate: string;
    endDate: string;
    reason: string;
    status: unknown;
  };
  index: number;
  showActions?: boolean;
  onApprove?: (id: bigint | number) => void;
  onReject?: (id: bigint | number) => void;
}

function LeaveRow({
  leave,
  index,
  showActions,
  onApprove,
  onReject,
}: LeaveRowProps) {
  return (
    <div
      className="flex flex-col sm:flex-row sm:items-center gap-3 p-4 rounded-lg border border-border bg-card hover:bg-muted/20 transition-smooth"
      data-ocid={`staff_leave.item.${index}`}
    >
      <div className="flex-1 min-w-0 space-y-1">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-semibold text-sm text-foreground">
            {leave.staffName}
          </span>
          <StatusBadge status={leave.status} />
        </div>
        <p className="text-xs text-muted-foreground">
          <CalendarDays className="h-3 w-3 inline mr-1" />
          {leave.startDate} → {leave.endDate}
        </p>
        <p className="text-sm text-foreground/80 leading-snug">
          {leave.reason}
        </p>
      </div>
      {showActions && getStatusKey(leave.status) === "Pending" && (
        <div className="flex items-center gap-2 shrink-0">
          <Button
            size="sm"
            variant="outline"
            className="h-8 text-xs text-emerald-700 border-emerald-200 hover:bg-emerald-50"
            onClick={() => onApprove?.(leave.id)}
            data-ocid={`staff_leave.approve_button.${index}`}
          >
            <CheckCircle2 className="h-3.5 w-3.5 mr-1" />
            Approve
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="h-8 text-xs text-red-700 border-red-200 hover:bg-red-50"
            onClick={() => onReject?.(leave.id)}
            data-ocid={`staff_leave.reject_button.${index}`}
          >
            <XCircle className="h-3.5 w-3.5 mr-1" />
            Reject
          </Button>
        </div>
      )}
    </div>
  );
}

function AdminLeaveView() {
  const pendingLeaves = useGetPendingLeaves();
  const allLeaves = useGetLeaveApplications();
  const approveMutation = useApproveLeave();
  const rejectMutation = useRejectLeave();

  async function handleApprove(id: bigint | number) {
    try {
      await approveMutation.mutateAsync(BigInt(id as unknown as string));
      toast.success("Leave approved");
    } catch {
      toast.error("Failed to approve leave");
    }
  }

  async function handleReject(id: bigint | number) {
    try {
      await rejectMutation.mutateAsync(BigInt(id as unknown as string));
      toast.success("Leave rejected");
    } catch {
      toast.error("Failed to reject leave");
    }
  }

  return (
    <Tabs defaultValue="pending" data-ocid="staff_leave.admin.tabs">
      <TabsList className="mb-4">
        <TabsTrigger value="pending" data-ocid="staff_leave.pending.tab">
          Pending
          {(pendingLeaves.data?.length ?? 0) > 0 && (
            <span className="ml-1.5 inline-flex h-4 w-4 items-center justify-center rounded-full bg-amber-100 text-amber-700 text-[10px] font-semibold">
              {pendingLeaves.data?.length}
            </span>
          )}
        </TabsTrigger>
        <TabsTrigger value="all" data-ocid="staff_leave.all.tab">
          All Leaves
        </TabsTrigger>
      </TabsList>

      <TabsContent value="pending">
        {pendingLeaves.isLoading ? (
          <div
            className="flex items-center justify-center py-10"
            data-ocid="staff_leave.loading_state"
          >
            <Loader2 className="h-5 w-5 animate-spin text-primary" />
          </div>
        ) : (pendingLeaves.data?.length ?? 0) === 0 ? (
          <div
            className="rounded-xl border-2 border-dashed border-border py-12 text-center"
            data-ocid="staff_leave.pending.empty_state"
          >
            <ClipboardList className="h-8 w-8 mx-auto mb-2 text-muted-foreground/30" />
            <p className="text-sm text-muted-foreground">
              No pending leave requests
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {(
              pendingLeaves.data as Array<{
                id: bigint | number;
                staffName: string;
                startDate: string;
                endDate: string;
                reason: string;
                status: unknown;
              }>
            ).map((leave, i) => (
              <LeaveRow
                key={String(leave.id)}
                leave={leave}
                index={i + 1}
                showActions
                onApprove={handleApprove}
                onReject={handleReject}
              />
            ))}
          </div>
        )}
      </TabsContent>

      <TabsContent value="all">
        {allLeaves.isLoading ? (
          <div
            className="flex items-center justify-center py-10"
            data-ocid="staff_leave.all.loading_state"
          >
            <Loader2 className="h-5 w-5 animate-spin text-primary" />
          </div>
        ) : (allLeaves.data?.length ?? 0) === 0 ? (
          <div
            className="rounded-xl border-2 border-dashed border-border py-12 text-center"
            data-ocid="staff_leave.all.empty_state"
          >
            <ClipboardList className="h-8 w-8 mx-auto mb-2 text-muted-foreground/30" />
            <p className="text-sm text-muted-foreground">
              No leave records found
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {(
              allLeaves.data as Array<{
                id: bigint | number;
                staffName: string;
                startDate: string;
                endDate: string;
                reason: string;
                status: unknown;
              }>
            ).map((leave, i) => (
              <LeaveRow key={String(leave.id)} leave={leave} index={i + 1} />
            ))}
          </div>
        )}
      </TabsContent>
    </Tabs>
  );
}

function StaffLeaveView() {
  const currentUser = useAppStore((s) => s.currentUser);
  const staffId = (currentUser as { staffId?: string })?.staffId ?? "";
  const staffName = (currentUser as { name?: string })?.name ?? "";

  const applyMutation = useApplyForLeave();
  const myLeaves = useGetLeavesByStaff(staffId);

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reason, setReason] = useState("");

  async function handleApply() {
    if (!startDate || !endDate || !reason.trim()) {
      toast.error("All fields are required");
      return;
    }
    if (startDate > endDate) {
      toast.error("End date must be after start date");
      return;
    }
    try {
      await applyMutation.mutateAsync({
        staffId,
        staffName,
        startDate,
        endDate,
        reason: reason.trim(),
      });
      toast.success("Leave application submitted");
      setStartDate("");
      setEndDate("");
      setReason("");
    } catch {
      toast.error("Failed to submit leave application");
    }
  }

  return (
    <div className="space-y-6">
      {/* Apply form */}
      <Card data-ocid="staff_leave.apply_form">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-primary" />
            Apply for Leave
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="leave-start">Start Date</Label>
              <input
                id="leave-start"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full h-9 rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                data-ocid="staff_leave.start_date.input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="leave-end">End Date</Label>
              <input
                id="leave-end"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full h-9 rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                data-ocid="staff_leave.end_date.input"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="leave-reason">Reason</Label>
            <Textarea
              id="leave-reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Reason for leave..."
              rows={3}
              data-ocid="staff_leave.reason.textarea"
            />
          </div>
          <Button
            onClick={handleApply}
            disabled={applyMutation.isPending}
            data-ocid="staff_leave.submit_button"
          >
            {applyMutation.isPending ? (
              <>
                <Loader2 className="h-4 w-4 mr-1.5 animate-spin" />
                Submitting…
              </>
            ) : (
              "Submit Application"
            )}
          </Button>
        </CardContent>
      </Card>

      {/* My leave history */}
      <div className="space-y-3">
        <h3 className="font-semibold text-sm text-foreground">
          My Leave History
        </h3>
        {myLeaves.isLoading ? (
          <div
            className="flex items-center justify-center py-8"
            data-ocid="staff_leave.history.loading_state"
          >
            <Loader2 className="h-5 w-5 animate-spin text-primary" />
          </div>
        ) : (myLeaves.data?.length ?? 0) === 0 ? (
          <div
            className="rounded-xl border-2 border-dashed border-border py-10 text-center"
            data-ocid="staff_leave.history.empty_state"
          >
            <ClipboardList className="h-7 w-7 mx-auto mb-2 text-muted-foreground/30" />
            <p className="text-sm text-muted-foreground">
              No leave records yet
            </p>
          </div>
        ) : (
          (
            myLeaves.data as Array<{
              id: bigint | number;
              staffName: string;
              startDate: string;
              endDate: string;
              reason: string;
              status: unknown;
            }>
          ).map((leave, i) => (
            <LeaveRow key={String(leave.id)} leave={leave} index={i + 1} />
          ))
        )}
      </div>
    </div>
  );
}

export default function StaffLeavePage() {
  const currentRole = useAppStore((s) => s.currentRole);
  const isAdmin = currentRole === "Admin" || currentRole === "SuperAdmin";

  return (
    <div
      className="p-6 space-y-6 max-w-4xl mx-auto"
      data-ocid="staff_leave.page"
    >
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <CalendarDays className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h1 className="text-xl font-semibold text-foreground">Staff Leave</h1>
          <p className="text-sm text-muted-foreground">
            {isAdmin
              ? "Review and manage staff leave requests"
              : "Apply for leave and track your applications"}
          </p>
        </div>
      </div>

      {isAdmin ? <AdminLeaveView /> : <StaffLeaveView />}
    </div>
  );
}
