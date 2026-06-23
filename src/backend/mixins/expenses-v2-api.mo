import Map "mo:core/Map";
import ETypes "../types/expenses-v2";
import ExpLib "../lib/expenses-v2";
import List "mo:core/List";
import Time "mo:core/Time";
import Nat "mo:core/Nat";

/// Public API mixin for the Expenses & Income module (v2 — real data, Float amounts).
mixin (
  expenseHeadsV2  : Map.Map<Text, ETypes.ExpenseHead>,
  expenseEntriesV2 : Map.Map<Text, ETypes.ExpenseEntry>,
  genExpenseId    : { var value : Nat },
) {

  // ── Expense Heads ────────────────────────────────────────────────────────

  func genExpenseIdText() : Text {
    let id = genExpenseId.value;
    genExpenseId.value += 1;
    id.toText()
  };

  /// Add a new expense/income category head.
  public shared func addExpenseHeadV2(
    name   : Text,
    type_  : Text,
    color  : Text,
  ) : async ETypes.ExpenseHead {
    let createdAt = debug_show(Time.now());
    let genIdFn = func() : Text {
      genExpenseId.value += 1;
      "EH" # genExpenseId.value.toText()
    };
    ExpLib.createHead(expenseHeadsV2, genIdFn, name, type_, color, createdAt)
  };

  /// Update an existing expense/income head.
  public shared func updateExpenseHeadV2(
    id     : Text,
    name   : Text,
    type_  : Text,
    color  : Text,
  ) : async { #ok : Text; #err : Text } {
    if (ExpLib.updateHead(expenseHeadsV2, id, name, type_, color)) {
      #ok("Updated")
    } else {
      #err("Not found")
    }
  };

  /// Delete an expense/income head (and all its entries).
  public shared func deleteExpenseHeadV2(
    id : Text,
  ) : async { #ok : Text; #err : Text } {
    switch (expenseHeadsV2.get(id)) {
      case null { #err("Not found") };
      case (?_) {
        ExpLib.deleteHead(expenseHeadsV2, expenseEntriesV2, id);
        #ok("Deleted")
      };
    }
  };

  /// Return all expense/income heads.
  public query func getExpenseHeadsV2() : async [ETypes.ExpenseHead] {
    expenseHeadsV2.values()
      |> List.fromIter<ETypes.ExpenseHead>(_)
      |> _.toArray()
  };

  // ── Expense Entries ──────────────────────────────────────────────────────

  /// Add a new expense or income entry.
  public shared func addExpenseEntryV2(
    headId      : Text,
    amount      : Float,
    date        : Text,
    description : Text,
    createdBy   : Text,
  ) : async ETypes.ExpenseEntry {
    let createdAt = debug_show(Time.now());
    let genIdFn = func() : Text {
      genExpenseId.value += 1;
      "EE" # genExpenseId.value.toText()
    };
    ExpLib.createEntry(expenseEntriesV2, genIdFn, headId, amount, date, description, createdAt, createdBy)
  };

  /// Update an existing expense entry.
  public shared func updateExpenseEntryV2(
    id          : Text,
    headId      : Text,
    amount      : Float,
    date        : Text,
    description : Text,
  ) : async { #ok : Text; #err : Text } {
    if (ExpLib.updateEntry(expenseEntriesV2, id, headId, amount, date, description)) {
      #ok("Updated")
    } else {
      #err("Not found")
    }
  };

  /// Delete an expense entry.
  public shared func deleteExpenseEntryV2(
    id : Text,
  ) : async { #ok : Text; #err : Text } {
    switch (expenseEntriesV2.get(id)) {
      case null { #err("Not found") };
      case (?_) {
        ExpLib.deleteEntry(expenseEntriesV2, id);
        #ok("Deleted")
      };
    }
  };

  /// Return all expense entries, optionally filtered by headId.
  public query func getExpenseEntriesV2(
    headId : ?Text,
  ) : async [ETypes.ExpenseEntry] {
    let all = expenseEntriesV2.values()
      |> List.fromIter<ETypes.ExpenseEntry>(_);
    switch (headId) {
      case (?hid) {
        all.filter(func(e : ETypes.ExpenseEntry) : Bool { e.headId == hid })
           .toArray()
      };
      case null { all.toArray() };
    }
  };

  // ── Statistics ───────────────────────────────────────────────────────────

  /// Return aggregated income vs expense totals.
  public query func getExpenseStats() : async ETypes.ExpenseStats {
    ExpLib.computeStats(expenseHeadsV2, expenseEntriesV2)
  };

}
