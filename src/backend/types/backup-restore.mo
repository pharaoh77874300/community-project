/// Types for full-system backup and restore.
/// RestoreStats and RestoreResult are also declared inline in mixins/backup-restore-api.mo
/// for Motoko module boundary reasons; the two definitions must remain in sync.
module {

  /// Per-record error collected during restore.
  public type BackupError = {
    entityType : Text;
    recordId   : Text;
    reason     : Text;
  };

  /// Per-entity skipped counts (null-safety / schema-mismatch records).
  public type RestoreSkippedStats = {
    students           : Nat;
    staff              : Nat;
    feeCollections     : Nat;
    feePlans           : Nat;
    classTimetables    : Nat;
    examTimetables     : Nat;
    attendance         : Nat;
    inventory          : Nat;
    payrollRecords     : Nat;
    other              : Nat;
  };

  /// Statistics returned by restoreFromBackup — one counter per entity type.
  public type RestoreStats = {
    students           : Nat;
    staff              : Nat;
    sections           : Nat;
    sessions           : Nat;
    subjects           : Nat;
    subjectClassMaps   : Nat;
    feeHeadings        : Nat;
    feePlans           : Nat;
    feeCollections     : Nat;
    studentDiscounts   : Nat;
    studentOldBalances : Nat;
    classTimetables    : Nat;
    examTimetables     : Nat;
    attendance         : Nat;
    deviceAttendance   : Nat;
    staffAttendance    : Nat;
    faceEnrollments    : Nat;
    routes             : Nat;
    pickupPoints       : Nat;
    inventory          : Nat;
    inventoryTx        : Nat;
    payrollRecords     : Nat;
    staffPayouts       : Nat;
    staffIncentives    : Nat;
    staffLoans         : Nat;
    enhancedPayroll    : Nat;
    subjectAssignments : Nat;
    expenseHeads       : Nat;
    expenseEntries     : Nat;
    libraryBooks       : Nat;
    libraryIssues      : Nat;
    alumniRecords      : Nat;
    notifications      : Nat;
    chatRooms          : Nat;
    syllabusChapters   : Nat;
    syllabusContents   : Nat;
    userAccounts       : Nat;
    total              : Nat;
  };

  /// Result of a restore operation with per-record error collection.
  public type RestoreResult = {
    success       : Bool;
    message       : Text;
    successCount  : Nat;
    failCount     : Nat;
    skippedCount  : Nat;
    errors        : [BackupError];
    recordCounts  : RestoreStats;
    skippedCounts : ?RestoreSkippedStats;   // optional for backward compat
  };

}
