import { d as useAppStore, j as jsxRuntimeExports, bA as CalendarDays, eM as useGetPendingLeaves, eN as useGetLeaveApplications, eO as useApproveLeave, eP as useRejectLeave, m as LoaderCircle, bk as ClipboardList, eQ as useApplyForLeave, eR as useGetLeavesByStaff, r as reactExports, L as Label, B as Button, H as ue } from "./index-texDnZy1.js";
import { C as Card, a as CardHeader, b as CardTitle, c as CardContent } from "./card-DyB4-Wf0.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-BIMW7n3K.js";
import { T as Textarea } from "./textarea-DQ_qmlIz.js";
import { C as CircleCheck } from "./circle-check-DsC-TWN_.js";
import { C as CircleX } from "./circle-x-CYaxItkK.js";
import { C as Clock } from "./clock-BG607Vod.js";
import "./index-DsxXKWEK.js";
const STATUS_COLORS = {
  Pending: "bg-amber-100 text-amber-700 border-amber-200",
  Approved: "bg-emerald-100 text-emerald-700 border-emerald-200",
  Rejected: "bg-red-100 text-red-700 border-red-200"
};
const STATUS_ICONS = {
  Pending: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3 w-3" }),
  Approved: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3 w-3" }),
  Rejected: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-3 w-3" })
};
function getStatusKey(status) {
  if (status && typeof status === "object") {
    if ("Pending" in status) return "Pending";
    if ("Approved" in status) return "Approved";
    if ("Rejected" in status) return "Rejected";
  }
  if (typeof status === "string") {
    if (status === "Pending" || status === "Approved" || status === "Rejected")
      return status;
  }
  return "Pending";
}
function StatusBadge({ status }) {
  const key = getStatusKey(status);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: `inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-xs font-medium ${STATUS_COLORS[key]}`,
      children: [
        STATUS_ICONS[key],
        key
      ]
    }
  );
}
function LeaveRow({
  leave,
  index,
  showActions,
  onApprove,
  onReject
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col sm:flex-row sm:items-center gap-3 p-4 rounded-lg border border-border bg-card hover:bg-muted/20 transition-smooth",
      "data-ocid": `staff_leave.item.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-sm text-foreground", children: leave.staffName }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: leave.status })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "h-3 w-3 inline mr-1" }),
            leave.startDate,
            " → ",
            leave.endDate
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground/80 leading-snug", children: leave.reason })
        ] }),
        showActions && getStatusKey(leave.status) === "Pending" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              variant: "outline",
              className: "h-8 text-xs text-emerald-700 border-emerald-200 hover:bg-emerald-50",
              onClick: () => onApprove == null ? void 0 : onApprove(leave.id),
              "data-ocid": `staff_leave.approve_button.${index}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3.5 w-3.5 mr-1" }),
                "Approve"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              variant: "outline",
              className: "h-8 text-xs text-red-700 border-red-200 hover:bg-red-50",
              onClick: () => onReject == null ? void 0 : onReject(leave.id),
              "data-ocid": `staff_leave.reject_button.${index}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-3.5 w-3.5 mr-1" }),
                "Reject"
              ]
            }
          )
        ] })
      ]
    }
  );
}
function AdminLeaveView() {
  var _a, _b, _c, _d;
  const pendingLeaves = useGetPendingLeaves();
  const allLeaves = useGetLeaveApplications();
  const approveMutation = useApproveLeave();
  const rejectMutation = useRejectLeave();
  async function handleApprove(id) {
    try {
      await approveMutation.mutateAsync(BigInt(id));
      ue.success("Leave approved");
    } catch {
      ue.error("Failed to approve leave");
    }
  }
  async function handleReject(id) {
    try {
      await rejectMutation.mutateAsync(BigInt(id));
      ue.success("Leave rejected");
    } catch {
      ue.error("Failed to reject leave");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "pending", "data-ocid": "staff_leave.admin.tabs", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsTrigger, { value: "pending", "data-ocid": "staff_leave.pending.tab", children: [
        "Pending",
        (((_a = pendingLeaves.data) == null ? void 0 : _a.length) ?? 0) > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1.5 inline-flex h-4 w-4 items-center justify-center rounded-full bg-amber-100 text-amber-700 text-[10px] font-semibold", children: (_b = pendingLeaves.data) == null ? void 0 : _b.length })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "all", "data-ocid": "staff_leave.all.tab", children: "All Leaves" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "pending", children: pendingLeaves.isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex items-center justify-center py-10",
        "data-ocid": "staff_leave.loading_state",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-5 w-5 animate-spin text-primary" })
      }
    ) : (((_c = pendingLeaves.data) == null ? void 0 : _c.length) ?? 0) === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl border-2 border-dashed border-border py-12 text-center",
        "data-ocid": "staff_leave.pending.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "h-8 w-8 mx-auto mb-2 text-muted-foreground/30" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No pending leave requests" })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: pendingLeaves.data.map((leave, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      LeaveRow,
      {
        leave,
        index: i + 1,
        showActions: true,
        onApprove: handleApprove,
        onReject: handleReject
      },
      String(leave.id)
    )) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "all", children: allLeaves.isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex items-center justify-center py-10",
        "data-ocid": "staff_leave.all.loading_state",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-5 w-5 animate-spin text-primary" })
      }
    ) : (((_d = allLeaves.data) == null ? void 0 : _d.length) ?? 0) === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl border-2 border-dashed border-border py-12 text-center",
        "data-ocid": "staff_leave.all.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "h-8 w-8 mx-auto mb-2 text-muted-foreground/30" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No leave records found" })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: allLeaves.data.map((leave, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(LeaveRow, { leave, index: i + 1 }, String(leave.id))) }) })
  ] });
}
function StaffLeaveView() {
  var _a;
  const currentUser = useAppStore((s) => s.currentUser);
  const staffId = (currentUser == null ? void 0 : currentUser.staffId) ?? "";
  const staffName = (currentUser == null ? void 0 : currentUser.name) ?? "";
  const applyMutation = useApplyForLeave();
  const myLeaves = useGetLeavesByStaff(staffId);
  const [startDate, setStartDate] = reactExports.useState("");
  const [endDate, setEndDate] = reactExports.useState("");
  const [reason, setReason] = reactExports.useState("");
  async function handleApply() {
    if (!startDate || !endDate || !reason.trim()) {
      ue.error("All fields are required");
      return;
    }
    if (startDate > endDate) {
      ue.error("End date must be after start date");
      return;
    }
    try {
      await applyMutation.mutateAsync({
        staffId,
        staffName,
        startDate,
        endDate,
        reason: reason.trim()
      });
      ue.success("Leave application submitted");
      setStartDate("");
      setEndDate("");
      setReason("");
    } catch {
      ue.error("Failed to submit leave application");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { "data-ocid": "staff_leave.apply_form", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "h-4 w-4 text-primary" }),
        "Apply for Leave"
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "leave-start", children: "Start Date" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "leave-start",
                type: "date",
                value: startDate,
                onChange: (e) => setStartDate(e.target.value),
                className: "w-full h-9 rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                "data-ocid": "staff_leave.start_date.input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "leave-end", children: "End Date" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "leave-end",
                type: "date",
                value: endDate,
                onChange: (e) => setEndDate(e.target.value),
                className: "w-full h-9 rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                "data-ocid": "staff_leave.end_date.input"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "leave-reason", children: "Reason" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Textarea,
            {
              id: "leave-reason",
              value: reason,
              onChange: (e) => setReason(e.target.value),
              placeholder: "Reason for leave...",
              rows: 3,
              "data-ocid": "staff_leave.reason.textarea"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: handleApply,
            disabled: applyMutation.isPending,
            "data-ocid": "staff_leave.submit_button",
            children: applyMutation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 mr-1.5 animate-spin" }),
              "Submitting…"
            ] }) : "Submit Application"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm text-foreground", children: "My Leave History" }),
      myLeaves.isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "flex items-center justify-center py-8",
          "data-ocid": "staff_leave.history.loading_state",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-5 w-5 animate-spin text-primary" })
        }
      ) : (((_a = myLeaves.data) == null ? void 0 : _a.length) ?? 0) === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-xl border-2 border-dashed border-border py-10 text-center",
          "data-ocid": "staff_leave.history.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "h-7 w-7 mx-auto mb-2 text-muted-foreground/30" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No leave records yet" })
          ]
        }
      ) : myLeaves.data.map((leave, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(LeaveRow, { leave, index: i + 1 }, String(leave.id)))
    ] })
  ] });
}
function StaffLeavePage() {
  const currentRole = useAppStore((s) => s.currentRole);
  const isAdmin = currentRole === "Admin" || currentRole === "SuperAdmin";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 space-y-6 max-w-4xl mx-auto",
      "data-ocid": "staff_leave.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "h-5 w-5 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-semibold text-foreground", children: "Staff Leave" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: isAdmin ? "Review and manage staff leave requests" : "Apply for leave and track your applications" })
          ] })
        ] }),
        isAdmin ? /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLeaveView, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(StaffLeaveView, {})
      ]
    }
  );
}
export {
  StaffLeavePage as default
};
