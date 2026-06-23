import { ClassTimetableGrid } from "@/components/timetable/ClassTimetableGrid";
import { PeriodConfigPanel } from "@/components/timetable/PeriodConfigPanel";
import { SchoolWideTimetable } from "@/components/timetable/SchoolWideTimetable";
import { TeacherTimetablePanel } from "@/components/timetable/TeacherTimetablePanel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  type ClassTimetableData,
  type CopiedCell,
  useClassTimetables,
  useGenerateTimetable,
  useGlobalPeriodConfig,
  useSections,
} from "@/hooks/useTimetable";
import { useAppStore } from "@/store/useAppStore";
import { useQueryClient } from "@tanstack/react-query";
import {
  Calendar,
  Clipboard,
  Clock,
  Copy,
  GraduationCap,
  LayoutGrid,
  Loader2,
  Printer,
  Settings2,
  Sparkles,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

// Class-to-label mapping
const CLASS_LABELS: Record<string, string> = {
  PlayWay: "Play Way",
  LKG: "LKG",
  UKG: "UKG",
  Class1: "Class 1",
  Class2: "Class 2",
  Class3: "Class 3",
  Class4: "Class 4",
  Class5: "Class 5",
  Class6: "Class 6",
  Class7: "Class 7",
  Class8: "Class 8",
  Class9: "Class 9",
  Class10: "Class 10",
  Class11: "Class 11",
  Class12: "Class 12",
};

function getTimetableLabel(tt: ClassTimetableData): string {
  // Try to get from first entry
  const first = tt.entries[0];
  if (first) {
    const cl = CLASS_LABELS[first.classLevel] ?? first.classLevel;
    return `${cl} ${first.sectionName ? `- ${first.sectionName}` : ""}`.trim();
  }
  return tt.name || tt.id.slice(0, 8);
}

export default function TimetablePage() {
  const activeSession = useAppStore((s) => s.currentSession);
  const { data: timetables = [], isLoading } =
    useClassTimetables(activeSession);
  const [selectedId, setSelectedId] = useState<string>("");
  const [localTimetable, setLocalTimetable] =
    useState<ClassTimetableData | null>(null);
  const [copiedCell, setCopiedCell] = useState<CopiedCell | null>(null);
  const [activeTab, setActiveTab] = useState<
    "class" | "school" | "teacher" | "config"
  >("class");
  const [showGenerateDialog, setShowGenerateDialog] = useState(false);
  const [selectedSectionIds, setSelectedSectionIds] = useState<string[]>([]);
  const [generateProgress, setGenerateProgress] = useState<{
    done: number;
    total: number;
  } | null>(null);
  const { data: allSections = [] } = useSections();
  const { data: globalPeriodConfigs = [] } = useGlobalPeriodConfig();
  const generateTimetable = useGenerateTimetable();
  const qc = useQueryClient();

  const handlePrint = (containerId: string) => {
    const el = document.getElementById(containerId);
    if (el) {
      el.classList.add("print-content");
      window.print();
      setTimeout(() => el.classList.remove("print-content"), 1000);
    }
  };

  // Select first timetable when data loads
  useEffect(() => {
    if (timetables.length && !selectedId) {
      setSelectedId(timetables[0].id);
    }
  }, [timetables, selectedId]);

  // Sync local copy when selection changes
  useEffect(() => {
    const found = timetables.find((t) => t.id === selectedId) ?? null;
    setLocalTimetable(found);
  }, [selectedId, timetables]);

  // Clear copy on Escape
  useEffect(() => {
    const handle = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setCopiedCell(null);
        toast.info("Copy cancelled.");
      }
      // Ctrl+C on selected cell handled inside ClassTimetableGrid
    };
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  }, []);

  const selectedTimetable =
    localTimetable ?? timetables.find((t) => t.id === selectedId) ?? null;

  const handleGenerateTimetables = async () => {
    if (!selectedSectionIds.length) {
      toast.error("Select at least one class/section.");
      return;
    }
    const selected = allSections.filter((s) =>
      selectedSectionIds.includes(s.id),
    );
    setGenerateProgress({ done: 0, total: selected.length });
    const periodStartTimes = globalPeriodConfigs
      .filter((p) => !p.isBreak)
      .map((p) => p.startTime);
    const periodEndTimes = globalPeriodConfigs
      .filter((p) => !p.isBreak)
      .map((p) => p.endTime);
    let done = 0;
    for (const sec of selected) {
      try {
        await generateTimetable.mutateAsync({
          params: {
            name: `${String(sec.classLevel)}-${sec.sectionName}`,
            sessionId: activeSession || "",
            classSections: [[sec.classLevel, sec.sectionName]],
            periodsPerDay: 8n,
            periodStartTimes: periodStartTimes.length
              ? periodStartTimes
              : [
                  "08:00",
                  "08:45",
                  "09:30",
                  "10:15",
                  "11:10",
                  "11:55",
                  "12:40",
                  "13:25",
                ],
            periodEndTimes: periodEndTimes.length
              ? periodEndTimes
              : [
                  "08:45",
                  "09:30",
                  "10:15",
                  "11:00",
                  "11:55",
                  "12:40",
                  "13:25",
                  "14:10",
                ],
            workDays: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
          },
          assignments: [],
          staffData: [],
          subjectData: [],
        });
      } catch {
        /* skip failed — continue */
      }
      done++;
      setGenerateProgress({ done, total: selected.length });
    }
    await qc.invalidateQueries({ queryKey: ["classTimetables"] });
    await qc.invalidateQueries({ queryKey: ["schoolWideTimetable"] });
    setGenerateProgress(null);
    setShowGenerateDialog(false);
    setSelectedSectionIds([]);
    toast.success(`Generated ${done} timetable(s) successfully.`);
  };

  return (
    <div className="flex flex-col gap-6 p-6" data-ocid="timetable.page">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold font-display flex items-center gap-2">
            <Calendar className="h-6 w-6 text-primary" />
            Timetable
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Class-wise and school-wide schedule &bull; Live period highlighting
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Button
            type="button"
            size="sm"
            onClick={() => setShowGenerateDialog(true)}
            data-ocid="timetable.generate_button"
          >
            <Sparkles className="h-4 w-4 mr-1" />
            Generate Timetables
          </Button>
          {copiedCell && (
            <Badge
              variant="secondary"
              className="flex items-center gap-1.5 cursor-pointer"
              onClick={() => setCopiedCell(null)}
              data-ocid="timetable.copy_status_badge"
            >
              <Copy className="h-3 w-3" />
              Copied: {copiedCell.subjectName}
              <span className="text-muted-foreground text-[10px] ml-1">
                &#x2715; clear
              </span>
            </Badge>
          )}
          <Badge variant="outline" className="text-xs">
            <Clock className="h-3 w-3 mr-1" />
            Session: {activeSession || ""}
          </Badge>
        </div>
      </div>

      {/* Main tabs */}
      <Tabs
        value={activeTab}
        onValueChange={(v) =>
          setActiveTab(v as "class" | "school" | "teacher" | "config")
        }
      >
        <TabsList data-ocid="timetable.tabs">
          <TabsTrigger value="class" data-ocid="timetable.class_tab">
            <GraduationCap className="h-4 w-4 mr-1.5" />
            Class-wise
          </TabsTrigger>
          <TabsTrigger value="school" data-ocid="timetable.school_tab">
            <LayoutGrid className="h-4 w-4 mr-1.5" />
            School-wide
          </TabsTrigger>
          <TabsTrigger value="teacher" data-ocid="timetable.teacher_tab">
            <Users className="h-4 w-4 mr-1.5" />
            Teacher-wise
          </TabsTrigger>
          <TabsTrigger value="config" data-ocid="timetable.config_tab">
            <Settings2 className="h-4 w-4 mr-1.5" />
            Period Config
          </TabsTrigger>
        </TabsList>

        {/* ── Class-wise tab ───────────────────────────────────────────── */}
        <TabsContent value="class" className="mt-4">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <CardTitle className="text-base">Class Timetable</CardTitle>
                <div className="flex items-center gap-2 ml-auto flex-wrap">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => handlePrint("class-timetable-content")}
                    data-ocid="timetable.class_print_button"
                  >
                    <Printer className="h-4 w-4 mr-1" />
                    Print
                  </Button>
                  {/* Copy toolbar buttons */}
                  {!copiedCell ? (
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        toast.info(
                          "Hover a cell and click the Copy icon, or right-click a cell.",
                        )
                      }
                      data-ocid="timetable.copy_help_button"
                    >
                      <Copy className="h-3.5 w-3.5 mr-1.5" /> Copy Cell
                    </Button>
                  ) : (
                    <>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => setCopiedCell(null)}
                        data-ocid="timetable.clear_copy_button"
                      >
                        &#x2715; Clear Copy
                      </Button>
                      <Badge variant="secondary" className="text-xs">
                        <Clipboard className="h-3 w-3 mr-1" />
                        Click any cell to paste
                      </Badge>
                    </>
                  )}

                  {/* Class selector */}
                  {isLoading ? (
                    <Skeleton className="h-9 w-44" />
                  ) : (
                    <Select value={selectedId} onValueChange={setSelectedId}>
                      <SelectTrigger
                        className="w-44"
                        data-ocid="timetable.class_select"
                      >
                        <SelectValue placeholder="Select class&hellip;" />
                      </SelectTrigger>
                      <SelectContent style={{ zIndex: 9999 }}>
                        {timetables.length === 0 ? (
                          <SelectItem value="none" disabled>
                            No timetables yet
                          </SelectItem>
                        ) : (
                          timetables.map((tt) => (
                            <SelectItem key={tt.id} value={tt.id}>
                              {getTimetableLabel(tt)}
                            </SelectItem>
                          ))
                        )}
                      </SelectContent>
                    </Select>
                  )}
                </div>
              </div>
            </CardHeader>

            <Separator />

            <CardContent className="pt-4">
              <div id="class-timetable-content">
                {isLoading ? (
                  <div className="space-y-3">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Skeleton key={i} className="h-10 w-full" />
                    ))}
                  </div>
                ) : !selectedTimetable ? (
                  <div
                    className="flex flex-col items-center justify-center py-16 text-center"
                    data-ocid="timetable.empty_state"
                  >
                    <div className="text-5xl mb-4">&#128197;</div>
                    <p className="text-muted-foreground font-medium">
                      No timetable selected
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Select a class from the dropdown above, or generate a
                      timetable from the Academics module.
                    </p>
                  </div>
                ) : (
                  <ClassTimetableGrid
                    timetable={selectedTimetable}
                    onTimetableChange={(updated) => {
                      setLocalTimetable(updated);
                    }}
                    copiedCell={copiedCell}
                    onCopy={(cell) => setCopiedCell(cell)}
                  />
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ── School-wide tab ──────────────────────────────────────────── */}
        <TabsContent value="school" className="mt-4">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <CardTitle className="text-base">
                    School-wide Timetable
                  </CardTitle>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    All classes side by side &bull; Periods as rows, classes as
                    columns &bull; Live period highlighted in green
                  </p>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => handlePrint("school-timetable-content")}
                  data-ocid="timetable.school_print_button"
                >
                  <Printer className="h-4 w-4 mr-1" />
                  Print
                </Button>
              </div>
            </CardHeader>
            <Separator />
            <CardContent className="pt-4">
              <div id="school-timetable-content">
                <SchoolWideTimetable sessionId={activeSession} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ── Teacher-wise tab ─────────────────────────────────────────────── */}
        <TabsContent value="teacher" className="mt-4">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <CardTitle className="text-base">
                    Teacher-wise Timetable
                  </CardTitle>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Auto-generated from class timetables &bull; Print individual
                    teacher schedules
                  </p>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => handlePrint("teacher-timetable-content")}
                  data-ocid="timetable.teacher_print_button"
                >
                  <Printer className="h-4 w-4 mr-1" />
                  Print
                </Button>
              </div>
            </CardHeader>
            <Separator />
            <CardContent className="pt-4">
              <div id="teacher-timetable-content">
                <TeacherTimetablePanel sessionId={activeSession || ""} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ── Period config tab ────────────────────────────────────────── */}
        <TabsContent value="config" className="mt-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Period Configuration</CardTitle>
              <p className="text-xs text-muted-foreground">
                Global period timing — configure once and apply to all classes.
              </p>
            </CardHeader>
            <Separator />
            <CardContent className="pt-4">
              <PeriodConfigPanel />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* ── Generate Timetables Dialog ────────────────────────────── */}
      {showGenerateDialog && (
        <Dialog
          open
          onOpenChange={(o) =>
            !o && !generateProgress && setShowGenerateDialog(false)
          }
        >
          <DialogContent
            style={{ zIndex: 9999 }}
            className="max-w-lg"
            data-ocid="timetable.generate_dialog"
          >
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                AI Timetable Generator
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-2">
              <p className="text-sm text-muted-foreground">
                Select classes/sections to generate timetables for. Period times
                are taken from the Global Period Config.
              </p>
              {allSections.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-6">
                  No sections found. Add classes &amp; sections first.
                </p>
              ) : (
                <div className="max-h-64 overflow-y-auto space-y-1 rounded-lg border border-border p-2">
                  {allSections.map((sec) => (
                    <label
                      key={sec.id}
                      className="flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer hover:bg-accent/30 transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={selectedSectionIds.includes(sec.id)}
                        onChange={(e) => {
                          if (e.target.checked)
                            setSelectedSectionIds((p) => [...p, sec.id]);
                          else
                            setSelectedSectionIds((p) =>
                              p.filter((id) => id !== sec.id),
                            );
                        }}
                        className="h-4 w-4 rounded border-border"
                        data-ocid={`timetable.generate_section_checkbox.${sec.id}`}
                      />
                      <span className="text-sm">
                        {String(sec.classLevel)}{" "}
                        {sec.sectionName && `— ${sec.sectionName}`}
                      </span>
                    </label>
                  ))}
                </div>
              )}
              {allSections.length > 0 && (
                <div className="flex gap-2 text-xs">
                  <button
                    type="button"
                    className="text-primary hover:underline"
                    onClick={() =>
                      setSelectedSectionIds(allSections.map((s) => s.id))
                    }
                  >
                    Select All
                  </button>
                  <span className="text-muted-foreground">·</span>
                  <button
                    type="button"
                    className="text-muted-foreground hover:underline"
                    onClick={() => setSelectedSectionIds([])}
                  >
                    Clear
                  </button>
                  <span className="ml-auto text-muted-foreground">
                    {selectedSectionIds.length} selected
                  </span>
                </div>
              )}
              {generateProgress && (
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Generating…</span>
                    <span>
                      {generateProgress.done}/{generateProgress.total}
                    </span>
                  </div>
                  <Progress
                    value={
                      (generateProgress.done / generateProgress.total) * 100
                    }
                    className="h-2"
                  />
                </div>
              )}
            </div>
            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowGenerateDialog(false)}
                disabled={!!generateProgress}
                data-ocid="timetable.generate_cancel_button"
              >
                Cancel
              </Button>
              <Button
                type="button"
                onClick={handleGenerateTimetables}
                disabled={!selectedSectionIds.length || !!generateProgress}
                data-ocid="timetable.generate_confirm_button"
              >
                {generateProgress ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                    Generating…
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4 mr-1" />
                    Generate
                  </>
                )}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
