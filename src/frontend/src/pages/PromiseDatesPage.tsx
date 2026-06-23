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
  useListPromiseDates,
  useReschedulePromiseDate,
  useSavePromiseDate,
  useStudents,
  useUpdatePromiseDateStatus,
} from "@/hooks/useBackend";
import { cn, formatCurrency, formatDate } from "@/lib/utils";
import { useAppStore } from "@/store/useAppStore";
import type { PromiseDate, PromiseDateStatus } from "@/types";
import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  Clock,
  Loader2,
  Plus,
  RefreshCcw,
  Trash2,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

// ─── Status Badge ────────────────────────────────────────────────────
const STATUS_CONFIG: Record<
  PromiseDateStatus,
  { label: string; className: string }
> = {
  pending: {
    label: "Pending",
    className: "bg-amber-100 text-amber-800 border-amber-200",
  },
  fulfilled: {
    label: "Paid",
    className: "bg-emerald-100 text-emerald-800 border-emerald-200",
  },
  overdue: {
    label: "Overdue",
    className: "bg-red-100 text-red-800 border-red-200",
  },
  rescheduled: {
    label: "Rescheduled",
    className: "bg-blue-100 text-blue-800 border-blue-200",
  },
};

function StatusBadge({ status }: { status: PromiseDateStatus }) {
  const cfg = STATUS_CONFIG[status];
  return (
    <Badge
      variant="outline"
      className={cn("text-[11px] font-semibold border", cfg.className)}
    >
      {cfg.label}
    </Badge>
  );
}

