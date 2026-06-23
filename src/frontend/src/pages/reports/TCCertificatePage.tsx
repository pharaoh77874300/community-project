/**
 * TCCertificatePage — Transfer Certificate print page.
 * Allows admin/staff to select a student and print their TC
 * using the Certificate Studio Transfer template.
 */
import { CertificatePrintModal } from "@/components/CertificatePrintModal";
import { TCTemplate } from "@/components/certificates/TCTemplate";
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
import { useSchoolInfo, useStudents } from "@/hooks/useBackend";
import { formatDate, getClassLabel } from "@/lib/utils";
import type { Student } from "@/types";
import { Printer } from "lucide-react";
import { useMemo, useState } from "react";

function TCCertificatePage() {
  const [searchQ, setSearchQ] = useState("");
  const [studentId, setStudentId] = useState("");
  const [showPrint, setShowPrint] = useState(false);
  const [reasonForLeaving, setReasonForLeaving] = useState("Parents' request");
  const [tcNo, setTcNo] = useState("");

  const { data: allStudents = [] } = useStudents();
  const { data: schoolInfo } = useSchoolInfo();

  const students = allStudents as Student[];

  const filtered = useMemo(() => {
    const q = searchQ.toLowerCase();
    if (!q) return students.slice(0, 50);
    return students
      .filter(
        (s) =>
          s.fullName.toLowerCase().includes(q) ||
          s.admNo.toLowerCase().includes(q) ||
          getClassLabel(s.classLevel).toLowerCase().includes(q),
      )
      .slice(0, 30);
  }, [students, searchQ]);

  const selected = students.find((s) => s.id === studentId) ?? null;

  const today = new Date();
  const todayStr = `${String(today.getDate()).padStart(2, "0")}/${String(today.getMonth() + 1).padStart(2, "0")}/${today.getFullYear()}`;

  const dataContext = selected
    ? {
        studentName: selected.fullName,
        admNo: selected.admNo,
        srNo: selected.srNo,
        className: getClassLabel(selected.classLevel),
        section: selected.sectionId,
        fatherName: selected.fatherName,
        motherName: selected.motherName,
        dob: selected.dateOfBirth ? formatDate(selected.dateOfBirth) : "",
        currentAddress: selected.currentAddress,
        aadhaarNo: selected.aadhaarNo,
        penNo: selected.penNo,
        session: selected.sessionId,
        schoolName: schoolInfo?.name ?? "SHUBH PUBLIC SCHOOL",
        schoolAddress: schoolInfo?.address ?? "",
        principalName: "Principal",
        studentPhoto: selected.photoUrl,
        reasonForLeaving,
        tcNumber: tcNo || `TC-${selected.admNo}`,
        lastDateAttended: todayStr,
        dateOfAdmission: selected.admissionDate
          ? formatDate(selected.admissionDate)
          : "",
        conduct: "Good",
        todayDate: todayStr,
        issueDate: todayStr,
      }
    : {};

  return (
    <div className="p-6 space-y-5 max-w-3xl">
      <div>
        <h2 className="font-display font-bold text-lg">Transfer Certificate</h2>
        <p className="text-sm text-muted-foreground">
          Select a student and print their TC from Certificate Studio template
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
              data-ocid="tc.search_input"
            />
          </div>
          <div className="space-y-1.5">
            <Label>Select Student</Label>
            <Select value={studentId} onValueChange={setStudentId}>
              <SelectTrigger data-ocid="tc.student.select">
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
          <div className="space-y-1.5">
            <Label>Reason for Leaving</Label>
            <Input
              value={reasonForLeaving}
              onChange={(e) => setReasonForLeaving(e.target.value)}
              data-ocid="tc.reason.input"
            />
          </div>
          <div className="space-y-1.5">
            <Label>TC Number (optional)</Label>
            <Input
              placeholder="e.g. TC-2026-001"
              value={tcNo}
              onChange={(e) => setTcNo(e.target.value)}
              data-ocid="tc.tcno.input"
            />
          </div>
        </div>

        {selected && (
          <div className="rounded-lg bg-primary/5 border border-primary/20 p-3 text-sm space-y-0.5">
            <p className="font-semibold">{selected.fullName}</p>
            <p className="text-muted-foreground">
              {selected.admNo} · {getClassLabel(selected.classLevel)} · Father:{" "}
              {selected.fatherName}
            </p>
          </div>
        )}

        <Button
          onClick={() => setShowPrint(true)}
          disabled={!selected}
          data-ocid="tc.print_button"
        >
          <Printer className="size-4 mr-1.5" />
          Preview &amp; Print TC
        </Button>
      </div>

      {selected && (
        <CertificatePrintModal
          open={showPrint}
          onClose={() => setShowPrint(false)}
          docType="Transfer"
          dataContext={dataContext}
          tcFallback={
            <TCTemplate
              student={selected}
              reasonForLeaving={reasonForLeaving}
              variant="formal"
            />
          }
          title={`Transfer Certificate — ${selected.fullName}`}
        />
      )}
    </div>
  );
}

export default TCCertificatePage;
