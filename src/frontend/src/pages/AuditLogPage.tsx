import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useGetAllUsers, useGetPaginatedAuditLogs } from "@/hooks/useBackend";
import { formatDateTime } from "@/lib/utils";
import { useAppStore } from "@/store/useAppStore";
import {
  Activity,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Loader2,
  Search,
  ShieldAlert,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";

const PAGE_SIZE = 20;

const ACTION_OPTIONS = [
  { value: "", label: "All Actions" },
  { value: "CREATE", label: "Create" },
  { value: "UPDATE", label: "Update" },
  { value: "DELETE", label: "Delete" },
  { value: "LOGIN", label: "Login" },
  { value: "LOGOUT", label: "Logout" },
  { value: "UNLOCK", label: "Unlock" },
  { value: "EXPORT", label: "Export" },
  { value: "IMPORT", label: "Import" },
  { value: "APPROVE", label: "Approve" },
  { value: "REJECT", label: "Reject" },
];

export default function AuditLogPage() {
  const currentRole = useAppStore((s) => s.currentRole);
  const isAdmin = currentRole === "Admin" || currentRole === "SuperAdmin";

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [filterAction, setFilterAction] = useState<string>("");
  const [filterUserId, setFilterUserId] = useState<string>("");

  const { data: paginated, isLoading } = useGetPaginatedAuditLogs(
    page,
    PAGE_SIZE,
    filterAction || null,
    filterUserId || null,
    null,
  );

  const { data: allUsers = [] } = useGetAllUsers();

  const totalPages = useMemo(() => {
    if (!paginated) return 1;
    return Math.max(1, Math.ceil(paginated.total / PAGE_SIZE));
  }, [paginated]);

  const logs = paginated?.logs ?? [];

  const filteredLogs = useMemo(() => {
    if (!search.trim()) return logs;
    const q = search.toLowerCase();
    return logs.filter(
      (log) =>
        log.userName.toLowerCase().includes(q) ||
        log.action.toLowerCase().includes(q) ||
        log.details.toLowerCase().includes(q) ||
        log.moduleName.toLowerCase().includes(q),
    );
  }, [logs, search]);

  if (!isAdmin) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-4 text-muted-foreground">
        <ShieldAlert size={48} className="text-destructive/60" />
        <p className="text-lg font-semibold text-foreground">Access Denied</p>
        <p className="text-sm">Only administrators can view audit logs.</p>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-4" data-ocid="audit_logs.page">
      {/* Header */}
      <div className="flex items-center gap-3 justify-between flex-wrap">
        <div className="flex items-center gap-2">
          <ClipboardList size={18} className="text-primary" />
          <h1 className="text-lg font-semibold text-foreground">Audit Logs</h1>
          <span className="text-xs text-muted-foreground">
            ({paginated?.total ?? 0} total)
          </span>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search
            size={13}
            className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            className="pl-8 h-8 text-xs"
            placeholder="Search user, action, details…"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            data-ocid="audit_logs.search_input"
          />
          {search && (
            <button
              type="button"
              className="absolute right-2 top-1/2 -translate-y-1/2"
              onClick={() => {
                setSearch("");
                setPage(1);
              }}
              data-ocid="audit_logs.search_clear"
            >
              <X size={12} className="text-muted-foreground" />
            </button>
          )}
        </div>

        <Select
          value={filterAction}
          onValueChange={(v) => {
            setFilterAction(v);
            setPage(1);
          }}
        >
          <SelectTrigger
            className="h-8 text-xs w-40"
            data-ocid="audit_logs.action_filter"
          >
            <SelectValue placeholder="All Actions" />
          </SelectTrigger>
          <SelectContent>
            {ACTION_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={filterUserId}
          onValueChange={(v) => {
            setFilterUserId(v);
            setPage(1);
          }}
        >
          <SelectTrigger
            className="h-8 text-xs w-44"
            data-ocid="audit_logs.user_filter"
          >
            <SelectValue placeholder="All Users" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">All Users</SelectItem>
            {allUsers.map((u) => (
              <SelectItem key={u.id} value={u.id}>
                {u.fullName} ({u.role})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div className="rounded-lg border border-border overflow-hidden bg-card">
        {isLoading ? (
          <div
            className="flex items-center justify-center py-16 text-muted-foreground"
            data-ocid="audit_logs.loading_state"
          >
            <Loader2 size={22} className="animate-spin mr-2" />
            Loading audit logs…
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  Timestamp
                </th>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  User
                </th>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  Action
                </th>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  Module
                </th>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  Details
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.map((log, i) => (
                <tr
                  key={log.id}
                  className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors"
                  data-ocid={`audit_logs.item.${i + 1}`}
                >
                  <td className="px-4 py-3 text-muted-foreground text-xs whitespace-nowrap">
                    {formatDateTime(log.timestamp)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="size-7 rounded-full bg-primary/10 text-primary flex items-center justify-center text-[10px] font-bold shrink-0">
                        {log.userName.slice(0, 2).toUpperCase()}
                      </div>
                      <span className="font-medium text-foreground text-xs">
                        {log.userName}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant="outline" className="text-[10px] h-5">
                      <Activity size={10} className="mr-1" />
                      {log.action}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground text-xs">
                    {log.moduleName}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground text-xs max-w-xs truncate">
                    {log.details}
                  </td>
                </tr>
              ))}
              {filteredLogs.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-10 text-center text-muted-foreground text-sm"
                    data-ocid="audit_logs.empty_state"
                  >
                    {search.trim() || filterAction || filterUserId
                      ? "No audit logs match your filters."
                      : "No audit logs at this time."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>
          Page {page} of {totalPages} • {paginated?.total ?? 0} total
        </span>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="h-7 text-xs"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page <= 1 || isLoading}
            data-ocid="audit_logs.pagination_prev"
          >
            <ChevronLeft size={14} className="mr-1" />
            Prev
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="h-7 text-xs"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page >= totalPages || isLoading}
            data-ocid="audit_logs.pagination_next"
          >
            Next
            <ChevronRight size={14} className="ml-1" />
          </Button>
        </div>
      </div>
    </div>
  );
}
