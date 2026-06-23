import Map   "mo:core/Map";
import List  "mo:core/List";
import Time  "mo:core/Time";
import Types "../types/fee-extras";

module {
  public type StudentDiscount    = Types.StudentDiscount;
  public type StudentOldBalance  = Types.StudentOldBalance;
  public type DiscountStore      = Map.Map<Text, StudentDiscount>;
  public type OldBalanceStore    = Map.Map<Text, StudentOldBalance>;

  // ── Discounts ──────────────────────────────────────────────────────────────

  /// Upsert a per-student fee-heading discount.
  public func setDiscount(
    store     : DiscountStore,
    discount  : StudentDiscount,
  ) : StudentDiscount {
    store.add(discount.id, discount);
    discount
  };

  /// Return all discounts for a student.
  public func getDiscountsByStudent(store : DiscountStore, studentId : Text) : [StudentDiscount] {
    store.values()
      |> List.fromIter<StudentDiscount>(_)
      |> _.filter(func(d : StudentDiscount) : Bool { d.studentId == studentId })
      |> _.toArray()
  };

  /// Delete a discount entry.
  public func removeDiscount(store : DiscountStore, id : Text) : () {
    store.remove(id)
  };

  // ── Old Balances ───────────────────────────────────────────────────────────

  /// Upsert the old-balance record for a student in a given session.
  public func setOldBalance(
    store      : OldBalanceStore,
    balance    : StudentOldBalance,
  ) : StudentOldBalance {
    store.add(balance.id, balance);
    balance
  };

  /// Auto-persist remaining balance after a fee payment.
  /// Thin wrapper — delegates to autoCarryForwardFull with no pyd reduction.
  public func autoCarryForward(
    store      : OldBalanceStore,
    nextIdRef  : { var value : Nat },
    studentId  : Text,
    sessionId  : Text,
    totalDue   : Nat,
    amountPaid : Nat,
  ) : ?StudentOldBalance {
    autoCarryForwardFull(store, nextIdRef, studentId, sessionId, totalDue, amountPaid, 0.0)
  };

  /// Full carry-forward that also decrements previousYearDue by the amount paid toward it.
  /// `totalDue`           — current-session fees due (does NOT include old-balance/pyd rows).
  /// `amountPaid`         — amount actually paid for this collection.
  /// `previousYearDuePaid`— portion of the payment applied to the previousYearDue row (0.0 if none).
  ///
  /// Balance rules:
  ///   amountPaid < totalDue  → shortfall stored as positive old balance (debt).
  ///   amountPaid > totalDue  → excess stored as negative old balance (advance credit).
  ///   amountPaid == totalDue → old balance zeroed.
  ///   previousYearDue decremented by `previousYearDuePaid`, floored at 0, null when 0.
  public func autoCarryForwardFull(
    store               : OldBalanceStore,
    nextIdRef           : { var value : Nat },
    studentId           : Text,
    sessionId           : Text,
    totalDue            : Nat,
    amountPaid          : Nat,
    previousYearDuePaid : Float,
  ) : ?StudentOldBalance {
    // Positive = owed by student; negative = advance credit
    let remainingFloat : Float = if (amountPaid >= totalDue) {
      let excess : Nat = amountPaid - totalDue;
      if (excess == 0) { 0.0 } else { -(excess.toFloat()) }
    } else {
      let diff : Nat = totalDue - amountPaid;
      diff.toFloat()
    };

    // Find existing record to upsert
    let existing = store.values()
      |> List.fromIter<StudentOldBalance>(_)
      |> _.find(func(b : StudentOldBalance) : Bool {
          b.studentId == studentId and b.sessionId == sessionId
        });

    // Compute updated previousYearDue after deducting what was paid
    let updatedPyd : ?Float = switch (existing) {
      case (?b) {
        let currentPyd = switch (b.previousYearDue) { case (?v) v; case null 0.0 };
        let newPyd = currentPyd - previousYearDuePaid;
        let clampedPyd = if (newPyd < 0.0) { 0.0 } else { newPyd };
        if (clampedPyd == 0.0) { null } else { ?clampedPyd }
      };
      case null null;
    };

    if (remainingFloat != 0.0 or existing != null) {
      let recId : Text = switch (existing) {
        case (?b) b.id;
        case null {
          let newId = nextIdRef.value;
          nextIdRef.value += 1;
          newId.toText()
        };
      };
      let updated : StudentOldBalance = {
        id              = recId;
        studentId;
        sessionId;
        amount          = remainingFloat;
        previousYearDue = updatedPyd;
        addedAt         = Time.now();
      };
      store.add(recId, updated);
      ?updated
    } else {
      null
    }
  };

  /// Return the old balance for a specific student + session, or null.
  public func getOldBalance(
    store     : OldBalanceStore,
    studentId : Text,
    sessionId : Text,
  ) : ?StudentOldBalance {
    store.values()
      |> List.fromIter<StudentOldBalance>(_)
      |> _.find(func(b : StudentOldBalance) : Bool {
          b.studentId == studentId and b.sessionId == sessionId
        })
  };

  /// Return a combined balance summary for Collect Fees display.
  /// oldBalance > 0: money owed; oldBalance < 0: advance credit to subtract.
  public func getBalanceSummary(
    store     : OldBalanceStore,
    studentId : Text,
    sessionId : Text,
  ) : { oldBalance : Float; previousYearDue : Float } {
    switch (getOldBalance(store, studentId, sessionId)) {
      case (?b) {
        let pyd = switch (b.previousYearDue) { case (?v) v; case null 0.0 };
        { oldBalance = b.amount; previousYearDue = pyd }
      };
      case null { { oldBalance = 0.0; previousYearDue = 0.0 } };
    }
  };

  /// Return all old-balance records for a student across sessions.
  public func getOldBalancesByStudent(
    store     : OldBalanceStore,
    studentId : Text,
  ) : [StudentOldBalance] {
    store.values()
      |> List.fromIter<StudentOldBalance>(_)
      |> _.filter(func(b : StudentOldBalance) : Bool { b.studentId == studentId })
      |> _.toArray()
  };
};
