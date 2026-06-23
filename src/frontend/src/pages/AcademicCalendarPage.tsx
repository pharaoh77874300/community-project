import { createActor } from "@/backend";
import DateInput from "@/components/shared/DateInput";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  useActiveSessionName,
  useAddExamDateToCalendar,
  useGetCalendarExamEvents,
  useGetCalendarStats,
  useGetExpandedHolidayDates,
} from "@/hooks/useBackend";
import type { FrontendExamCalendarEntry } from "@/hooks/useBackend";
import { useAppStore } from "@/store/useAppStore";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  BookOpen,
  CalendarDays,
  CalendarRange,
  CheckCircle2,
  FileText,
  Loader2,
  Pencil,
  Plus,
  Send,
  Star,
  Trash2,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

// ─── Types ──────────────────────────────────────────────────────────────────────
type HolidayType = "National" | "Regional" | "School" | "Vacation" | "Other";

interface Holiday {
  id: string;
  name: string;
  date: string;
  endDate?: string;
  description: string;
  isRecurring: boolean;
  type: HolidayType;
}

interface UpcomingEvent {
  date: string;
  label: string;
  kind: "holiday" | "exam" | "vacation";
  color: string;
  holidayRef?: Holiday;
}

// ─── Helpers ───────────────────────────────────────────────────────────────────
function formatDateDisplay(iso: string): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

function parseHolidayType(description: string): {
  type: HolidayType;
  cleanDesc: string;
} {
  const match = description.match(/^\[([A-Za-z]+)\]\s*(.*)$/s);
  if (match) {
    const tag = match[1] as HolidayType;
    const validTypes: HolidayType[] = [
      "National",
      "Regional",
      "School",
      "Vacation",
      "Other",
    ];
    if (validTypes.includes(tag)) return { type: tag, cleanDesc: match[2] };
  }
  return { type: "School", cleanDesc: description };
}

function decodeHoliday(raw: {
  id: string;
  name: string;
  date: string;
  endDate?: string;
  description: string;
  isRecurring: boolean;
}): Holiday {
  const { type, cleanDesc } = parseHolidayType(raw.description);
  // Support old [end:YYYY-MM-DD] encoding as fallback
  const endMatch = cleanDesc.match(/^\[end:([\d-]+)\]\s*(.*)$/s);
  if (endMatch) {
    return {
      id: raw.id,
      name: raw.name,
      date: raw.date,
      endDate: raw.endDate ?? endMatch[1],
      description: endMatch[2].trim(),
      isRecurring: raw.isRecurring,
      type,
    };
  }
  return {
    id: raw.id,
    name: raw.name,
    date: raw.date,
    endDate: raw.endDate && raw.endDate !== raw.date ? raw.endDate : undefined,
    description: cleanDesc.trim(),
    isRecurring: raw.isRecurring,
    type,
  };
}

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const HOLIDAY_TYPE_CONFIG: Record<
  HolidayType,
  { label: string; dot: string; bg: string; text: string; badge: string }
> = {
  National: {
    label: "National",
    dot: "bg-red-500",
    bg: "bg-red-50 dark:bg-red-950/20",
    text: "text-red-700 dark:text-red-400",
    badge: "bg-red-100 text-red-700 border-red-300",
  },
  Regional: {
    label: "Regional",
    dot: "bg-orange-500",
    bg: "bg-orange-50 dark:bg-orange-950/20",
    text: "text-orange-700 dark:text-orange-400",
    badge: "bg-orange-100 text-orange-700 border-orange-300",
  },
  School: {
    label: "School",
    dot: "bg-pink-500",
    bg: "bg-pink-50 dark:bg-pink-950/20",
    text: "text-pink-700 dark:text-pink-400",
    badge: "bg-pink-100 text-pink-700 border-pink-300",
  },
  Vacation: {
    label: "Vacation",
    dot: "bg-amber-500",
    bg: "bg-amber-50 dark:bg-amber-950/20",
    text: "text-amber-700 dark:text-amber-400",
    badge: "bg-amber-100 text-amber-700 border-amber-300",
  },
  Other: {
    label: "Other",
    dot: "bg-slate-400",
    bg: "bg-muted/30",
    text: "text-muted-foreground",
    badge: "bg-muted text-muted-foreground border-border",
  },
};

function datesInRange(start: string, end: string): string[] {
  const dates: string[] = [];
  const s = new Date(start);
  const e = new Date(end);
  if (Number.isNaN(s.getTime()) || Number.isNaN(e.getTime())) return [start];
  const cur = new Date(s);
  while (cur <= e) {
    dates.push(cur.toISOString().split("T")[0]);
    cur.setDate(cur.getDate() + 1);
  }
  return dates;
}

