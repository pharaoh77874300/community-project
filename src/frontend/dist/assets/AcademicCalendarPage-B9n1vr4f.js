import { d as useAppStore, e as useActiveSessionName, eD as useGetCalendarStats, eE as useGetCalendarExamEvents, r as reactExports, j as jsxRuntimeExports, eF as CalendarRange, bA as CalendarDays, B as Button, v as Badge, I as Input, aJ as FileText, m as LoaderCircle, D as Dialog, g as DialogContent, h as DialogHeader, i as DialogTitle, l as DialogFooter, H as ue, af as useActor, ap as useQuery, f as useQueryClient, aq as useMutation, L as Label, eG as useAddExamDateToCalendar, av as createActor } from "./index-texDnZy1.js";
import { D as DateInput } from "./DateInput-w8oMZP_l.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-DO2xFOdm.js";
import { T as Textarea } from "./textarea-DQ_qmlIz.js";
import { C as CircleCheck } from "./circle-check-DsC-TWN_.js";
import { S as Star } from "./star-Bc1LNO36.js";
import { B as BookOpen } from "./book-open-Bq37fxes.js";
import { P as Plus } from "./plus-CA5Rlt9A.js";
import { S as Send } from "./send-BAZWgIOX.js";
import { P as Pencil } from "./pencil-QbFAxl7A.js";
import { T as Trash2 } from "./trash-2-bka2WtUb.js";
import "./calendar-BoCxv1UQ.js";
import "./index-DsxXKWEK.js";
import "./index-DNk-Tdk1.js";
function formatDateDisplay(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}
function parseHolidayType(description) {
  const match = description.match(/^\[([A-Za-z]+)\]\s*(.*)$/s);
  if (match) {
    const tag = match[1];
    const validTypes = [
      "National",
      "Regional",
      "School",
      "Vacation",
      "Other"
    ];
    if (validTypes.includes(tag)) return { type: tag, cleanDesc: match[2] };
  }
  return { type: "School", cleanDesc: description };
}
function decodeHoliday(raw) {
  const { type, cleanDesc } = parseHolidayType(raw.description);
  const endMatch = cleanDesc.match(/^\[end:([\d-]+)\]\s*(.*)$/s);
  if (endMatch) {
    return {
      id: raw.id,
      name: raw.name,
      date: raw.date,
      endDate: raw.endDate ?? endMatch[1],
      description: endMatch[2].trim(),
      isRecurring: raw.isRecurring,
      type
    };
  }
  return {
    id: raw.id,
    name: raw.name,
    date: raw.date,
    endDate: raw.endDate && raw.endDate !== raw.date ? raw.endDate : void 0,
    description: cleanDesc.trim(),
    isRecurring: raw.isRecurring,
    type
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
  "Dec"
];
const HOLIDAY_TYPE_CONFIG = {
  National: {
    label: "National",
    dot: "bg-red-500",
    bg: "bg-red-50 dark:bg-red-950/20",
    text: "text-red-700 dark:text-red-400",
    badge: "bg-red-100 text-red-700 border-red-300"
  },
  Regional: {
    label: "Regional",
    dot: "bg-orange-500",
    bg: "bg-orange-50 dark:bg-orange-950/20",
    text: "text-orange-700 dark:text-orange-400",
    badge: "bg-orange-100 text-orange-700 border-orange-300"
  },
  School: {
    label: "School",
    dot: "bg-pink-500",
    bg: "bg-pink-50 dark:bg-pink-950/20",
    text: "text-pink-700 dark:text-pink-400",
    badge: "bg-pink-100 text-pink-700 border-pink-300"
  },
  Vacation: {
    label: "Vacation",
    dot: "bg-amber-500",
    bg: "bg-amber-50 dark:bg-amber-950/20",
    text: "text-amber-700 dark:text-amber-400",
    badge: "bg-amber-100 text-amber-700 border-amber-300"
  },
  Other: {
    label: "Other",
    dot: "bg-slate-400",
    bg: "bg-muted/30",
    text: "text-muted-foreground",
    badge: "bg-muted text-muted-foreground border-border"
  }
};
function datesInRange(start, end) {
  const dates = [];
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
function useHolidays() {
  const { actor, isFetching } = useActor(createActor);
  const { activeSessionId } = useAppStore();
  return useQuery({
    queryKey: ["holidays", activeSessionId],
    queryFn: async () => {
      if (!actor) return [];
      try {
        const result = await actor.getHolidays(activeSessionId || null);
        return result.map(
          (h) => decodeHoliday({
            id: String(h.id ?? ""),
            name: String(h.name ?? ""),
            date: String(h.date ?? "").split("T")[0],
            endDate: h.endDate ? String(h.endDate).split("T")[0] : void 0,
            description: String(h.description ?? ""),
            isRecurring: Boolean(h.isRecurring)
          })
        );
      } catch {
        return [];
      }
    },
    enabled: !!actor && !isFetching,
    staleTime: 2 * 60 * 1e3,
    retry: 2,
    refetchOnWindowFocus: true
  });
}
function useAddHoliday() {
  const { actor } = useActor(createActor);
  const { activeSessionId } = useAppStore();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (h) => {
      if (!actor) throw new Error("Backend not available");
      return actor.addHoliday(
        h.name,
        h.date,
        h.description,
        false,
        activeSessionId
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["holidays"] });
      qc.invalidateQueries({ queryKey: ["calendarStatsV2"] });
    }
  });
}
function useUpdateHoliday() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (h) => {
      if (!actor) throw new Error("Backend not available");
      return actor.updateHoliday(h.id, h.name, h.date, h.description, false);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["holidays"] });
      qc.invalidateQueries({ queryKey: ["calendarStatsV2"] });
    }
  });
}
function useAddHolidayWithRange() {
  const { actor } = useActor(createActor);
  const { activeSessionId } = useAppStore();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (h) => {
      if (!actor) throw new Error("Backend not available");
      return actor.addHolidayWithRange(
        h.name,
        h.date,
        h.endDate,
        h.description,
        false,
        activeSessionId
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["holidays"] });
      qc.invalidateQueries({ queryKey: ["calendarStatsV2"] });
    }
  });
}
function useUpdateHolidayWithRange() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (h) => {
      if (!actor) throw new Error("Backend not available");
      return actor.updateHolidayWithRange(
        h.id,
        h.name,
        h.date,
        h.endDate,
        h.description,
        false
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["holidays"] });
      qc.invalidateQueries({ queryKey: ["calendarStatsV2"] });
    }
  });
}
function useDeleteHoliday() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Backend not available");
      return actor.deleteHoliday(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["holidays"] });
      qc.invalidateQueries({ queryKey: ["calendarStatsV2"] });
    }
  });
}
function HolidayFormDialog({ open, onClose, editing }) {
  const [name, setName] = reactExports.useState((editing == null ? void 0 : editing.name) ?? "");
  const [date, setDate] = reactExports.useState((editing == null ? void 0 : editing.date) ?? "");
  const [endDate, setEndDate] = reactExports.useState((editing == null ? void 0 : editing.endDate) ?? "");
  const [description, setDescription] = reactExports.useState((editing == null ? void 0 : editing.description) ?? "");
  const [type, setType] = reactExports.useState((editing == null ? void 0 : editing.type) ?? "School");
  const addHoliday = useAddHoliday();
  const updateHoliday = useUpdateHoliday();
  const addHolidayWithRange = useAddHolidayWithRange();
  const updateHolidayWithRange = useUpdateHolidayWithRange();
  reactExports.useEffect(() => {
    if (open) {
      setName((editing == null ? void 0 : editing.name) ?? "");
      setDate((editing == null ? void 0 : editing.date) ?? "");
      setEndDate((editing == null ? void 0 : editing.endDate) ?? "");
      setDescription((editing == null ? void 0 : editing.description) ?? "");
      setType((editing == null ? void 0 : editing.type) ?? "School");
    }
  }, [open, editing]);
  const isSaving = addHoliday.isPending || updateHoliday.isPending || addHolidayWithRange.isPending || updateHolidayWithRange.isPending;
  async function handleSave() {
    if (!name.trim() || !date) {
      ue.error("Holiday name and date are required.");
      return;
    }
    const resolvedEndDate = endDate && endDate >= date ? endDate : date;
    const encodedDesc = `[${type}] ${description || ""}`;
    try {
      if (editing) {
        await updateHolidayWithRange.mutateAsync({
          id: editing.id,
          name: name.trim(),
          date,
          endDate: resolvedEndDate,
          description: encodedDesc
        });
        ue.success("Holiday updated successfully");
      } else {
        await addHolidayWithRange.mutateAsync({
          name: name.trim(),
          date,
          endDate: resolvedEndDate,
          description: encodedDesc
        });
        ue.success("Holiday added successfully");
      }
      onClose();
    } catch {
      ue.error("Failed to save holiday. Please try again.");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Dialog,
    {
      open,
      onOpenChange: (v) => {
        if (!v && !isSaving) onClose();
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { "data-ocid": "calendar.holiday_dialog", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: editing ? "Edit Holiday" : "Add Holiday" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
              "Holiday Name ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                placeholder: "e.g. Republic Day",
                value: name,
                onChange: (e) => setName(e.target.value),
                "data-ocid": "calendar.holiday_form.name_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
                "Date ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                DateInput,
                {
                  value: date,
                  onChange: (iso) => setDate(iso),
                  "data-ocid": "calendar.holiday_form.date_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
                "End Date",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "(vacation range)" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                DateInput,
                {
                  value: endDate,
                  onChange: (iso) => setEndDate(iso),
                  "data-ocid": "calendar.holiday_form.end_date_input"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Type" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Select,
              {
                value: type,
                onValueChange: (v) => setType(v),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "calendar.holiday_form.type_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "National", children: "🇮🇳 National Holiday" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "Regional", children: "🏛️ Regional / State Holiday" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "School", children: "🏫 School Holiday" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "Vacation", children: "🌴 Vacation / Break" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "Other", children: "📌 Other" })
                  ] })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Description (optional)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                rows: 2,
                placeholder: "Additional details",
                value: description,
                onChange: (e) => setDescription(e.target.value),
                "data-ocid": "calendar.holiday_form.description_input"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              onClick: onClose,
              disabled: isSaving,
              "data-ocid": "calendar.holiday_form.cancel_button",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              onClick: handleSave,
              disabled: isSaving || !name.trim() || !date,
              "data-ocid": "calendar.holiday_form.submit_button",
              children: isSaving ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "size-4 animate-spin mr-1" }),
                "Saving…"
              ] }) : editing ? "Save Changes" : "Add Holiday"
            }
          )
        ] })
      ] })
    }
  );
}
function ExamDateFormDialog({
  open,
  onClose
}) {
  const [examName, setExamName] = reactExports.useState("");
  const [date, setDate] = reactExports.useState("");
  const [className, setClassName] = reactExports.useState("");
  const addExam = useAddExamDateToCalendar();
  reactExports.useEffect(() => {
    if (open) {
      setExamName("");
      setDate("");
      setClassName("");
    }
  }, [open]);
  async function handleSave() {
    if (!examName.trim() || !date) {
      ue.error("Exam name and date are required.");
      return;
    }
    try {
      await addExam.mutateAsync({
        examName: examName.trim(),
        date,
        className: className.trim(),
        startDate: date,
        endDate: date
      });
      ue.success("Exam date added.");
      onClose();
    } catch {
      ue.error("Failed to add exam date.");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Dialog,
    {
      open,
      onOpenChange: (v) => {
        if (!v && !addExam.isPending) onClose();
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { "data-ocid": "calendar.exam_dialog", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Add Exam Date" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
              "Exam Name ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                placeholder: "e.g. Quarterly Exam",
                value: examName,
                onChange: (e) => setExamName(e.target.value),
                "data-ocid": "calendar.exam_form.name_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
              "Date ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              DateInput,
              {
                value: date,
                onChange: (iso) => setDate(iso),
                "data-ocid": "calendar.exam_form.date_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Class (optional)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                placeholder: "e.g. Class 10, All Classes",
                value: className,
                onChange: (e) => setClassName(e.target.value),
                "data-ocid": "calendar.exam_form.class_input"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              onClick: onClose,
              disabled: addExam.isPending,
              "data-ocid": "calendar.exam_form.cancel_button",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: handleSave,
              disabled: addExam.isPending || !examName.trim() || !date,
              "data-ocid": "calendar.exam_form.submit_button",
              children: [
                addExam.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "size-4 animate-spin mr-1" }) : null,
                "Add Exam Date"
              ]
            }
          )
        ] })
      ] })
    }
  );
}
const DOT_COLORS = {
  national: "bg-red-500",
  regional: "bg-orange-500",
  school: "bg-pink-500",
  vacation: "bg-amber-500",
  exam: "bg-blue-500",
  other: "bg-slate-400"
};
function CalendarGrid({
  sessionId,
  holidays,
  examEntries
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
    { year: startYear + 1, month: 2 }
  ];
  const holidayMap = /* @__PURE__ */ new Map();
  for (const h of holidays) {
    holidayMap.set(h.date, h);
    if (h.endDate && h.endDate !== h.date) {
      for (const d of datesInRange(h.date, h.endDate)) holidayMap.set(d, h);
    }
  }
  const examMap = /* @__PURE__ */ new Map();
  for (const e of examEntries) {
    const start = e.startDate ?? e.date.split("T")[0];
    const end = e.endDate ?? e.date.split("T")[0];
    for (const d of datesInRange(start, end)) examMap.set(d, e);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground mb-4", children: [
      { color: "bg-red-500", label: "National" },
      { color: "bg-orange-500", label: "Regional" },
      { color: "bg-pink-500", label: "School" },
      { color: "bg-amber-500", label: "Vacation" },
      { color: "bg-blue-500", label: "Exam" },
      { color: "bg-orange-100 border border-orange-300", label: "Sunday" }
    ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          className: `inline-block size-2.5 rounded-full ${item.color}`
        }
      ),
      item.label
    ] }, item.label)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4", children: months.map(({ year, month }) => {
      const firstDay = new Date(year, month, 1).getDay();
      const daysInMonth = new Date(year, month + 1, 0).getDate();
      const allDays = [
        ...Array(firstDay).fill(null),
        ...Array.from({ length: daysInMonth }, (_, i) => i + 1)
      ];
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-lg border border-border bg-card p-3",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-semibold text-foreground mb-2 text-center", children: [
              MONTH_NAMES[month],
              " ",
              year
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-7 gap-0.5 text-[10px]", children: [
              ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "text-center font-semibold text-muted-foreground py-0.5",
                  children: d
                },
                d
              )),
              allDays.map((day, idx) => {
                if (day === null)
                  return /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {},
                    `blank-${year}-${String(month + 1).padStart(2, "0")}-slot${String(idx).padStart(2, "0")}`
                  );
                const isoDate = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
                const isSunday = new Date(year, month, day).getDay() === 0;
                const holiday = holidayMap.get(isoDate);
                const isVacRange = (holiday == null ? void 0 : holiday.type) === "Vacation" && holiday.endDate && isoDate !== holiday.date && isoDate !== holiday.endDate;
                const examEntry = examMap.get(isoDate);
                let cellCls = "relative flex flex-col items-center py-0.5 rounded";
                if (examEntry)
                  cellCls += " bg-blue-100 dark:bg-blue-950/30 ring-1 ring-blue-400";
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
                  numCls += " font-semibold text-orange-600 dark:text-orange-400";
                else numCls += " text-foreground";
                const dotColor = examEntry ? DOT_COLORS.exam : holiday ? DOT_COLORS[holiday.type.toLowerCase()] ?? DOT_COLORS.other : null;
                const tooltipTitle = examEntry ? `Exam: ${examEntry.examName}${examEntry.className ? ` (${examEntry.className})` : ""}` : holiday ? `${holiday.name} (${HOLIDAY_TYPE_CONFIG[holiday.type].label})` : isSunday ? "Sunday" : "";
                return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cellCls, title: tooltipTitle, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: numCls, children: day }),
                  dotColor && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `inline-block size-1.5 rounded-full ${dotColor} mt-0.5`
                    }
                  )
                ] }, isoDate);
              })
            ] })
          ]
        },
        `${year}-${month}`
      );
    }) })
  ] });
}
function AcademicCalendarPage() {
  const { currentSession, sessions } = useAppStore();
  const { data: activeSessionName } = useActiveSessionName();
  const sessionToUse = currentSession || activeSessionName || "";
  const activeSessionObj = sessions.find(
    (s) => s.name === sessionToUse || s.id === sessionToUse
  );
  const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
  const sessionStartDate = activeSessionObj ? `${activeSessionObj.startYear}-04-01` : `01/04/${currentYear}`;
  const sessionEndDate = activeSessionObj ? `${activeSessionObj.startYear + 1}-03-31` : `31/03/${currentYear + 1}`;
  const { data: holidays = [], isLoading } = useHolidays();
  const { data: calStats } = useGetCalendarStats(
    sessionStartDate,
    sessionEndDate
  );
  const { data: examEntries = [] } = useGetCalendarExamEvents(sessionToUse);
  const deleteHoliday = useDeleteHoliday();
  const [formOpen, setFormOpen] = reactExports.useState(false);
  const [editing, setEditing] = reactExports.useState(null);
  const [deleteId, setDeleteId] = reactExports.useState(null);
  const [viewMode, setViewMode] = reactExports.useState("list");
  const [examFormOpen, setExamFormOpen] = reactExports.useState(false);
  const [typeFilter, setTypeFilter] = reactExports.useState("all");
  const [examFilter, setExamFilter] = reactExports.useState("");
  const realHolidayCount = holidays.reduce((sum, h) => {
    if (h.endDate && h.endDate !== h.date) {
      const start = new Date(h.date);
      const end = new Date(h.endDate);
      const days = Math.round((end.getTime() - start.getTime()) / 864e5) + 1;
      return sum + (days > 0 ? days : 1);
    }
    return sum + 1;
  }, 0);
  const filteredHolidays = reactExports.useMemo(
    () => typeFilter === "all" ? holidays : holidays.filter((h) => h.type === typeFilter),
    [holidays, typeFilter]
  );
  const filteredExams = reactExports.useMemo(
    () => !examFilter ? examEntries : examEntries.filter(
      (e) => e.className.toLowerCase().includes(examFilter.toLowerCase())
    ),
    [examEntries, examFilter]
  );
  const upcomingEvents = reactExports.useMemo(() => {
    const today = /* @__PURE__ */ new Date();
    today.setHours(0, 0, 0, 0);
    const events = [];
    for (const h of holidays) {
      if (new Date(h.date) >= today)
        events.push({
          date: h.date,
          label: `${h.name} (${HOLIDAY_TYPE_CONFIG[h.type].label})`,
          kind: h.type === "Vacation" ? "vacation" : "holiday",
          color: HOLIDAY_TYPE_CONFIG[h.type].dot,
          holidayRef: h
        });
    }
    for (const e of examEntries) {
      if (new Date(e.date) >= today)
        events.push({
          date: e.date,
          label: `${e.examName}${e.className ? ` — ${e.className}` : ""}`,
          kind: "exam",
          color: "bg-blue-500"
        });
    }
    return events.sort((a, b) => a.date.localeCompare(b.date)).slice(0, 5);
  }, [holidays, examEntries]);
  const statCards = [
    {
      label: sessionStartDate && sessionEndDate ? `Total Days (${formatDateDisplay(sessionStartDate)} – ${formatDateDisplay(sessionEndDate)})` : "Total Days",
      value: (calStats == null ? void 0 : calStats.totalDaysFromApril1) ?? "…",
      color: "text-foreground",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarRange, { className: "size-5" }),
      desc: sessionStartDate && sessionEndDate ? `Full session: ${formatDateDisplay(sessionStartDate)} to ${formatDateDisplay(sessionEndDate)}` : "Full session period"
    },
    {
      label: "Working Days",
      value: (calStats == null ? void 0 : calStats.workingDays) ?? "…",
      color: "text-green-600",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "size-5" }),
      desc: `${(calStats == null ? void 0 : calStats.totalDaysFromApril1) ?? 0} total − ${(calStats == null ? void 0 : calStats.sundayCount) ?? 0} Sundays − ${(calStats == null ? void 0 : calStats.holidayCount) ?? 0} holidays`
    },
    {
      label: "Sundays",
      value: (calStats == null ? void 0 : calStats.sundayCount) ?? "…",
      color: "text-orange-600",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "size-5" }),
      desc: "Auto-counted, always non-working"
    },
    {
      label: "Holidays",
      value: (calStats == null ? void 0 : calStats.holidayCount) ?? 0,
      color: "text-red-600",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "size-5" }),
      desc: `${holidays.filter((h) => h.type === "Vacation").length} vacations · ${holidays.filter((h) => h.type !== "Vacation").length} other`
    }
  ];
  function openEdit(h) {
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
      ue.success("Holiday deleted");
    } catch {
      ue.error("Failed to delete holiday");
    }
    setDeleteId(null);
  }
  function sendWhatsAppNotification(h) {
    const msg = encodeURIComponent(
      `Dear Parent, ${h.name} on ${formatDateDisplay(h.date)} is a school holiday. School will remain closed.`
    );
    window.open(`https://wacoder.in/send?message=${msg}`, "_blank");
    ue.success(`WhatsApp notification queued for ${h.name}`);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col h-full", "data-ocid": "calendar.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b px-6 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-9 rounded-lg bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "size-5 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "Academic Calendar" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
          "Holidays, working days & exam dates — Session ",
          sessionToUse
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-auto flex gap-2 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            size: "sm",
            onClick: () => setViewMode((v) => v === "list" ? "calendar" : "list"),
            "data-ocid": "calendar.view_toggle",
            children: viewMode === "list" ? "📅 Calendar View" : "📋 List View"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            onClick: () => setExamFormOpen(true),
            "data-ocid": "calendar.add_exam_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "size-4 mr-1" }),
              " Add Exam Date"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { size: "sm", onClick: openAdd, "data-ocid": "calendar.add_button", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-4 mr-1" }),
          " Add Holiday"
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-auto p-6 space-y-6 bg-background", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-4", children: statCards.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-xl border border-border bg-card p-4",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `${c.color} opacity-70`, children: c.icon }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground truncate", children: c.label })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `text-3xl font-bold font-display ${c.color}`, children: c.value }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground mt-1", children: c.desc })
          ]
        },
        c.label
      )) }),
      upcomingEvents.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-amber-50/50 dark:bg-amber-950/20 p-4 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-semibold text-amber-700 dark:text-amber-400 text-sm flex items-center gap-2", children: [
          "🔔 Upcoming Events",
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-amber-100 text-amber-700 border-amber-300 text-xs", children: upcomingEvents.length })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-2", children: upcomingEvents.map((ev, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center gap-3 p-2.5 rounded-lg bg-card border border-border",
            "data-ocid": `calendar.upcoming.item.${i + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `inline-block size-2.5 rounded-full shrink-0 ${ev.color}`
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground text-sm truncate", children: ev.label }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-mono text-muted-foreground shrink-0", children: formatDateDisplay(ev.date) }),
              (ev.kind === "holiday" || ev.kind === "vacation") && ev.holidayRef ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "sm",
                  variant: "ghost",
                  className: "h-7 px-2 text-green-600 shrink-0",
                  onClick: () => sendWhatsAppNotification(ev.holidayRef),
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "size-3.5" })
                }
              ) : null
            ]
          },
          `${ev.date}-${i}`
        )) })
      ] }),
      viewMode === "calendar" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        CalendarGrid,
        {
          sessionId: sessionToUse,
          holidays,
          examEntries
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        examEntries.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-blue-200 dark:border-blue-900 bg-blue-50/50 dark:bg-blue-950/20 overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-4 py-3 border-b border-blue-200 dark:border-blue-900", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "size-4 text-blue-600" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-blue-800 dark:text-blue-300 text-sm", children: "Exam Dates" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-blue-100 text-blue-700 border-blue-300 text-xs ml-auto", children: [
              examEntries.length,
              " exam date",
              examEntries.length !== 1 ? "s" : ""
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                className: "w-40 h-7 text-xs",
                placeholder: "Filter by class",
                value: examFilter,
                onChange: (e) => setExamFilter(e.target.value),
                "data-ocid": "calendar.exam_filter_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-blue-50/80 dark:bg-blue-950/30 border-b border-blue-200 dark:border-blue-900", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2 text-left text-xs font-semibold text-blue-700", children: "#" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2 text-left text-xs font-semibold text-blue-700", children: "Date" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2 text-left text-xs font-semibold text-blue-700", children: "Exam Name" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2 text-left text-xs font-semibold text-blue-700", children: "Class" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: filteredExams.map((e, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                className: "border-b border-blue-100 dark:border-blue-900/50 last:border-0 hover:bg-blue-50/40",
                "data-ocid": `calendar.exam.item.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2 text-muted-foreground text-xs", children: i + 1 }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-sm text-foreground", children: formatDateDisplay(e.date) }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2 font-medium text-foreground", children: e.examName }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2 text-muted-foreground text-xs", children: e.className || "All Classes" })
                ]
              },
              e.id
            )) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-4 py-3 border-b border-border bg-muted/20 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "size-4 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-semibold text-foreground text-sm", children: [
              "Holidays & Vacations — ",
              sessionToUse
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "text-xs", children: [
              realHolidayCount,
              " total"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "ml-auto flex gap-1 flex-wrap",
                "data-ocid": "calendar.type_filter",
                children: [
                  "all",
                  "National",
                  "Regional",
                  "School",
                  "Vacation",
                  "Other"
                ].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setTypeFilter(t),
                    className: `px-2 py-1 rounded text-xs font-medium transition-colors ${typeFilter === t ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-muted/80 text-muted-foreground"}`,
                    "data-ocid": `calendar.type_filter.${t.toLowerCase()}`,
                    children: t === "all" ? "All" : t
                  },
                  t
                ))
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-muted/40 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left font-semibold text-foreground", children: "#" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left font-semibold text-foreground", children: "Date" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left font-semibold text-foreground", children: "Name" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left font-semibold text-foreground", children: "Type" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left font-semibold text-foreground", children: "Description" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-center font-semibold text-foreground", children: "Actions" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border bg-orange-50/60 dark:bg-orange-950/10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "td",
                {
                  colSpan: 6,
                  className: "px-4 py-2 text-xs text-orange-700 dark:text-orange-400 font-semibold",
                  children: [
                    "Sundays: ",
                    (calStats == null ? void 0 : calStats.sundayCount) ?? "…",
                    " — automatically non-working days"
                  ]
                }
              ) }),
              isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "td",
                {
                  colSpan: 6,
                  className: "px-4 py-12 text-center text-muted-foreground",
                  "data-ocid": "calendar.loading_state",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "size-5 animate-spin mx-auto mb-2" }),
                    "Loading holidays…"
                  ]
                }
              ) }) : filteredHolidays.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "td",
                {
                  colSpan: 6,
                  className: "px-4 py-12 text-center text-muted-foreground",
                  "data-ocid": "calendar.empty_state",
                  children: typeFilter !== "all" ? `No ${typeFilter} holidays added yet.` : 'No holidays added yet. Click "Add Holiday" to add the first one.'
                }
              ) }) : filteredHolidays.map((h, i) => {
                const cfg = HOLIDAY_TYPE_CONFIG[h.type];
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "tr",
                  {
                    className: "border-b border-border last:border-0 hover:bg-muted/10",
                    "data-ocid": `calendar.holiday.item.${i + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: i + 1 }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-sm text-foreground", children: formatDateDisplay(h.date) }),
                        h.endDate && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                          "→ ",
                          formatDateDisplay(h.endDate)
                        ] })
                      ] }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: `inline-block size-2 rounded-full ${cfg.dot} shrink-0`
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: h.name })
                      ] }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: `text-xs ${cfg.badge}`, children: cfg.label }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground text-xs max-w-[160px] truncate", children: h.description || "—" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Button,
                          {
                            variant: "ghost",
                            size: "icon",
                            className: "size-8",
                            onClick: () => openEdit(h),
                            "data-ocid": `calendar.edit_button.${i + 1}`,
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "size-3.5" })
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Button,
                          {
                            variant: "ghost",
                            size: "icon",
                            className: "size-8 text-destructive hover:text-destructive",
                            onClick: () => setDeleteId(h.id),
                            "data-ocid": `calendar.delete_button.${i + 1}`,
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-4" })
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Button,
                          {
                            variant: "ghost",
                            size: "icon",
                            className: "size-8 text-green-600",
                            onClick: () => sendWhatsAppNotification(h),
                            title: "Send WhatsApp notification",
                            "data-ocid": `calendar.notify_button.${i + 1}`,
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "size-3.5" })
                          }
                        )
                      ] }) })
                    ]
                  },
                  h.id
                );
              })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-blue-200 bg-blue-50/50 dark:bg-blue-950/20 px-4 py-3 text-xs text-blue-700 dark:text-blue-300 flex items-start gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "size-4 shrink-0 mt-0.5 text-blue-500" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Working days" }),
          " = Total days (full session period) − Sundays − Holiday days. Holiday date ranges count every day between start and end date. Holidays are also excluded from staff payroll calculations. Use the ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "End Date" }),
          " field for vacation ranges — all days in that range will be marked on the calendar."
        ] })
      ] })
    ] }),
    formOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
      HolidayFormDialog,
      {
        open: formOpen,
        onClose: () => {
          setFormOpen(false);
          setEditing(null);
        },
        editing
      }
    ),
    examFormOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
      ExamDateFormDialog,
      {
        open: examFormOpen,
        onClose: () => setExamFormOpen(false)
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: !!deleteId, onOpenChange: () => setDeleteId(null), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { "data-ocid": "calendar.delete_dialog", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Delete Holiday?" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "This will permanently remove this holiday from the calendar." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            onClick: () => setDeleteId(null),
            "data-ocid": "calendar.delete_dialog.cancel_button",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "destructive",
            onClick: handleDelete,
            disabled: deleteHoliday.isPending,
            "data-ocid": "calendar.delete_dialog.confirm_button",
            children: deleteHoliday.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "size-4 animate-spin" }) : "Delete"
          }
        )
      ] })
    ] }) })
  ] });
}
export {
  AcademicCalendarPage as default
};
