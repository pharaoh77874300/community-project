import Map "mo:core/Map";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import FeeReminderTypes "../types/fee-reminder";

mixin (
  feeReminderConfigVar : { var config : ?FeeReminderTypes.FeeReminderConfig },
  feeReminderLogs : Map.Map<Nat, FeeReminderTypes.FeeReminderLog>,
  logIdCounter : { var value : Nat },
) {

  public func saveFeeReminderConfig(
    gatewayUrl : Text,
    apiKey : Text,
    messageTemplate : Text,
    enabled : Bool,
    daysBeforeReminders : [Nat],
    daysAfterReminders : [Nat],
  ) : async { #ok : (); #err : Text } {
    feeReminderConfigVar.config := ?{
      gatewayUrl;
      apiKey;
      messageTemplate;
      enabled;
      daysBeforeReminders;
      daysAfterReminders;
    };
    #ok(());
  };

  public query func getFeeReminderConfig() : async ?FeeReminderTypes.FeeReminderConfig {
    feeReminderConfigVar.config;
  };

  public query func getFeeReminderLogs(limit : Nat) : async [FeeReminderTypes.FeeReminderLog] {
    let all = feeReminderLogs.values().toArray();
    let sorted = all.sort(func(a : FeeReminderTypes.FeeReminderLog, b : FeeReminderTypes.FeeReminderLog) : { #less; #equal; #greater } { if (a.sentAt > b.sentAt) #less else if (a.sentAt < b.sentAt) #greater else #equal });
    if (sorted.size() <= limit) sorted
    else Array.tabulate(limit, func(i : Nat) : FeeReminderTypes.FeeReminderLog { sorted[i] });
  };

  public func checkAndSendFeeReminders(
    studentFeeData : [{ studentId : Text; studentName : Text; parentPhone : Text; dueDate : Text; amountDue : Nat }]
  ) : async { sent : Nat; skipped : Nat } {
    let cfg = switch (feeReminderConfigVar.config) {
      case null { return { sent = 0; skipped = 0 } };
      case (?c) { c };
    };
    if (not cfg.enabled) { return { sent = 0; skipped = 0 } };

    let nowNs : Int = Time.now();
    let todayOrdinal = intToDateOrdinal(nowNs);
    let todayText = intToDateText(nowNs);

    var sent = 0;
    var skipped = 0;

    for (feeRecord in studentFeeData.values()) {
      let dueDateOrdinal = parseIsoDateOrdinal(feeRecord.dueDate);
      let diffDays : Int = dueDateOrdinal - todayOrdinal;

      // Check if we should send: matches a before or after threshold
      var reminderType : ?Text = null;
      if (diffDays >= 0) {
        // upcoming — check daysBeforeReminders
        for (d in cfg.daysBeforeReminders.values()) {
          if (diffDays == d.toInt()) {
            reminderType := ?("before_" # d.toText() # "d");
          };
        };
      } else {
        // overdue — check daysAfterReminders
        let daysOverdue = (-diffDays).toNat();
        for (d in cfg.daysAfterReminders.values()) {
          if (daysOverdue == d) {
            reminderType := ?("after_" # d.toText() # "d");
          };
        };
      };

      switch (reminderType) {
        case null { skipped += 1 };
        case (?rtype) {
          // Check duplicate: same studentId + dueDate + reminderType sent today
          let alreadySent = feeReminderLogs.values().any(func(log : FeeReminderTypes.FeeReminderLog) : Bool {
            log.studentId == feeRecord.studentId and
            log.dueDate == feeRecord.dueDate and
            log.reminderType == rtype and
            intToDateText(log.sentAt) == todayText;
          });
          if (alreadySent) {
            skipped += 1;
          } else {
            // Format message
            let msg = cfg.messageTemplate
              .replace(#text "{name}", feeRecord.studentName)
              .replace(#text "{amount}", feeRecord.amountDue.toText())
              .replace(#text "{dueDate}", feeRecord.dueDate);
            // Build JSON body
            let body = "{\"to\":\"" # feeRecord.parentPhone # "\",\"message\":\"" # msg # "\"}";
            // Log the reminder (HTTP delivery handled client-side)
            let logId = logIdCounter.value;
            feeReminderLogs.add(logId, {
              id = logId;
              studentId = feeRecord.studentId;
              studentName = feeRecord.studentName;
              parentPhone = feeRecord.parentPhone;
              dueDate = feeRecord.dueDate;
              reminderType = rtype;
              sentAt = Time.now();
            });
            logIdCounter.value += 1;
            sent += 1;
          };
        };
      };
    };

    { sent; skipped };
  };

  public func triggerFeeReminders(
    studentFeeData : [{ studentId : Text; studentName : Text; parentPhone : Text; dueDate : Text; amountDue : Nat }]
  ) : async { sent : Nat; skipped : Nat } {
    await checkAndSendFeeReminders(studentFeeData);
  };

  // ── helpers ──────────────────────────────────────────────────────────────────

  func parseIsoDateOrdinal(date : Text) : Int {
    let parts = date.split(#char '-').toArray();
    if (parts.size() < 3) return 0;
    let y : Int = switch (parts[0].toNat()) { case (?n) n.toInt(); case null 0 };
    let m : Int = switch (parts[1].toNat()) { case (?n) n.toInt(); case null 0 };
    let d : Int = switch (parts[2].toNat()) { case (?n) n.toInt(); case null 0 };
    y * 365 + m * 31 + d;
  };

  func intToDateOrdinal(ns : Int) : Int {
    // Convert nanoseconds since epoch to approximate day ordinal
    // 1 day = 86_400_000_000_000 ns
    ns / 86_400_000_000_000;
  };

  func intToDateText(ns : Int) : Text {
    // Returns "YYYY-MM-DD" from nanosecond timestamp
    let totalSeconds = ns / 1_000_000_000;
    let totalDays = totalSeconds / 86400;
    // Approximate: days since Unix epoch (1970-01-01)
    let d = totalDays.toNat();
    // Simple algorithm: year/month/day from days since epoch
    var year = 1970;
    var remaining = d;
    label yearLoop while (true) {
      let daysInYear = if (isLeapYear(year)) 366 else 365;
      if (remaining < daysInYear) break yearLoop;
      remaining -= daysInYear;
      year += 1;
    };
    let monthDays : [Nat] = [
      31,
      if (isLeapYear(year)) 29 else 28,
      31, 30, 31, 30, 31, 31, 30, 31, 30, 31,
    ];
    var month = 1;
    label monthLoop for (daysInMonth in monthDays.values()) {
      if (remaining < daysInMonth) break monthLoop;
      remaining -= daysInMonth;
      month += 1;
    };
    let day = remaining + 1;
    let mm = if (month < 10) "0" # month.toText() else month.toText();
    let dd = if (day < 10) "0" # day.toText() else day.toText();
    year.toText() # "-" # mm # "-" # dd;
  };

  func isLeapYear(y : Nat) : Bool {
    (y % 4 == 0 and y % 100 != 0) or y % 400 == 0;
  };
};
