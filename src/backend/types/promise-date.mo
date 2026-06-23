module {

  /// Single reschedule history entry.
  public type RescheduleEntry = {
    previousDate  : Text;   // dd/mm/yyyy
    newDate       : Text;   // dd/mm/yyyy
    rescheduledAt : Int;    // nanoseconds
    reason        : Text;
  };

  /// Status of a promised payment date.
  public type PromiseDateStatus = {
    #pending;
    #fulfilled;
    #overdue;
    #rescheduled;
  };

  /// A parent/guardian's committed payment date collected during a fee follow-up call.
  public type PromiseDate = {
    id                : Text;
    studentId         : Text;
    studentName       : Text;
    className         : Text;          // e.g. "Class 5" (renamed from class - reserved keyword)
    section           : Text;          // e.g. "A"
    amount            : Nat;           // INR amount promised
    promisedDate      : Text;          // dd/mm/yyyy — original date promised
    status            : PromiseDateStatus;
    createdAt         : Int;
    note              : Text;
    rescheduleHistory : [RescheduleEntry];
    createdBy         : Text;          // staff user who recorded the promise
  };

  /// Input record for creating a new promise date entry.
  public type CreatePromiseDateInput = {
    studentId    : Text;
    studentName  : Text;
    className    : Text;           // renamed from class
    section      : Text;
    amount       : Nat;
    promisedDate : Text;   // dd/mm/yyyy
    note         : Text;
    createdBy    : Text;
  };

  /// Input record for rescheduling a promise date.
  public type RescheduleInput = {
    id      : Text;
    newDate : Text;   // dd/mm/yyyy
    reason  : Text;
  };

};
