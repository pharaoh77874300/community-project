import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useGetExamResultsByStudent } from "@/hooks/useBackend";
import { useAppStore } from "@/store/useAppStore";
import { GraduationCap } from "lucide-react";

interface Props {
  studentId: string;
}

function gradeColor(pct: number) {
  if (pct >= 90) return "default";
  if (pct >= 75) return "secondary";
  if (pct >= 50) return "outline";
  return "destructive";
}

export default function ProgressReportTab({ studentId }: Props) {
  const currentSession = useAppStore((s) => s.currentSession);
  const { data: results, isLoading } = useGetExamResultsByStudent(
    studentId,
    currentSession,
  );

  // Each ExamResultV2 has subjectMarks: Array<SubjectMarkEntry>
  // Group by examName (one result per exam per student)
  const examResults = results ?? [];
  const examNames = [...new Set(examResults.map((r) => r.examName ?? "Exam"))];

  return (
    <div className="space-y-4" data-ocid="parent.progress.tab">
      {isLoading ? (
        <div className="space-y-3">
          {["a", "b", "c"].map((k) => (
            <Skeleton key={k} className="h-32 w-full" />
          ))}
        </div>
      ) : examNames.length === 0 ? (
        <div
          className="py-16 text-center text-muted-foreground rounded-xl border border-dashed border-border flex flex-col items-center gap-3"
          data-ocid="parent.progress.empty_state"
        >
          <GraduationCap size={32} className="opacity-40" />
          <p className="text-sm">
            No exam results published yet for {currentSession}
          </p>
        </div>
      ) : (
        examNames.map((examName) => {
          const examResult = examResults.find(
            (r) => (r.examName ?? "Exam") === examName,
          );
          if (!examResult) return null;

          const rows = examResult.subjectMarks;
          const totalMax = examResult.totalMax;
          const totalObt = examResult.totalObtained;
          const overallPct =
            totalMax > 0
              ? Math.round((totalObt / totalMax) * 100)
              : Math.round(examResult.percentage);

          return (
            <Card key={examName} className="border-border">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">{examName}</CardTitle>
                  <Badge variant={gradeColor(overallPct)} className="text-xs">
                    {overallPct}% overall
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Subject</TableHead>
                      <TableHead className="text-right">Marks</TableHead>
                      <TableHead className="text-right">Max</TableHead>
                      <TableHead className="text-right">%</TableHead>
                      <TableHead>Grade</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {rows.map((sm, i) => {
                      const pct =
                        Number(sm.maxMarks) > 0
                          ? Math.round(
                              (Number(sm.marksObtained) / Number(sm.maxMarks)) *
                                100,
                            )
                          : 0;
                      return (
                        <TableRow
                          key={sm.subjectId}
                          data-ocid={`parent.progress.item.${i + 1}`}
                        >
                          <TableCell className="text-sm">
                            {sm.subjectName ?? sm.subjectId}
                          </TableCell>
                          <TableCell className="text-right font-semibold">
                            {Number(sm.marksObtained)}
                          </TableCell>
                          <TableCell className="text-right text-muted-foreground">
                            {Number(sm.maxMarks)}
                          </TableCell>
                          <TableCell className="text-right">{pct}%</TableCell>
                          <TableCell>
                            <Badge
                              variant={gradeColor(pct)}
                              className="text-xs"
                            >
                              {sm.grade ?? "\u2014"}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                    <TableRow className="bg-muted/30 font-semibold">
                      <TableCell>Total</TableCell>
                      <TableCell className="text-right">{totalObt}</TableCell>
                      <TableCell className="text-right text-muted-foreground">
                        {totalMax}
                      </TableCell>
                      <TableCell className="text-right">
                        {overallPct}%
                      </TableCell>
                      <TableCell />
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          );
        })
      )}
    </div>
  );
}