// ─── Add/Reschedule Dialog ─────────────────────────────────────────────────
function AddPromiseDialog({
  onClose,
}: {
  onClose: () => void;
}) {
  const { data: students = [] } = useStudents();
  const savePromise = useSavePromiseDate();
  const currentUser = useAppStore((s) => s.currentUser);

  const [studentSearch, setStudentSearch] = useState("");
  const [selectedStudentId, setSelectedStudentId] = useState("");
  const [amount, setAmount] = useState("");
  const [promisedDate, setPromisedDate] = useState("");
  const [note, setNote] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [formError, setFormError] = useState("");

  const filteredStudents = useMemo(() => {
    if (!studentSearch) return students.slice(0, 10);
    const q = studentSearch.toLowerCase();
    return students
      .filter(
        (s) =>
          s.fullName.toLowerCase().includes(q) ||
          s.admNo.toLowerCase().includes(q) ||
          s.fatherMobile.includes(q),
      )
      .slice(0, 10);
  }, [students, studentSearch]);

  const selectedStudent = students.find((s) => s.id === selectedStudentId);

  // Convert dd/mm/yyyy input to yyyy-mm-dd for backend storage
  function toISODate(ddmmyyyy: string): string {
    const parts = ddmmyyyy.split("/");
    if (parts.length === 3)
      return `${parts[2]}-${parts[1].padStart(2, "0")}-${parts[0].padStart(2, "0")}`;
    return ddmmyyyy;
  }

  async function handleSave() {
    setFormError("");
    if (!selectedStudentId) {
      setFormError("Please select a student.");
      return;
    }
    if (!promisedDate) {
      setFormError("Please enter the promised payment date.");
      return;
    }
    if (!amount || Number.isNaN(Number(amount)) || Number(amount) <= 0) {
      setFormError("Please enter a valid amount.");
      return;
    }
    const s = selectedStudent;
    if (!s) return;
    setIsSaving(true);
    try {
      await savePromise.mutateAsync({
        studentId: s.id,
        studentName: s.fullName,
        className: s.classLevel,
        section: s.sectionId,
        amount: Number(amount),
        promisedDate: toISODate(promisedDate),
        note: note.trim(),
        createdBy: currentUser?.fullName ?? "Admin",
      });
      toast.success(`Promise date saved for ${s.fullName}`);
      onClose();
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : "Failed to save promise date.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent style={{ zIndex: 9999 }} data-ocid="promise.add.dialog">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CalendarClock size={18} className="text-primary" /> Record Promise
            Date
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          {/* Student search */}
          <div className="space-y-1.5">
            <Label>Student *</Label>
            <Input
              placeholder="Search by name, adm no, or mobile…"
              value={studentSearch}
              onChange={(e) => {
                setStudentSearch(e.target.value);
                setSelectedStudentId("");
              }}
              data-ocid="promise.student.search_input"
            />
            {studentSearch &&
              filteredStudents.length > 0 &&
              !selectedStudent && (
                <div className="border border-border rounded-md bg-card shadow-md max-h-44 overflow-y-auto">
                  {filteredStudents.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      className="w-full text-left px-3 py-2 text-sm hover:bg-muted/40 transition-colors flex items-center justify-between"
                      onClick={() => {
                        setSelectedStudentId(s.id);
                        setStudentSearch(s.fullName);
                      }}
                    >
                      <span className="font-medium">{s.fullName}</span>
                      <span className="text-xs text-muted-foreground">
                        {s.admNo} · {s.classLevel}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            {selectedStudent && (
              <p className="text-xs text-emerald-600 font-medium">
                ✓ {selectedStudent.fullName} — {selectedStudent.classLevel} ·{" "}
                Adm: {selectedStudent.admNo}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="promise-amount">Amount (INR) *</Label>
              <Input
                id="promise-amount"
                type="number"
                min="1"
                placeholder="e.g. 5000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                data-ocid="promise.amount.input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="promise-date">Promised Date (dd/mm/yyyy) *</Label>
              <Input
                id="promise-date"
                placeholder="e.g. 15/07/2025"
                value={promisedDate}
                onChange={(e) => setPromisedDate(e.target.value)}
                data-ocid="promise.date.input"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="promise-note">Note</Label>
            <Textarea
              id="promise-note"
              placeholder="e.g. Parent called, will pay after salary on 15th…"
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              data-ocid="promise.note.textarea"
            />
          </div>

          {formError && (
            <p
              className="text-xs text-destructive bg-destructive/10 rounded-md px-3 py-2 border border-destructive/20"
              data-ocid="promise.form.error_state"
            >
              {formError}
            </p>
          )}
        </div>
        <DialogFooter>
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isSaving}
            data-ocid="promise.add.cancel_button"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={isSaving}
            data-ocid="promise.add.submit_button"
          >
            {isSaving ? (
              <Loader2 size={14} className="animate-spin mr-1.5" />
            ) : null}
            Save Promise
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Reschedule Dialog ──────────────────────────────────────────────────────
function RescheduleDialog({
  promise,
  onClose,
}: {
  promise: PromiseDate;
  onClose: () => void;
}) {
  const reschedule = useReschedulePromiseDate();
  const [newDate, setNewDate] = useState("");
  const [reason, setReason] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  function toISODate(ddmmyyyy: string): string {
    const parts = ddmmyyyy.split("/");
    if (parts.length === 3)
      return `${parts[2]}-${parts[1].padStart(2, "0")}-${parts[0].padStart(2, "0")}`;
    return ddmmyyyy;
  }

  async function handleReschedule() {
    if (!newDate) return;
    setIsSaving(true);
    try {
      await reschedule.mutateAsync({
        id: promise.id,
        newDate: toISODate(newDate),
        reason: reason.trim() || "Rescheduled by staff",
      });
      toast.success("Promise date rescheduled.");
      onClose();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to reschedule.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent
        style={{ zIndex: 9999 }}
        data-ocid="promise.reschedule.dialog"
      >
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <RefreshCcw size={16} className="text-blue-600" /> Reschedule —{" "}
            {promise.studentName}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <p className="text-sm text-muted-foreground">
            Current promised date:{" "}
            <span className="font-semibold text-foreground">
              {formatDate(promise.promisedDate)}
            </span>{" "}
            · Amount:{" "}
            <span className="font-semibold">
              {formatCurrency(promise.amount)}
            </span>
          </p>
          <div className="space-y-1.5">
            <Label htmlFor="reschedule-date">
              New Promised Date (dd/mm/yyyy) *
            </Label>
            <Input
              id="reschedule-date"
              placeholder="e.g. 25/07/2025"
              value={newDate}
              onChange={(e) => setNewDate(e.target.value)}
              data-ocid="promise.reschedule.date.input"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="reschedule-reason">Reason</Label>
            <Input
              id="reschedule-reason"
              placeholder="e.g. Parent requested delay"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              data-ocid="promise.reschedule.reason.input"
            />
          </div>
        </div>
        <DialogFooter>
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isSaving}
            data-ocid="promise.reschedule.cancel_button"
          >
            Cancel
          </Button>
          <Button
            onClick={handleReschedule}
            disabled={isSaving || !newDate}
            data-ocid="promise.reschedule.confirm_button"
          >
            {isSaving ? (
              <Loader2 size={14} className="animate-spin mr-1.5" />
            ) : null}
            Reschedule
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Main Page ───────────────────────────────────────────────────────────────
export default function PromiseDatesPage() {
  const [tab, setTab] = useState<"all" | "overdue" | "pending" | "fulfilled">(
    "all",
  );
  const [addOpen, setAddOpen] = useState(false);
  const [rescheduleTarget, setRescheduleTarget] = useState<PromiseDate | null>(
    null,
  );
  const [deleteTarget, setDeleteTarget] = useState<PromiseDate | null>(null);
  const [search, setSearch] = useState("");

  const { data: all = [], isLoading } = useListPromiseDates("all");
  // Derive overdue client-side: pending promises where promised date has passed
  const todayStr = new Date().toISOString().split("T")[0];
  const overdue = useMemo(
    () =>
      all.filter((p) => p.status === "pending" && p.promisedDate < todayStr),
    [all, todayStr],
  );
  const updateStatus = useUpdatePromiseDateStatus();
  const deletePromise = useDeletePromiseDate();

  const displayed = useMemo(() => {
    let items =
      tab === "overdue"
        ? overdue
        : tab === "pending"
          ? all.filter((p) => p.status === "pending")
          : tab === "fulfilled"
            ? all.filter((p) => p.status === "fulfilled")
            : all;
    if (search) {
      const q = search.toLowerCase();
      items = items.filter(
        (p) =>
          p.studentName.toLowerCase().includes(q) ||
          p.className.toLowerCase().includes(q),
      );
    }
    return items;
  }, [tab, all, overdue, search]);

  async function markFulfilled(p: PromiseDate) {
    try {
      await updateStatus.mutateAsync({ id: p.id, status: "fulfilled" });
      toast.success(`Marked as paid: ${p.studentName}`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to update.");
    }
  }

  async function confirmDelete(p: PromiseDate) {
    try {
      await deletePromise.mutateAsync(p.id);
      toast.success("Promise date deleted.");
      setDeleteTarget(null);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to delete promise.",
      );
    }
  }

  const overdueCount = overdue.length;
  const pendingCount = all.filter((p) => p.status === "pending").length;

  return (
    <div className="space-y-6" data-ocid="promise_dates.page">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-bold font-display text-foreground flex items-center gap-2">
            <CalendarClock size={22} className="text-primary" />
            Promise Dates
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Track promised fee payment dates from parents. Auto-detect overdue
            promises.
          </p>
        </div>
        <Button onClick={() => setAddOpen(true)} data-ocid="promise.add_button">
          <Plus size={15} className="mr-1.5" /> Add Promise
        </Button>
      </div>

      {/* KPI Tiles */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {(
          [
            {
              label: "Total",
              value: all.length,
              icon: CalendarClock,
              color: "text-foreground",
            },
            {
              label: "Pending",
              value: pendingCount,
              icon: Clock,
              color: "text-amber-600",
            },
            {
              label: "Overdue",
              value: overdueCount,
              icon: AlertTriangle,
              color: "text-destructive",
            },
            {
              label: "Paid",
              value: all.filter((p) => p.status === "fulfilled").length,
              icon: CheckCircle2,
              color: "text-emerald-600",
            },
          ] as const
        ).map(({ label, value, icon: Icon, color }) => (
          <div
            key={label}
            className="bg-card border border-border rounded-xl p-4 flex items-center gap-3"
          >
            <Icon size={22} className={color} />
            <div>
              <p className="text-2xl font-bold font-display text-foreground">
                {value}
              </p>
              <p className="text-xs text-muted-foreground">{label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs + search */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div
          className="flex gap-1 bg-muted/40 rounded-lg p-1"
          role="tablist"
          aria-label="Filter"
        >
          {(
            [
              { id: "all", label: "All" },
              { id: "pending", label: "Pending" },
              { id: "overdue", label: "Overdue" },
              { id: "fulfilled", label: "Paid" },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={cn(
                "px-3 py-1.5 text-xs font-medium rounded-md transition-colors",
                tab === t.id
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
              data-ocid={`promise.filter.${t.id}`}
            >
              {t.label}
              {t.id === "overdue" && overdueCount > 0 && (
                <span className="ml-1.5 bg-destructive text-destructive-foreground rounded-full px-1.5 py-0.5 text-[10px] font-bold">
                  {overdueCount}
                </span>
              )}
            </button>
          ))}
        </div>
        <div className="relative">
          <Input
            placeholder="Search student or class…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-8 text-xs w-52 pl-2 pr-8"
            data-ocid="promise.search_input"
          />
          {search && (
            <button
              type="button"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground"
              onClick={() => setSearch("")}
            >
              <X size={12} />
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="rounded-lg border border-border overflow-hidden bg-card">
        {isLoading ? (
          <div
            className="flex items-center justify-center py-16 text-muted-foreground"
            data-ocid="promise_dates.loading_state"
          >
            <Loader2 size={22} className="animate-spin mr-2" /> Loading promise
            dates…
          </div>
        ) : displayed.length === 0 ? (
          <div
            className="py-16 text-center text-sm text-muted-foreground"
            data-ocid="promise_dates.empty_state"
          >
            <CalendarClock
              size={40}
              className="mx-auto mb-3 text-muted-foreground/30"
            />
            <p className="font-medium">No promise dates found.</p>
            <p className="mt-1 text-xs">
              Click “Add Promise” to record a parent’s promised payment date.
            </p>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  Student
                </th>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  Class
                </th>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  Amount
                </th>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  Promised Date
                </th>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  Status
                </th>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  Note
                </th>
                <th className="text-right px-4 py-3 font-semibold text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {displayed.map((p, i) => (
                <tr
                  key={p.id}
                  className={cn(
                    "border-b border-border last:border-0 hover:bg-muted/20 transition-colors",
                    p.status === "overdue" && "bg-red-50/40",
                  )}
                  data-ocid={`promise_dates.item.${i + 1}`}
                >
                  <td className="px-4 py-3">
                    <p className="font-medium text-foreground">
                      {p.studentName}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      By: {p.createdBy}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {p.className}
                  </td>
                  <td className="px-4 py-3 font-semibold text-foreground">
                    {formatCurrency(p.amount)}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={cn(
                        "font-medium",
                        p.status === "overdue" && "text-destructive",
                      )}
                    >
                      {formatDate(p.promisedDate)}
                    </span>
                    {p.rescheduleHistory.length > 0 && (
                      <p className="text-[10px] text-muted-foreground">
                        Rescheduled {p.rescheduleHistory.length}x
                      </p>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={p.status} />
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground max-w-[160px] truncate">
                    {p.note || "—"}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      {p.status !== "fulfilled" && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 text-xs text-emerald-700 hover:text-emerald-800 hover:bg-emerald-50"
                          onClick={() => markFulfilled(p)}
                          data-ocid={`promise_dates.mark_paid.${i + 1}`}
                        >
                          <CheckCircle2 size={13} className="mr-1" /> Mark Paid
                        </Button>
                      )}
                      {p.status !== "fulfilled" && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 text-xs"
                          onClick={() => setRescheduleTarget(p)}
                          data-ocid={`promise_dates.reschedule.${i + 1}`}
                        >
                          <RefreshCcw size={12} className="mr-1" /> Reschedule
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 text-destructive hover:text-destructive"
                        onClick={() => setDeleteTarget(p)}
                        data-ocid={`promise_dates.delete_button.${i + 1}`}
                      >
                        <Trash2 size={13} />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Add Dialog */}
      {addOpen && <AddPromiseDialog onClose={() => setAddOpen(false)} />}

      {/* Reschedule Dialog */}
      {rescheduleTarget && (
        <RescheduleDialog
          promise={rescheduleTarget}
          onClose={() => setRescheduleTarget(null)}
        />
      )}

      {/* Delete Confirm */}
      <Dialog
        open={!!deleteTarget}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
      >
        <DialogContent
          style={{ zIndex: 9999 }}
          data-ocid="promise_dates.delete.dialog"
        >
          <DialogHeader>
            <DialogTitle className="text-destructive">
              Delete Promise?
            </DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground py-2">
            Remove promise record for{" "}
            <strong>{deleteTarget?.studentName}</strong> (
            {deleteTarget ? formatCurrency(deleteTarget.amount) : ""} on{" "}
            {deleteTarget ? formatDate(deleteTarget.promisedDate) : ""})?
          </p>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteTarget(null)}
              data-ocid="promise_dates.delete.cancel_button"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => deleteTarget && confirmDelete(deleteTarget)}
              disabled={deletePromise.isPending}
              data-ocid="promise_dates.delete.confirm_button"
            >
              {deletePromise.isPending ? (
                <Loader2 size={14} className="animate-spin mr-1.5" />
              ) : null}
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
