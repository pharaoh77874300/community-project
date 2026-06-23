import List "mo:core/List";
import Map "mo:core/Map";
import Time "mo:core/Time";
import Types "../types/promise-date";
import Nat "mo:core/Nat";

module {

  // ── Helpers ──────────────────────────────────────────────────────────────

  // ── Date comparison helpers ─────────────────────────────────────────────────

  /// Parse dd/mm/yyyy into a comparable integer YYYYMMDD.
  /// Returns 0 on parse failure (treated as very old).
  func parseDateToInt(ddmmyyyy : Text) : Nat {
    let parts = ddmmyyyy.split(#char '/') |> List.fromIter(_) |> _.toArray();
    if (parts.size() < 3) return 0;
    let dd = switch (Nat.fromText(parts[0])) { case (?n) n; case null return 0 };
    let mm = switch (Nat.fromText(parts[1])) { case (?n) n; case null return 0 };
    let yyyy = switch (Nat.fromText(parts[2])) { case (?n) n; case null return 0 };
    yyyy * 10000 + mm * 100 + dd
  };

  /// True if dateA (dd/mm/yyyy) is strictly before or equal to dateB.
  func dateBeforeOrEqual(dateA : Text, dateB : Text) : Bool {
    parseDateToInt(dateA) <= parseDateToInt(dateB)
  };

  /// Create a new PromiseDate record and add it to the store.
  public func create(
    store    : Map.Map<Text, Types.PromiseDate>,
    genId    : () -> Text,
    input    : Types.CreatePromiseDateInput
  ) : Types.PromiseDate {
    let id = genId();
    let record : Types.PromiseDate = {
      id;
      studentId         = input.studentId;
      studentName       = input.studentName;
      className         = input.className;
      section           = input.section;
      amount            = input.amount;
      promisedDate      = input.promisedDate;
      status            = #pending;
      createdAt         = Time.now();
      note              = input.note;
      rescheduleHistory = [];
      createdBy         = input.createdBy;
    };
    store.add(id, record);
    record
  };

  /// Return all promise dates (optionally filtered by status).
  public func list(
    store     : Map.Map<Text, Types.PromiseDate>,
    statusFilter : ?Types.PromiseDateStatus
  ) : [Types.PromiseDate] {
    let all = store.values() |> List.fromIter<Types.PromiseDate>(_);
    switch (statusFilter) {
      case null     { all.toArray() };
      case (?status) {
        all.filter(func(p : Types.PromiseDate) : Bool { p.status == status })
           .toArray()
      };
    }
  };

  /// Return only overdue entries: status == #pending AND promisedDate is in the past.
  public func listOverdue(
    store : Map.Map<Text, Types.PromiseDate>,
    today : Text   // dd/mm/yyyy
  ) : [Types.PromiseDate] {
    store.values()
      |> List.fromIter<Types.PromiseDate>(_)
      |> _.filter(func(p : Types.PromiseDate) : Bool {
          p.status == #pending and dateBeforeOrEqual(p.promisedDate, today)
        })
      |> _.toArray()
  };

  /// Update the status of a promise date entry.
  public func updateStatus(
    store  : Map.Map<Text, Types.PromiseDate>,
    id     : Text,
    status : Types.PromiseDateStatus
  ) : { #ok : Types.PromiseDate; #err : Text } {
    switch (store.get(id)) {
      case null { #err("Promise date not found: " # id) };
      case (?p) {
        let updated : Types.PromiseDate = { p with status };
        store.add(id, updated);
        #ok(updated)
      };
    }
  };

  /// Reschedule: push the old date into rescheduleHistory and set a new promisedDate.
  public func reschedule(
    store : Map.Map<Text, Types.PromiseDate>,
    input : Types.RescheduleInput
  ) : { #ok : Types.PromiseDate; #err : Text } {
    switch (store.get(input.id)) {
      case null { #err("Promise date not found: " # input.id) };
      case (?p) {
        let entry : Types.RescheduleEntry = {
          previousDate  = p.promisedDate;
          newDate       = input.newDate;
          rescheduledAt = Time.now();
          reason        = input.reason;
        };
        let updated : Types.PromiseDate = {
          p with
          promisedDate      = input.newDate;
          status            = #rescheduled;
          rescheduleHistory = p.rescheduleHistory.concat([entry]);
        };
        store.add(input.id, updated);
        #ok(updated)
      };
    }
  };

  /// Hard-delete a promise date entry.
  public func delete(
    store : Map.Map<Text, Types.PromiseDate>,
    id    : Text
  ) : Bool {
    if (store.containsKey(id)) {
      store.remove(id);
      true
    } else {
      false
    }
  };

  /// Mark all pending entries with a promisedDate before today as overdue.
  /// Called at load time or on a scheduled basis by the frontend.
  public func refreshOverdueStatuses(
    store : Map.Map<Text, Types.PromiseDate>,
    today : Text
  ) : Nat {
    var count : Nat = 0;
    let keys = store.keys() |> List.fromIter(_) |> _.toArray();
    for (id in keys.values()) {
      switch (store.get(id)) {
        case null {};
        case (?p) {
          if (p.status == #pending and dateBeforeOrEqual(p.promisedDate, today)) {
            store.add(id, { p with status = #overdue });
            count += 1;
          };
        };
      };
    };
    count
  };

};
