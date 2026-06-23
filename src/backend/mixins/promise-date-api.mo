import Map "mo:core/Map";
import Types "../types/promise-date";
import PromiseDateLib "../lib/promise-date";

mixin (
  promiseDates : Map.Map<Text, Types.PromiseDate>,
  genPromiseDateId : () -> Text
) {

  /// Bulk-refresh overdue statuses: marks all pending entries whose date has passed.
  /// Returns the count of entries updated. Call with today's date as dd/mm/yyyy.
  public shared func refreshOverduePromiseDates(today : Text) : async Nat {
    PromiseDateLib.refreshOverdueStatuses(promiseDates, today)
  };

  /// Create a new promise date entry (staff/admin only).
  public shared func savePromiseDate(
    input : Types.CreatePromiseDateInput
  ) : async Types.PromiseDate {
    PromiseDateLib.create(promiseDates, genPromiseDateId, input)
  };

  /// List all promise date entries, optionally filtered by status text
  /// ("pending" | "fulfilled" | "overdue" | "rescheduled" | "" for all).
  public query func listPromiseDates(statusFilter : Text) : async [Types.PromiseDate] {
    let filter : ?Types.PromiseDateStatus = switch (statusFilter) {
      case "pending"     ?#pending;
      case "fulfilled"   ?#fulfilled;
      case "overdue"     ?#overdue;
      case "rescheduled" ?#rescheduled;
      case _             null;
    };
    PromiseDateLib.list(promiseDates, filter)
  };

  /// List all entries that are currently overdue (status=pending and date passed).
  public query func listOverduePromiseDates(today : Text) : async [Types.PromiseDate] {
    PromiseDateLib.listOverdue(promiseDates, today)
  };

  /// Update the status of a promise date entry.
  public shared func updatePromiseDateStatus(
    id     : Text,
    status : Text
  ) : async { #ok : Types.PromiseDate; #err : Text } {
    let s : Types.PromiseDateStatus = switch (status) {
      case "fulfilled"   #fulfilled;
      case "overdue"     #overdue;
      case "rescheduled" #rescheduled;
      case _             #pending;
    };
    PromiseDateLib.updateStatus(promiseDates, id, s)
  };

  /// Reschedule a promise date to a new date.
  public shared func reschedulePromiseDate(
    id      : Text,
    newDate : Text,
    reason  : Text
  ) : async { #ok : Types.PromiseDate; #err : Text } {
    PromiseDateLib.reschedule(promiseDates, { id; newDate; reason })
  };

  /// Delete a promise date entry.
  public shared func deletePromiseDate(id : Text) : async Bool {
    PromiseDateLib.delete(promiseDates, id)
  };

};
