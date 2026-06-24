import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  useGetLockedAccountsAdmin,
  useUnlockAccountAdmin,
} from "@/hooks/useBackend";
import { useAppStore } from "@/store/useAppStore";
import { Loader2, Lock, Search, ShieldAlert, Unlock, X } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

function formatDuration(seconds: number): string {
  if (seconds <= 0) return "Expired";
  const mins = Math.floor(seconds / 60);
  const hrs = Math.floor(mins / 60);
  const remMins = mins % 60;
  const remSecs = seconds % 60;
  if (hrs > 0) {
    return `${hrs}h ${remMins}m ${remSecs}s`;
  }
  if (mins > 0) {
    return `${mins}m ${remSecs}s`;
  }
  return `${seconds}s`;
}

export default function LockedAccountsPage() {
  const currentRole = useAppStore((s) => s.currentRole);
  const currentUser = useAppStore((s) => s.currentUser);
  const actorUsername =
    (currentUser as { username?: string } | null)?.username ?? "";

  const isAdmin = currentRole === "Admin" || currentRole === "SuperAdmin";

  const { data: lockedAccounts = [], isLoading } =
    useGetLockedAccountsAdmin(actorUsername);
  const unlockMutation = useUnlockAccountAdmin();

  const [search, setSearch] = useState("");
  const [confirmUser, setConfirmUser] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (!search.trim()) return lockedAccounts;
    const q = search.toLowerCase();
    return lockedAccounts.filter((a) => a.username.toLowerCase().includes(q));
  }, [lockedAccounts, search]);

  async function handleUnlock(targetUsername: string) {
    if (!actorUsername) {
      toast.error("Admin username not available.");
      return;
    }
    try {
      const result = await unlockMutation.mutateAsync({
        actorUsername,
        targetUsername,
      });
      if (result.success) {
        toast.success(`Account "${targetUsername}" unlocked successfully.`);
      } else {
        toast.error(result.error || "Failed to unlock account.");
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Unlock failed.");
    } finally {
      setConfirmUser(null);
    }
  }

  if (!isAdmin) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-4 text-muted-foreground">
        <ShieldAlert size={48} className="text-destructive/60" />
        <p className="text-lg font-semibold text-foreground">Access Denied</p>
        <p className="text-sm">Only administrators can view locked accounts.</p>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-4" data-ocid="locked_accounts.page">
      {/* Header */}
      <div className="flex items-center gap-3 justify-between flex-wrap">
        <div className="flex items-center gap-2">
          <Lock size={18} className="text-primary" />
          <h1 className="text-lg font-semibold text-foreground">
            Locked Accounts
          </h1>
          <span className="text-xs text-muted-foreground">
            ({lockedAccounts.length} total)
          </span>
        </div>
        <div className="relative">
          <Search
            size={13}
            className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            className="pl-8 h-8 text-xs w-52"
            placeholder="Search username…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            data-ocid="locked_accounts.search_input"
          />
          {search && (
            <button
              type="button"
              className="absolute right-2 top-1/2 -translate-y-1/2"
              onClick={() => setSearch("")}
              data-ocid="locked_accounts.search_clear"
            >
              <X size={12} className="text-muted-foreground" />
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="rounded-lg border border-border overflow-hidden bg-card">
        {isLoading ? (
          <div
            className="flex items-center justify-center py-16 text-muted-foreground"
            data-ocid="locked_accounts.loading_state"
          >
            <Loader2 size={22} className="animate-spin mr-2" />
            Loading locked accounts…
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  Username
                </th>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  Failed Attempts
                </th>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  Lockout Expiry
                </th>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  Time Remaining
                </th>
                <th className="text-right px-4 py-3 font-semibold text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((account, i) => (
                <tr
                  key={account.username}
                  className="border-b border-border last:border-0 table-row-alt hover:bg-muted/20 transition-colors"
                  data-ocid={`locked_accounts.item.${i + 1}`}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="size-8 rounded-full bg-destructive/10 text-destructive flex items-center justify-center text-xs font-bold shrink-0">
                        {account.username.slice(0, 2).toUpperCase()}
                      </div>
                      <span className="font-medium text-foreground font-mono text-xs">
                        {account.username}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-destructive/10 text-destructive text-xs font-semibold">
                      {account.failedAttempts} attempts
                    </span>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground text-xs">
                    {account.remainingSeconds > 0
                      ? `In ${formatDuration(account.remainingSeconds)}`
                      : "Expired"}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`text-xs font-medium ${
                        account.remainingSeconds > 0
                          ? "text-amber-600"
                          : "text-muted-foreground"
                      }`}
                    >
                      {formatDuration(account.remainingSeconds)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-7 text-xs gap-1"
                      onClick={() => setConfirmUser(account.username)}
                      disabled={unlockMutation.isPending}
                      data-ocid={`locked_accounts.unlock_button.${i + 1}`}
                    >
                      <Unlock size={13} />
                      Unlock
                    </Button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-10 text-center text-muted-foreground text-sm"
                    data-ocid="locked_accounts.empty_state"
                  >
                    {search.trim()
                      ? "No locked accounts match your search."
                      : "No locked accounts at this time."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      {/* Confirmation Dialog */}
      <Dialog
        open={!!confirmUser}
        onOpenChange={(open) => !open && setConfirmUser(null)}
      >
        <DialogContent data-ocid="locked_accounts.dialog">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Unlock size={18} className="text-primary" />
              Unlock Account
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to unlock the account for{" "}
              <strong className="text-foreground font-mono">
                {confirmUser}
              </strong>
              ? This will reset their failed login attempts and allow immediate
              access.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setConfirmUser(null)}
              disabled={unlockMutation.isPending}
              data-ocid="locked_accounts.cancel_button"
            >
              Cancel
            </Button>
            <Button
              onClick={() => {
                if (confirmUser) handleUnlock(confirmUser);
              }}
              disabled={unlockMutation.isPending}
              data-ocid="locked_accounts.confirm_button"
            >
              {unlockMutation.isPending ? (
                <>
                  <Loader2 size={14} className="animate-spin mr-1.5" />
                  Unlocking…
                </>
              ) : (
                "Confirm Unlock"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
