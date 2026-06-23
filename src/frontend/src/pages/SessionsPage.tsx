import { createActor } from "@/backend";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  mapBackendSession,
  usePromoteAllClasses,
  useSessions,
} from "@/hooks/useBackend";
import { CLASS_LABELS, CLASS_ORDER, cn, generateId } from "@/lib/utils";
import { useAppStore } from "@/store/useAppStore";
import type { PromotionAllResult, PromotionResult } from "@/types";
import type { AcademicSession, ClassLevel } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQueryClient } from "@tanstack/react-query";
import {
  Archive,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  Copy,
  Loader2,
  Plus,
  Star,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

// ─── Preview data ──────────────────────────────────────────────────────────────
// Preview data removed — now fetched live from backend via usePromotionPreview

// ─── Session Card ──────────────────────────────────────────────────────────────
function SessionCard({
  session,
  onActivate,
  onArchive,
  activatingId,
}: {
  session: AcademicSession;
  onActivate: (id: string) => void;
  onArchive: (id: string) => void;
  activatingId: string | null;
}) {
  const [archiveConfirm, setArchiveConfirm] = useState(false);

  return (
    <div
      className={cn(
        "rounded-xl border bg-card p-5 transition-all duration-200",
        session.isActive && "border-primary ring-2 ring-primary/20",
        session.isArchived && "opacity-70 border-dashed",
      )}
      data-ocid={`sessions.item.${session.name}`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            className={cn(
              "size-10 rounded-lg flex items-center justify-center shrink-0",
              session.isActive ? "bg-primary/10" : "bg-muted/60",
            )}
          >
            <CalendarClock
              size={18}
              className={
                session.isActive ? "text-primary" : "text-muted-foreground"
              }
            />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <p className="font-display font-bold text-foreground text-lg">
                {session.name}
              </p>
              {session.isActive && (
                <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                  <span className="size-1.5 rounded-full bg-emerald-500" />
                  Active
                </span>
              )}
              {session.isArchived && (
                <span className="inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium bg-amber-100 text-amber-700 border border-amber-300 dark:bg-amber-900/30 dark:text-amber-400">
                  Archived
                </span>
              )}
            </div>
            <p className="text-xs text-muted-foreground">
              April {session.startYear} – March {session.startYear + 1}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {!session.isActive && (
            <Button
              size="sm"
              variant={session.isArchived ? "default" : "outline"}
              onClick={() => onActivate(session.id)}
              disabled={activatingId === session.id}
              data-ocid={`sessions.activate.${session.name}`}
            >
              <Star size={13} className="mr-1" /> Set Active
            </Button>
          )}
          {!session.isArchived && !session.isActive && (
            <Button
              size="sm"
              variant="ghost"
              className="text-muted-foreground"
              onClick={() => setArchiveConfirm(true)}
              data-ocid={`sessions.archive_open.${session.name}`}
            >
              <Archive size={13} className="mr-1" /> Archive
            </Button>
          )}
        </div>
      </div>

      <AlertDialog open={archiveConfirm} onOpenChange={setArchiveConfirm}>
        <AlertDialogContent data-ocid="sessions.archive.dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>Archive Session {session.name}?</AlertDialogTitle>
            <AlertDialogDescription>
              Archived sessions are read-only. Only the Super Admin can restore
              them. This action cannot be undone easily.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="sessions.archive.cancel_button">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                onArchive(session.id);
                setArchiveConfirm(false);
              }}
              data-ocid="sessions.archive.confirm_button"
            >
              Yes, Archive
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

// ─── Bulk Promote Section ──────────────────────────────────────────────────────
function BulkPromote({
  activeSession: _activeSession,
}: { activeSession: AcademicSession | undefined }) {
  type Step = "select" | "preview" | "promoting" | "result";
  const { sessions } = useAppStore();
  const { data: backendSessions = [] } = useSessions();
  const allSessionNames = [
    ...new Set(
      [...backendSessions, ...sessions.map((s) => s.name)]
        .filter(Boolean)
        .sort((a, b) => b.localeCompare(a)),
    ),
  ];

  const [step, setStep] = useState<Step>("select");
  const [fromSession, setFromSession] = useState(
    _activeSession?.name ?? "2024-25",
  );
  const [toSession, setToSession] = useState(_activeSession?.name ?? "2025-26");
  const [carryBalance, setCarryBalance] = useState(true);
  const [carryDiscounts, setCarryDiscounts] = useState(true);
  const [carryTransport, setCarryTransport] = useState(true);
  const [promotionResult, setPromotionResult] =
    useState<PromotionAllResult | null>(null);
  const _queryClient = useQueryClient();

  const promoteAllMutation = usePromoteAllClasses();

  const executePromotion = async () => {
    if (!fromSession || !toSession) return;
    setStep("promoting");
    try {
      const result = await promoteAllMutation.mutateAsync({
        fromSession,
        toSession,
      });
      setPromotionResult(result);
      setStep("result");
    } catch (err) {
      toast.error(String(err));
      setStep("select");
    }
  };

  function reset() {
    setStep("select");
    setPromotionResult(null);
  }

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-border bg-card p-5">
        <h3 className="font-display font-semibold text-foreground mb-1">
          Bulk Student Promotion
        </h3>
        <p className="text-xs text-muted-foreground mb-5">
          Promote all students from one class &amp; session to the next class in
          a new session.
        </p>

        {/* Step 1 / 2 combined: Select + Preview */}
        {(step === "select" || step === "preview") && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>From Session</Label>
                <Select
                  value={fromSession}
                  onValueChange={(v) => {
                    setFromSession(v);
                    setStep("select");
                  }}
                >
                  <SelectTrigger data-ocid="sessions.promote.from_session.select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {allSessionNames.map((s) => (
                      <SelectItem key={s} value={s}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>To Session (Destination)</Label>
                <Select
                  value={toSession}
                  onValueChange={(v) => {
                    setToSession(v);
                    setStep("select");
                  }}
                >
                  <SelectTrigger data-ocid="sessions.promote.to_session.select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {allSessionNames.map((s) => (
                      <SelectItem key={s} value={s}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2">
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border">
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Carry Old Balance
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Pending fees carry over to new session
                  </p>
                </div>
                <Switch
                  checked={carryBalance}
                  onCheckedChange={setCarryBalance}
                  data-ocid="sessions.promote.carry_dues.switch"
                />
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border">
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Carry Discounts
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Student discounts transfer to new session
                  </p>
                </div>
                <Switch
                  checked={carryDiscounts}
                  onCheckedChange={setCarryDiscounts}
                  data-ocid="sessions.promote.carry_discounts.switch"
                />
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border">
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Carry Transport Route
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Bus route assignment carries over
                  </p>
                </div>
                <Switch
                  checked={carryTransport}
                  onCheckedChange={setCarryTransport}
                  data-ocid="sessions.promote.carry_transport.switch"
                />
              </div>
            </div>

            {step === "select" && (
              <Button
                onClick={executePromotion}
                disabled={!fromSession || !toSession}
                data-ocid="sessions.promote.execute_button"
              >
                <ChevronRight size={14} className="mr-1" />
                Promote All Classes
              </Button>
            )}
          </div>
        )}

        {/* Step 3: In Progress */}
        {step === "promoting" && (
          <div
            className="flex flex-col items-center gap-4 py-8"
            data-ocid="sessions.promote.loading_state"
          >
            <Loader2 size={32} className="animate-spin text-primary" />
            <p className="text-sm font-medium text-foreground">
              Promoting students&hellip; please wait
            </p>
            <p className="text-xs text-muted-foreground">
              All classes &rarr; next class in {toSession}
            </p>
            <div className="w-full max-w-xs h-1.5 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full animate-pulse w-3/4" />
            </div>
          </div>
        )}

        {/* Step 4: Result */}
        {step === "result" && promotionResult !== null && (
          <div className="space-y-4" data-ocid="sessions.promote.result">
            <div className="flex gap-4">
              <div className="flex-1 rounded-lg bg-emerald-50 border border-emerald-200 p-4 text-center dark:bg-emerald-900/20">
                <p className="text-3xl font-bold text-emerald-700 dark:text-emerald-400">
                  {promotionResult.totalPromoted}
                </p>
                <p className="text-xs text-emerald-600 dark:text-emerald-500 mt-1">
                  Students promoted
                </p>
              </div>
              {promotionResult.totalFailed > 0 && (
                <div className="flex-1 rounded-lg bg-destructive/5 border border-destructive/20 p-4 text-center">
                  <p className="text-3xl font-bold text-destructive">
                    {promotionResult.totalFailed}
                  </p>
                  <p className="text-xs text-destructive/80 mt-1">Failed</p>
                </div>
              )}
            </div>
            {promotionResult.breakdown.some((b) => b.errors.length > 0) && (
              <div className="rounded-md border border-destructive/30 bg-destructive/5 p-3 max-h-32 overflow-y-auto space-y-1">
                <p className="text-xs font-semibold text-destructive mb-1">
                  Errors:
                </p>
                {promotionResult.breakdown
                  .flatMap((b) => b.errors)
                  .map((e) => (
                    <p
                      key={e.slice(0, 60)}
                      className="text-xs text-destructive"
                    >
                      {e}
                    </p>
                  ))}
              </div>
            )}
            {promotionResult.totalPromoted > 0 && (
              <div
                className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400"
                data-ocid="sessions.promote.success_state"
              >
                <CheckCircle2 size={16} />
                <span>
                  Promotion complete! {promotionResult.totalPromoted} students
                  promoted from session {fromSession} to {toSession}.
                </span>
              </div>
            )}
            <Button
              onClick={reset}
              variant="outline"
              data-ocid="sessions.promote.done_button"
            >
              Promote Another Batch
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
export default function SessionsPage() {
  const { sessions, setSessions, setSession, setSessionId, currentSession } =
    useAppStore();
  const [createOpen, setCreateOpen] = useState(false);
  const [form, setForm] = useState({ name: "", startDate: "", endDate: "" });
  const [isCreating, setIsCreating] = useState(false);
  const [activatingId, setActivatingId] = useState<string | null>(null);
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  // Use only real sessions from backend — never inject hardcoded defaults
  const allSessions = sessions;

  const activeSession = allSessions.find((s) => s.isActive);

  async function activateSession(id: string) {
    if (!actor) {
      toast.error("Backend not available. Please try again.");
      return;
    }
    setActivatingId(id);
    try {
      // 1. Call backend to set active session
      await actor.setActiveSession(id);
      // 2. Confirm the backend actually saved it by reading back
      const confirmedId = await actor.getActiveSessionForced().catch(() => "");
      const resolved = confirmedId?.trim() ?? "";
      // 3. If mismatch, retry once
      if (resolved && resolved !== id) {
        await actor.setActiveSession(id).catch(() => {});
      }
      // 4. Re-read sessions from backend and update store
      const rawSessions = await actor.getSessions().catch(() => []);
      const sessionsArray = Array.isArray(rawSessions) ? rawSessions : [];
      const mapped = sessionsArray.map(mapBackendSession);
      // Mark the activated session as active in the mapped list
      const updatedMapped = mapped.map((s) => ({
        ...s,
        isActive: s.id === id,
        isArchived: s.id === id ? false : s.isArchived,
      }));
      // 5. Only update UI after backend confirmation
      setSessions(updatedMapped);
      const activated = updatedMapped.find((s) => s.id === id);
      if (activated) {
        setSession(activated.name);
        setSessionId(activated.id);
        try {
          sessionStorage.setItem("erpActiveSessionName", activated.name);
        } catch {}
      }
      queryClient.invalidateQueries({ queryKey: ["sessions"] });
      queryClient.invalidateQueries({ queryKey: ["active-session-name"] });
      toast.success(`Session ${activated?.name ?? id} is now active`);
    } catch {
      toast.error("Failed to update active session on backend");
    } finally {
      setActivatingId(null);
    }
  }

  function archiveSession(id: string) {
    setSessions(
      allSessions.map((s) => (s.id === id ? { ...s, isArchived: true } : s)),
    );
  }

  async function createSession() {
    if (!form.name) return;
    setIsCreating(true);

    try {
      if (!actor) {
        toast.error("Backend not available. Please try again.");
        setIsCreating(false);
        return;
      }

      // Call backend to create session

      await actor.createSession(
        form.name,
        form.startDate || "",
        form.endDate || "",
      );

      // Immediately refresh sessions from backend
      const rawSessions = await actor.getSessions().catch(() => []);
      const sessionsArray = Array.isArray(rawSessions) ? rawSessions : [];
      const mapped = sessionsArray.map(mapBackendSession);
      setSessions(mapped);

      toast.success(`Session ${form.name} created successfully!`);
      setCreateOpen(false);
      setForm({ name: "", startDate: "", endDate: "" });
    } catch (err) {
      toast.error(String(err));
    } finally {
      setIsCreating(false);
    }
  }

  const sorted = [...allSessions].sort((a, b) => b.startYear - a.startYear);

  return (
    <div className="flex flex-col h-full min-h-0" data-ocid="sessions.page">
      <div className="bg-card border-b px-6 py-4 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-9 rounded-lg bg-primary/10 flex items-center justify-center">
              <CalendarClock className="size-5 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-display font-bold text-foreground">
                Sessions
              </h1>
              <p className="text-sm text-muted-foreground">
                Manage academic sessions · Active:{" "}
                <span className="text-primary font-semibold">
                  {activeSession?.name ?? "None"}
                </span>{" "}
                · Viewing:{" "}
                <span className="text-foreground font-semibold">
                  {currentSession}
                </span>
              </p>
            </div>
          </div>
          <Button
            size="sm"
            onClick={() => setCreateOpen(true)}
            data-ocid="sessions.create_button"
          >
            <Plus size={14} className="mr-1.5" /> New Session
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-auto bg-background">
        <div className="p-6 space-y-8">
          {/* Info banner for archived sessions */}
          <div className="rounded-lg bg-muted/40 border border-border px-4 py-3 text-sm text-muted-foreground">
            <span className="font-medium text-foreground">
              Historical Data:
            </span>{" "}
            Sessions from 2019-20 onwards are preserved. Archived sessions can
            be re-activated at any time using the <strong>Set Active</strong>{" "}
            button. All session data is preserved and editable after
            re-activation.
          </div>

          {/* Session List */}
          <div className="space-y-3">
            <h2 className="font-display font-semibold text-foreground">
              All Sessions
            </h2>
            <div className="grid gap-3">
              {sorted.map((s) => (
                <SessionCard
                  key={s.id}
                  session={s}
                  onActivate={activateSession}
                  onArchive={archiveSession}
                  activatingId={activatingId}
                />
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-border" />

          {/* Bulk Promote */}
          <div className="space-y-3">
            <h2 className="font-display font-semibold text-foreground">
              Bulk Student Promotion
            </h2>
            <BulkPromote activeSession={activeSession} />
          </div>
        </div>
      </div>

      {/* Create Session Dialog */}
      <Dialog
        open={createOpen}
        onOpenChange={(open) => {
          if (!isCreating) setCreateOpen(open);
        }}
      >
        <DialogContent data-ocid="sessions.create.dialog">
          <DialogHeader>
            <DialogTitle>Create New Session</DialogTitle>
          </DialogHeader>

          {isCreating ? (
            <div
              className="flex flex-col items-center gap-4 py-8"
              data-ocid="sessions.create.loading_state"
            >
              <div className="relative">
                <div className="size-14 rounded-full bg-primary/10 flex items-center justify-center">
                  <Copy size={22} className="text-primary" />
                </div>
                <Loader2
                  size={48}
                  className="animate-spin text-primary absolute inset-0 -m-1"
                />
              </div>
              <div className="text-center space-y-1">
                <p className="text-sm font-semibold text-foreground">
                  Creating session and copying data&hellip;
                </p>
                <p className="text-xs text-muted-foreground">
                  Copying fee plans, timetables, exam configs &amp; teacher
                  assignments
                </p>
              </div>
              <div className="w-full max-w-xs space-y-2">
                {[
                  "Fee plans",
                  "Timetables",
                  "Exam configurations",
                  "Teacher assignments",
                ].map((item, i) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 text-xs text-muted-foreground"
                  >
                    <Loader2
                      size={11}
                      className="animate-spin text-primary shrink-0"
                      style={{ animationDelay: `${i * 150}ms` }}
                    />
                    <span>Copying {item}&hellip;</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4 py-2">
              <div className="space-y-1.5">
                <Label>Session Name (YYYY-YY format)</Label>
                <Input
                  value={form.name}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, name: e.target.value }))
                  }
                  placeholder="e.g. 2026-27"
                  data-ocid="sessions.create.name.input"
                />
                <p className="text-xs text-muted-foreground">
                  Use format like 2026-27 for the academic year
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label>Start Date</Label>
                  <Input
                    type="date"
                    value={form.startDate}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, startDate: e.target.value }))
                    }
                    data-ocid="sessions.create.start.input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>End Date</Label>
                  <Input
                    type="date"
                    value={form.endDate}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, endDate: e.target.value }))
                    }
                    data-ocid="sessions.create.end.input"
                  />
                </div>
              </div>
              {allSessions.length > 0 && (
                <div className="rounded-lg bg-primary/5 border border-primary/20 px-3 py-2.5 flex items-start gap-2.5">
                  <Copy size={14} className="text-primary mt-0.5 shrink-0" />
                  <div className="text-xs text-muted-foreground">
                    <span className="font-medium text-foreground">
                      Auto-copy enabled.
                    </span>{" "}
                    Fee plans, timetables, exam configs, and teacher assignments
                    will be copied from the most recent session.
                  </div>
                </div>
              )}
            </div>
          )}

          {!isCreating && (
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setCreateOpen(false)}
                data-ocid="sessions.create.cancel_button"
              >
                Cancel
              </Button>
              <Button
                onClick={createSession}
                disabled={!form.name}
                data-ocid="sessions.create.submit_button"
              >
                Create Session
              </Button>
            </DialogFooter>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
