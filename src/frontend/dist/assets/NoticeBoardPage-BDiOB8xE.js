import { d as useAppStore, eH as useGetAllNotices, eI as useGetNoticesForClass, eJ as usePostNotice, eK as useDeleteNotice, r as reactExports, j as jsxRuntimeExports, eL as BellRing, B as Button, L as Label, I as Input, m as LoaderCircle, H as ue, aD as Bus, G as GraduationCap } from "./index-texDnZy1.js";
import { C as Card, a as CardHeader, b as CardTitle, c as CardContent } from "./card-DyB4-Wf0.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-DO2xFOdm.js";
import { T as Textarea } from "./textarea-DQ_qmlIz.js";
import { P as Plus } from "./plus-CA5Rlt9A.js";
import { T as Trash2 } from "./trash-2-bka2WtUb.js";
import { S as School } from "./school-BgT3tB8Q.js";
import "./index-DsxXKWEK.js";
import "./index-DNk-Tdk1.js";
const SCOPE_LABELS = {
  SchoolWide: "School-Wide",
  ClassSpecific: "Class-Specific",
  RouteWise: "Route-Wise"
};
const SCOPE_COLORS = {
  SchoolWide: "bg-blue-100 text-blue-700 border-blue-200",
  ClassSpecific: "bg-emerald-100 text-emerald-700 border-emerald-200",
  RouteWise: "bg-orange-100 text-orange-700 border-orange-200"
};
const SCOPE_ICONS = {
  SchoolWide: /* @__PURE__ */ jsxRuntimeExports.jsx(School, { className: "h-3 w-3" }),
  ClassSpecific: /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "h-3 w-3" }),
  RouteWise: /* @__PURE__ */ jsxRuntimeExports.jsx(Bus, { className: "h-3 w-3" })
};
function getScopeKey(scope) {
  if (scope && typeof scope === "object") {
    if ("SchoolWide" in scope) return "SchoolWide";
    if ("ClassSpecific" in scope) return "ClassSpecific";
    if ("RouteWise" in scope) return "RouteWise";
  }
  return "SchoolWide";
}
function formatNoticeDate(createdAt) {
  try {
    return new Date(Number(createdAt) / 1e6).toLocaleDateString("en-IN");
  } catch {
    return "";
  }
}
function ScopeBadge({ scope }) {
  const key = getScopeKey(scope);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: `inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-xs font-medium ${SCOPE_COLORS[key]}`,
      children: [
        SCOPE_ICONS[key],
        SCOPE_LABELS[key]
      ]
    }
  );
}
function NoticeCard({ notice, canDelete, onDelete, index }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Card,
    {
      className: "border border-border bg-card hover:shadow-md transition-smooth",
      "data-ocid": `notice_board.item.${index}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground text-sm leading-snug", children: notice.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ScopeBadge, { scope: notice.scope })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: notice.content }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-xs text-muted-foreground pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: notice.postedBy }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "·" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatNoticeDate(notice.createdAt) })
          ] })
        ] }),
        canDelete && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            "aria-label": "Delete notice",
            onClick: () => onDelete(notice.id),
            className: "p-1.5 rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth shrink-0",
            "data-ocid": `notice_board.delete_button.${index}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4" })
          }
        )
      ] }) })
    }
  );
}
function NoticeBoardPage() {
  const currentRole = useAppStore((s) => s.currentRole);
  const currentUser = useAppStore((s) => s.currentUser);
  const isAdmin = currentRole === "Admin" || currentRole === "SuperAdmin" || currentRole === "Accountant";
  const isTeacher = currentRole === "Teacher";
  const isReadOnly = currentRole === "Parent" || currentRole === "Student";
  const classId = (currentUser == null ? void 0 : currentUser.classId) ?? "";
  const allNotices = useGetAllNotices();
  const classNotices = useGetNoticesForClass(isTeacher ? classId : "");
  const postNoticeMutation = usePostNotice();
  const deleteNoticeMutation = useDeleteNotice();
  const notices = isAdmin ? allNotices.data ?? [] : isTeacher ? classNotices.data ?? [] : allNotices.data ?? [];
  const isLoading = isAdmin ? allNotices.isLoading : isTeacher ? classNotices.isLoading : allNotices.isLoading;
  const [title, setTitle] = reactExports.useState("");
  const [content, setContent] = reactExports.useState("");
  const [scope, setScope] = reactExports.useState("SchoolWide");
  const [targetClassId, setTargetClassId] = reactExports.useState("");
  const [targetRouteId, setTargetRouteId] = reactExports.useState("");
  const [showForm, setShowForm] = reactExports.useState(false);
  const canPost = isAdmin || isTeacher;
  async function handlePost() {
    if (!title.trim() || !content.trim()) {
      ue.error("Title and content are required");
      return;
    }
    if (scope === "ClassSpecific" && !targetClassId.trim()) {
      ue.error("Please enter a class ID");
      return;
    }
    if (scope === "RouteWise" && !targetRouteId.trim()) {
      ue.error("Please enter a route ID");
      return;
    }
    const postedByName = (currentUser == null ? void 0 : currentUser.name) ?? currentRole ?? "Staff";
    const scopeValue = scope === "ClassSpecific" ? targetClassId.trim() : scope === "RouteWise" ? targetRouteId.trim() : "";
    try {
      await postNoticeMutation.mutateAsync({
        title: title.trim(),
        content: content.trim(),
        scopeType: scope,
        scopeValue,
        postedBy: postedByName,
        postedByRole: currentRole ?? "Staff"
      });
      ue.success("Notice posted successfully");
      setTitle("");
      setContent("");
      setScope("SchoolWide");
      setTargetClassId("");
      setTargetRouteId("");
      setShowForm(false);
    } catch {
      ue.error("Failed to post notice");
    }
  }
  async function handleDelete(id) {
    try {
      await deleteNoticeMutation.mutateAsync(BigInt(id));
      ue.success("Notice deleted");
    } catch {
      ue.error("Failed to delete notice");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 space-y-6 max-w-4xl mx-auto",
      "data-ocid": "notice_board.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BellRing, { className: "h-5 w-5 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-semibold text-foreground", children: "Notice Board" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: isReadOnly ? "View school notices and announcements" : "Post and manage school notices" })
            ] })
          ] }),
          canPost && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: () => setShowForm((v) => !v),
              "data-ocid": "notice_board.open_modal_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4 mr-1.5" }),
                "Post Notice"
              ]
            }
          )
        ] }),
        canPost && showForm && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "border-primary/30 bg-primary/5",
            "data-ocid": "notice_board.post_form",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-sm", children: "New Notice" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "notice-title", children: "Title" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "notice-title",
                      value: title,
                      onChange: (e) => setTitle(e.target.value),
                      placeholder: "Notice title",
                      "data-ocid": "notice_board.title.input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "notice-content", children: "Content" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Textarea,
                    {
                      id: "notice-content",
                      value: content,
                      onChange: (e) => setContent(e.target.value),
                      placeholder: "Write the notice content here...",
                      rows: 3,
                      "data-ocid": "notice_board.content.textarea"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 gap-4 sm:grid-cols-2", children: [
                  isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Scope" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Select,
                      {
                        value: scope,
                        onValueChange: (v) => setScope(v),
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "notice_board.scope.select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select scope" }) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "SchoolWide", children: "School-Wide" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "ClassSpecific", children: "Class-Specific" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "RouteWise", children: "Route-Wise" })
                          ] })
                        ]
                      }
                    )
                  ] }),
                  scope === "ClassSpecific" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "target-class", children: "Class ID" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "target-class",
                        value: targetClassId,
                        onChange: (e) => setTargetClassId(e.target.value),
                        placeholder: "e.g. Class1-A",
                        "data-ocid": "notice_board.class_id.input"
                      }
                    )
                  ] }),
                  scope === "RouteWise" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "target-route", children: "Route ID" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "target-route",
                        value: targetRouteId,
                        onChange: (e) => setTargetRouteId(e.target.value),
                        placeholder: "e.g. Route-1",
                        "data-ocid": "notice_board.route_id.input"
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 pt-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      onClick: handlePost,
                      disabled: postNoticeMutation.isPending,
                      "data-ocid": "notice_board.submit_button",
                      children: postNoticeMutation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 mr-1.5 animate-spin" }),
                        "Posting…"
                      ] }) : "Post Notice"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "outline",
                      onClick: () => setShowForm(false),
                      "data-ocid": "notice_board.cancel_button",
                      children: "Cancel"
                    }
                  )
                ] })
              ] })
            ]
          }
        ),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex items-center justify-center py-12",
            "data-ocid": "notice_board.loading_state",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-6 w-6 animate-spin text-primary" })
          }
        ) : notices.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "rounded-xl border-2 border-dashed border-border py-16 text-center",
            "data-ocid": "notice_board.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(BellRing, { className: "h-10 w-10 mx-auto mb-3 text-muted-foreground/30" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-muted-foreground", children: "No notices yet" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground/60 mt-1", children: canPost ? 'Click "Post Notice" to create the first notice.' : "Check back later for announcements." })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: notices.map((notice, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          NoticeCard,
          {
            notice,
            canDelete: isAdmin,
            onDelete: handleDelete,
            index: i + 1
          },
          String(notice.id)
        )) })
      ]
    }
  );
}
export {
  NoticeBoardPage as default
};
