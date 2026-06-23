import Map "mo:core/Map";
import List "mo:core/List";
import Types "../types/device-attendance";

module {

  public type DeviceAttendanceRecord = Types.DeviceAttendanceRecord;
  public type StaffAttendanceRecord  = Types.StaffAttendanceRecord;
  public type AttendanceDevice       = Types.AttendanceDevice;
  public type PayrollCalculation     = Types.PayrollCalculation;

  // ─── Student device attendance ────────────────────────────────────────────

  /// Save a student device attendance record and return its assigned id.
  /// If `sessionId` is non-empty, override the record's sessionId field.
  public func record(
    deviceAttendance : Map.Map<Nat, DeviceAttendanceRecord>,
    nextId : { var value : Nat },
    rec : DeviceAttendanceRecord
  ) : Nat {
    let id = nextId.value;
    nextId.value += 1;
    deviceAttendance.add(id, { rec with id });
    id
  };

  /// Save a student device attendance record with an explicit sessionId.
  public func recordWithSession(
    deviceAttendance : Map.Map<Nat, DeviceAttendanceRecord>,
    nextId : { var value : Nat },
    rec : DeviceAttendanceRecord,
    sessionId : Text
  ) : Nat {
    let id = nextId.value;
    nextId.value += 1;
    deviceAttendance.add(id, { rec with id; sessionId });
    id
  };

  /// Update the outTime for an existing student record. Returns true if found.
  public func markOut(
    deviceAttendance : Map.Map<Nat, DeviceAttendanceRecord>,
    recordId : Nat,
    outTime : Text
  ) : Bool {
    switch (deviceAttendance.get(recordId)) {
      case (?rec) {
        deviceAttendance.add(recordId, { rec with outTime = ?outTime });
        true
      };
      case null false;
    }
  };

  /// Return all student records for a given date.
  public func getByDate(
    deviceAttendance : Map.Map<Nat, DeviceAttendanceRecord>,
    date : Text
  ) : [DeviceAttendanceRecord] {
    deviceAttendance.values()
      |> List.fromIter<DeviceAttendanceRecord>(_)
      |> _.filter(func(r : DeviceAttendanceRecord) : Bool { r.date == date })
      |> _.toArray()
  };

  /// Return all student records for a given date and session.
  /// Legacy records with empty sessionId are included for backward compat.
  public func getByDateAndSession(
    deviceAttendance : Map.Map<Nat, DeviceAttendanceRecord>,
    date : Text,
    sessionId : Text
  ) : [DeviceAttendanceRecord] {
    deviceAttendance.values()
      |> List.fromIter<DeviceAttendanceRecord>(_)
      |> _.filter(func(r : DeviceAttendanceRecord) : Bool {
          r.date == date and (r.sessionId == sessionId or r.sessionId == "")
        })
      |> _.toArray()
  };

  /// Return all student records for a given student id.
  public func getByStudent(
    deviceAttendance : Map.Map<Nat, DeviceAttendanceRecord>,
    studentId : Nat
  ) : [DeviceAttendanceRecord] {
    deviceAttendance.values()
      |> List.fromIter<DeviceAttendanceRecord>(_)
      |> _.filter(func(r : DeviceAttendanceRecord) : Bool { r.studentId == studentId })
      |> _.toArray()
  };

  /// Return student records filtered by date and device type text tag.
  public func getByDateAndType(
    deviceAttendance : Map.Map<Nat, DeviceAttendanceRecord>,
    date : Text,
    deviceTypeTag : Text
  ) : [DeviceAttendanceRecord] {
    deviceAttendance.values()
      |> List.fromIter<DeviceAttendanceRecord>(_)
      |> _.filter(func(r : DeviceAttendanceRecord) : Bool {
          r.date == date and deviceToText(r.deviceType) == deviceTypeTag
        })
      |> _.toArray()
  };

  /// Record a QR attendance entry for a student. Returns the new record id.
  public func markAttendanceFromQR(
    deviceAttendance : Map.Map<Nat, DeviceAttendanceRecord>,
    nextId : { var value : Nat },
    admNo : Text,
    _timestamp : Int,
    date : Text,
    studentId : Nat,
    studentName : Text,
    classLevel : Types.ClassLevel,
    section : Text
  ) : Nat {
    let rec : DeviceAttendanceRecord = {
      id = 0;       // overwritten by record()
      studentId;
      studentName;
      classLevel;
      section;
      deviceType = #QR;
      inTime = ?admNo;   // store admNo as inTime reference
      outTime = null;
      date;
      status = "Present";
      sessionId = "";
    };
    record(deviceAttendance, nextId, rec)
  };

  /// Record a QR attendance entry for a student with explicit sessionId.
  public func markAttendanceFromQRWithSession(
    deviceAttendance : Map.Map<Nat, DeviceAttendanceRecord>,
    nextId : { var value : Nat },
    admNo : Text,
    _timestamp : Int,
    date : Text,
    studentId : Nat,
    studentName : Text,
    classLevel : Types.ClassLevel,
    section : Text,
    sessionId : Text
  ) : Nat {
    let rec : DeviceAttendanceRecord = {
      id = 0;
      studentId;
      studentName;
      classLevel;
      section;
      deviceType = #QR;
      inTime = ?admNo;
      outTime = null;
      date;
      status = "Present";
      sessionId;
    };
    record(deviceAttendance, nextId, rec)
  };

  // ─── Staff device attendance ──────────────────────────────────────────────

  /// Record a staff attendance IN entry. Returns the new record id.
  public func recordStaff(
    staffAttendance : Map.Map<Nat, StaffAttendanceRecord>,
    nextId : { var value : Nat },
    staffId : Text,
    staffName : Text,
    date : Text,
    month : Nat,
    year : Nat,
    deviceType : AttendanceDevice,
    inTime : Text
  ) : Nat {
    let id = nextId.value;
    nextId.value += 1;
    let rec : StaffAttendanceRecord = {
      id; staffId; staffName; deviceType;
      inTime = ?inTime; outTime = null;
      date; month; year;
    };
    staffAttendance.add(id, rec);
    id
  };

  /// Update the outTime for a staff attendance record. Returns true if found.
  public func markStaffOut(
    staffAttendance : Map.Map<Nat, StaffAttendanceRecord>,
    recordId : Nat,
    outTime : Text
  ) : Bool {
    switch (staffAttendance.get(recordId)) {
      case (?rec) {
        staffAttendance.add(recordId, { rec with outTime = ?outTime });
        true
      };
      case null false;
    }
  };

  /// Return all staff attendance records for a given date.
  public func getStaffByDate(
    staffAttendance : Map.Map<Nat, StaffAttendanceRecord>,
    date : Text
  ) : [StaffAttendanceRecord] {
    staffAttendance.values()
      |> List.fromIter<StaffAttendanceRecord>(_)
      |> _.filter(func(r : StaffAttendanceRecord) : Bool { r.date == date })
      |> _.toArray()
  };

  /// Return all staff attendance records for a given staff member.
  public func getByStaff(
    staffAttendance : Map.Map<Nat, StaffAttendanceRecord>,
    staffId : Text
  ) : [StaffAttendanceRecord] {
    staffAttendance.values()
      |> List.fromIter<StaffAttendanceRecord>(_)
      |> _.filter(func(r : StaffAttendanceRecord) : Bool { r.staffId == staffId })
      |> _.toArray()
  };

  /// Return staff attendance records filtered by date and device type tag.
  public func getStaffByDateAndType(
    staffAttendance : Map.Map<Nat, StaffAttendanceRecord>,
    date : Text,
    deviceTypeTag : Text
  ) : [StaffAttendanceRecord] {
    staffAttendance.values()
      |> List.fromIter<StaffAttendanceRecord>(_)
      |> _.filter(func(r : StaffAttendanceRecord) : Bool {
          r.date == date and deviceToText(r.deviceType) == deviceTypeTag
        })
      |> _.toArray()
  };

  /// Return all staff attendance records for a given staff member in a specific month/year.
  public func getByStaffAndMonth(
    staffAttendance : Map.Map<Nat, StaffAttendanceRecord>,
    staffId : Text,
    month : Nat,
    year : Nat
  ) : [StaffAttendanceRecord] {
    staffAttendance.values()
      |> List.fromIter<StaffAttendanceRecord>(_)
      |> _.filter(func(r : StaffAttendanceRecord) : Bool {
          r.staffId == staffId and r.month == month and r.year == year
        })
      |> _.toArray()
  };

  /// Calculate payroll for a staff member based on attendance records.
  /// workingDays — total working days in the month as set by admin.
  /// staffSalary — the staff's monthly salary.
  public func calculatePayroll(
    staffAttendance : Map.Map<Nat, StaffAttendanceRecord>,
    staffId : Text,
    staffName : Text,
    staffSalary : Nat,
    month : Nat,
    year : Nat,
    workingDays : Nat
  ) : PayrollCalculation {
    let records = getByStaffAndMonth(staffAttendance, staffId, month, year);

    // Count unique dates (each date = 1 present day)
    let dateSet = Map.empty<Text, Bool>();
    var faceCount    : Nat = 0;
    var rfidCount    : Nat = 0;
    var biometricCount : Nat = 0;
    var qrCount      : Nat = 0;

    for (r in records.values()) {
      dateSet.add(r.date, true);
      switch (r.deviceType) {
        case (#Face)          { faceCount      += 1 };
        case (#RFID)          { rfidCount      += 1 };
        case (#ESSLBiometric) { biometricCount += 1 };
        case (#QR)            { qrCount        += 1 };
      }
    };

    let presentDays = dateSet.size();
    let absentDays  = if (workingDays >= presentDays) { Nat.sub(workingDays, presentDays) } else { 0 };

    // netPay = (presentDays / workingDays) × monthlySalary  (integer arithmetic)
    let netPay : Nat =
      if (workingDays == 0) { 0 }
      else { staffSalary * presentDays / workingDays };

    {
      staffId;
      staffName;
      month;
      year;
      monthlySalary  = staffSalary;
      workingDays;
      presentDays;
      absentDays;
      netPay;
      faceCount;
      rfidCount;
      biometricCount;
      qrCount;
    }
  };

  /// Return all staff attendance records for a given month and year (all staff).
  public func getAllStaffByMonth(
    staffAttendance : Map.Map<Nat, StaffAttendanceRecord>,
    month : Nat,
    year  : Nat
  ) : [StaffAttendanceRecord] {
    staffAttendance.values()
      |> List.fromIter<StaffAttendanceRecord>(_)
      |> _.filter(func(r : StaffAttendanceRecord) : Bool { r.month == month and r.year == year })
      |> _.toArray()
  };

  /// Update inTime and/or outTime for a staff attendance record.
  /// Pass null to leave a field unchanged. Returns true if record found.
  public func updateStaffRecord(
    staffAttendance : Map.Map<Nat, StaffAttendanceRecord>,
    recordId : Nat,
    inTime   : ?Text,
    outTime  : ?Text
  ) : Bool {
    switch (staffAttendance.get(recordId)) {
      case (?rec) {
        let updated : StaffAttendanceRecord = {
          rec with
          inTime  = switch inTime  { case (?t) ?t; case null rec.inTime  };
          outTime = switch outTime { case (?t) ?t; case null rec.outTime };
        };
        staffAttendance.add(recordId, updated);
        true
      };
      case null false;
    }
  };

  // ─── Helpers ─────────────────────────────────────────────────────────────

  /// Convert AttendanceDevice variant to Text tag.
  public func deviceToText(d : AttendanceDevice) : Text {
    switch (d) {
      case (#Face)          "Face";
      case (#RFID)          "RFID";
      case (#ESSLBiometric) "ESSLBiometric";
      case (#QR)            "QR";
    }
  };

};
