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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  useAllStudentOldBalancesBySession,
  useGetSections,
  useSaveOldBalance,
  useStudents,
} from "@/hooks/useBackend";
import { useAppStore } from "@/store/useAppStore";
import { Archive, Check, Pencil, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

/** Derive the previous session label from the active session name.
 *  e.g. "2026-27" → "2025-26", "2025-26" → "2024-25"
 */
function derivePreviousSession(sessionName: string): string {
  const match = /^(\d{4})-(\d{2,4})$/.exec(sessionName.trim());
  if (!match)
    return sessionName ? `Previous (${sessionName})` : "Previous Year";
  const startYear = Number.parseInt(match[1], 10);
  const prevStart = startYear - 1;
  const prevEndShort = String(prevStart + 1).slice(-2);
  return `${prevStart}-${prevEndShort}`;
}

const EDITABLE_ROLES = ["Admin", "Accountant", "SuperAdmin"];

export default function OldYearDueBalanceTab() {
  const currentSession = useAppStore((s) => s.currentSession);
  const activeSessionId = useAppStore((s) => s.activeSessionId);
  const currentRole = useAppStore((s) => s.currentRole);
  const canEdit = EDITABLE_ROLES.includes(currentRole);

  const previousSessionLabel = derivePreviousSession(currentSession);

  const { data: students = [], isLoading: studentsLoading } = useStudents();
  const { data: sections = [] } = useGetSections();
  const studentIds = useMemo(() => students.map((s) => s.id), [students]);

  // Build sectionId → section name map
  const sectionNames = useMemo(() => {
    const map: Record<string, string> = {};
    for (const sec of sections) map[sec.id] = sec.name;
    return map;
  }, [sections]);

  const { data: balancesMap = {}, isLoading: balancesLoading } =
    useAllStudentOldBalancesBySession(studentIds, activeSessionId);

  const saveOldBalance = useSaveOldBalance();

  // Filters
  const [search, setSearch] = useState("");
  const [classFilter, setClassFilter] = useState("all");

  // Inline edit state: studentId → draft amount string
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");

  const classOptions = useMemo(() => {
    const set = new Set(students.map((s) => s.classLevel));
    return Array.from(set).sort();
  }, [students]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return students.filter((s) => {
      const matchSearch =
        !q ||
        s.fullName.toLowerCase().includes(q) ||
        s.admNo.toLowerCase().includes(q);
      const matchClass = classFilter === "all" || s.classLevel === classFilter;
      return matchSearch && matchClass;
    });
  }, [students, search, classFilter]);

  const totalDues = useMemo(() => {
    return filtered.reduce((sum, s) => sum + (balancesMap[s.id] ?? 0), 0);
  }, [filtered, balancesMap]);

  const studentsWithDues = useMemo(() => {
    return filtered.filter((s) => (balancesMap[s.id] ?? 0) > 0).length;
  }, [filtered, balancesMap]);

  function startEdit(studentId: string, currentAmount: number) {
    setEditingId(studentId);
    setEditValue(String(currentAmount));
  }

  function cancelEdit() {
    setEditingId(null);
    setEditValue("");
  }

  async function saveEdit(studentId: string) {
    const amount = Number.parseFloat(editValue);
    if (Number.isNaN(amount) || amount < 0) {
      toast.error("Please enter a valid non-negative amount.");
      return;
    }
    try {
      await saveOldBalance.mutateAsync({
        studentId,
        sessionId: activeSessionId,
        amount,
      });
      toast.success("Old year balance updated.");
      setEditingId(null);
      setEditValue("");
    } catch {
      toast.error("Failed to save balance. Please try again.");
    }
  }

  const isLoading = studentsLoading || balancesLoading;

  return (
    <div
      className="flex flex-col h-full p-4 gap-4"
      data-ocid="fees.old_year_dues.panel"
    >
      {/* Header row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Archive className="size-5 text-primary" />
          <div>
            <h2 className="text-lg font-semibold text-foreground">
              Old Year Due Balance
            </h2>
            <p className="text-xs text-muted-foreground">
              Outstanding dues from session{" "}
              <span className="font-medium text-foreground">
                {previousSessionLabel}
              </span>{" "}
              carried forward to{" "}
              <span className="font-medium text-foreground">
                {currentSession || "current session"}
              </span>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {studentsWithDues > 0 && (
            <Badge
              variant="destructive"
              className="text-xs"
              data-ocid="fees.old_year_dues.outstanding_badge"
            >
              {studentsWithDues} student{studentsWithDues !== 1 ? "s" : ""} with
              dues
            </Badge>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px] max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            placeholder="Search name or Adm. No..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
            data-ocid="fees.old_year_dues.search_input"
          />
        </div>
        <Select value={classFilter} onValueChange={setClassFilter}>
          <SelectTrigger
            className="w-[160px]"
            data-ocid="fees.old_year_dues.class_select"
          >
            <SelectValue placeholder="All Classes" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Classes</SelectItem>
            {classOptions.map((cls) => (
              <SelectItem key={cls} value={cls}>
                {cls}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto rounded-lg border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/40">
              <TableHead className="w-[60px] text-center">#</TableHead>
              <TableHead>Adm. No</TableHead>
              <TableHead>Student Name</TableHead>
              <TableHead>Class</TableHead>
              <TableHead>Section</TableHead>
              <TableHead>Prev. Session ({previousSessionLabel})</TableHead>
              <TableHead className="text-right">Old Year Due (₹)</TableHead>
              {canEdit && (
                <TableHead className="text-center w-[120px]">Action</TableHead>
              )}
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell
                  colSpan={canEdit ? 8 : 7}
                  className="py-12 text-center"
                >
                  <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <div className="size-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                    <span className="text-sm">Loading student balances...</span>
                  </div>
                </TableCell>
              </TableRow>
            ) : filtered.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={canEdit ? 8 : 7}
                  className="py-12 text-center"
                  data-ocid="fees.old_year_dues.empty_state"
                >
                  <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <Archive className="size-8 opacity-30" />
                    <span className="text-sm">
                      No students found{search ? " matching your search" : ""}.
                    </span>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((student, idx) => {
                const balance = balancesMap[student.id] ?? 0;
                const isEditing = editingId === student.id;
                return (
                  <TableRow
                    key={student.id}
                    className="hover:bg-muted/20"
                    data-ocid={`fees.old_year_dues.item.${idx + 1}`}
                  >
                    <TableCell className="text-center text-muted-foreground text-sm">
                      {idx + 1}
                    </TableCell>
                    <TableCell className="font-mono text-sm">
                      {student.admNo}
                    </TableCell>
                    <TableCell className="font-medium">
                      {student.fullName}
                    </TableCell>
                    <TableCell>{student.classLevel}</TableCell>
                    <TableCell>
                      {sectionNames[student.sectionId] ?? student.sectionId}
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      {previousSessionLabel}
                    </TableCell>
                    <TableCell className="text-right">
                      {isEditing ? (
                        <Input
                          type="number"
                          min={0}
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                          className="w-28 ml-auto text-right h-8"
                          data-ocid={`fees.old_year_dues.edit_input.${idx + 1}`}
                          autoFocus
                          onKeyDown={(e) => {
                            if (e.key === "Enter") saveEdit(student.id);
                            if (e.key === "Escape") cancelEdit();
                          }}
                        />
                      ) : (
                        <span
                          className={`font-semibold ${
                            balance > 0
                              ? "text-destructive"
                              : "text-muted-foreground"
                          }`}
                        >
                          ₹{balance.toLocaleString("en-IN")}
                        </span>
                      )}
                    </TableCell>
                    {canEdit && (
                      <TableCell className="text-center">
                        {isEditing ? (
                          <div className="flex items-center justify-center gap-1">
                            <Button
                              size="sm"
                              variant="default"
                              className="h-7 px-2"
                              onClick={() => saveEdit(student.id)}
                              disabled={saveOldBalance.isPending}
                              data-ocid={`fees.old_year_dues.save_button.${idx + 1}`}
                            >
                              <Check className="size-3.5" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="h-7 px-2"
                              onClick={cancelEdit}
                              data-ocid={`fees.old_year_dues.cancel_button.${idx + 1}`}
                            >
                              <X className="size-3.5" />
                            </Button>
                          </div>
                        ) : (
                          <Button
                            size="sm"
                            variant="ghost"
                            className="h-7 px-2 text-muted-foreground hover:text-foreground"
                            onClick={() => startEdit(student.id, balance)}
                            data-ocid={`fees.old_year_dues.edit_button.${idx + 1}`}
                          >
                            <Pencil className="size-3.5" />
                          </Button>
                        )}
                      </TableCell>
                    )}
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>

      {/* Totals footer */}
      {!isLoading && filtered.length > 0 && (
        <div
          className="flex items-center justify-between bg-muted/40 border border-border rounded-lg px-4 py-3"
          data-ocid="fees.old_year_dues.totals_row"
        >
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground">
              Showing{" "}
              <span className="font-medium text-foreground">
                {filtered.length}
              </span>{" "}
              students
            </span>
            {studentsWithDues > 0 && (
              <Badge variant="destructive" className="text-xs">
                {studentsWithDues} with outstanding dues
              </Badge>
            )}
          </div>
          <div className="text-right">
            <span className="text-xs text-muted-foreground mr-2">
              Total Old Year Dues:
            </span>
            <span className="text-lg font-bold text-destructive">
              ₹{totalDues.toLocaleString("en-IN")}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
