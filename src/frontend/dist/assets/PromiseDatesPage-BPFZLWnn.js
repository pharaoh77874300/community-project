import { al as createLucideIcon, r as reactExports, bq as useListPromiseDates, c9 as useUpdatePromiseDateStatus, ca as useDeletePromiseDate, j as jsxRuntimeExports, bn as CalendarClock, B as Button, be as cn, I as Input, Z as X, s as LoaderCircle, bW as formatCurrency, a8 as formatDate, D as Dialog, g as DialogContent, h as DialogHeader, i as DialogTitle, q as DialogFooter, P as ue, A as Badge, af as useStudents, eD as useSavePromiseDate, d as useAppStore, L as Label, cb as useReschedulePromiseDate } from "./index-D5jqn-US.js";
import { T as Textarea } from "./textarea-BfIWG4tg.js";
import { P as Plus } from "./plus-D45ZDki0.js";
import { C as Clock } from "./clock-CKr5P-PI.js";
import { T as TriangleAlert } from "./triangle-alert-KLqPjQv6.js";
import { C as CircleCheck } from "./circle-check-BBWVcev3.js";
import { T as Trash2 } from "./trash-2-BvtwxIxJ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "14sxne" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16", key: "1hlbsb" }],
  ["path", { d: "M16 16h5v5", key: "ccwih5" }]
];
const RefreshCcw = createLucideIcon("refresh-ccw", __iconNode);
const STATUS_CONFIG = {
  pending: {
    label: "Pending",
    className: "bg-amber-100 text-amber-800 border-amber-200"
  },
  fulfilled: {
    label: "Paid",
    className: "bg-emerald-100 text-emerald-800 border-emerald-200"
  },
  overdue: {
    label: "Overdue",
    className: "bg-red-100 text-red-800 border-red-200"
  },
  rescheduled: {
    label: "Rescheduled",
    className: "bg-blue-100 text-blue-800 border-blue-200"
  }
};
function StatusBadge({ status }) {
  const cfg = STATUS_CONFIG[status];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Badge,
    {
      variant: "outline",
      className: cn("text-[11px] font-semibold border", cfg.className),
      children: cfg.label
    }
  );
}
function AddPromiseDialog({
  onClose
}) {
  const { data: students = [] } = useStudents();
  const savePromise = useSavePromiseDate();
  const currentUser = useAppStore((s) => s.currentUser);
  const [studentSearch, setStudentSearch] = reactExports.useState("");
  const [selectedStudentId, setSelectedStudentId] = reactExports.useState("");
  const [amount, setAmount] = reactExports.useState("");
  const [promisedDate, setPromisedDate] = reactExports.useState("");
  const [note, setNote] = reactExports.useState("");
  const [isSaving, setIsSaving] = reactExports.useState(false);
  const [formError, setFormError] = reactExports.useState("");
  const filteredStudents = reactExports.useMemo(() => {
    if (!studentSearch) return students.slice(0, 10);
    const q = studentSearch.toLowerCase();
    return students.filter(
      (s) => s.fullName.toLowerCase().includes(q) || s.admNo.toLowerCase().includes(q) || s.fatherMobile.includes(q)
    ).slice(0, 10);
  }, [students, studentSearch]);
  const selectedStudent = students.find((s) => s.id === selectedStudentId);
  function toISODate(ddmmyyyy) {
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
        createdBy: (currentUser == null ? void 0 : currentUser.fullName) ?? "Admin"
      });
      ue.success(`Promise date saved for ${s.fullName}`);
      onClose();
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : "Failed to save promise date."
      );
    } finally {
      setIsSaving(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: true, onOpenChange: onClose, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { style: { zIndex: 9999 }, "data-ocid": "promise.add.dialog", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarClock, { size: 18, className: "text-primary" }),
      " Record Promise Date"
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Student *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: "Search by name, adm no, or mobile…",
            value: studentSearch,
            onChange: (e) => {
              setStudentSearch(e.target.value);
              setSelectedStudentId("");
            },
            "data-ocid": "promise.student.search_input"
          }
        ),
        studentSearch && filteredStudents.length > 0 && !selectedStudent && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border border-border rounded-md bg-card shadow-md max-h-44 overflow-y-auto", children: filteredStudents.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "w-full text-left px-3 py-2 text-sm hover:bg-muted/40 transition-colors flex items-center justify-between",
            onClick: () => {
              setSelectedStudentId(s.id);
              setStudentSearch(s.fullName);
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: s.fullName }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                s.admNo,
                " · ",
                s.classLevel
              ] })
            ]
          },
          s.id
        )) }),
        selectedStudent && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-emerald-600 font-medium", children: [
          "✓ ",
          selectedStudent.fullName,
          " — ",
          selectedStudent.classLevel,
          " ·",
          " ",
          "Adm: ",
          selectedStudent.admNo
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "promise-amount", children: "Amount (INR) *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "promise-amount",
              type: "number",
              min: "1",
              placeholder: "e.g. 5000",
              value: amount,
              onChange: (e) => setAmount(e.target.value),
              "data-ocid": "promise.amount.input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "promise-date", children: "Promised Date (dd/mm/yyyy) *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "promise-date",
              placeholder: "e.g. 15/07/2025",
              value: promisedDate,
              onChange: (e) => setPromisedDate(e.target.value),
              "data-ocid": "promise.date.input"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "promise-note", children: "Note" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Textarea,
          {
            id: "promise-note",
            placeholder: "e.g. Parent called, will pay after salary on 15th…",
            rows: 2,
            value: note,
            onChange: (e) => setNote(e.target.value),
            "data-ocid": "promise.note.textarea"
          }
        )
      ] }),
      formError && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: "text-xs text-destructive bg-destructive/10 rounded-md px-3 py-2 border border-destructive/20",
          "data-ocid": "promise.form.error_state",
          children: formError
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "outline",
          onClick: onClose,
          disabled: isSaving,
          "data-ocid": "promise.add.cancel_button",
          children: "Cancel"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: handleSave,
          disabled: isSaving,
          "data-ocid": "promise.add.submit_button",
          children: [
            isSaving ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 14, className: "animate-spin mr-1.5" }) : null,
            "Save Promise"
          ]
        }
      )
    ] })
  ] }) });
}
function RescheduleDialog({
  promise,
  onClose
}) {
  const reschedule = useReschedulePromiseDate();
  const [newDate, setNewDate] = reactExports.useState("");
  const [reason, setReason] = reactExports.useState("");
  const [isSaving, setIsSaving] = reactExports.useState(false);
  function toISODate(ddmmyyyy) {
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
        reason: reason.trim() || "Rescheduled by staff"
      });
      ue.success("Promise date rescheduled.");
      onClose();
    } catch (err) {
      ue.error(err instanceof Error ? err.message : "Failed to reschedule.");
    } finally {
      setIsSaving(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: true, onOpenChange: onClose, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      style: { zIndex: 9999 },
      "data-ocid": "promise.reschedule.dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCcw, { size: 16, className: "text-blue-600" }),
          " Reschedule —",
          " ",
          promise.studentName
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
            "Current promised date:",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: formatDate(promise.promisedDate) }),
            " ",
            "· Amount:",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: formatCurrency(promise.amount) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "reschedule-date", children: "New Promised Date (dd/mm/yyyy) *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "reschedule-date",
                placeholder: "e.g. 25/07/2025",
                value: newDate,
                onChange: (e) => setNewDate(e.target.value),
                "data-ocid": "promise.reschedule.date.input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "reschedule-reason", children: "Reason" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "reschedule-reason",
                placeholder: "e.g. Parent requested delay",
                value: reason,
                onChange: (e) => setReason(e.target.value),
                "data-ocid": "promise.reschedule.reason.input"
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
              "data-ocid": "promise.reschedule.cancel_button",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: handleReschedule,
              disabled: isSaving || !newDate,
              "data-ocid": "promise.reschedule.confirm_button",
              children: [
                isSaving ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 14, className: "animate-spin mr-1.5" }) : null,
                "Reschedule"
              ]
            }
          )
        ] })
      ]
    }
  ) });
}
function PromiseDatesPage() {
  const [tab, setTab] = reactExports.useState(
    "all"
  );
  const [addOpen, setAddOpen] = reactExports.useState(false);
  const [rescheduleTarget, setRescheduleTarget] = reactExports.useState(
    null
  );
  const [deleteTarget, setDeleteTarget] = reactExports.useState(null);
  const [search, setSearch] = reactExports.useState("");
  const { data: all = [], isLoading } = useListPromiseDates("all");
  const todayStr = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
  const overdue = reactExports.useMemo(
    () => all.filter((p) => p.status === "pending" && p.promisedDate < todayStr),
    [all, todayStr]
  );
  const updateStatus = useUpdatePromiseDateStatus();
  const deletePromise = useDeletePromiseDate();
  const displayed = reactExports.useMemo(() => {
    let items = tab === "overdue" ? overdue : tab === "pending" ? all.filter((p) => p.status === "pending") : tab === "fulfilled" ? all.filter((p) => p.status === "fulfilled") : all;
    if (search) {
      const q = search.toLowerCase();
      items = items.filter(
        (p) => p.studentName.toLowerCase().includes(q) || p.className.toLowerCase().includes(q)
      );
    }
    return items;
  }, [tab, all, overdue, search]);
  async function markFulfilled(p) {
    try {
      await updateStatus.mutateAsync({ id: p.id, status: "fulfilled" });
      ue.success(`Marked as paid: ${p.studentName}`);
    } catch (err) {
      ue.error(err instanceof Error ? err.message : "Failed to update.");
    }
  }
  async function confirmDelete(p) {
    try {
      await deletePromise.mutateAsync(p.id);
      ue.success("Promise date deleted.");
      setDeleteTarget(null);
    } catch (err) {
      ue.error(
        err instanceof Error ? err.message : "Failed to delete promise."
      );
    }
  }
  const overdueCount = overdue.length;
  const pendingCount = all.filter((p) => p.status === "pending").length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "promise_dates.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between flex-wrap gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-xl font-bold font-display text-foreground flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarClock, { size: 22, className: "text-primary" }),
          "Promise Dates"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Track promised fee payment dates from parents. Auto-detect overdue promises." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { onClick: () => setAddOpen(true), "data-ocid": "promise.add_button", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 15, className: "mr-1.5" }),
        " Add Promise"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3", children: [
      {
        label: "Total",
        value: all.length,
        icon: CalendarClock,
        color: "text-foreground"
      },
      {
        label: "Pending",
        value: pendingCount,
        icon: Clock,
        color: "text-amber-600"
      },
      {
        label: "Overdue",
        value: overdueCount,
        icon: TriangleAlert,
        color: "text-destructive"
      },
      {
        label: "Paid",
        value: all.filter((p) => p.status === "fulfilled").length,
        icon: CircleCheck,
        color: "text-emerald-600"
      }
    ].map(({ label, value, icon: Icon, color }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card border border-border rounded-xl p-4 flex items-center gap-3",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 22, className: color }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold font-display text-foreground", children: value }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: label })
          ] })
        ]
      },
      label
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3 flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "flex gap-1 bg-muted/40 rounded-lg p-1",
          role: "tablist",
          "aria-label": "Filter",
          children: [
            { id: "all", label: "All" },
            { id: "pending", label: "Pending" },
            { id: "overdue", label: "Overdue" },
            { id: "fulfilled", label: "Paid" }
          ].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": tab === t.id,
              onClick: () => setTab(t.id),
              className: cn(
                "px-3 py-1.5 text-xs font-medium rounded-md transition-colors",
                tab === t.id ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
              ),
              "data-ocid": `promise.filter.${t.id}`,
              children: [
                t.label,
                t.id === "overdue" && overdueCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1.5 bg-destructive text-destructive-foreground rounded-full px-1.5 py-0.5 text-[10px] font-bold", children: overdueCount })
              ]
            },
            t.id
          ))
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: "Search student or class…",
            value: search,
            onChange: (e) => setSearch(e.target.value),
            className: "h-8 text-xs w-52 pl-2 pr-8",
            "data-ocid": "promise.search_input"
          }
        ),
        search && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground",
            onClick: () => setSearch(""),
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 12 })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg border border-border overflow-hidden bg-card", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center justify-center py-16 text-muted-foreground",
        "data-ocid": "promise_dates.loading_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 22, className: "animate-spin mr-2" }),
          " Loading promise dates…"
        ]
      }
    ) : displayed.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "py-16 text-center text-sm text-muted-foreground",
        "data-ocid": "promise_dates.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            CalendarClock,
            {
              size: 40,
              className: "mx-auto mb-3 text-muted-foreground/30"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: "No promise dates found." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs", children: "Click “Add Promise” to record a parent’s promised payment date." })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/40", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-semibold text-muted-foreground", children: "Student" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-semibold text-muted-foreground", children: "Class" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-semibold text-muted-foreground", children: "Amount" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-semibold text-muted-foreground", children: "Promised Date" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-semibold text-muted-foreground", children: "Status" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-semibold text-muted-foreground", children: "Note" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 font-semibold text-muted-foreground", children: "Actions" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: displayed.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "tr",
        {
          className: cn(
            "border-b border-border last:border-0 hover:bg-muted/20 transition-colors",
            p.status === "overdue" && "bg-red-50/40"
          ),
          "data-ocid": `promise_dates.item.${i + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: p.studentName }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                "By: ",
                p.createdBy
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: p.className }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-semibold text-foreground", children: formatCurrency(p.amount) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: cn(
                    "font-medium",
                    p.status === "overdue" && "text-destructive"
                  ),
                  children: formatDate(p.promisedDate)
                }
              ),
              p.rescheduleHistory.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-muted-foreground", children: [
                "Rescheduled ",
                p.rescheduleHistory.length,
                "x"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: p.status }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs text-muted-foreground max-w-[160px] truncate", children: p.note || "—" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-1", children: [
              p.status !== "fulfilled" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "ghost",
                  size: "sm",
                  className: "h-7 text-xs text-emerald-700 hover:text-emerald-800 hover:bg-emerald-50",
                  onClick: () => markFulfilled(p),
                  "data-ocid": `promise_dates.mark_paid.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 13, className: "mr-1" }),
                    " Mark Paid"
                  ]
                }
              ),
              p.status !== "fulfilled" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "ghost",
                  size: "sm",
                  className: "h-7 text-xs",
                  onClick: () => setRescheduleTarget(p),
                  "data-ocid": `promise_dates.reschedule.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCcw, { size: 12, className: "mr-1" }),
                    " Reschedule"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "ghost",
                  size: "icon",
                  className: "h-7 w-7 text-destructive hover:text-destructive",
                  onClick: () => setDeleteTarget(p),
                  "data-ocid": `promise_dates.delete_button.${i + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 13 })
                }
              )
            ] }) })
          ]
        },
        p.id
      )) })
    ] }) }),
    addOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(AddPromiseDialog, { onClose: () => setAddOpen(false) }),
    rescheduleTarget && /* @__PURE__ */ jsxRuntimeExports.jsx(
      RescheduleDialog,
      {
        promise: rescheduleTarget,
        onClose: () => setRescheduleTarget(null)
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: !!deleteTarget,
        onOpenChange: (open) => {
          if (!open) setDeleteTarget(null);
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          DialogContent,
          {
            style: { zIndex: 9999 },
            "data-ocid": "promise_dates.delete.dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "text-destructive", children: "Delete Promise?" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground py-2", children: [
                "Remove promise record for",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: deleteTarget == null ? void 0 : deleteTarget.studentName }),
                " (",
                deleteTarget ? formatCurrency(deleteTarget.amount) : "",
                " on",
                " ",
                deleteTarget ? formatDate(deleteTarget.promisedDate) : "",
                ")?"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    onClick: () => setDeleteTarget(null),
                    "data-ocid": "promise_dates.delete.cancel_button",
                    children: "Cancel"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "destructive",
                    onClick: () => deleteTarget && confirmDelete(deleteTarget),
                    disabled: deletePromise.isPending,
                    "data-ocid": "promise_dates.delete.confirm_button",
                    children: [
                      deletePromise.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 14, className: "animate-spin mr-1.5" }) : null,
                      "Delete"
                    ]
                  }
                )
              ] })
            ]
          }
        )
      }
    )
  ] });
}
export {
  PromiseDatesPage as default
};
