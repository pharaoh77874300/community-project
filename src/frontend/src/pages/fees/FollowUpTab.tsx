// FollowUpTab — Promise Date follow-up management
// Shows all promise dates across all students with filter tabs, actions, and overdue highlighting.

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  useDeletePromiseDate,
  useListOverduePromiseDates,
  useListPromiseDates,
  useReschedulePromiseDate,
  useSettings,
  useUpdatePromiseDateStatus,
} from "@/hooks/useBackend";
import type { PromiseDate, PromiseDateStatus } from "@/types";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  FileDown,
  RefreshCw,
  RotateCcw,
  Trash2,
  XCircle,
} from "lucide-react";
import { type ElementType, useEffect, useState } from "react";
import { toast } from "sonner";

// ─── Types ────────────────────────────────────────────────────────────────────
type FilterTab = "all" | "pending" | "overdue" | "fulfilled" | "rescheduled";

// ─── Helpers ──────────────────────────────────────────────────────────────────
function todayDDMMYYYY(): string {
  const d = new Date();
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

function todayISO(): string {
  return new Date().toISOString().split("T")[0];
}

function parseDate(ddmmyyyy: string): Date | null {
  const parts = ddmmyyyy.split("/");
  if (parts.length !== 3) return null;
  return new Date(`${parts[2]}-${parts[1]}-${parts[0]}`);
}

function isOverdue(promisedDate: string, status: string): boolean {
  if (status === "fulfilled" || status === "overdue")
    return status === "overdue";
  const d = parseDate(promisedDate);
  if (!d) return false;
  return d < new Date(new Date().toDateString());
}

function isoToDisplay(isoOrDdMm: string): string {
  if (!isoOrDdMm) return "—";
  if (isoOrDdMm.includes("/")) return isoOrDdMm;
  const parts = isoOrDdMm.split("-");
  if (parts.length !== 3) return isoOrDdMm;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function isoToLocalInput(displayOrIso: string): string {
  if (!displayOrIso) return "";
  if (displayOrIso.includes("/")) {
    const parts = displayOrIso.split("/");
    if (parts.length === 3) return `${parts[2]}-${parts[1]}-${parts[0]}`;
  }
  return displayOrIso;
}

// ─── Status Badge ─────────────────────────────────────────────────────────────
function StatusBadge({ status }: { status: PromiseDateStatus }) {
  const cfg: Record<PromiseDateStatus, { label: string; className: string }> = {
    pending: {
      label: "Pending",
      className: "border-yellow-400 bg-yellow-50 text-yellow-800",
    },
    overdue: {
      label: "Overdue",
      className: "border-red-400 bg-red-50 text-red-800",
    },
    fulfilled: {
      label: "Fulfilled",
      className: "border-emerald-400 bg-emerald-50 text-emerald-800",
    },
    rescheduled: {
      label: "Rescheduled",
      className: "border-blue-400 bg-blue-50 text-blue-800",
    },
  };
  const c = cfg[status] ?? cfg.pending;
  return (
    <Badge
      variant="outline"
      className={`text-xs font-semibold px-2 py-0.5 ${c.className}`}
    >
      {c.label}
    </Badge>
  );
}

// ─── Reschedule Modal ─────────────────────────────────────────────────────────
function RescheduleModal({
  promise,
  onClose,
}: {
  promise: PromiseDate;
  onClose: () => void;
}) {
  const [newDate, setNewDate] = useState(isoToLocalInput(promise.promisedDate));
  const [reason, setReason] = useState("");
  const { mutateAsync, isPending } = useReschedulePromiseDate();

  async function handleSubmit() {
    if (!newDate) {
      toast.error("Please select a new date");
      return;
    }
    const ddmmyyyy = isoToDisplay(newDate);
    try {
      await mutateAsync({ id: promise.id, newDate: ddmmyyyy, reason });
      toast.success("Promise date rescheduled");
      onClose();
    } catch {
      toast.error("Failed to reschedule");
    }
  }

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent
        className="max-w-md z-[60]"
        data-ocid="followup.reschedule.dialog"
      >
        <DialogHeader>
          <DialogTitle>Reschedule Promise</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <p className="text-sm text-muted-foreground">
              Student:{" "}
              <span className="font-semibold text-foreground">
                {promise.studentName}
              </span>
            </p>
            <p className="text-sm text-muted-foreground">
              Current Date:{" "}
              <span className="font-semibold">
                {isoToDisplay(promise.promisedDate)}
              </span>
            </p>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs">New Promise Date</Label>
            <Input
              type="date"
              value={newDate}
              onChange={(e) => setNewDate(e.target.value)}
              min={todayISO()}
              className="h-8 text-sm"
              data-ocid="followup.reschedule.date.input"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs">Reason (optional)</Label>
            <Textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Why is this being rescheduled?"
              rows={2}
              className="text-sm"
              data-ocid="followup.reschedule.reason.textarea"
            />
          </div>
        </div>
        <DialogFooter className="gap-2">
          <Button
            variant="outline"
            onClick={onClose}
            data-ocid="followup.reschedule.cancel_button"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={isPending}
            data-ocid="followup.reschedule.confirm_button"
          >
            {isPending ? "Saving..." : "Reschedule"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Main Component ──────────────────────────────────────────────────────────
export default function FollowUpTab() {
  const [filterTab, setFilterTab] = useState<FilterTab>("all");
  const [rescheduling, setRescheduling] = useState<PromiseDate | null>(null);
  const [deleting, setDeleting] = useState<PromiseDate | null>(null);

  const today = todayDDMMYYYY();
  const todayIso = todayISO();

  // Load all promise dates
  const {
    data: allPromises = [],
    isLoading,
    refetch,
  } = useListPromiseDates("all");

  // Check overdue on load
  const { mutate: checkOverdue } = useListOverduePromiseDates();
  const { mutateAsync: updateStatus } = useUpdatePromiseDateStatus();
  const { mutateAsync: deletePromise, isPending: isDeleting } =
    useDeletePromiseDate();

  const { data: settings } = useSettings();

  // On mount, trigger overdue status refresh — runs once only
  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional mount-only effect
  useEffect(() => {
    checkOverdue(today, {
      onSuccess: () => refetch(),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Show overdue toast notifications
  const overdueItems = allPromises.filter((p) => p.status === "overdue");

  // Filter by tab
  const filtered =
    filterTab === "all"
      ? allPromises
      : allPromises.filter((p) => p.status === filterTab);

  // Sort: overdue first, then by promised date
  const sorted = [...filtered].sort((a, b) => {
    const aOver = isOverdue(a.promisedDate, a.status);
    const bOver = isOverdue(b.promisedDate, b.status);
    if (aOver && !bOver) return -1;
    if (!aOver && bOver) return 1;
    const dA = parseDate(a.promisedDate);
    const dB = parseDate(b.promisedDate);
    if (dA && dB) return dA.getTime() - dB.getTime();
    return 0;
  });

  const counts: Record<FilterTab, number> = {
    all: allPromises.length,
    pending: allPromises.filter((p) => p.status === "pending").length,
    overdue: allPromises.filter((p) => p.status === "overdue").length,
    fulfilled: allPromises.filter((p) => p.status === "fulfilled").length,
    rescheduled: allPromises.filter((p) => p.status === "rescheduled").length,
  };

  async function handleMarkFulfilled(promise: PromiseDate) {
    try {
      await updateStatus({ id: promise.id, status: "fulfilled" });
      toast.success(`Marked fulfilled for ${promise.studentName}`);
    } catch {
      toast.error("Failed to update status");
    }
  }

  async function handleDelete() {
    if (!deleting) return;
    try {
      await deletePromise(deleting.id);
      toast.success("Promise deleted");
      setDeleting(null);
    } catch {
      toast.error("Failed to delete");
    }
  }

  // WhatsApp reminder helper
  function sendWhatsAppReminder(promise: PromiseDate) {
    if (!settings?.whatsappApiKey || !settings?.whatsappApiUrl) {
      toast.info("Configure WhatsApp API in Settings to send reminders");
      return;
    }
    // Build reminder message and open WACoder link
    const msg = encodeURIComponent(
      `Dear Parent of ${promise.studentName},\nThis is a reminder that you promised to pay ₹${promise.amount.toLocaleString("en-IN")} on ${isoToDisplay(promise.promisedDate)}.\nKindly pay at the earliest.\nThank you.`,
    );
    window.open(`https://wa.me/?text=${msg}`, "_blank");
  }

  // Excel export
  function handleExport() {
    const header = [
      "Student",
      "Class",
      "Section",
      "Amount (₹)",
      "Promised Date",
      "Status",
      "Created By",
      "Note",
    ];
    const rows = sorted.map((p) => [
      p.studentName,
      p.className,
      p.section,
      String(Number(p.amount)),
      isoToDisplay(p.promisedDate),
      p.status,
      p.createdBy,
      p.note,
    ]);
    const csv = [header, ...rows]
      .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `promise-dates-${todayIso}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Export downloaded");
  }

  const FILTER_TABS: { key: FilterTab; label: string; icon: ElementType }[] = [
    { key: "all", label: "All", icon: Calendar },
    { key: "pending", label: "Pending", icon: Clock },
    { key: "overdue", label: "Overdue", icon: AlertCircle },
    { key: "fulfilled", label: "Fulfilled", icon: CheckCircle2 },
    { key: "rescheduled", label: "Rescheduled", icon: RotateCcw },
  ];

  return (
    <div className="p-4 space-y-4" data-ocid="followup.page">
      {/* Overdue alert banner */}
      {overdueItems.length > 0 && (
        <div
          className="flex items-center gap-3 bg-red-50 border border-red-300 rounded-xl px-4 py-3"
          data-ocid="followup.overdue_banner"
        >
          <AlertCircle className="size-5 text-red-600 shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-red-700">
              {overdueItems.length} promise
              {overdueItems.length !== 1 ? "s" : ""} are overdue!
            </p>
            <p className="text-xs text-red-600">
              Contact these parents immediately.
            </p>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => refetch()}
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Refresh"
            data-ocid="followup.refresh_button"
          >
            <RefreshCw size={13} />
            Refresh
          </button>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={handleExport}
          className="gap-1.5 text-xs"
          data-ocid="followup.export_button"
        >
          <FileDown size={13} />
          Export CSV
        </Button>
      </div>

      {/* Filter tabs */}
      <div
        className="flex items-center gap-1 border-b border-border pb-0 flex-wrap"
        data-ocid="followup.filter.tab"
      >
        {FILTER_TABS.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            type="button"
            onClick={() => setFilterTab(key)}
            className={`flex items-center gap-1.5 px-3 py-2 text-xs font-medium border-b-2 -mb-px transition-colors ${
              filterTab === key
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            } ${key === "overdue" && counts.overdue > 0 ? "text-red-600" : ""}`}
            data-ocid={`followup.filter.${key}.tab`}
          >
            <Icon size={12} />
            {label}
            {counts[key] > 0 && (
              <span
                className={`ml-1 text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                  key === "overdue"
                    ? "bg-red-100 text-red-700"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {counts[key]}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Table */}
      {isLoading ? (
        <div
          className="flex items-center justify-center py-20 gap-3"
          data-ocid="followup.loading_state"
        >
          <div className="size-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
          <span className="text-sm text-muted-foreground">
            Loading promise dates...
          </span>
        </div>
      ) : sorted.length === 0 ? (
        <div
          className="bg-card border border-dashed border-border rounded-xl py-20 text-center"
          data-ocid="followup.empty_state"
        >
          <Calendar className="size-12 mx-auto text-muted-foreground/30 mb-4" />
          <h3 className="font-semibold text-foreground mb-1">
            {filterTab === "all"
              ? "No Promise Dates Yet"
              : `No ${filterTab} promises`}
          </h3>
          <p className="text-sm text-muted-foreground">
            {filterTab === "all"
              ? "Use the 'Record Promise' button in Collect Fees to add a promise."
              : `No promises with status '${filterTab}' found.`}
          </p>
        </div>
      ) : (
        <div className="bg-card border border-border rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs" data-ocid="followup.table">
              <thead className="bg-muted/20 border-b border-border">
                <tr>
                  <th className="text-left px-3 py-2.5 font-semibold text-foreground min-w-[130px]">
                    Student
                  </th>
                  <th className="text-left px-3 py-2.5 font-semibold text-foreground">
                    Class / Sec
                  </th>
                  <th className="text-right px-3 py-2.5 font-semibold text-foreground">
                    Amount
                  </th>
                  <th className="text-left px-3 py-2.5 font-semibold text-foreground">
                    Promised Date
                  </th>
                  <th className="text-left px-3 py-2.5 font-semibold text-foreground">
                    Status
                  </th>
                  <th className="text-left px-3 py-2.5 font-semibold text-foreground hidden md:table-cell">
                    Created By
                  </th>
                  <th className="text-left px-3 py-2.5 font-semibold text-foreground hidden lg:table-cell">
                    Note
                  </th>
                  <th className="text-right px-3 py-2.5 font-semibold text-foreground min-w-[140px]">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((promise, i) => {
                  const over = isOverdue(promise.promisedDate, promise.status);
                  return (
                    <tr
                      key={promise.id}
                      className={`border-b border-border transition-colors ${
                        over
                          ? "bg-red-50/60 hover:bg-red-50"
                          : "hover:bg-muted/10"
                      }`}
                      data-ocid={`followup.row.${i + 1}`}
                    >
                      <td className="px-3 py-2.5 font-medium text-foreground">
                        {promise.studentName}
                      </td>
                      <td className="px-3 py-2.5 text-muted-foreground">
                        {promise.className}{" "}
                        {promise.section && `/ ${promise.section}`}
                      </td>
                      <td className="px-3 py-2.5 text-right font-semibold text-foreground">
                        ₹{Number(promise.amount).toLocaleString("en-IN")}
                      </td>
                      <td
                        className={`px-3 py-2.5 font-medium ${over ? "text-red-700" : "text-foreground"}`}
                      >
                        {isoToDisplay(promise.promisedDate)}
                      </td>
                      <td className="px-3 py-2.5">
                        <StatusBadge status={promise.status} />
                      </td>
                      <td className="px-3 py-2.5 text-muted-foreground hidden md:table-cell">
                        {promise.createdBy}
                      </td>
                      <td className="px-3 py-2.5 text-muted-foreground hidden lg:table-cell max-w-[160px] truncate">
                        {promise.note || "—"}
                      </td>
                      <td className="px-3 py-2.5">
                        <div className="flex items-center justify-end gap-1">
                          {promise.status !== "fulfilled" && (
                            <button
                              type="button"
                              onClick={() => handleMarkFulfilled(promise)}
                              className="inline-flex items-center gap-1 px-2 py-1 text-[10px] bg-emerald-50 border border-emerald-300 text-emerald-700 rounded hover:bg-emerald-100 transition-colors font-medium"
                              title="Mark Fulfilled"
                              data-ocid={`followup.fulfilled_button.${i + 1}`}
                            >
                              <CheckCircle2 size={10} />
                              Paid
                            </button>
                          )}
                          {promise.status !== "fulfilled" && (
                            <button
                              type="button"
                              onClick={() => setRescheduling(promise)}
                              className="inline-flex items-center gap-1 px-2 py-1 text-[10px] bg-blue-50 border border-blue-300 text-blue-700 rounded hover:bg-blue-100 transition-colors font-medium"
                              title="Reschedule"
                              data-ocid={`followup.reschedule_button.${i + 1}`}
                            >
                              <RotateCcw size={10} />
                              Reschedule
                            </button>
                          )}
                          {over && (
                            <button
                              type="button"
                              onClick={() => sendWhatsAppReminder(promise)}
                              className="inline-flex items-center gap-1 px-2 py-1 text-[10px] bg-green-50 border border-green-300 text-green-700 rounded hover:bg-green-100 transition-colors font-medium"
                              title="Send WhatsApp reminder"
                              data-ocid={`followup.whatsapp_button.${i + 1}`}
                            >
                              📱
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => setDeleting(promise)}
                            className="inline-flex items-center justify-center size-6 text-muted-foreground hover:text-destructive rounded transition-colors"
                            title="Delete"
                            data-ocid={`followup.delete_button.${i + 1}`}
                          >
                            <Trash2 size={11} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Reschedule Modal */}
      {rescheduling && (
        <RescheduleModal
          promise={rescheduling}
          onClose={() => setRescheduling(null)}
        />
      )}

      {/* Delete Confirm Dialog */}
      {deleting && (
        <Dialog open onOpenChange={() => setDeleting(null)}>
          <DialogContent
            className="max-w-sm z-[60]"
            data-ocid="followup.delete.dialog"
          >
            <DialogHeader>
              <DialogTitle>Delete Promise Date?</DialogTitle>
            </DialogHeader>
            <p className="text-sm text-muted-foreground">
              Delete the ₹{Number(deleting.amount).toLocaleString("en-IN")}{" "}
              promise for{" "}
              <span className="font-semibold text-foreground">
                {deleting.studentName}
              </span>{" "}
              dated {isoToDisplay(deleting.promisedDate)}?
            </p>
            <DialogFooter className="gap-2">
              <Button
                variant="outline"
                onClick={() => setDeleting(null)}
                data-ocid="followup.delete.cancel_button"
              >
                <XCircle size={14} />
                Cancel
              </Button>
              <Button
                variant="destructive"
                onClick={handleDelete}
                disabled={isDeleting}
                data-ocid="followup.delete.confirm_button"
              >
                <Trash2 size={14} />
                {isDeleting ? "Deleting..." : "Delete"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
