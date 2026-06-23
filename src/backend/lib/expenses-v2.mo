import Map "mo:core/Map";
import List "mo:core/List";
import Types "../types/expenses-v2";

/// Domain logic for the Expenses & Income module.
module {

  /// Create a new ExpenseHead.
  public func createHead(
    heads     : Map.Map<Text, Types.ExpenseHead>,
    genId     : () -> Text,
    name      : Text,
    type_     : Text,
    color     : Text,
    createdAt : Text,
  ) : Types.ExpenseHead {
    let id = genId();
    let head : Types.ExpenseHead = { id; name; type_; color; createdAt };
    heads.add(id, head);
    head
  };

  /// Update an existing ExpenseHead.
  public func updateHead(
    heads  : Map.Map<Text, Types.ExpenseHead>,
    id     : Text,
    name   : Text,
    type_  : Text,
    color  : Text,
  ) : Bool {
    switch (heads.get(id)) {
      case (?existing) {
        heads.add(id, { existing with name; type_; color });
        true
      };
      case null false;
    }
  };

  /// Delete an ExpenseHead and all its entries.
  public func deleteHead(
    heads   : Map.Map<Text, Types.ExpenseHead>,
    entries : Map.Map<Text, Types.ExpenseEntry>,
    id      : Text,
  ) : () {
    heads.remove(id);
    // Remove all entries that belong to this head
    let toRemove = entries.entries()
      |> List.fromIter<(Text, Types.ExpenseEntry)>(_)
      |> _.filter(func((_, e) : (Text, Types.ExpenseEntry)) : Bool { e.headId == id })
      |> _.map(func((k, _)) { k })
      |> _.toArray();
    for (k in toRemove.vals()) { entries.remove(k) };
  };

  /// Create a new ExpenseEntry.
  public func createEntry(
    entries     : Map.Map<Text, Types.ExpenseEntry>,
    genId       : () -> Text,
    headId      : Text,
    amount      : Float,
    date        : Text,
    description : Text,
    createdAt   : Text,
    createdBy   : Text,
  ) : Types.ExpenseEntry {
    let id = genId();
    let entry : Types.ExpenseEntry = { id; headId; amount; date; description; createdAt; createdBy };
    entries.add(id, entry);
    entry
  };

  /// Update an existing ExpenseEntry.
  public func updateEntry(
    entries     : Map.Map<Text, Types.ExpenseEntry>,
    id          : Text,
    headId      : Text,
    amount      : Float,
    date        : Text,
    description : Text,
  ) : Bool {
    switch (entries.get(id)) {
      case (?existing) {
        entries.add(id, { existing with headId; amount; date; description });
        true
      };
      case null false;
    }
  };

  /// Delete an ExpenseEntry.
  public func deleteEntry(
    entries : Map.Map<Text, Types.ExpenseEntry>,
    id      : Text,
  ) : () {
    entries.remove(id);
  };

  /// Compute aggregate income/expense statistics.
  public func computeStats(
    heads   : Map.Map<Text, Types.ExpenseHead>,
    entries : Map.Map<Text, Types.ExpenseEntry>,
  ) : Types.ExpenseStats {
    var totalIncome  : Float = 0.0;
    var totalExpense : Float = 0.0;
    for ((_, entry) in entries.entries()) {
      switch (heads.get(entry.headId)) {
        case (?head) {
          if (head.type_ == "income") {
            totalIncome += entry.amount;
          } else {
            totalExpense += entry.amount;
          };
        };
        case null {};
      };
    };
    { totalIncome; totalExpense; balance = totalIncome - totalExpense }
  };

}
