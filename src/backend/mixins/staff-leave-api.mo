import Map "mo:core/Map";
import Time "mo:core/Time";
import StaffLeaveTypes "../types/staff-leave";

mixin (
  staffLeaves : Map.Map<Nat, StaffLeaveTypes.StaffLeave>,
  leaveIdCounter : { var value : Nat },
) {

  public func applyForLeave(
    staffId : Text,
    staffName : Text,
    startDate : Text,
    endDate : Text,
    reason : Text,
  ) : async { #ok : Nat; #err : Text } {
    let id = leaveIdCounter.value;
    let leave : StaffLeaveTypes.StaffLeave = {
      id;
      staffId;
      staffName;
      startDate;
      endDate;
      reason;
      status = #Pending;
      appliedAt = Time.now();
      reviewedAt = null;
      reviewedBy = null;
    };
    staffLeaves.add(id, leave);
    leaveIdCounter.value += 1;
    #ok(id);
  };

  public func approveLeave(leaveId : Nat) : async { #ok : (); #err : Text } {
    switch (staffLeaves.get(leaveId)) {
      case null { #err("Leave not found") };
      case (?leave) {
        let updated : StaffLeaveTypes.StaffLeave = {
          leave with
          status = #Approved;
          reviewedAt = ?Time.now();
        };
        staffLeaves.add(leaveId, updated);
        #ok(());
      };
    };
  };

  public func rejectLeave(leaveId : Nat) : async { #ok : (); #err : Text } {
    switch (staffLeaves.get(leaveId)) {
      case null { #err("Leave not found") };
      case (?leave) {
        let updated : StaffLeaveTypes.StaffLeave = {
          leave with
          status = #Rejected;
          reviewedAt = ?Time.now();
        };
        staffLeaves.add(leaveId, updated);
        #ok(());
      };
    };
  };

  public query func getLeaveApplications() : async [StaffLeaveTypes.StaffLeave] {
    let all = staffLeaves.values().toArray();
    all.sort(func(a, b) { if (a.appliedAt > b.appliedAt) #less else if (a.appliedAt < b.appliedAt) #greater else #equal });
  };

  public query func getPendingLeaveApplications() : async [StaffLeaveTypes.StaffLeave] {
    let all = staffLeaves.values().toArray();
    let pending = all.filter(func(l : StaffLeaveTypes.StaffLeave) : Bool {
      switch (l.status) { case (#Pending) true; case _ false };
    });
    pending.sort(func(a, b) { if (a.appliedAt > b.appliedAt) #less else if (a.appliedAt < b.appliedAt) #greater else #equal });
  };

  public query func getLeavesByStaff(staffId : Text) : async [StaffLeaveTypes.StaffLeave] {
    let all = staffLeaves.values().toArray();
    all.filter(func(l : StaffLeaveTypes.StaffLeave) : Bool { l.staffId == staffId });
  };

  public query func isStaffOnLeave(staffId : Text, date : Text) : async Bool {
    let all = staffLeaves.values().toArray();
    switch (
      all.find(func(l : StaffLeaveTypes.StaffLeave) : Bool {
        l.staffId == staffId and
        (switch (l.status) { case (#Approved) true; case _ false }) and
        l.startDate <= date and
        date <= l.endDate;
      })
    ) {
      case (?_) true;
      case null false;
    };
  };

  public func processMonthEndLeaveDeductions(
    month : Nat,
    year : Nat,
  ) : async [StaffLeaveTypes.PayrollLeaveDeduction] {
    let monthStr = (if (month < 10) "0" else "") # month.toText();
    let prefix = year.toText() # "-" # monthStr;
    // Collect approved leaves overlapping this month
    let result = Map.empty<Text, { name : Text; days : Nat }>();
    staffLeaves.forEach(func(_, leave) {
      switch (leave.status) {
        case (#Approved) {
          // Count days in the month: days where startDate <= day <= endDate
          // and day starts with prefix
          // Simple approximation: count overlap days between leave period and the month
          let leaveStart = leave.startDate;
          let leaveEnd = leave.endDate;
          // Month boundaries
          let monthStart = prefix # "-01";
          let monthEnd = prefix # "-31"; // conservative upper bound
          let overlapStart = if (leaveStart > monthStart) leaveStart else monthStart;
          let overlapEnd = if (leaveEnd < monthEnd) leaveEnd else monthEnd;
          if (overlapStart <= overlapEnd) {
            // Count days in overlap
            let days = countDaysInRange(overlapStart, overlapEnd);
            if (days > 0) {
              switch (result.get(leave.staffId)) {
                case null {
                  result.add(leave.staffId, { name = leave.staffName; days });
                };
                case (?existing) {
                  result.add(leave.staffId, { existing with days = existing.days + days });
                };
              };
            };
          };
        };
        case _ {};
      };
    });
    let defaultBaseSalary : Float = 30000.0;
    let workingDays : Float = 26.0;
    let deductions = result.entries().map(func((staffId, info)) : StaffLeaveTypes.PayrollLeaveDeduction {
        let dailyRate = defaultBaseSalary / workingDays;
        {
          staffId;
          staffName = info.name;
          leaveDays = info.days;
          dailyRate;
          deductedAmount = dailyRate * info.days.toFloat();
        };
    }).toArray();
    deductions;
  };

  // Helper: count calendar days between two ISO dates (YYYY-MM-DD) inclusive
  func countDaysInRange(startDate : Text, endDate : Text) : Nat {
    // Parse as year*10000 + month*100 + day integers for simple comparison
    // Use a simple day counter: iterate month/day combos
    // For simplicity, use a rough calculation: days = parseDay(end) - parseDay(start) + 1
    let s = parseDateToOrdinal(startDate);
    let e = parseDateToOrdinal(endDate);
    if (e >= s) e - s + 1 else 0;
  };

  func parseDateToOrdinal(date : Text) : Nat {
    // date = "YYYY-MM-DD"
    let parts = date.split(#char '-');
    let arr = parts.toArray();
    if (arr.size() < 3) return 0;
    let year = switch (arr[0].toNat()) { case (?n) n; case null 0 };
    let month = switch (arr[1].toNat()) { case (?n) n; case null 0 };
    let day = switch (arr[2].toNat()) { case (?n) n; case null 0 };
    year * 365 + month * 31 + day;
  };
};