// ─── Hooks ────────────────────────────────────────────────────────────────────────────
function useHolidays() {
  const { actor, isFetching } = useActor(createActor);
  const { activeSessionId } = useAppStore();
  return useQuery<Holiday[]>({
    queryKey: ["holidays", activeSessionId],
    queryFn: async (): Promise<Holiday[]> => {
      if (!actor) return [];
      try {
        const result = await actor.getHolidays(activeSessionId || null);
        return result.map((h) =>
          decodeHoliday({
            id: String(h.id ?? ""),
            name: String(h.name ?? ""),
            date: String(h.date ?? "").split("T")[0],
            endDate: h.endDate ? String(h.endDate).split("T")[0] : undefined,
            description: String(h.description ?? ""),
            isRecurring: Boolean(h.isRecurring),
          }),
        );
      } catch {
        return [];
      }
    },
    enabled: !!actor && !isFetching,
    staleTime: 2 * 60 * 1000,
    retry: 2,
    refetchOnWindowFocus: true,
  });
}

function useAddHoliday() {
  const { actor } = useActor(createActor);
  const { activeSessionId } = useAppStore();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (h: {
      name: string;
      date: string;
      description: string;
    }) => {
      if (!actor) throw new Error("Backend not available");
      return actor.addHoliday(
        h.name,
        h.date,
        h.description,
        false,
        activeSessionId,
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["holidays"] });
      qc.invalidateQueries({ queryKey: ["calendarStatsV2"] });
    },
  });
}

function useUpdateHoliday() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (h: {
      id: string;
      name: string;
      date: string;
      description: string;
    }) => {
      if (!actor) throw new Error("Backend not available");
      return actor.updateHoliday(h.id, h.name, h.date, h.description, false);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["holidays"] });
      qc.invalidateQueries({ queryKey: ["calendarStatsV2"] });
    },
  });
}

function useAddHolidayWithRange() {
  const { actor } = useActor(createActor);
  const { activeSessionId } = useAppStore();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (h: {
      name: string;
      date: string;
      endDate: string | null;
      description: string;
    }) => {
      if (!actor) throw new Error("Backend not available");
      return actor.addHolidayWithRange(
        h.name,
        h.date,
        h.endDate,
        h.description,
        false,
        activeSessionId,
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["holidays"] });
      qc.invalidateQueries({ queryKey: ["calendarStatsV2"] });
    },
  });
}

function useUpdateHolidayWithRange() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (h: {
      id: string;
      name: string;
      date: string;
      endDate: string | null;
      description: string;
    }) => {
      if (!actor) throw new Error("Backend not available");
      return actor.updateHolidayWithRange(
        h.id,
        h.name,
        h.date,
        h.endDate,
        h.description,
        false,
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["holidays"] });
      qc.invalidateQueries({ queryKey: ["calendarStatsV2"] });
    },
  });
}

function useDeleteHoliday() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Backend not available");
      return actor.deleteHoliday(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["holidays"] });
      qc.invalidateQueries({ queryKey: ["calendarStatsV2"] });
    },
  });
}

