/**
 * IDCardPage — Student ID Card & Staff ID Card print page.
 */
import { CertificatePrintModal } from "@/components/CertificatePrintModal";
import { IDCardTemplate } from "@/components/certificates/IDCardTemplate";
import { StaffIDCardTemplate } from "@/components/certificates/StaffIDCardTemplate";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useSchoolInfo, useStaff, useStudents } from "@/hooks/useBackend";
import { getClassLabel } from "@/lib/utils";
import type { Staff, Student } from "@/types";
import { CreditCard, Printer } from "lucide-react";
import { useMemo, useState } from "react";

function IDCardPage() {
  const [tab, setTab] = useState<"student" | "staff">("student");
  const [searchQ, setSearchQ] = useState("");
  const [studentId, setStudentId] = useState("");
  const [staffId, setStaffId] = useState("");
  const [showPrint, setShowPrint] = useState(false);

  const { data: allStudents = [] } = useStudents();
  const { data: allStaff = [] } = useStaff();
  const { data: schoolInfo } = useSchoolInfo();

  const students = allStudents as Student[];
  const staffList = allStaff as Staff[];

  const filteredStudents = useMemo(() => {
    const q = searchQ.toLowerCase();
    if (!q) return students.slice(0, 50);
    return students
      .filter(
        (s) =>
          s.fullName.toLowerCase().includes(q) ||
          s.admNo.toLowerCase().includes(q),
      )
      .slice(0, 30);
  }, [students, searchQ]);

  const filteredStaff = useMemo(() => {
    const q = searchQ.toLowerCase();
    if (!q) return staffList.slice(0, 50);
    return staffList
      .filter(
        (s) =>
          s.fullName.toLowerCase().includes(q) ||
          s.staffCode.toLowerCase().includes(q),
      )
      .slice(0, 30);
  }, [staffList, searchQ]);

  const selectedStudent = students.find((s) => s.id === studentId) ?? null;
  const selectedStaff = staffList.find((s) => s.id === staffId) ?? null;

  const today = new Date();
  const todayStr = `${String(today.getDate()).padStart(2, "0")}/${String(today.getMonth() + 1).padStart(2, "0")}/${today.getFullYear()}`;

  const studentDataContext = selectedStudent
    ? {
        studentName: selectedStudent.fullName,
        admNo: selectedStudent.admNo,
        srNo: selectedStudent.srNo,
        className: getClassLabel(selectedStudent.classLevel),
        section: selectedStudent.sectionId,
        fatherName: selectedStudent.fatherName,
        motherName: selectedStudent.motherName,
        dob: selectedStudent.dateOfBirth || "",
        session: selectedStudent.sessionId,
        schoolName: schoolInfo?.name ?? "SHUBH PUBLIC SCHOOL",
        studentPhoto: selectedStudent.photoUrl,
        todayDate: todayStr,
      }
    : {};

  const staffDataContext = selectedStaff
    ? {
        staffName: selectedStaff.fullName,
        staffCode: selectedStaff.staffCode,
        designation: selectedStaff.designation,
        department: selectedStaff.department || "",
        phone: selectedStaff.mobile || "",
        schoolName: schoolInfo?.name ?? "SHUBH PUBLIC SCHOOL",
        staffPhoto: selectedStaff.photoUrl || "",
        todayDate: todayStr,
      }
    : {};

  const isStudent = tab === "student";
  const docType = isStudent ? "IDCard" : ("StaffIDCard" as const);
  const canPrint = isStudent ? !!selectedStudent : !!selectedStaff;

  return (
    <div className="p-6 space-y-5 max-w-3xl">
      <div>
        <h2 className="font-display font-bold text-lg">ID Cards</h2>
        <p className="text-sm text-muted-foreground">
          Print Student or Staff ID cards from Certificate Studio templates
        </p>
      </div>

      <Tabs
        value={tab}
        onValueChange={(v) => {
          setTab(v as "student" | "staff");
          setSearchQ("");
          setStudentId("");
          setStaffId("");
        }}
      >
        <TabsList>
          <TabsTrigger value="student" data-ocid="idcard.student.tab">
            Student ID Card
          </TabsTrigger>
          <TabsTrigger value="staff" data-ocid="idcard.staff.tab">
            Staff ID Card
          </TabsTrigger>
        </TabsList>

        <TabsContent value="student">
          <div className="rounded-xl border border-border bg-card p-5 space-y-4 mt-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>Search Student</Label>
                <Input
                  placeholder="Name or admission number…"
                  value={searchQ}
                  onChange={(e) => {
                    setSearchQ(e.target.value);
                    setStudentId("");
                  }}
                  data-ocid="idcard.student_search.input"
                />
              </div>
              <div className="space-y-1.5">
                <Label>Select Student</Label>
                <Select value={studentId} onValueChange={setStudentId}>
                  <SelectTrigger data-ocid="idcard.student.select">
                    <SelectValue placeholder="Choose student…" />
                  </SelectTrigger>
                  <SelectContent className="max-h-64">
                    {filteredStudents.map((s) => (
                      <SelectItem key={s.id} value={s.id}>
                        {s.fullName} ({s.admNo}) — {getClassLabel(s.classLevel)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            {selectedStudent && (
              <div className="rounded-lg bg-primary/5 border border-primary/20 p-3 text-sm">
                <p className="font-semibold">{selectedStudent.fullName}</p>
                <p className="text-muted-foreground">
                  {selectedStudent.admNo} ·{" "}
                  {getClassLabel(selectedStudent.classLevel)}
                </p>
              </div>
            )}
            <Button
              onClick={() => setShowPrint(true)}
              disabled={!selectedStudent}
              data-ocid="idcard.student_print_button"
            >
              <Printer className="size-4 mr-1.5" /> Preview &amp; Print Student
              ID Card
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="staff">
          <div className="rounded-xl border border-border bg-card p-5 space-y-4 mt-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>Search Staff</Label>
                <Input
                  placeholder="Name or staff code…"
                  value={searchQ}
                  onChange={(e) => {
                    setSearchQ(e.target.value);
                    setStaffId("");
                  }}
                  data-ocid="idcard.staff_search.input"
                />
              </div>
              <div className="space-y-1.5">
                <Label>Select Staff Member</Label>
                <Select value={staffId} onValueChange={setStaffId}>
                  <SelectTrigger data-ocid="idcard.staff.select">
                    <SelectValue placeholder="Choose staff…" />
                  </SelectTrigger>
                  <SelectContent className="max-h-64">
                    {filteredStaff.map((s) => (
                      <SelectItem key={s.id} value={s.id}>
                        {s.fullName} ({s.staffCode}) — {s.designation}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            {selectedStaff && (
              <div className="rounded-lg bg-primary/5 border border-primary/20 p-3 text-sm">
                <p className="font-semibold">{selectedStaff.fullName}</p>
                <p className="text-muted-foreground">
                  {selectedStaff.staffCode} · {selectedStaff.designation}
                </p>
              </div>
            )}
            <Button
              onClick={() => setShowPrint(true)}
              disabled={!selectedStaff}
              data-ocid="idcard.staff_print_button"
            >
              <Printer className="size-4 mr-1.5" /> Preview &amp; Print Staff ID
              Card
            </Button>
          </div>
        </TabsContent>
      </Tabs>

      {canPrint && (
        <CertificatePrintModal
          open={showPrint}
          onClose={() => setShowPrint(false)}
          docType={docType}
          dataContext={isStudent ? studentDataContext : staffDataContext}
          idCardFallback={
            selectedStudent ? (
              <IDCardTemplate student={selectedStudent} variant="vertical" />
            ) : undefined
          }
          staffIdCardFallback={
            selectedStaff ? (
              <StaffIDCardTemplate staff={selectedStaff} variant="horizontal" />
            ) : undefined
          }
          title={
            isStudent
              ? `Student ID Card — ${selectedStudent?.fullName}`
              : `Staff ID Card — ${selectedStaff?.fullName}`
          }
        />
      )}
    </div>
  );
}

export default IDCardPage;
