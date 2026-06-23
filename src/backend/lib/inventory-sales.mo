import Map "mo:core/Map";
import List "mo:core/List";
import Types "../types/inventory-sales";

/// Domain logic for inventory daily-sales analytics.
module {

  /// Return all transactions for a specific date string.
  public func getByDate<T <: { date : Text }>(
    transactions : Map.Map<Text, T>,
    date         : Text,
  ) : [T] {
    let result = List.empty<T>();
    for (t in transactions.values()) {
      if (t.date == date) { result.add(t) }
    };
    result.toArray()
  };

  /// Build a daily-sales summary list from all inventory transactions.
  public func buildDailySummary<T <: {
    date            : Text;
    transactionType : { #Purchase; #Sale; #Adjustment };
    quantity        : Int;
    totalAmount     : Nat;
  }>(
    transactions : Map.Map<Text, T>,
  ) : [Types.DailySalesSummary] {
    let acc = Map.empty<Text, { var totalSales : Nat; var totalAmount : Float; var itemsSold : Nat }>();
    for ((_, t) in transactions.entries()) {
      switch (t.transactionType) {
        case (#Sale) {
          switch (acc.get(t.date)) {
            case (?entry) {
              entry.totalSales  += 1;
              entry.totalAmount += t.totalAmount.toFloat();
              let qty = if (t.quantity < 0) (-t.quantity).toNat() else t.quantity.toNat();
              entry.itemsSold   += qty;
            };
            case null {
              let qty = if (t.quantity < 0) (-t.quantity).toNat() else t.quantity.toNat();
              acc.add(t.date, {
                var totalSales  = 1;
                var totalAmount = t.totalAmount.toFloat();
                var itemsSold   = qty;
              });
            };
          };
        };
        case _ {};
      };
    };
    let result = List.empty<Types.DailySalesSummary>();
    for ((date, e) in acc.entries()) {
      result.add({ date; totalSales = e.totalSales; totalAmount = e.totalAmount; itemsSold = e.itemsSold })
    };
    result.toArray()
  };

}
