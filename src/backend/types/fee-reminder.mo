module {
  public type FeeReminderConfig = {
    gatewayUrl : Text;
    apiKey : Text;
    messageTemplate : Text;
    enabled : Bool;
    daysBeforeReminders : [Nat];
    daysAfterReminders : [Nat];
  };

  public type FeeReminderLog = {
    id : Nat;
    studentId : Text;
    studentName : Text;
    parentPhone : Text;
    dueDate : Text;
    reminderType : Text;
    sentAt : Int;
  };
};