// ─── Holiday Form Dialog ────────────────────────────────────────────────────────
interface HolidayFormProps {
  open: boolean;
  onClose: () => void;
  editing: Holiday | null;
}
function HolidayFormDialog({ open, onClose, editing }: HolidayFormProps) {
  const [name, setName] = useState(editing?.name ?? "");
  const [date, setDate] = useState(editing?.date ?? "");
  const [endDate, setEndDate] = useState(editing?.endDate ?? "");
  const [description, setDescription] = useState(editing?.description ?? "");
  const [type, setType] = useState<HolidayType>(editing?.type ?? "School");
  const addHoliday = useAddHoliday();
  const updateHoliday = useUpdateHoliday();
  const addHolidayWithRange = useAddHolidayWithRange();
  const updateHolidayWithRange = useUpdateHolidayWithRange();

  useEffect(() => {
    if (open) {
      setName(editing?.name ?? "");
      setDate(editing?.date ?? "");
      setEndDate(editing?.endDate ?? "");
      setDescription(editing?.description ?? "");
      setType(editing?.type ?? "School");
    }
  }, [open, editing]);

  const isSaving =
    addHoliday.isPending ||
    updateHoliday.isPending ||
    addHolidayWithRange.isPending ||
    updateHolidayWithRange.isPending;

  async function handleSave() {
    if (!name.trim() || !date) {
      toast.error("Holiday name and date are required.");
      return;
    }
    // Always use range API so endDate is persisted; if no endDate, default to start date
    const resolvedEndDate = endDate && endDate >= date ? endDate : date;
    // Encode the holiday type into the description for round-trip fidelity
    const encodedDesc = `[${type}] ${description || ""}`;
    try {
      if (editing) {
        await updateHolidayWithRange.mutateAsync({
          id: editing.id,
          name: name.trim(),
          date,
          endDate: resolvedEndDate,
          description: encodedDesc,
        });
        toast.success("Holiday updated successfully");
      } else {
        await addHolidayWithRange.mutateAsync({
          name: name.trim(),
          date,
          endDate: resolvedEndDate,
          description: encodedDesc,
        });
        toast.success("Holiday added successfully");
      }
      onClose();
    } catch {
      toast.error("Failed to save holiday. Please try again.");
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        if (!v && !isSaving) onClose();
      }}
    >
      <DialogContent data-ocid="calendar.holiday_dialog">
        <DialogHeader>
          <DialogTitle>{editing ? "Edit Holiday" : "Add Holiday"}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="space-y-1.5">
            <Label>
              Holiday Name <span className="text-destructive">*</span>
            </Label>
            <Input
              placeholder="e.g. Republic Day"
              value={name}
              onChange={(e) => setName(e.target.value)}
              data-ocid="calendar.holiday_form.name_input"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>
                Date <span className="text-destructive">*</span>
              </Label>
              <DateInput
                value={date}
                onChange={(iso) => setDate(iso)}
                data-ocid="calendar.holiday_form.date_input"
              />
            </div>
            <div className="space-y-1.5">
              <Label>
                End Date{" "}
                <span className="text-xs text-muted-foreground">
                  (vacation range)
                </span>
              </Label>
              <DateInput
                value={endDate}
                onChange={(iso) => setEndDate(iso)}
                data-ocid="calendar.holiday_form.end_date_input"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Type</Label>
            <Select
              value={type}
              onValueChange={(v) => setType(v as HolidayType)}
            >
              <SelectTrigger data-ocid="calendar.holiday_form.type_select">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="National">🇮🇳 National Holiday</SelectItem>
                <SelectItem value="Regional">
                  🏛️ Regional / State Holiday
                </SelectItem>
                <SelectItem value="School">🏫 School Holiday</SelectItem>
                <SelectItem value="Vacation">🌴 Vacation / Break</SelectItem>
                <SelectItem value="Other">📌 Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label>Description (optional)</Label>
            <Textarea
              rows={2}
              placeholder="Additional details"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              data-ocid="calendar.holiday_form.description_input"
            />
          </div>
        </div>
        <DialogFooter>
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isSaving}
            data-ocid="calendar.holiday_form.cancel_button"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={isSaving || !name.trim() || !date}
            data-ocid="calendar.holiday_form.submit_button"
          >
            {isSaving ? (
              <>
                <Loader2 className="size-4 animate-spin mr-1" />
                Saving…
              </>
            ) : editing ? (
              "Save Changes"
            ) : (
              "Add Holiday"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Exam Date Form Dialog ──────────────────────────────────────────────────────
function ExamDateFormDialog({
  open,
  onClose,
}: { open: boolean; onClose: () => void }) {
  const [examName, setExamName] = useState("");
  const [date, setDate] = useState("");
  const [className, setClassName] = useState("");
  const addExam = useAddExamDateToCalendar();
  useEffect(() => {
    if (open) {
      setExamName("");
      setDate("");
      setClassName("");
    }
  }, [open]);
  async function handleSave() {
    if (!examName.trim() || !date) {
      toast.error("Exam name and date are required.");
      return;
    }
    try {
      await addExam.mutateAsync({
        examName: examName.trim(),
        date,
        className: className.trim(),
        startDate: date,
        endDate: date,
      });
      toast.success("Exam date added.");
      onClose();
    } catch {
      toast.error("Failed to add exam date.");
    }
  }
  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        if (!v && !addExam.isPending) onClose();
      }}
    >
      <DialogContent data-ocid="calendar.exam_dialog">
        <DialogHeader>
          <DialogTitle>Add Exam Date</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="space-y-1.5">
            <Label>
              Exam Name <span className="text-destructive">*</span>
            </Label>
            <Input
              placeholder="e.g. Quarterly Exam"
              value={examName}
              onChange={(e) => setExamName(e.target.value)}
              data-ocid="calendar.exam_form.name_input"
            />
          </div>
          <div className="space-y-1.5">
            <Label>
              Date <span className="text-destructive">*</span>
            </Label>
            <DateInput
              value={date}
              onChange={(iso) => setDate(iso)}
              data-ocid="calendar.exam_form.date_input"
            />
          </div>
          <div className="space-y-1.5">
            <Label>Class (optional)</Label>
            <Input
              placeholder="e.g. Class 10, All Classes"
              value={className}
              onChange={(e) => setClassName(e.target.value)}
              data-ocid="calendar.exam_form.class_input"
            />
          </div>
        </div>
        <DialogFooter>
          <Button
            variant="outline"
            onClick={onClose}
            disabled={addExam.isPending}
            data-ocid="calendar.exam_form.cancel_button"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={addExam.isPending || !examName.trim() || !date}
            data-ocid="calendar.exam_form.submit_button"
          >
            {addExam.isPending ? (
              <Loader2 className="size-4 animate-spin mr-1" />
            ) : null}
            Add Exam Date
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Dot indicator ─────────────────────────────────────────────────────────────────────
const DOT_COLORS: Record<string, string> = {
  national: "bg-red-500",
  regional: "bg-orange-500",
  school: "bg-pink-500",
  vacation: "bg-amber-500",
  exam: "bg-blue-500",
  other: "bg-slate-400",
};

// ─── Calendar Grid ─────────────────────────────────────────────────────────────
function CalendarGrid({
  sessionId,
  holidays,
  examEntries,
}: {
  sessionId: string;
  holidays: Holiday[];
  examEntries: FrontendExamCalendarEntry[];
}) {
  const match = sessionId.match(/(\d{4})/);
  if (!match) return null;
  const startYear = Number.parseInt(match[1]);
  const months = [
    { year: startYear, month: 3 },
    { year: startYear, month: 4 },
    { year: startYear, month: 5 },
    { year: startYear, month: 6 },
    { year: startYear, month: 7 },
    { year: startYear, month: 8 },
    { year: startYear, month: 9 },
    { year: startYear, month: 10 },
    { year: startYear, month: 11 },
    { year: startYear + 1, month: 0 },
    { year: startYear + 1, month: 1 },
    { year: startYear + 1, month: 2 },
  ];

  // Build holiday map: date string -> Holiday (expand vacation ranges)
  const holidayMap = new Map<string, Holiday>();
  for (const h of holidays) {
    holidayMap.set(h.date, h);
    if (h.endDate && h.endDate !== h.date) {
      for (const d of datesInRange(h.date, h.endDate)) holidayMap.set(d, h);
    }
  }

  const examMap = new Map<string, FrontendExamCalendarEntry>();
  for (const e of examEntries) {
    const start = e.startDate ?? e.date.split("T")[0];
    const end = e.endDate ?? e.date.split("T")[0];
    for (const d of datesInRange(start, end)) examMap.set(d, e);
  }

  return (
    <div>
      {/* Legend */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground mb-4">
        {[
          { color: "bg-red-500", label: "National" },
          { color: "bg-orange-500", label: "Regional" },
          { color: "bg-pink-500", label: "School" },
          { color: "bg-amber-500", label: "Vacation" },
          { color: "bg-blue-500", label: "Exam" },
          { color: "bg-orange-100 border border-orange-300", label: "Sunday" },
        ].map((item) => (
          <span key={item.label} className="flex items-center gap-1.5">
            <span
              className={`inline-block size-2.5 rounded-full ${item.color}`}
            />
            {item.label}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {months.map(({ year, month }) => {
          const firstDay = new Date(year, month, 1).getDay();
          const daysInMonth = new Date(year, month + 1, 0).getDate();
          const allDays = [
            ...Array(firstDay).fill(null),
            ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
          ];
          return (
            <div
              key={`${year}-${month}`}
              className="rounded-lg border border-border bg-card p-3"
            >
              <p className="text-xs font-semibold text-foreground mb-2 text-center">
                {MONTH_NAMES[month]} {year}
              </p>
              <div className="grid grid-cols-7 gap-0.5 text-[10px]">
                {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
                  <div
                    key={d}
                    className="text-center font-semibold text-muted-foreground py-0.5"
                  >
                    {d}
                  </div>
                ))}
                {allDays.map((day, idx) => {
                  if (day === null)
                    return (
                      <div
                        key={`blank-${year}-${String(month + 1).padStart(2, "0")}-slot${String(idx).padStart(2, "0")}`}
                      />
                    );
                  const isoDate = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
                  const isSunday = new Date(year, month, day).getDay() === 0;
                  const holiday = holidayMap.get(isoDate);
                  const isVacRange =
                    holiday?.type === "Vacation" &&
                    holiday.endDate &&
                    isoDate !== holiday.date &&
                    isoDate !== holiday.endDate;
                  const examEntry = examMap.get(isoDate);

                  let cellCls =
                    "relative flex flex-col items-center py-0.5 rounded";
                  if (examEntry)
                    cellCls +=
                      " bg-blue-100 dark:bg-blue-950/30 ring-1 ring-blue-400";
                  else if (isVacRange)
                    cellCls += " bg-amber-100/60 dark:bg-amber-900/20";
                  else if (holiday)
                    cellCls += ` ${HOLIDAY_TYPE_CONFIG[holiday.type].bg}`;
                  else if (isSunday)
                    cellCls += " bg-orange-50 dark:bg-orange-950/20";
                  else cellCls += " hover:bg-muted/50";

                  let numCls = "text-[10px] leading-tight";
                  if (examEntry)
                    numCls += " font-bold text-blue-700 dark:text-blue-300";
                  else if (holiday)
                    numCls += ` font-bold ${HOLIDAY_TYPE_CONFIG[holiday.type].text}`;
                  else if (isSunday)
                    numCls +=
                      " font-semibold text-orange-600 dark:text-orange-400";
                  else numCls += " text-foreground";

                  const dotColor = examEntry
                    ? DOT_COLORS.exam
                    : holiday
                      ? (DOT_COLORS[holiday.type.toLowerCase()] ??
                        DOT_COLORS.other)
                      : null;

                  const tooltipTitle = examEntry
                    ? `Exam: ${examEntry.examName}${examEntry.className ? ` (${examEntry.className})` : ""}`
                    : holiday
                      ? `${holiday.name} (${HOLIDAY_TYPE_CONFIG[holiday.type].label})`
                      : isSunday
                        ? "Sunday"
                        : "";

                  return (
                    <div key={isoDate} className={cellCls} title={tooltipTitle}>
                      <span className={numCls}>{day}</span>
                      {dotColor && (
                        <span
                          className={`inline-block size-1.5 rounded-full ${dotColor} mt-0.5`}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Main Page ──────────────────────────────────────────────────────────────────
export default function AcademicCalendarPage() {
  const { currentSession, sessions } = useAppStore();
  const { data: activeSessionName } = useActiveSessionName();
  const sessionToUse = currentSession || activeSessionName || "";
  // Derive session date range from startYear for accurate calendar stats
  const activeSessionObj = sessions.find(
    (s) => s.name === sessionToUse || s.id === sessionToUse,
  );
  // Always use the full session date range: Apr 1 of startYear → Mar 31 of the following year.
  // Do NOT cap at today — stats must reflect the entire session period.
  const currentYear = new Date().getFullYear();
  const sessionStartDate = activeSessionObj
    ? `${activeSessionObj.startYear}-04-01`
    : `01/04/${currentYear}`;
  const sessionEndDate = activeSessionObj
    ? `${activeSessionObj.startYear + 1}-03-31`
    : `31/03/${currentYear + 1}`;
  // useHolidays now calls getHolidays() with no args (global store)
  const { data: holidays = [], isLoading } = useHolidays();
  const { data: calStats } = useGetCalendarStats(
    sessionStartDate,
    sessionEndDate,
  );
  const { data: examEntries = [] } = useGetCalendarExamEvents(sessionToUse);
  const deleteHoliday = useDeleteHoliday();

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Holiday | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"list" | "calendar">("list");
  const [examFormOpen, setExamFormOpen] = useState(false);
  const [typeFilter, setTypeFilter] = useState<"all" | HolidayType>("all");
  const [examFilter, setExamFilter] = useState("");

  // Count total holiday days including date ranges
  const realHolidayCount = holidays.reduce((sum: number, h: Holiday) => {
    if (h.endDate && h.endDate !== h.date) {
      const start = new Date(h.date);
      const end = new Date(h.endDate);
      const days = Math.round((end.getTime() - start.getTime()) / 86400000) + 1;
      return sum + (days > 0 ? days : 1);
    }
    return sum + 1;
  }, 0);

  const filteredHolidays = useMemo(
    () =>
      typeFilter === "all"
        ? holidays
        : holidays.filter((h) => h.type === typeFilter),
    [holidays, typeFilter],
  );

  const filteredExams = useMemo(
    () =>
      !examFilter
        ? examEntries
        : examEntries.filter((e) =>
            e.className.toLowerCase().includes(examFilter.toLowerCase()),
          ),
    [examEntries, examFilter],
  );

  // Upcoming: next 5 events (holidays + exams) sorted by date
  const upcomingEvents = useMemo((): UpcomingEvent[] => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const events: UpcomingEvent[] = [];
    for (const h of holidays) {
      if (new Date(h.date) >= today)
        events.push({
          date: h.date,
          label: `${h.name} (${HOLIDAY_TYPE_CONFIG[h.type].label})`,
          kind: h.type === "Vacation" ? "vacation" : "holiday",
          color: HOLIDAY_TYPE_CONFIG[h.type].dot,
          holidayRef: h,
        });
    }
    for (const e of examEntries) {
      if (new Date(e.date) >= today)
        events.push({
          date: e.date,
          label: `${e.examName}${e.className ? ` — ${e.className}` : ""}`,
          kind: "exam",
          color: "bg-blue-500",
        });
    }
    return events.sort((a, b) => a.date.localeCompare(b.date)).slice(0, 5);
  }, [holidays, examEntries]);

  const statCards = [
    {
      label:
        sessionStartDate && sessionEndDate
          ? `Total Days (${formatDateDisplay(sessionStartDate)} – ${formatDateDisplay(sessionEndDate)})`
          : "Total Days",
      value: calStats?.totalDaysFromApril1 ?? "…",
      color: "text-foreground",
      icon: <CalendarRange className="size-5" />,
      desc:
        sessionStartDate && sessionEndDate
          ? `Full session: ${formatDateDisplay(sessionStartDate)} to ${formatDateDisplay(sessionEndDate)}`
          : "Full session period",
    },
    {
      label: "Working Days",
      value: calStats?.workingDays ?? "…",
      color: "text-green-600",
      icon: <CheckCircle2 className="size-5" />,
      desc: `${calStats?.totalDaysFromApril1 ?? 0} total − ${calStats?.sundayCount ?? 0} Sundays − ${calStats?.holidayCount ?? 0} holidays`,
    },
    {
      label: "Sundays",
      value: calStats?.sundayCount ?? "…",
      color: "text-orange-600",
      icon: <Star className="size-5" />,
      desc: "Auto-counted, always non-working",
    },
    {
      label: "Holidays",
      value: calStats?.holidayCount ?? 0,
      color: "text-red-600",
      icon: <CalendarDays className="size-5" />,
      desc: `${holidays.filter((h) => h.type === "Vacation").length} vacations · ${holidays.filter((h) => h.type !== "Vacation").length} other`,
    },
  ];

  function openEdit(h: Holiday) {
    setEditing(h);
    setFormOpen(true);
  }
  function openAdd() {
    setEditing(null);
    setFormOpen(true);
  }

  async function handleDelete() {
    if (!deleteId) return;
    try {
      await deleteHoliday.mutateAsync(deleteId);
      toast.success("Holiday deleted");
    } catch {
      toast.error("Failed to delete holiday");
    }
    setDeleteId(null);
  }

  function sendWhatsAppNotification(h: Holiday) {
    const msg = encodeURIComponent(
      `Dear Parent, ${h.name} on ${formatDateDisplay(h.date)} is a school holiday. School will remain closed.`,
    );
    window.open(`https://wacoder.in/send?message=${msg}`, "_blank");
    toast.success(`WhatsApp notification queued for ${h.name}`);
  }

  return (
    <div className="flex flex-col h-full" data-ocid="calendar.page">
      {/* Header */}
      <div className="bg-card border-b px-6 py-4">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="size-9 rounded-lg bg-primary/10 flex items-center justify-center">
            <CalendarDays className="size-5 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-display font-bold text-foreground">
              Academic Calendar
            </h1>
            <p className="text-sm text-muted-foreground">
              Holidays, working days &amp; exam dates — Session {sessionToUse}
            </p>
          </div>
          <div className="ml-auto flex gap-2 flex-wrap">
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                setViewMode((v) => (v === "list" ? "calendar" : "list"))
              }
              data-ocid="calendar.view_toggle"
            >
              {viewMode === "list" ? "📅 Calendar View" : "📋 List View"}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setExamFormOpen(true)}
              data-ocid="calendar.add_exam_button"
            >
              <BookOpen className="size-4 mr-1" /> Add Exam Date
            </Button>
            <Button size="sm" onClick={openAdd} data-ocid="calendar.add_button">
              <Plus className="size-4 mr-1" /> Add Holiday
            </Button>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-6 space-y-6 bg-background">
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {statCards.map((c) => (
            <div
              key={c.label}
              className="rounded-xl border border-border bg-card p-4"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className={`${c.color} opacity-70`}>{c.icon}</span>
                <p className="text-xs font-medium text-muted-foreground truncate">
                  {c.label}
                </p>
              </div>
              <p className={`text-3xl font-bold font-display ${c.color}`}>
                {c.value}
              </p>
              <p className="text-[10px] text-muted-foreground mt-1">{c.desc}</p>
            </div>
          ))}
        </div>

        {/* Upcoming Events */}
        {upcomingEvents.length > 0 && (
          <div className="rounded-xl border border-border bg-amber-50/50 dark:bg-amber-950/20 p-4 space-y-3">
            <h3 className="font-semibold text-amber-700 dark:text-amber-400 text-sm flex items-center gap-2">
              🔔 Upcoming Events
              <Badge className="bg-amber-100 text-amber-700 border-amber-300 text-xs">
                {upcomingEvents.length}
              </Badge>
            </h3>
            <div className="grid gap-2">
              {upcomingEvents.map((ev, i) => (
                <div
                  key={`${ev.date}-${i}`}
                  className="flex items-center gap-3 p-2.5 rounded-lg bg-card border border-border"
                  data-ocid={`calendar.upcoming.item.${i + 1}`}
                >
                  <span
                    className={`inline-block size-2.5 rounded-full shrink-0 ${ev.color}`}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground text-sm truncate">
                      {ev.label}
                    </p>
                  </div>
                  <span className="text-xs font-mono text-muted-foreground shrink-0">
                    {formatDateDisplay(ev.date)}
                  </span>
                  {(ev.kind === "holiday" || ev.kind === "vacation") &&
                  ev.holidayRef ? (
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-7 px-2 text-green-600 shrink-0"
                      onClick={() => sendWhatsAppNotification(ev.holidayRef!)}
                    >
                      <Send className="size-3.5" />
                    </Button>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Calendar or List view */}
        {viewMode === "calendar" ? (
          <CalendarGrid
            sessionId={sessionToUse}
            holidays={holidays}
            examEntries={examEntries}
          />
        ) : (
          <div className="space-y-4">
            {/* Exam Dates */}
            {examEntries.length > 0 && (
              <div className="rounded-xl border border-blue-200 dark:border-blue-900 bg-blue-50/50 dark:bg-blue-950/20 overflow-hidden">
                <div className="flex items-center gap-3 px-4 py-3 border-b border-blue-200 dark:border-blue-900">
                  <BookOpen className="size-4 text-blue-600" />
                  <h2 className="font-semibold text-blue-800 dark:text-blue-300 text-sm">
                    Exam Dates
                  </h2>
                  <Badge className="bg-blue-100 text-blue-700 border-blue-300 text-xs ml-auto">
                    {examEntries.length} exam date
                    {examEntries.length !== 1 ? "s" : ""}
                  </Badge>
                  <Input
                    className="w-40 h-7 text-xs"
                    placeholder="Filter by class"
                    value={examFilter}
                    onChange={(e) => setExamFilter(e.target.value)}
                    data-ocid="calendar.exam_filter_input"
                  />
                </div>
                <table className="w-full text-sm">
                  <thead className="bg-blue-50/80 dark:bg-blue-950/30 border-b border-blue-200 dark:border-blue-900">
                    <tr>
                      <th className="px-4 py-2 text-left text-xs font-semibold text-blue-700">
                        #
                      </th>
                      <th className="px-4 py-2 text-left text-xs font-semibold text-blue-700">
                        Date
                      </th>
                      <th className="px-4 py-2 text-left text-xs font-semibold text-blue-700">
                        Exam Name
                      </th>
                      <th className="px-4 py-2 text-left text-xs font-semibold text-blue-700">
                        Class
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredExams.map((e, i) => (
                      <tr
                        key={e.id}
                        className="border-b border-blue-100 dark:border-blue-900/50 last:border-0 hover:bg-blue-50/40"
                        data-ocid={`calendar.exam.item.${i + 1}`}
                      >
                        <td className="px-4 py-2 text-muted-foreground text-xs">
                          {i + 1}
                        </td>
                        <td className="px-4 py-2">
                          <span className="font-mono text-sm text-foreground">
                            {formatDateDisplay(e.date)}
                          </span>
                        </td>
                        <td className="px-4 py-2 font-medium text-foreground">
                          {e.examName}
                        </td>
                        <td className="px-4 py-2 text-muted-foreground text-xs">
                          {e.className || "All Classes"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Holiday List */}
            <div className="rounded-xl border border-border bg-card overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-muted/20 flex-wrap">
                <FileText className="size-4 text-muted-foreground" />
                <h2 className="font-semibold text-foreground text-sm">
                  Holidays &amp; Vacations — {sessionToUse}
                </h2>
                <Badge variant="secondary" className="text-xs">
                  {realHolidayCount} total
                </Badge>
                <div
                  className="ml-auto flex gap-1 flex-wrap"
                  data-ocid="calendar.type_filter"
                >
                  {(
                    [
                      "all",
                      "National",
                      "Regional",
                      "School",
                      "Vacation",
                      "Other",
                    ] as const
                  ).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTypeFilter(t)}
                      className={`px-2 py-1 rounded text-xs font-medium transition-colors ${typeFilter === t ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-muted/80 text-muted-foreground"}`}
                      data-ocid={`calendar.type_filter.${t.toLowerCase()}`}
                    >
                      {t === "all" ? "All" : t}
                    </button>
                  ))}
                </div>
              </div>
              <table className="w-full text-sm">
                <thead className="bg-muted/40 border-b border-border">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold text-foreground">
                      #
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-foreground">
                      Date
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-foreground">
                      Name
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-foreground">
                      Type
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-foreground">
                      Description
                    </th>
                    <th className="px-4 py-3 text-center font-semibold text-foreground">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border bg-orange-50/60 dark:bg-orange-950/10">
                    <td
                      colSpan={6}
                      className="px-4 py-2 text-xs text-orange-700 dark:text-orange-400 font-semibold"
                    >
                      Sundays: {calStats?.sundayCount ?? "…"} — automatically
                      non-working days
                    </td>
                  </tr>
                  {isLoading ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-4 py-12 text-center text-muted-foreground"
                        data-ocid="calendar.loading_state"
                      >
                        <Loader2 className="size-5 animate-spin mx-auto mb-2" />
                        Loading holidays…
                      </td>
                    </tr>
                  ) : filteredHolidays.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-4 py-12 text-center text-muted-foreground"
                        data-ocid="calendar.empty_state"
                      >
                        {typeFilter !== "all"
                          ? `No ${typeFilter} holidays added yet.`
                          : 'No holidays added yet. Click "Add Holiday" to add the first one.'}
                      </td>
                    </tr>
                  ) : (
                    filteredHolidays.map((h, i) => {
                      const cfg = HOLIDAY_TYPE_CONFIG[h.type];
                      return (
                        <tr
                          key={h.id}
                          className="border-b border-border last:border-0 hover:bg-muted/10"
                          data-ocid={`calendar.holiday.item.${i + 1}`}
                        >
                          <td className="px-4 py-3 text-muted-foreground">
                            {i + 1}
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex flex-col">
                              <span className="font-mono text-sm text-foreground">
                                {formatDateDisplay(h.date)}
                              </span>
                              {h.endDate && (
                                <span className="text-xs text-muted-foreground">
                                  → {formatDateDisplay(h.endDate)}
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <span
                                className={`inline-block size-2 rounded-full ${cfg.dot} shrink-0`}
                              />
                              <span className="font-medium text-foreground">
                                {h.name}
                              </span>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <Badge className={`text-xs ${cfg.badge}`}>
                              {cfg.label}
                            </Badge>
                          </td>
                          <td className="px-4 py-3 text-muted-foreground text-xs max-w-[160px] truncate">
                            {h.description || "—"}
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center justify-center gap-1">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="size-8"
                                onClick={() => openEdit(h)}
                                data-ocid={`calendar.edit_button.${i + 1}`}
                              >
                                <Pencil className="size-3.5" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="size-8 text-destructive hover:text-destructive"
                                onClick={() => setDeleteId(h.id)}
                                data-ocid={`calendar.delete_button.${i + 1}`}
                              >
                                <Trash2 className="size-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="size-8 text-green-600"
                                onClick={() => sendWhatsAppNotification(h)}
                                title="Send WhatsApp notification"
                                data-ocid={`calendar.notify_button.${i + 1}`}
                              >
                                <Send className="size-3.5" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Info note */}
        <div className="rounded-lg border border-blue-200 bg-blue-50/50 dark:bg-blue-950/20 px-4 py-3 text-xs text-blue-700 dark:text-blue-300 flex items-start gap-2">
          <CheckCircle2 className="size-4 shrink-0 mt-0.5 text-blue-500" />
          <span>
            <strong>Working days</strong> = Total days (full session period) −
            Sundays − Holiday days. Holiday date ranges count every day between
            start and end date. Holidays are also excluded from staff payroll
            calculations. Use the <strong>End Date</strong> field for vacation
            ranges — all days in that range will be marked on the calendar.
          </span>
        </div>
      </div>

      {formOpen && (
        <HolidayFormDialog
          open={formOpen}
          onClose={() => {
            setFormOpen(false);
            setEditing(null);
          }}
          editing={editing}
        />
      )}
      {examFormOpen && (
        <ExamDateFormDialog
          open={examFormOpen}
          onClose={() => setExamFormOpen(false)}
        />
      )}

      <Dialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <DialogContent data-ocid="calendar.delete_dialog">
          <DialogHeader>
            <DialogTitle>Delete Holiday?</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            This will permanently remove this holiday from the calendar.
          </p>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteId(null)}
              data-ocid="calendar.delete_dialog.cancel_button"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={deleteHoliday.isPending}
              data-ocid="calendar.delete_dialog.confirm_button"
            >
              {deleteHoliday.isPending ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                "Delete"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
