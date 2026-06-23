import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useAttendanceByStudent } from "@/hooks/useBackend";
import { SCHOOL_MONTHS } from "@/lib/utils";
import type { AttendanceRecord } from "@/types";
import { CalendarCheck, CalendarX, Clock } from "lucide-react";
import { useState } from "react";

// month number map (school calendar: April=4 … March=3)
const MONTH_NUMBER: Record<string, number> = {
  April: 4,
  May: 5,
  June: 6,
  July: 7,
  August: 8,
  September: 9,
  October: 10,
  November: 11,
  December: 12,
  January: 1,
  February: 2,
  March: 3,
};

const isPresent = (s: AttendanceRecord["status"]) => s === "Present";
const isAbsent = (s: AttendanceRecord["status"]) => s === "Absent";
const isLeave = (s: AttendanceRecord["status"]) =>
  s === "Late" || s === "HalfDay";
const statusLabel = (s: AttendanceRecord["status"]) =>
  isPresent(s) ? "P" : isAbsent(s) ? "A" : "L";

interface Props {
  studentId: string;
}

export default function AttendanceTab({ studentId }: Props) {
  const [selectedMonth, setSelectedMonth] = useState<string>("All");
  const { data: records, isLoading } = useAttendanceByStudent(studentId);

  const filtered = (records ?? []).filter((r) => {
    if (selectedMonth === "All") return true;
    const parts = r.date.split("/");
    if (parts.length < 2) return false;
    const mm = Number.parseInt(parts[1], 10);
    return MONTH_NUMBER[selectedMonth] === mm;
  });

  const present = filtered.filter((r) => isPresent(r.status)).length;
  const absent = filtered.filter((r) => isAbsent(r.status)).length;
  const leave = filtered.filter((r) => isLeave(r.status)).length;
  const total = filtered.length;
  const pct = total > 0 ? Math.round((present / total) * 100) : 0;

  return (
    <div className="space-y-4" data-ocid="parent.attendance.tab">
      {/* Filters */}
      <div className="flex items-center gap-3">
        <Select value={selectedMonth} onValueChange={setSelectedMonth}>
          <SelectTrigger
            className="w-44"
            data-ocid="parent.attendance.month_select"
          >
            <SelectValue placeholder="Select month" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All Months</SelectItem>
            {SCHOOL_MONTHS.map((m) => (
              <SelectItem key={m} value={m}>
                {m}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Card className="border-border">
          <CardContent className="pt-4 pb-3">
            <div className="flex items-center gap-2 mb-1">
              <CalendarCheck size={16} className="text-emerald-600" />
              <span className="text-xs text-muted-foreground font-medium">
                Present
              </span>
            </div>
            <p className="text-2xl font-bold text-foreground">{present}</p>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="pt-4 pb-3">
            <div className="flex items-center gap-2 mb-1">
              <CalendarX size={16} className="text-destructive" />
              <span className="text-xs text-muted-foreground font-medium">
                Absent
              </span>
            </div>
            <p className="text-2xl font-bold text-foreground">{absent}</p>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="pt-4 pb-3">
            <div className="flex items-center gap-2 mb-1">
              <Clock size={16} className="text-amber-500" />
              <span className="text-xs text-muted-foreground font-medium">
                Leave
              </span>
            </div>
            <p className="text-2xl font-bold text-foreground">{leave}</p>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="pt-4 pb-3">
            <span className="text-xs text-muted-foreground font-medium block mb-1">
              Attendance %
            </span>
            <p className="text-2xl font-bold text-foreground">{pct}%</p>
          </CardContent>
        </Card>
      </div>

      {/* Table */}
      <Card className="border-border">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Daily Attendance</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-4 space-y-2">
              {["a", "b", "c", "d", "e", "f", "g", "h"].map((k) => (
                <Skeleton key={k} className="h-9 w-full" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div
              className="py-12 text-center text-muted-foreground text-sm"
              data-ocid="parent.attendance.empty_state"
            >
              No attendance records found
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>#</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((r, i) => (
                  <TableRow
                    key={`${r.date}-${i}`}
                    data-ocid={`parent.attendance.item.${i + 1}`}
                  >
                    <TableCell className="text-muted-foreground text-xs">
                      {i + 1}
                    </TableCell>
                    <TableCell className="font-mono text-sm">
                      {r.date}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          isPresent(r.status)
                            ? "default"
                            : isAbsent(r.status)
                              ? "destructive"
                              : "secondary"
                        }
                        className="w-8 justify-center text-xs"
                      >
                        {statusLabel(r.status)}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
