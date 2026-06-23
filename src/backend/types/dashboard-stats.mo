module {
  /// One entry in the recent-activity log.
  public type ActivityEntry = {
    timestamp   : Int;    // nanoseconds
    actionType  : Text;   // e.g. "payment", "addStudent", "addStaff", "promotion"
    description : Text;
    userName    : Text;
  };

  /// Individual payment summary for the "Fees Collected Today" drill-down.
  public type FeePaymentSummary = {
    studentName  : Text;
    admNo        : Text;
    className    : Text;
    amount       : Nat;
    receiverName : Text;
    paymentMode  : Text;
    receiptNo    : Text;
  };

  /// Rich fee-payment row used in the fee register, daily breakdown modal,
  /// and the getFeeCollectionSummaryToday widget — single source of truth.
  public type FeePaymentRow = {
    studentId   : Text;
    studentName : Text;
    admissionNo : Text;
    className   : Text;
    sectionName : Text;
    amountPaid  : Nat;
    feeHeads    : [Text];   // names of fee headings paid in this receipt
    paymentMode : Text;
    receiptNo   : Text;
    date        : Text;     // dd/mm/yyyy
  };

  /// Response for getFeeCollectionSummaryToday — widget value + modal rows
  /// from the same source of truth.
  public type FeeCollectionSummaryToday = {
    totalAmount  : Nat;
    studentCount : Nat;
    rows         : [FeePaymentRow];
  };

  /// Per-month fee collection total — April–March academic year order.
  public type MonthlyFeeTotal = {
    month  : Text;   // e.g. "April", "May", ... "March"
    year   : Nat;    // calendar year of that month
    total  : Nat;    // sum of all non-deleted payments in that month
  };

  /// Rich dashboard statistics for a specific session.
  public type DashboardStatsV2 = {
    totalStudents               : Nat;
    totalStaff                  : Nat;
    feesCollectedToday          : Nat;
    feesCollectedThisMonth      : Nat;
    feesCollectedThisYear       : Nat;
    pendingFeesTotal            : Nat;
    attendanceTodayPercent      : ?Float;   // null when no attendance recorded today
    staffAttendancePct          : ?Float;   // staff present / total staff; null if no staff
    totalClasses                : Nat;
    totalSections               : Nat;
    recentActivity              : [ActivityEntry];
    feesCollectedTodayBreakdown : [FeePaymentSummary];  // for drill-down modal
    monthlyFeeData              : [MonthlyFeeTotal];    // real per-month totals April–March
  };
};
