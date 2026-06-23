/**
 * AdmitCardPage — Admit Card print page from Examinations module.
 */
import { CertificatePrintModal } from "@/components/CertificatePrintModal";
import { AdmitCardTemplate } from "@/components/certificates/AdmitCardTemplate";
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
import {
  type FrontendExamTimetable,
  useExamTimetables,
  useSchoolInfo,
  useStudents,
} from "@/hooks/useBackend";
import { formatDate, getClassLabel } from "@/lib/utils";
import type { ExamTimetable, Student } from "@/types";
import { Printer } from "lucide-react";
import { useMemo, useState } from "react";

function AdmitCardPage() {
  const [searchQ, setSearchQ] = useState("");
  const [studentId, setStudentId] = useState("");
  const [showPrint, setShowPrint] = useState(false);
  const [examName, setExamName] = useState("Annual Examination 2025-26");

  const { data: allStudents = [] } = useStudents();
  const { data: schoolInfo } = useSchoolInfo();
  const { data: timetables = [] } = useExamTimetables();

  const students = allStudents as Student[];

  const filtered = useMemo(() => {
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

  const selected = students.find((s) => s.id === studentId) ?? null;

  const rawTimetable: FrontendExamTimetable | null = selected
    ? (timetables.find((t) => t.classLevel === selected.classLevel) ?? null)
    : null;

  const studentTimetable: ExamTimetable | null = rawTimetable
    ? {
        id: rawTimetable.id,
        name: rawTimetable.examName,
        sessionId: rawTimetable.sessionId,
        classLevel: rawTimetable.classLevel as ExamTimetable["classLevel"],
        entries: rawTimetable.entries,
        isPublished: true,
      }
    : null;

  const today = new Date();
  const todayStr = `${String(today.getDate()).padStart(2, "0")}/${String(today.getMonth() + 1).padStart(2, "0")}/${today.getFullYear()}`;

  const examSchedule =
    studentTimetable?.entries.map((e) => ({
      subject: e.subjectName ?? "",
      date: e.date,
      time: e.startTime ?? "09:00 AM",
    })) ?? [];

  const dataContext = selected
    ? {
        studentName: selected.fullName,
        admNo: selected.admNo,
        className: getClassLabel(selected.classLevel),
        section: selected.sectionId,
        fatherName: selected.fatherName,
        dob: selected.dateOfBirth ? formatDate(selected.dateOfBirth) : "",
        session: selected.sessionId,
        schoolName: schoolInfo?.name ?? "SHUBH PUBLIC SCHOOL",
        schoolAddress: schoolInfo?.address ?? "",
        principalName: "Principal",
        studentPhoto: selected.photoUrl,
        examName,
        examSchedule,
        todayDate: todayStr,
        issueDate: todayStr,
      }
    : {};

  return (
    <div className="p-6 space-y-5 max-w-3xl">
      <div>
        <h2 className="font-display font-bold text-lg">Admit Card</h2>
        <p className="text-sm text-muted-foreground">
          Generate and print admit cards from Certificate Studio template
        </p>
      </div>

      <div className="rounded-xl border border-border bg-card p-5 space-y-4">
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
              data-ocid="admitcard.search_input"
            />
          </div>
          <div className="space-y-1.5">
            <Label>Select Student</Label>
            <Select value={studentId} onValueChange={setStudentId}>
              <SelectTrigger data-ocid="admitcard.student.select">
                <SelectValue placeholder="Choose student…" />
              </SelectTrigger>
              <SelectContent className="max-h-64">
                {filtered.map((s) => (
                  <SelectItem key={s.id} value={s.id}>
                    {s.fullName} ({s.admNo}) — {getClassLabel(s.classLevel)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5 md:col-span-2">
            <Label>Exam Name</Label>
            <Input
              value={examName}
              onChange={(e) => setExamName(e.target.value)}
              data-ocid="admitcard.exam_name.input"
            />
          </div>
        </div>

        {selected && (
          <div className="rounded-lg bg-primary/5 border border-primary/20 p-3 text-sm">
            <p className="font-semibold">{selected.fullName}</p>
            <p className="text-muted-foreground">
              {selected.admNo} · {getClassLabel(selected.classLevel)} ·
              Timetable:{" "}
              {studentTimetable ? studentTimetable.name : "Not found"}
            </p>
          </div>
        )}

        <Button
          onClick={() => setShowPrint(true)}
          disabled={!selected}
          data-ocid="admitcard.print_button"
        >
          <Printer className="size-4 mr-1.5" />
          Preview &amp; Print Admit Card
        </Button>
      </div>

      {selected && (
        <CertificatePrintModal
          open={showPrint}
          onClose={() => setShowPrint(false)}
          docType="AdmitCard"
          dataContext={dataContext}
          admitCardFallback={
            <AdmitCardTemplate
              student={selected}
              timetable={studentTimetable}
              examName={examName}
              variant="formal"
            />
          }
          title={`Admit Card — ${selected.fullName}`}
        />
      )}
    </div>
  );
}

export default AdmitCardPage;
