import { d as useAppStore, r as reactExports, af as useActor, f as useQueryClient, j as jsxRuntimeExports, bc as CalendarClock, B as Button, D as Dialog, g as DialogContent, h as DialogHeader, i as DialogTitle, m as LoaderCircle, L as Label, I as Input, l as DialogFooter, H as ue, cZ as mapBackendSession, b3 as cn, a6 as useSessions, c_ as usePromoteAllClasses, aP as ChevronRight, av as createActor } from "./index-texDnZy1.js";
import { h as Archive, A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-CVTs0dmA.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-DO2xFOdm.js";
import { S as Switch } from "./switch-C8V9sorS.js";
import { P as Plus } from "./plus-CA5Rlt9A.js";
import { C as Copy } from "./copy-BINuwkOu.js";
import { S as Star } from "./star-Bc1LNO36.js";
import { C as CircleCheck } from "./circle-check-DsC-TWN_.js";
import "./index-DsxXKWEK.js";
import "./index-DNk-Tdk1.js";
function SessionCard({
  session,
  onActivate,
  onArchive,
  activatingId
}) {
  const [archiveConfirm, setArchiveConfirm] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "rounded-xl border bg-card p-5 transition-all duration-200",
        session.isActive && "border-primary ring-2 ring-primary/20",
        session.isArchived && "opacity-70 border-dashed"
      ),
      "data-ocid": `sessions.item.${session.name}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: cn(
                  "size-10 rounded-lg flex items-center justify-center shrink-0",
                  session.isActive ? "bg-primary/10" : "bg-muted/60"
                ),
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  CalendarClock,
                  {
                    size: 18,
                    className: session.isActive ? "text-primary" : "text-muted-foreground"
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground text-lg", children: session.name }),
                session.isActive && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "size-1.5 rounded-full bg-emerald-500" }),
                  "Active"
                ] }),
                session.isArchived && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium bg-amber-100 text-amber-700 border border-amber-300 dark:bg-amber-900/30 dark:text-amber-400", children: "Archived" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                "April ",
                session.startYear,
                " – March ",
                session.startYear + 1
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            !session.isActive && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                variant: session.isArchived ? "default" : "outline",
                onClick: () => onActivate(session.id),
                disabled: activatingId === session.id,
                "data-ocid": `sessions.activate.${session.name}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 13, className: "mr-1" }),
                  " Set Active"
                ]
              }
            ),
            !session.isArchived && !session.isActive && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                variant: "ghost",
                className: "text-muted-foreground",
                onClick: () => setArchiveConfirm(true),
                "data-ocid": `sessions.archive_open.${session.name}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Archive, { size: 13, className: "mr-1" }),
                  " Archive"
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialog, { open: archiveConfirm, onOpenChange: setArchiveConfirm, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { "data-ocid": "sessions.archive.dialog", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogTitle, { children: [
              "Archive Session ",
              session.name,
              "?"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogDescription, { children: "Archived sessions are read-only. Only the Super Admin can restore them. This action cannot be undone easily." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { "data-ocid": "sessions.archive.cancel_button", children: "Cancel" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogAction,
              {
                onClick: () => {
                  onArchive(session.id);
                  setArchiveConfirm(false);
                },
                "data-ocid": "sessions.archive.confirm_button",
                children: "Yes, Archive"
              }
            )
          ] })
        ] }) })
      ]
    }
  );
}
function BulkPromote({
  activeSession: _activeSession
}) {
  const { sessions } = useAppStore();
  const { data: backendSessions = [] } = useSessions();
  const allSessionNames = [
    ...new Set(
      [...backendSessions, ...sessions.map((s) => s.name)].filter(Boolean).sort((a, b) => b.localeCompare(a))
    )
  ];
  const [step, setStep] = reactExports.useState("select");
  const [fromSession, setFromSession] = reactExports.useState(
    (_activeSession == null ? void 0 : _activeSession.name) ?? "2024-25"
  );
  const [toSession, setToSession] = reactExports.useState((_activeSession == null ? void 0 : _activeSession.name) ?? "2025-26");
  const [carryBalance, setCarryBalance] = reactExports.useState(true);
  const [carryDiscounts, setCarryDiscounts] = reactExports.useState(true);
  const [carryTransport, setCarryTransport] = reactExports.useState(true);
  const [promotionResult, setPromotionResult] = reactExports.useState(null);
  useQueryClient();
  const promoteAllMutation = usePromoteAllClasses();
  const executePromotion = async () => {
    if (!fromSession || !toSession) return;
    setStep("promoting");
    try {
      const result = await promoteAllMutation.mutateAsync({
        fromSession,
        toSession
      });
      setPromotionResult(result);
      setStep("result");
    } catch (err) {
      ue.error(String(err));
      setStep("select");
    }
  };
  function reset() {
    setStep("select");
    setPromotionResult(null);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-1", children: "Bulk Student Promotion" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-5", children: "Promote all students from one class & session to the next class in a new session." }),
    (step === "select" || step === "preview") && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "From Session" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Select,
            {
              value: fromSession,
              onValueChange: (v) => {
                setFromSession(v);
                setStep("select");
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "sessions.promote.from_session.select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: allSessionNames.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: s, children: s }, s)) })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "To Session (Destination)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Select,
            {
              value: toSession,
              onValueChange: (v) => {
                setToSession(v);
                setStep("select");
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "sessions.promote.to_session.select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: allSessionNames.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: s, children: s }, s)) })
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "Carry Old Balance" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Pending fees carry over to new session" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Switch,
            {
              checked: carryBalance,
              onCheckedChange: setCarryBalance,
              "data-ocid": "sessions.promote.carry_dues.switch"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "Carry Discounts" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Student discounts transfer to new session" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Switch,
            {
              checked: carryDiscounts,
              onCheckedChange: setCarryDiscounts,
              "data-ocid": "sessions.promote.carry_discounts.switch"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "Carry Transport Route" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Bus route assignment carries over" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Switch,
            {
              checked: carryTransport,
              onCheckedChange: setCarryTransport,
              "data-ocid": "sessions.promote.carry_transport.switch"
            }
          )
        ] })
      ] }),
      step === "select" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: executePromotion,
          disabled: !fromSession || !toSession,
          "data-ocid": "sessions.promote.execute_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 14, className: "mr-1" }),
            "Promote All Classes"
          ]
        }
      )
    ] }),
    step === "promoting" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center gap-4 py-8",
        "data-ocid": "sessions.promote.loading_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 32, className: "animate-spin text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "Promoting students… please wait" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            "All classes → next class in ",
            toSession
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full max-w-xs h-1.5 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full bg-primary rounded-full animate-pulse w-3/4" }) })
        ]
      }
    ),
    step === "result" && promotionResult !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "sessions.promote.result", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 rounded-lg bg-emerald-50 border border-emerald-200 p-4 text-center dark:bg-emerald-900/20", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-3xl font-bold text-emerald-700 dark:text-emerald-400", children: promotionResult.totalPromoted }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-emerald-600 dark:text-emerald-500 mt-1", children: "Students promoted" })
        ] }),
        promotionResult.totalFailed > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 rounded-lg bg-destructive/5 border border-destructive/20 p-4 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-3xl font-bold text-destructive", children: promotionResult.totalFailed }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive/80 mt-1", children: "Failed" })
        ] })
      ] }),
      promotionResult.breakdown.some((b) => b.errors.length > 0) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-md border border-destructive/30 bg-destructive/5 p-3 max-h-32 overflow-y-auto space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-destructive mb-1", children: "Errors:" }),
        promotionResult.breakdown.flatMap((b) => b.errors).map((e) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-xs text-destructive",
            children: e
          },
          e.slice(0, 60)
        ))
      ] }),
      promotionResult.totalPromoted > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400",
          "data-ocid": "sessions.promote.success_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 16 }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              "Promotion complete! ",
              promotionResult.totalPromoted,
              " students promoted from session ",
              fromSession,
              " to ",
              toSession,
              "."
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          onClick: reset,
          variant: "outline",
          "data-ocid": "sessions.promote.done_button",
          children: "Promote Another Batch"
        }
      )
    ] })
  ] }) });
}
function SessionsPage() {
  const { sessions, setSessions, setSession, setSessionId, currentSession } = useAppStore();
  const [createOpen, setCreateOpen] = reactExports.useState(false);
  const [form, setForm] = reactExports.useState({ name: "", startDate: "", endDate: "" });
  const [isCreating, setIsCreating] = reactExports.useState(false);
  const [activatingId, setActivatingId] = reactExports.useState(null);
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  const allSessions = sessions;
  const activeSession = allSessions.find((s) => s.isActive);
  async function activateSession(id) {
    if (!actor) {
      ue.error("Backend not available. Please try again.");
      return;
    }
    setActivatingId(id);
    try {
      await actor.setActiveSession(id);
      const confirmedId = await actor.getActiveSessionForced().catch(() => "");
      const resolved = (confirmedId == null ? void 0 : confirmedId.trim()) ?? "";
      if (resolved && resolved !== id) {
        await actor.setActiveSession(id).catch(() => {
        });
      }
      const rawSessions = await actor.getSessions().catch(() => []);
      const sessionsArray = Array.isArray(rawSessions) ? rawSessions : [];
      const mapped = sessionsArray.map(mapBackendSession);
      const updatedMapped = mapped.map((s) => ({
        ...s,
        isActive: s.id === id,
        isArchived: s.id === id ? false : s.isArchived
      }));
      setSessions(updatedMapped);
      const activated = updatedMapped.find((s) => s.id === id);
      if (activated) {
        setSession(activated.name);
        setSessionId(activated.id);
        try {
          sessionStorage.setItem("erpActiveSessionName", activated.name);
        } catch {
        }
      }
      queryClient.invalidateQueries({ queryKey: ["sessions"] });
      queryClient.invalidateQueries({ queryKey: ["active-session-name"] });
      ue.success(`Session ${(activated == null ? void 0 : activated.name) ?? id} is now active`);
    } catch {
      ue.error("Failed to update active session on backend");
    } finally {
      setActivatingId(null);
    }
  }
  function archiveSession(id) {
    setSessions(
      allSessions.map((s) => s.id === id ? { ...s, isArchived: true } : s)
    );
  }
  async function createSession() {
    if (!form.name) return;
    setIsCreating(true);
    try {
      if (!actor) {
        ue.error("Backend not available. Please try again.");
        setIsCreating(false);
        return;
      }
      await actor.createSession(
        form.name,
        form.startDate || "",
        form.endDate || ""
      );
      const rawSessions = await actor.getSessions().catch(() => []);
      const sessionsArray = Array.isArray(rawSessions) ? rawSessions : [];
      const mapped = sessionsArray.map(mapBackendSession);
      setSessions(mapped);
      ue.success(`Session ${form.name} created successfully!`);
      setCreateOpen(false);
      setForm({ name: "", startDate: "", endDate: "" });
    } catch (err) {
      ue.error(String(err));
    } finally {
      setIsCreating(false);
    }
  }
  const sorted = [...allSessions].sort((a, b) => b.startYear - a.startYear);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col h-full min-h-0", "data-ocid": "sessions.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b px-6 py-4 flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-9 rounded-lg bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarClock, { className: "size-5 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "Sessions" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
            "Manage academic sessions · Active:",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-semibold", children: (activeSession == null ? void 0 : activeSession.name) ?? "None" }),
            " ",
            "· Viewing:",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold", children: currentSession })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          onClick: () => setCreateOpen(true),
          "data-ocid": "sessions.create_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 14, className: "mr-1.5" }),
            " New Session"
          ]
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-auto bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-muted/40 border border-border px-4 py-3 text-sm text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: "Historical Data:" }),
        " ",
        "Sessions from 2019-20 onwards are preserved. Archived sessions can be re-activated at any time using the ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Set Active" }),
        " ",
        "button. All session data is preserved and editable after re-activation."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground", children: "All Sessions" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-3", children: sorted.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          SessionCard,
          {
            session: s,
            onActivate: activateSession,
            onArchive: archiveSession,
            activatingId
          },
          s.id
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground", children: "Bulk Student Promotion" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(BulkPromote, { activeSession })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: createOpen,
        onOpenChange: (open) => {
          if (!isCreating) setCreateOpen(open);
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { "data-ocid": "sessions.create.dialog", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Create New Session" }) }),
          isCreating ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex flex-col items-center gap-4 py-8",
              "data-ocid": "sessions.create.loading_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-14 rounded-full bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { size: 22, className: "text-primary" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    LoaderCircle,
                    {
                      size: 48,
                      className: "animate-spin text-primary absolute inset-0 -m-1"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Creating session and copying data…" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Copying fee plans, timetables, exam configs & teacher assignments" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full max-w-xs space-y-2", children: [
                  "Fee plans",
                  "Timetables",
                  "Exam configurations",
                  "Teacher assignments"
                ].map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-center gap-2.5 text-xs text-muted-foreground",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        LoaderCircle,
                        {
                          size: 11,
                          className: "animate-spin text-primary shrink-0",
                          style: { animationDelay: `${i * 150}ms` }
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                        "Copying ",
                        item,
                        "…"
                      ] })
                    ]
                  },
                  item
                )) })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Session Name (YYYY-YY format)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  value: form.name,
                  onChange: (e) => setForm((f) => ({ ...f, name: e.target.value })),
                  placeholder: "e.g. 2026-27",
                  "data-ocid": "sessions.create.name.input"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Use format like 2026-27 for the academic year" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Start Date" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    type: "date",
                    value: form.startDate,
                    onChange: (e) => setForm((f) => ({ ...f, startDate: e.target.value })),
                    "data-ocid": "sessions.create.start.input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "End Date" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    type: "date",
                    value: form.endDate,
                    onChange: (e) => setForm((f) => ({ ...f, endDate: e.target.value })),
                    "data-ocid": "sessions.create.end.input"
                  }
                )
              ] })
            ] }),
            allSessions.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-primary/5 border border-primary/20 px-3 py-2.5 flex items-start gap-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { size: 14, className: "text-primary mt-0.5 shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: "Auto-copy enabled." }),
                " ",
                "Fee plans, timetables, exam configs, and teacher assignments will be copied from the most recent session."
              ] })
            ] })
          ] }),
          !isCreating && /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                onClick: () => setCreateOpen(false),
                "data-ocid": "sessions.create.cancel_button",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                onClick: createSession,
                disabled: !form.name,
                "data-ocid": "sessions.create.submit_button",
                children: "Create Session"
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
export {
  SessionsPage as default
};
