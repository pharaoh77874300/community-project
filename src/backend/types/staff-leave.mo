module {
  public type LeaveStatus = { #Pending; #Approved; #Rejected };

  public type StaffLeave = {
    id : Nat;
    staffId : Text;
    staffName : Text;
    startDate : Text;
    endDate : Text;
    reason : Text;
    status : LeaveStatus;
    appliedAt : Int;
    reviewedAt : ?Int;
    reviewedBy : ?Text;
  };

  public type PayrollLeaveDeduction = {
    staffId : Text;
    staffName : Text;
    leaveDays : Nat;
    dailyRate : Float;
    deductedAmount : Float;
  };
};
