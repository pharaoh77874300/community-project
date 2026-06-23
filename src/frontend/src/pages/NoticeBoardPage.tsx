import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
  useDeleteNotice,
  useGetAllNotices,
  useGetNoticesForClass,
  usePostNotice,
} from "@/hooks/useBackend";
import { useAppStore } from "@/store/useAppStore";
import {
  BellRing,
  Bus,
  GraduationCap,
  Loader2,
  Plus,
  School,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

type NoticeScope = "SchoolWide" | "ClassSpecific" | "RouteWise";

const SCOPE_LABELS: Record<NoticeScope, string> = {
  SchoolWide: "School-Wide",
  ClassSpecific: "Class-Specific",
  RouteWise: "Route-Wise",
};

const SCOPE_COLORS: Record<NoticeScope, string> = {
  SchoolWide: "bg-blue-100 text-blue-700 border-blue-200",
  ClassSpecific: "bg-emerald-100 text-emerald-700 border-emerald-200",
  RouteWise: "bg-orange-100 text-orange-700 border-orange-200",
};

const SCOPE_ICONS: Record<NoticeScope, React.ReactNode> = {
  SchoolWide: <School className="h-3 w-3" />,
  ClassSpecific: <GraduationCap className="h-3 w-3" />,
  RouteWise: <Bus className="h-3 w-3" />,
};

function getScopeKey(scope: unknown): NoticeScope {
  if (scope && typeof scope === "object") {
    if ("SchoolWide" in scope) return "SchoolWide";
    if ("ClassSpecific" in scope) return "ClassSpecific";
    if ("RouteWise" in scope) return "RouteWise";
  }
  return "SchoolWide";
}

function formatNoticeDate(createdAt: bigint | number | string): string {
  try {
    return new Date(Number(createdAt) / 1_000_000).toLocaleDateString("en-IN");
  } catch {
    return "";
  }
}

function ScopeBadge({ scope }: { scope: unknown }) {
  const key = getScopeKey(scope);
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-xs font-medium ${
        SCOPE_COLORS[key]
      }`}
    >
      {SCOPE_ICONS[key]}
      {SCOPE_LABELS[key]}
    </span>
  );
}

interface NoticeCardProps {
  notice: {
    id: bigint | number;
    title: string;
    content: string;
    scope: unknown;
    postedBy: string;
    createdAt: bigint | number;
  };
  canDelete: boolean;
  onDelete: (id: bigint | number) => void;
  index: number;
}

function NoticeCard({ notice, canDelete, onDelete, index }: NoticeCardProps) {
  return (
    <Card
      className="border border-border bg-card hover:shadow-md transition-smooth"
      data-ocid={`notice_board.item.${index}`}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0 space-y-1.5">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-semibold text-foreground text-sm leading-snug">
                {notice.title}
              </h3>
              <ScopeBadge scope={notice.scope} />
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {notice.content}
            </p>
            <div className="flex items-center gap-3 text-xs text-muted-foreground pt-1">
              <span className="font-medium">{notice.postedBy}</span>
              <span>·</span>
              <span>{formatNoticeDate(notice.createdAt)}</span>
            </div>
          </div>
          {canDelete && (
            <button
              type="button"
              aria-label="Delete notice"
              onClick={() => onDelete(notice.id)}
              className="p-1.5 rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth shrink-0"
              data-ocid={`notice_board.delete_button.${index}`}
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export default function NoticeBoardPage() {
  const currentRole = useAppStore((s) => s.currentRole);
  const currentUser = useAppStore((s) => s.currentUser);

  const isAdmin =
    currentRole === "Admin" ||
    currentRole === "SuperAdmin" ||
    currentRole === "Accountant";
  const isTeacher = currentRole === "Teacher";
  const isReadOnly = currentRole === "Parent" || currentRole === "Student";

  const classId = (currentUser as { classId?: string })?.classId ?? "";

  const allNotices = useGetAllNotices();
  const classNotices = useGetNoticesForClass(isTeacher ? classId : "");
  const postNoticeMutation = usePostNotice();
  const deleteNoticeMutation = useDeleteNotice();

  const notices = isAdmin
    ? (allNotices.data ?? [])
    : isTeacher
      ? (classNotices.data ?? [])
      : (allNotices.data ?? []);

  const isLoading = isAdmin
    ? allNotices.isLoading
    : isTeacher
      ? classNotices.isLoading
      : allNotices.isLoading;

  // Post form state
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [scope, setScope] = useState<NoticeScope>("SchoolWide");
  const [targetClassId, setTargetClassId] = useState("");
  const [targetRouteId, setTargetRouteId] = useState("");
  const [showForm, setShowForm] = useState(false);

  const canPost = isAdmin || isTeacher;

  async function handlePost() {
    if (!title.trim() || !content.trim()) {
      toast.error("Title and content are required");
      return;
    }
    if (scope === "ClassSpecific" && !targetClassId.trim()) {
      toast.error("Please enter a class ID");
      return;
    }
    if (scope === "RouteWise" && !targetRouteId.trim()) {
      toast.error("Please enter a route ID");
      return;
    }

    const postedByName =
      (currentUser as { name?: string })?.name ?? currentRole ?? "Staff";

    const scopeValue =
      scope === "ClassSpecific"
        ? targetClassId.trim()
        : scope === "RouteWise"
          ? targetRouteId.trim()
          : "";

    try {
      await postNoticeMutation.mutateAsync({
        title: title.trim(),
        content: content.trim(),
        scopeType: scope,
        scopeValue,
        postedBy: postedByName,
        postedByRole: currentRole ?? "Staff",
      });
      toast.success("Notice posted successfully");
      setTitle("");
      setContent("");
      setScope("SchoolWide");
      setTargetClassId("");
      setTargetRouteId("");
      setShowForm(false);
    } catch {
      toast.error("Failed to post notice");
    }
  }

  async function handleDelete(id: bigint | number) {
    try {
      await deleteNoticeMutation.mutateAsync(BigInt(id as unknown as string));
      toast.success("Notice deleted");
    } catch {
      toast.error("Failed to delete notice");
    }
  }

  return (
    <div
      className="p-6 space-y-6 max-w-4xl mx-auto"
      data-ocid="notice_board.page"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <BellRing className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-semibold text-foreground">
              Notice Board
            </h1>
            <p className="text-sm text-muted-foreground">
              {isReadOnly
                ? "View school notices and announcements"
                : "Post and manage school notices"}
            </p>
          </div>
        </div>
        {canPost && (
          <Button
            onClick={() => setShowForm((v) => !v)}
            data-ocid="notice_board.open_modal_button"
          >
            <Plus className="h-4 w-4 mr-1.5" />
            Post Notice
          </Button>
        )}
      </div>

      {/* Post Form */}
      {canPost && showForm && (
        <Card
          className="border-primary/30 bg-primary/5"
          data-ocid="notice_board.post_form"
        >
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">New Notice</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="notice-title">Title</Label>
              <Input
                id="notice-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Notice title"
                data-ocid="notice_board.title.input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="notice-content">Content</Label>
              <Textarea
                id="notice-content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write the notice content here..."
                rows={3}
                data-ocid="notice_board.content.textarea"
              />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {isAdmin && (
                <div className="space-y-1.5">
                  <Label>Scope</Label>
                  <Select
                    value={scope}
                    onValueChange={(v) => setScope(v as NoticeScope)}
                  >
                    <SelectTrigger data-ocid="notice_board.scope.select">
                      <SelectValue placeholder="Select scope" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="SchoolWide">School-Wide</SelectItem>
                      <SelectItem value="ClassSpecific">
                        Class-Specific
                      </SelectItem>
                      <SelectItem value="RouteWise">Route-Wise</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}
              {scope === "ClassSpecific" && (
                <div className="space-y-1.5">
                  <Label htmlFor="target-class">Class ID</Label>
                  <Input
                    id="target-class"
                    value={targetClassId}
                    onChange={(e) => setTargetClassId(e.target.value)}
                    placeholder="e.g. Class1-A"
                    data-ocid="notice_board.class_id.input"
                  />
                </div>
              )}
              {scope === "RouteWise" && (
                <div className="space-y-1.5">
                  <Label htmlFor="target-route">Route ID</Label>
                  <Input
                    id="target-route"
                    value={targetRouteId}
                    onChange={(e) => setTargetRouteId(e.target.value)}
                    placeholder="e.g. Route-1"
                    data-ocid="notice_board.route_id.input"
                  />
                </div>
              )}
            </div>
            <div className="flex items-center gap-2 pt-1">
              <Button
                onClick={handlePost}
                disabled={postNoticeMutation.isPending}
                data-ocid="notice_board.submit_button"
              >
                {postNoticeMutation.isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-1.5 animate-spin" />
                    Posting…
                  </>
                ) : (
                  "Post Notice"
                )}
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowForm(false)}
                data-ocid="notice_board.cancel_button"
              >
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Notices list */}
      {isLoading ? (
        <div
          className="flex items-center justify-center py-12"
          data-ocid="notice_board.loading_state"
        >
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </div>
      ) : notices.length === 0 ? (
        <div
          className="rounded-xl border-2 border-dashed border-border py-16 text-center"
          data-ocid="notice_board.empty_state"
        >
          <BellRing className="h-10 w-10 mx-auto mb-3 text-muted-foreground/30" />
          <p className="text-sm font-medium text-muted-foreground">
            No notices yet
          </p>
          <p className="text-xs text-muted-foreground/60 mt-1">
            {canPost
              ? 'Click "Post Notice" to create the first notice.'
              : "Check back later for announcements."}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {(
            notices as Array<{
              id: bigint | number;
              title: string;
              content: string;
              scope: unknown;
              postedBy: string;
              createdAt: bigint | number;
            }>
          ).map((notice, i) => (
            <NoticeCard
              key={String(notice.id)}
              notice={notice}
              canDelete={isAdmin}
              onDelete={handleDelete}
              index={i + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}
