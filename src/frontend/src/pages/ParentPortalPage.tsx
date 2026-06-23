import AttendanceTab from "@/components/parent/AttendanceTab";
import FeeStatementTab from "@/components/parent/FeeStatementTab";
import ProgressReportTab from "@/components/parent/ProgressReportTab";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useStudents } from "@/hooks/useBackend";
import { CLASS_LABELS } from "@/lib/utils";
import { useAppStore } from "@/store/useAppStore";
import { BookOpen, GraduationCap, IndianRupee, Users } from "lucide-react";
import { useState } from "react";

export default function ParentPortalPage() {
  const currentUser = useAppStore((s) => s.currentUser);
  const { data: students } = useStudents();

  // Match children by parent mobile
  const phone = currentUser?.mobile ?? "";
  const children = (students ?? []).filter(
    (s) =>
      (s.fatherMobile && s.fatherMobile === phone) ||
      (s.motherMobile && s.motherMobile === phone),
  );

  const [selectedChildId, setSelectedChildId] = useState<string>("");
  const [activeTab, setActiveTab] = useState("attendance");

  // Auto-select first child
  const effectiveChildId = selectedChildId || children[0]?.id || "";
  const selectedChild = children.find((c) => c.id === effectiveChildId);

  if (!phone) {
    return (
      <div
        className="flex items-center justify-center h-full p-8"
        data-ocid="parent.portal.page"
      >
        <Card className="max-w-md w-full">
          <CardContent className="pt-8 pb-8 text-center">
            <Users
              size={48}
              className="mx-auto mb-4 text-muted-foreground opacity-50"
            />
            <h2 className="text-xl font-semibold mb-2">Not Logged In</h2>
            <p className="text-muted-foreground text-sm">
              Please log in to access the parent portal.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (children.length === 0) {
    return (
      <div
        className="flex items-center justify-center h-full p-8"
        data-ocid="parent.portal.page"
      >
        <Card className="max-w-md w-full">
          <CardContent className="pt-8 pb-8 text-center">
            <Users
              size={48}
              className="mx-auto mb-4 text-muted-foreground opacity-50"
            />
            <h2 className="text-xl font-semibold mb-2">No Children Found</h2>
            <p className="text-muted-foreground text-sm">
              No students are linked to your mobile number ({phone}). Contact
              the school to update records.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div
      className="flex flex-col h-full min-h-0"
      data-ocid="parent.portal.page"
    >
      {/* Header */}
      <div className="bg-card border-b px-6 py-4 flex-shrink-0">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="size-9 rounded-lg bg-primary/10 flex items-center justify-center">
              <GraduationCap className="size-5 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-display font-bold text-foreground">
                Parent Portal
              </h1>
              <p className="text-sm text-muted-foreground">
                View your child's attendance, fees and progress
              </p>
            </div>
          </div>

          {/* Child selector */}
          {children.length > 1 && (
            <Select value={effectiveChildId} onValueChange={setSelectedChildId}>
              <SelectTrigger className="w-56" data-ocid="parent.child.select">
                <SelectValue placeholder="Select child" />
              </SelectTrigger>
              <SelectContent>
                {children.map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    {c.fullName} — {CLASS_LABELS[c.classLevel] ?? c.classLevel}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </div>

        {/* Selected child info bar */}
        {selectedChild && (
          <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">
              {selectedChild.fullName}
            </span>
            <span>Adm: {selectedChild.admNo}</span>
            <span>
              Class:{" "}
              {CLASS_LABELS[selectedChild.classLevel] ??
                selectedChild.classLevel}
            </span>
          </div>
        )}
      </div>

      {/* Tabs */}
      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="flex flex-col flex-1 min-h-0"
      >
        <div className="bg-card border-b px-6 flex-shrink-0">
          <TabsList
            className="h-12 bg-transparent p-0 gap-1"
            data-ocid="parent.portal.tabs"
          >
            <TabsTrigger
              value="attendance"
              className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-md px-3"
              data-ocid="parent.attendance.tab"
            >
              <BookOpen size={14} /> Attendance
            </TabsTrigger>
            <TabsTrigger
              value="fees"
              className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-md px-3"
              data-ocid="parent.fees.tab"
            >
              <IndianRupee size={14} /> Fees
            </TabsTrigger>
            <TabsTrigger
              value="progress"
              className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-md px-3"
              data-ocid="parent.progress.tab"
            >
              <GraduationCap size={14} /> Progress Report
            </TabsTrigger>
          </TabsList>
        </div>

        <div className="flex-1 min-h-0 overflow-auto bg-background">
          <div className="p-6">
            {effectiveChildId ? (
              <>
                <TabsContent value="attendance" className="m-0">
                  <AttendanceTab studentId={effectiveChildId} />
                </TabsContent>
                <TabsContent value="fees" className="m-0">
                  <FeeStatementTab studentId={effectiveChildId} />
                </TabsContent>
                <TabsContent value="progress" className="m-0">
                  <ProgressReportTab studentId={effectiveChildId} />
                </TabsContent>
              </>
            ) : (
              <div
                className="py-12 text-center text-muted-foreground"
                data-ocid="parent.portal.empty_state"
              >
                Select a child to view their details
              </div>
            )}
          </div>
        </div>
      </Tabs>
    </div>
  );
}
