import Map  "mo:core/Map";
import List "mo:core/List";
import Nat "mo:core/Nat";
import Float "mo:core/Float";
import DevAttTypes "../types/device-attendance";
import FETypes "../types/face-enrollment";

/// Attendance class/section and staff breakdown for dashboard widgets.
/// Also merges device attendance (face/RFID/ESSL/QR) with manual attendance.
mixin (
  attendance : Map.Map<Text, {
    id : Text; studentId : Text; date : Text;
    status : { #Present; #Absent; #Late; #Leave };
    remarks : ?Text; markedBy : Text; sessionId : Text;
  }>,
  holidays : Map.Map<Text, {
    id : Text; name : Text; date : Text;
    endDate : ?Text; description : Text; isRecurring : Bool; createdAt : Int;
    sessionId : Text;
  }>,
  students : Map.Map<Text, {
    id : Text; admNo : Text; fullName : Text; fatherName : Text; motherName : Text;
    fatherMobile : Text; motherMobile : ?Text; dateOfBirth : Text; gender : Text;
    currentAddress : Text;
    permanentAddress : Text;
    classLevel : { #PlayWay; #LKG; #UKG;
                   #Class1; #Class2; #Class3; #Class4; #Class5; #Class6;
                   #Class7; #Class8; #Class9; #Class10; #Class11; #Class12 };
    sectionId : Text; session : Text; photoUrl : ?Text;
    status : { #Active; #Discontinued; #Graduated };
    bloodGroup : ?Text; religion : ?Text; category : ?Text;
    aadhaarNo : ?Text; transportRouteId : ?Text; transportPickupPointId : ?Text;
    busNo : ?Text; createdAt : Int;
    mobile : ?Text; srNo : ?Text; penNo : ?Text; apaarNo : ?Text;
    prevSchool : ?Text; admissionDate : ?Text;
  }>,
  sections : Map.Map<Text, {
    id : Text;
    classLevel : { #PlayWay; #LKG; #UKG;
                   #Class1; #Class2; #Class3; #Class4; #Class5; #Class6;
                   #Class7; #Class8; #Class9; #Class10; #Class11; #Class12 };
    sectionName : Text; roomNo : ?Text; teacherId : ?Text;
  }>,
  staff : Map.Map<Text, {
    id : Text; employeeId : Text; fullName : Text; designation : Text;
    department : Text; mobile : Text; email : ?Text; address : Text;
    dateOfJoining : Text; salary : Nat;
    status : { #Active; #Inactive };
    photoUrl : ?Text; aadhaarNo : ?Text; bankAccount : ?Text;
    ifscCode : ?Text; createdAt : Int;
  }>,
  staffAttendance : Map.Map<Nat, DevAttTypes.StaffAttendanceRecord>,
  deviceAttendance : Map.Map<Nat, DevAttTypes.DeviceAttendanceRecord>,
  faceEnrollments : Map.Map<Text, FETypes.FaceEnrollmentRecord>,
) {

  // ── Attendance Register types ────────────────────────────────────────────

  public type RegisterAttendanceStatus = { #Present; #Absent; #Late; #Holiday; #Leave };

  public type AttendanceRegisterRow = {
    studentId   : Text;
    studentName : Text;
    admissionNo : Text;
    rollNo      : ?Text;
    dailyStatus : [(Text, RegisterAttendanceStatus)];
  };

  public type StudentAttendanceSummary = {
    studentId    : Text;
    studentName  : Text;
    admissionNo  : Text;
    totalPresent : Nat;
    totalAbsent  : Nat;
    totalLate    : Nat;
    workingDays  : Nat;
    percentage   : Float;
  };

  public type AttendanceBreakdownRow = {
    classLevelText : Text;
    sectionId      : Text;
    sectionName    : Text;
    presentCount   : Nat;
    absentCount    : Nat;
    totalCount     : Nat;
  };

  public type StaffAttBreakdown = {
    presentCount : Nat;
    totalCount   : Nat;
    staffList    : [{ staffId : Text; name : Text; status : Text; inTime : ?Text; outTime : ?Text }];
  };

  func classLevelText(cl : { #PlayWay; #LKG; #UKG; #Class1; #Class2; #Class3; #Class4; #Class5; #Class6; #Class7; #Class8; #Class9; #Class10; #Class11; #Class12 }) : Text {
    switch (cl) {
      case (#PlayWay) "Play Way"; case (#LKG) "LKG"; case (#UKG) "UKG";
      case (#Class1)  "Class 1";  case (#Class2)  "Class 2";  case (#Class3)  "Class 3";
      case (#Class4)  "Class 4";  case (#Class5)  "Class 5";  case (#Class6)  "Class 6";
      case (#Class7)  "Class 7";  case (#Class8)  "Class 8";  case (#Class9)  "Class 9";
      case (#Class10) "Class 10"; case (#Class11) "Class 11"; case (#Class12) "Class 12";
    }
  };

  /// Returns merged present student IDs for a date from manual + device attendance.
  /// studentId is Text in manual attendance; DeviceAttendanceRecord.studentId is Nat — convert to Text.
  func mergedPresentStudentIds(date : Text) : Map.Map<Text, Bool> {
    let presentSet = Map.empty<Text, Bool>();
    // Manual attendance
    for ((_, r) in attendance.entries()) {
      if (r.date == date) {
        switch (r.status) {
          case (#Present or #Late) { presentSet.add(r.studentId, true) };
          case _ {};
        };
      };
    };
    // Device attendance (face/RFID/ESSL/QR) — studentId is Nat, convert to Text
    for ((_, dr) in deviceAttendance.entries()) {
      if (dr.date == date) {
        presentSet.add(dr.studentId.toText(), true);
      };
    };
    presentSet
  };


  // ── Helper: set of holiday dates (dd/mm/yyyy) for fast lookup ────────────
  // Only holidays strictly belonging to the given sessionId are included.

  func holidayDateSet(sessionId : Text) : Map.Map<Text, Bool> {
    let s = Map.empty<Text, Bool>();
    for ((_, h) in holidays.entries()) {
      if (h.sessionId == sessionId) {
        s.add(h.date, true);
      };
    };
    s
  };

  /// Returns the number of days in a given month/year.
  func daysInMonth(month : Nat, year : Nat) : Nat {
    if (month == 2) {
      let isLeap = (year % 4 == 0 and year % 100 != 0) or (year % 400 == 0);
      if (isLeap) 29 else 28
    } else if (month == 4 or month == 6 or month == 9 or month == 11) {
      30
    } else {
      31
    }
  };

  /// Zero-pad a Nat to 2 digits.
  func pad2(n : Nat) : Text {
    if (n < 10) "0" # n.toText() else n.toText()
  };

  /// Build ISO date string (YYYY-MM-DD) for a given year/month/day.
  func isoDate(year : Nat, month : Nat, day : Nat) : Text {
    year.toText() # "-" # pad2(month) # "-" # pad2(day)
  };

  /// Build legacy dd/mm/yyyy string for holiday lookup.
  func ddmmyyyy(year : Nat, month : Nat, day : Nat) : Text {
    pad2(day) # "/" # pad2(month) # "/" # year.toText()
  };

  /// Merge logic per student per day.
  /// Priority: manual > device; if either = Present/Late => Present/Late;
  /// if holiday => Holiday; else Absent.
  /// `admNo` is the student's admission number — used as a fallback device key
  /// for QR scans that store admNo instead of numeric studentId.
  func resolveStatus(
    studentId : Text,
    admNo     : Text,
    iso        : Text,
    legacy     : Text,
    manualMap  : Map.Map<Text, Map.Map<Text, { status : { #Present; #Absent; #Late; #Leave } }>>,
    deviceMap  : Map.Map<Text, Bool>,
    holidaySet : Map.Map<Text, Bool>,
  ) : RegisterAttendanceStatus {
    // Holiday takes absolute precedence
    if (holidaySet.get(legacy) != null) { return #Holiday };
    // Manual attendance for this student on this date (try ISO then legacy date key)
    let manualStatus : ?{ status : { #Present; #Absent; #Late; #Leave } } = switch (manualMap.get(studentId)) {
      case (?dayMap) {
        switch (dayMap.get(iso)) {
          case (?r) ?r;
          case null dayMap.get(legacy);
        }
      };
      case null null;
    };
    switch (manualStatus) {
      case (?rec) {
        switch (rec.status) {
          case (#Present) #Present;
          case (#Late)    #Late;
          case (#Absent)  #Absent;  // Manual Absent wins over device
          case (#Leave)   #Leave;
        }
      };
      case null {
        // No manual record — fall back to device attendance.
        // Try UUID-based key first, then admNo-based key (for QR scans).
        if (
          deviceMap.get(studentId # "#" # iso)    != null or
          deviceMap.get(studentId # "#" # legacy) != null or
          deviceMap.get(admNo     # "#" # iso)    != null or
          deviceMap.get(admNo     # "#" # legacy) != null
        ) {
          #Present
        } else {
          #Absent
        }
      };
    }
  };

  /// Build per-student per-date manual attendance index:
  /// Map< studentId, Map< dateString, record > >
  /// When `sessionFilter` is provided, only records for that session are indexed.
  func buildManualIndex(
    sectionFilter : ?{ classId : Text; sectionId : Text },
    sessionFilter : ?Text
  ) : Map.Map<Text, Map.Map<Text, { status : { #Present; #Absent; #Late; #Leave } }>> {
    let idx = Map.empty<Text, Map.Map<Text, { status : { #Present; #Absent; #Late; #Leave } }>>();
    for ((_, r) in attendance.entries()) {
      // Filter by session when provided
      switch (sessionFilter) {
        case (?sess) {
          if (r.sessionId != sess and r.sessionId != "") {
            // skip records from other sessions (legacy records with "" pass through)
          } else {
            let dayMap = switch (idx.get(r.studentId)) {
              case (?m) m;
              case null {
                let m = Map.empty<Text, { status : { #Present; #Absent; #Late; #Leave } }>();
                idx.add(r.studentId, m);
                m
              };
            };
            dayMap.add(r.date, { status = r.status });
          };
        };
        case null {
          let dayMap = switch (idx.get(r.studentId)) {
            case (?m) m;
            case null {
              let m = Map.empty<Text, { status : { #Present; #Absent; #Late; #Leave } }>();
              idx.add(r.studentId, m);
              m
            };
          };
          dayMap.add(r.date, { status = r.status });
        };
      };
    };
    ignore sectionFilter; // section filtering done at student level
    idx
  };

  /// Build device attendance index: Map< "studentId#date", Bool >
  /// Handles both ISO (YYYY-MM-DD) and legacy (dd/mm/yyyy) stored in DeviceAttendanceRecord.date
  /// Build device attendance index: Map< "studentId#date", Bool >
  /// Indexes both the stored date and its alternate format (ISO / legacy) so
  /// QR scans stored with either format are found by resolveStatus().
  func buildDeviceIndex() : Map.Map<Text, Bool> {
    let idx = Map.empty<Text, Bool>();
    for ((_, dr) in deviceAttendance.entries()) {
      let sid = dr.studentId.toText();
      let d   = dr.date;
      // Primary index with stored date
      idx.add(sid # "#" # d, true);
      // Also index admNo from inTime field for QR scans (inTime stores admNo)
      switch (dr.inTime) {
        case (?admNo) {
          if (dr.deviceType == #QR and admNo.size() > 0) {
            idx.add(admNo # "#" # d, true);
          };
        };
        case null {};
      };
      // Also index alternate date format so ISO <-> dd/mm/yyyy mismatches are covered
      // Detect format: ISO is "YYYY-MM-DD" (contains '-' at index 4), legacy is "dd/mm/yyyy"
      let altDate : ?Text = if (d.size() == 10) {
        let chars = d.toArray();
        if (chars[4] == '-') {
          // ISO -> convert to dd/mm/yyyy
          let yr  = Text.fromArray(chars.sliceToArray(0, 4));
          let mo  = Text.fromArray(chars.sliceToArray(5, 7));
          let dy  = Text.fromArray(chars.sliceToArray(8, 10));
          ?(dy # "/" # mo # "/" # yr)
        } else if (chars[2] == '/') {
          // legacy dd/mm/yyyy -> convert to ISO YYYY-MM-DD
          let dy  = Text.fromArray(chars.sliceToArray(0, 2));
          let mo  = Text.fromArray(chars.sliceToArray(3, 5));
          let yr  = Text.fromArray(chars.sliceToArray(6, 10));
          ?(yr # "-" # mo # "-" # dy)
        } else { null }
      } else { null };
      switch (altDate) {
        case (?alt) {
          idx.add(sid # "#" # alt, true);
          switch (dr.inTime) {
            case (?admNo) {
              if (dr.deviceType == #QR and admNo.size() > 0) {
                idx.add(admNo # "#" # alt, true);
              };
            };
            case null {};
          };
        };
        case null {};
      };
    };
    idx
  };

  /// Monthly attendance register for a class+section.
  /// LEFT JOIN: fetches ALL active students in the section/session first,
  /// then looks up each student's attendance for every day in the month.
  /// Students with no attendance record get #Absent (or #Holiday on holidays).
  /// This ensures the register never shows an empty list when students exist.
  public query func getAttendanceRegister(
    classId   : Text,
    sectionId : Text,
    month     : Nat,
    year      : Nat,
    session   : Text,
  ) : async [AttendanceRegisterRow] {
    let totalDays  = daysInMonth(month, year);
    // Build a list of ALL active students in the section for this session first.
    // This is the LEFT JOIN source — we will iterate over this, never over attendance.
    let enrolledStudents = List.empty<{
      id : Text; admNo : Text; fullName : Text; srNo : ?Text;
    }>();
    for ((_, s) in students.entries()) {
      if (s.sectionId == sectionId and s.session == session and s.status == #Active) {
        enrolledStudents.add({ id = s.id; admNo = s.admNo; fullName = s.fullName; srNo = s.srNo });
      };
    };

    // Early exit if no students enrolled — avoids doing any further work.
    if (enrolledStudents.size() == 0) { return [] };

    let manualIdx  = buildManualIndex(null, ?session);
    let deviceIdx  = buildDeviceIndex();
    let holidaySet = holidayDateSet(session);

    let result = List.empty<AttendanceRegisterRow>();

    for (s in enrolledStudents.values()) {
      let daily = List.empty<(Text, RegisterAttendanceStatus)>();
      var d : Nat = 1;
      while (d <= totalDays) {
        let iso    = isoDate(year, month, d);
        let legacy = ddmmyyyy(year, month, d);
        let status = resolveStatus(s.id, s.admNo, iso, legacy, manualIdx, deviceIdx, holidaySet);
        daily.add((iso, status));
        d += 1;
      };
      result.add({
        studentId   = s.id;
        studentName = s.fullName;
        admissionNo = s.admNo;
        rollNo      = s.srNo;
        dailyStatus = daily.toArray();
      });
    };
    result.toArray()
  };

  /// Monthly attendance summary (P/A/L counts + percentage) for a class+section.
  /// `session` filters to only the students enrolled in that academic session.
  public query func getMonthlyAttendanceSummary(
    classId   : Text,
    sectionId : Text,
    month     : Nat,
    year      : Nat,
    session   : Text,
  ) : async [StudentAttendanceSummary] {
    let totalDays  = daysInMonth(month, year);
    let manualIdx  = buildManualIndex(null, ?session);
    let deviceIdx  = buildDeviceIndex();
    let holidaySet = holidayDateSet(session);

    // Count working days (non-holiday days in month)
    var workingDays : Nat = 0;
    var d0 : Nat = 1;
    while (d0 <= totalDays) {
      let legacy0 = ddmmyyyy(year, month, d0);
      if (holidaySet.get(legacy0) == null) { workingDays += 1 };
      d0 += 1;
    };

    let result = List.empty<StudentAttendanceSummary>();

    for ((_, s) in students.entries()) {
      if (s.sectionId == sectionId and s.session == session and s.status == #Active) {
        var totalPresent : Nat = 0;
        var totalAbsent  : Nat = 0;
        var totalLate    : Nat = 0;
        var d : Nat = 1;
        while (d <= totalDays) {
          let iso    = isoDate(year, month, d);
          let legacy = ddmmyyyy(year, month, d);
          let status = resolveStatus(s.id, s.admNo, iso, legacy, manualIdx, deviceIdx, holidaySet);
          switch (status) {
            case (#Present)  { totalPresent += 1 };
            case (#Late)     { totalLate    += 1 };
            case (#Absent)   { totalAbsent  += 1 };
            case (#Holiday or #Leave) {};
          };
          d += 1;
        };
        let attendedDays : Float = (totalPresent + totalLate).toFloat();
        let wdFloat      : Float = workingDays.toFloat();
        let percentage   : Float = if (wdFloat == 0.0) 0.0 else (attendedDays / wdFloat) * 100.0;
        result.add({
          studentId    = s.id;
          studentName  = s.fullName;
          admissionNo  = s.admNo;
          totalPresent;
          totalAbsent;
          totalLate;
          workingDays;
          percentage;
        });
      };
    };
    result.toArray()
  };

  public query func getAttendanceBreakdown(date : Text, session : Text) : async [AttendanceBreakdownRow] {
    // Build studentId → present flag, merging manual + device attendance
    let presentIds = mergedPresentStudentIds(date);
    // Back-compat: also build a map including absent records from manual attendance
    let attMap = Map.empty<Text, { status : { #Present; #Absent; #Late; #Leave } }>();
    for ((_, r) in attendance.entries()) {
      if (r.date == date) {
        attMap.add(r.studentId, { status = r.status });
      };
    };

    // Accumulators per sectionId
    let sectionPresent = Map.empty<Text, Nat>();
    let sectionAbsent  = Map.empty<Text, Nat>();
    let sectionTotal   = Map.empty<Text, Nat>();

    for ((_, s) in students.entries()) {
      if (s.session == session and s.status == #Active) {
        let sid = s.sectionId;
        let tot = switch (sectionTotal.get(sid))   { case (?n) n; case null 0 };
        let pre = switch (sectionPresent.get(sid)) { case (?n) n; case null 0 };
        let abs = switch (sectionAbsent.get(sid))  { case (?n) n; case null 0 };
        sectionTotal.add(sid, tot + 1);
        // Present if in manual-present set OR in device attendance set
        if (presentIds.get(s.id) != null) {
          sectionPresent.add(sid, pre + 1);
        } else {
          switch (attMap.get(s.id)) {
            case (?att) {
              switch (att.status) {
                case (#Present or #Late)  { sectionPresent.add(sid, pre + 1) };
                case (#Absent  or #Leave) { sectionAbsent.add(sid, abs + 1) };
              };
            };
            case null { sectionAbsent.add(sid, abs + 1) };
          };
        };
      };
    };

    let result = List.empty<AttendanceBreakdownRow>();
    for ((secId, total) in sectionTotal.entries()) {
      let present = switch (sectionPresent.get(secId)) { case (?n) n; case null 0 };
      let absent  = switch (sectionAbsent.get(secId))  { case (?n) n; case null 0 };
      let (secName, clText) : (Text, Text) = switch (sections.get(secId)) {
        case (?sec) (sec.sectionName, classLevelText(sec.classLevel));
        case null ("", "");
      };
      result.add({
        classLevelText = clText;
        sectionId      = secId;
        sectionName    = secName;
        presentCount   = present;
        absentCount    = absent;
        totalCount     = total;
      });
    };
    result.toArray()
  };

  public query func getStaffAttendanceBreakdown(date : Text) : async StaffAttBreakdown {
    // Build staffId → attendance record for date
    let attMap = Map.empty<Text, DevAttTypes.StaffAttendanceRecord>();
    for ((_, r) in staffAttendance.entries()) {
      if (r.date == date) {
        attMap.add(r.staffId, r);
      };
    };

    var totalCount   : Nat = 0;
    var presentCount : Nat = 0;
    let staffList = List.empty<{ staffId : Text; name : Text; status : Text; inTime : ?Text; outTime : ?Text }>();

    for ((_, s) in staff.entries()) {
      if (s.status == #Active) {
        totalCount += 1;
        switch (attMap.get(s.id)) {
          case (?rec) {
            // Has an attendance record for today → Present
            presentCount += 1;
            staffList.add({
              staffId = s.id;
              name    = s.fullName;
              status  = "Present";
              inTime  = rec.inTime;
              outTime = rec.outTime;
            });
          };
          case null {
            staffList.add({
              staffId = s.id;
              name    = s.fullName;
              status  = "Absent";
              inTime  = null;
              outTime = null;
            });
          };
        };
      };
    };

    { presentCount; totalCount; staffList = staffList.toArray() }
  };

  /// Summary of today's attendance across ALL sources (manual + device) for both
  /// students and staff. Used by the dashboard Today Attendance widget.
  public type AttendanceSummaryToday = {
    presentStudents : Int;
    totalStudents   : Int;
    presentStaff    : Int;
    totalStaff      : Int;
  };

  public query func getAttendanceSummaryToday(date : Text, session : Text) : async AttendanceSummaryToday {
    // ── Students ─────────────────────────────────────────────────────────────
    let presentStudentIds = mergedPresentStudentIds(date);
    var totalStudents : Int = 0;
    var presentStudents : Int = 0;
    for ((_, s) in students.entries()) {
      if (s.session == session and s.status == #Active) {
        totalStudents += 1;
        if (presentStudentIds.get(s.id) != null) {
          presentStudents += 1;
        };
      };
    };

    // ── Staff ────────────────────────────────────────────────────────────────
    // Build staffId → present flag from device attendance records
    let presentStaffIds = Map.empty<Text, Bool>();
    for ((_, r) in staffAttendance.entries()) {
      if (r.date == date) {
        presentStaffIds.add(r.staffId, true);
      };
    };
    var totalStaff : Int = 0;
    var presentStaff : Int = 0;
    for ((_, s) in staff.entries()) {
      if (s.status == #Active) {
        totalStaff += 1;
        if (presentStaffIds.get(s.id) != null) {
          presentStaff += 1;
        };
      };
    };

    { presentStudents; totalStudents; presentStaff; totalStaff }
  };
}
