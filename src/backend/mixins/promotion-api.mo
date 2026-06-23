import Map          "mo:core/Map";
import List         "mo:core/List";
import Float        "mo:core/Float";
import Time         "mo:core/Time";
import FeeExtrasTypes "../types/fee-extras";
import PromotionTypes "../types/promotion";
import ExamResultsTypes "../types/exam-results";
import ClassTimetableTypes "../types/class-timetable";
import Int "mo:core/Int";

/// Public API for bulk student promotion and promotion preview.
mixin (
  students      : Map.Map<Text, {
    id               : Text;
    admNo            : Text;
    fullName         : Text;
    fatherName       : Text;
    motherName       : Text;
    fatherMobile     : Text;
    motherMobile     : ?Text;
    dateOfBirth      : Text;
    gender           : Text;
    currentAddress   : Text;
    permanentAddress : Text;
    classLevel       : { #PlayWay; #LKG; #UKG;
                         #Class1; #Class2; #Class3; #Class4; #Class5; #Class6;
                         #Class7; #Class8; #Class9; #Class10; #Class11; #Class12 };
    sectionId        : Text;
    session          : Text;
    photoUrl         : ?Text;
    status           : { #Active; #Discontinued; #Graduated };
    bloodGroup       : ?Text;
    religion         : ?Text;
    category         : ?Text;
    aadhaarNo        : ?Text;
    transportRouteId : ?Text;
    transportPickupPointId : ?Text;
    busNo            : ?Text;
    createdAt        : Int;
    mobile           : ?Text;
    srNo             : ?Text;
    penNo            : ?Text;
    apaarNo          : ?Text;
    prevSchool       : ?Text;
    admissionDate    : ?Text;
  }>,
  feePayments    : Map.Map<Text, {
    id         : Text;
    studentId  : Text;
    sessionId  : Text;
    totalDue   : Nat;
    totalAmount : Nat;
    isDeleted  : Bool;
    receiptNo  : Text;
    paymentDate : Text;
    items : [{ headingId : Text; month : Text; amount : Nat }];
    otherFee : ?{ description : Text; amount : Nat };
    balance : Int;
    paymentMode : Text;
    upiRef : ?Text;
    remarks : ?Text;
    createdBy : Text;
    createdAt : Int;
    lateFees : Nat;
    discountTotal : Nat;
    balanceCarriedForward : Float;
  }>,
  studentDiscounts  : Map.Map<Text, FeeExtrasTypes.StudentDiscount>,
  studentOldBalances : Map.Map<Text, FeeExtrasTypes.StudentOldBalance>,
  nextIdRef : { var value : Nat },
  feePlansStore    : Map.Map<Text, {
    id            : Text;
    classLevel    : { #PlayWay; #LKG; #UKG;
                      #Class1; #Class2; #Class3; #Class4; #Class5; #Class6;
                      #Class7; #Class8; #Class9; #Class10; #Class11; #Class12 };
    sectionId     : ?Text;
    session       : Text;
    monthlyAmounts : [(Text, Nat)];
  }>,
  classTimetablesStore : Map.Map<Text, ClassTimetableTypes.ClassTimetable>,
  examConfigsStore : Map.Map<Text, ExamResultsTypes.ExamConfig>,
  teacherAssignmentsStore : Map.Map<Text, { id : Text; teacherId : Text; classLevel : { #PlayWay; #LKG; #UKG; #Class1; #Class2; #Class3; #Class4; #Class5; #Class6; #Class7; #Class8; #Class9; #Class10; #Class11; #Class12 }; sectionId : ?Text; subjectId : Text; session : Text }>,
  sectionsStore : Map.Map<Text, { id : Text; classLevel : { #PlayWay; #LKG; #UKG; #Class1; #Class2; #Class3; #Class4; #Class5; #Class6; #Class7; #Class8; #Class9; #Class10; #Class11; #Class12 }; sectionName : Text; roomNo : ?Text; teacherId : ?Text }>,
) {

  type PromClassLevel = {
    #PlayWay; #LKG; #UKG;
    #Class1; #Class2; #Class3; #Class4; #Class5; #Class6;
    #Class7; #Class8; #Class9; #Class10; #Class11; #Class12
  };

  type PromStudent = {
    id               : Text;
    admNo            : Text;
    fullName         : Text;
    fatherName       : Text;
    motherName       : Text;
    fatherMobile     : Text;
    motherMobile     : ?Text;
    dateOfBirth      : Text;
    gender           : Text;
    currentAddress   : Text;
    permanentAddress : Text;
    classLevel       : PromClassLevel;
    sectionId        : Text;
    session          : Text;
    photoUrl         : ?Text;
    status           : { #Active; #Discontinued; #Graduated };
    bloodGroup       : ?Text;
    religion         : ?Text;
    category         : ?Text;
    aadhaarNo        : ?Text;
    transportRouteId : ?Text;
    transportPickupPointId : ?Text;
    busNo            : ?Text;
    createdAt        : Int;
    mobile           : ?Text;
    srNo             : ?Text;
    penNo            : ?Text;
    apaarNo          : ?Text;
    prevSchool       : ?Text;
    admissionDate    : ?Text;
  };

  /// Promotion order: returns next ClassLevel or null for Class12 (graduate).
  func nextClass(c : PromClassLevel) : ?PromClassLevel {
    switch c {
      case (#PlayWay) ?#LKG;
      case (#LKG)     ?#UKG;
      case (#UKG)     ?#Class1;
      case (#Class1)  ?#Class2;
      case (#Class2)  ?#Class3;
      case (#Class3)  ?#Class4;
      case (#Class4)  ?#Class5;
      case (#Class5)  ?#Class6;
      case (#Class6)  ?#Class7;
      case (#Class7)  ?#Class8;
      case (#Class8)  ?#Class9;
      case (#Class9)  ?#Class10;
      case (#Class10) ?#Class11;
      case (#Class11) ?#Class12;
      case (#Class12) null;
    }
  };

  func genNextId() : Text {
    let id = nextIdRef.value;
    nextIdRef.value += 1;
    id.toText()
  };

  /// Find an existing section by classLevel+sectionName or create a new one.
  /// Returns the section id (guaranteed valid for use in student records).
  func findOrCreateSection(
    cl : PromClassLevel,
    sectionName : Text,
  ) : Text {
    let found = sectionsStore.values()
      |> List.fromIter<{ id : Text; classLevel : PromClassLevel; sectionName : Text; roomNo : ?Text; teacherId : ?Text }>(_)
      |> _.find(func(sec : { id : Text; classLevel : PromClassLevel; sectionName : Text; roomNo : ?Text; teacherId : ?Text }) : Bool {
          sec.classLevel == cl and sec.sectionName == sectionName
        });
    switch found {
      case (?sec) { sec.id };
      case null {
        let newId = Time.now().toText() # "_" # sectionName;
        sectionsStore.add(newId, {
          id          = newId;
          classLevel  = cl;
          sectionName = sectionName;
          roomNo      = null;
          teacherId   = null;
        });
        newId
      };
    }
  };

  type FeePaymentSlice = {
    id : Text; studentId : Text; sessionId : Text;
    totalDue : Nat; totalAmount : Nat; isDeleted : Bool;
    receiptNo : Text; paymentDate : Text;
    items : [{ headingId : Text; month : Text; amount : Nat }];
    otherFee : ?{ description : Text; amount : Nat };
    balance : Int; paymentMode : Text; upiRef : ?Text;
    remarks : ?Text; createdBy : Text; createdAt : Int;
    lateFees : Nat; discountTotal : Nat; balanceCarriedForward : Float;
  };

  type FeePlanSlice = {
    id            : Text;
    classLevel    : { #PlayWay; #LKG; #UKG;
                      #Class1; #Class2; #Class3; #Class4; #Class5; #Class6;
                      #Class7; #Class8; #Class9; #Class10; #Class11; #Class12 };
    sectionId     : ?Text;
    session       : Text;
    monthlyAmounts : [(Text, Nat)];
  };

  /// Compute old balance for a student in a session:
  /// = totalFeePlanAmount - totalPaid
  /// Falls back to payment-record difference when no fee plan is found.
  /// Compute old balance for a student in a session:
  /// Uses actual fee payment records as the primary source:
  ///   balance = sum(totalDue - totalAmount) across all non-deleted receipts.
  /// Falls back to fee plan total when no payment records exist (full year owed).
  /// This ensures real unpaid amounts are carried forward during promotion.
  func computeOldBalance(studentId : Text, sessionId : Text) : Float {
    // Collect all non-deleted payment records for this student + session
    let studentPayments = feePayments.values()
      |> List.fromIter<FeePaymentSlice>(_)
      |> _.filter(func(p : FeePaymentSlice) : Bool {
          p.studentId == studentId and p.sessionId == sessionId and not p.isDeleted
        });

    let paymentCount = studentPayments.size();

    if (paymentCount > 0) {
      // Primary: sum actual (totalDue - totalAmount) per receipt = net unpaid
      let unpaid = studentPayments.foldLeft(0.0, func(acc : Float, p : FeePaymentSlice) : Float {
        let due   = p.totalDue.toFloat();
        let paid  = p.totalAmount.toFloat();
        let diff  = due - paid;
        acc + diff
      });
      if (unpaid > 0.0) unpaid else 0.0
    } else {
      // Fallback: no payment records → derive from fee plan (full annual amount owed)
      let studentOpt = students.get(studentId);
      switch (studentOpt) {
        case null 0.0;
        case (?s) {
          let sectionPlan = feePlansStore.values()
            |> List.fromIter<FeePlanSlice>(_)
            |> _.find(func(p : FeePlanSlice) : Bool {
                p.session == sessionId and
                p.classLevel == s.classLevel and
                (switch (p.sectionId) { case (?sid) sid == s.sectionId; case null false })
              });
          let planOpt : ?FeePlanSlice = switch (sectionPlan) {
            case (?p) ?p;
            case null {
              feePlansStore.values()
                |> List.fromIter<FeePlanSlice>(_)
                |> _.find(func(p : FeePlanSlice) : Bool {
                    p.session == sessionId and p.classLevel == s.classLevel and p.sectionId == null
                  })
            };
          };
          switch (planOpt) {
            case null 0.0;
            case (?plan) {
              // Deduplicate by headingId, sum monthly × 12
              let dedupMap = Map.empty<Text, Nat>();
              for ((hid, amt) in plan.monthlyAmounts.values()) {
                dedupMap.add(hid, amt);
              };
              var total : Nat = 0;
              for ((_hid, amt) in dedupMap.entries()) {
                total += amt * 12;
              };
              total.toFloat()
            };
          }
        };
      }
    }
  };

  /// Copy all discounts for a student to a new session tag
  /// (discounts are session-independent; this is a no-op since discounts carry forward automatically,
  ///  but we ensure a clean new-session set by re-tagging if needed).
  /// In this implementation, discounts are keyed by student+heading and are already
  /// global — no copy needed. This function is a hook for future session-scoped discounts.
  func copyDiscounts(_studentId : Text, _fromSession : Text, _toSession : Text) : () {
    // Discounts are already carried forward globally.
    // Future: if discounts become session-scoped, copy them here.
    ()
  };

  /// Count discounts for a student.
  func countDiscounts(studentId : Text) : Nat {
    studentDiscounts.values()
      |> List.fromIter<FeeExtrasTypes.StudentDiscount>(_)
      |> _.filter(func(d : FeeExtrasTypes.StudentDiscount) : Bool { d.studentId == studentId })
      |> _.size()
  };

  // ── Public Endpoints ────────────────────────────────────────────────────────

  /// Preview which students will be promoted from fromClass in fromSession.
  public query func getPromotionPreview(
    fromClass   : PromClassLevel,
    fromSession : Text,
  ) : async [PromotionTypes.PromotionPreviewItem] {
    let matching = students.values()
      |> List.fromIter<PromStudent>(_)
      |> _.filter(func(s : PromStudent) : Bool {
          s.classLevel == fromClass and s.session == fromSession and s.status == #Active
        });
    matching.map<PromStudent, PromotionTypes.PromotionPreviewItem>(func(s : PromStudent) : PromotionTypes.PromotionPreviewItem {
      let bal = computeOldBalance(s.id, fromSession);
      {
        studentId    = s.id;
        fullName     = s.fullName;
        admNo        = s.admNo;
        oldBalance   = bal;
        discountCount = countDiscounts(s.id);
        hasTransport = switch (s.transportRouteId) { case null false; case (?_) true };
      }
    })
    |> _.toArray()
  };

  /// Promote all active students from fromClass/fromSession to the next class in newSession.
  /// - Class12 students are graduated (isDiscontinued = true).
  /// - transportRouteId is carried forward unchanged.
  /// - StudentOldBalance is saved for newSession = totalDue - totalPaid in fromSession.
  public shared func promoteBulkStudents(
    fromClass     : PromClassLevel,
    fromSession   : Text,
    newSession    : Text,
    targetSection : ?Text,
  ) : async PromotionTypes.PromotionResult {
    let matching = students.values()
      |> List.fromIter<PromStudent>(_)
      |> _.filter(func(s : PromStudent) : Bool {
          s.classLevel == fromClass and s.session == fromSession and s.status == #Active
        })
      |> _.toArray();

    var promoted : Nat = 0;
    let errors = List.empty<Text>();

    for (student in matching.values()) {
      // Generate the new student id up front so old-balance is keyed by newStudentId
      let newStudentId = student.id # "_" # newSession;

      // Copy discounts (currently a no-op, carried forward automatically)
      copyDiscounts(student.id, fromSession, newSession);

      // Resolve (or auto-create) the target section so sectionId is always valid
      let section : Text = switch (targetSection) {
        case (?s) {
          // s may be a sectionName string — look up the id, create if missing
          let asId = sectionsStore.get(s);
          switch asId {
            case (?_) s; // already a valid id
            case null  { findOrCreateSection(student.classLevel, s) };
          }
        };
        case null student.sectionId;
      };

      // Store the old-balance entry against the NEW student id so fees collection
      // can look it up by newStudentId + newSession.
      let bal = computeOldBalance(student.id, fromSession);
      if (bal > 0.0) {
        let balId = genNextId();
        let balRecord : FeeExtrasTypes.StudentOldBalance = {
          id              = balId;
          studentId       = newStudentId;  // FIX C: use newStudentId, not student.id
          sessionId       = newSession;
          amount          = bal;
          previousYearDue = ?bal;
          addedAt         = Time.now();
        };
        studentOldBalances.add(balId, balRecord);
      };

      switch (nextClass(student.classLevel)) {
        case null {
          // Class12 → graduate: new session record with #Graduated status
          let newRecord : PromStudent = {
            student with
            id        = newStudentId;
            session   = newSession;
            sectionId = section;
            status    = #Graduated;
          };
          students.add(newStudentId, newRecord);
          // Mark original record as Graduated so it no longer counts as Active
          students.add(student.id, { student with status = #Graduated });
          promoted += 1;
        };
        case (?nc) {
          // FIX A: capture the new section id and use it in the promoted record
          let newSectionId = findOrCreateSection(nc, switch (targetSection) { case (?s) s; case null student.sectionId });
          let newRecord : PromStudent = {
            student with
            id         = newStudentId;
            classLevel = nc;
            session    = newSession;
            sectionId  = newSectionId;  // FIX A: use newly resolved section id
            status     = #Active;
          };
          students.add(newStudentId, newRecord);
          // Mark original record as Graduated so it no longer counts as Active
          students.add(student.id, { student with status = #Graduated });
          // FIX B: auto-copy fee plan for nc+newSession if not already present
          let existingPlan = feePlansStore.values()
            |> List.fromIter<{
                id : Text; classLevel : { #PlayWay; #LKG; #UKG;
                  #Class1; #Class2; #Class3; #Class4; #Class5; #Class6;
                  #Class7; #Class8; #Class9; #Class10; #Class11; #Class12 };
                sectionId : ?Text; session : Text; monthlyAmounts : [(Text, Nat)] }>(_)
            |> _.find(func(p : {
                id : Text; classLevel : { #PlayWay; #LKG; #UKG;
                  #Class1; #Class2; #Class3; #Class4; #Class5; #Class6;
                  #Class7; #Class8; #Class9; #Class10; #Class11; #Class12 };
                sectionId : ?Text; session : Text; monthlyAmounts : [(Text, Nat)] }) : Bool {
                p.classLevel == nc and p.session == newSession
              });
          if (existingPlan == null) {
            // Find source fee plan for nc (new class) in fromSession;
            // if not found, fall back to the old class (student.classLevel) plan in fromSession
            type FPType = {
              id : Text; classLevel : { #PlayWay; #LKG; #UKG;
                #Class1; #Class2; #Class3; #Class4; #Class5; #Class6;
                #Class7; #Class8; #Class9; #Class10; #Class11; #Class12 };
              sectionId : ?Text; session : Text; monthlyAmounts : [(Text, Nat)] };
            let allFromPlans = feePlansStore.values()
              |> List.fromIter<FPType>(_)
              |> _.toArray();
            let sourcePlanForNc = allFromPlans.values()
              |> List.fromIter<FPType>(_)
              |> _.find(func(p : FPType) : Bool { p.classLevel == nc and p.session == fromSession });
            let sourcePlan = switch (sourcePlanForNc) {
              case (?p) ?p;
              case null {
                // fallback: old class plan in fromSession
                allFromPlans.values()
                  |> List.fromIter<FPType>(_)
                  |> _.find(func(p : FPType) : Bool { p.classLevel == student.classLevel and p.session == fromSession })
              };
            };
            switch (sourcePlan) {
              case (?sp) {
                let newPlanId = sp.id # "_copy_" # newSession;
                if (not feePlansStore.containsKey(newPlanId)) {
                  feePlansStore.add(newPlanId, { sp with id = newPlanId; classLevel = nc; session = newSession });
                };
              };
              case null {};
            };
          };
          promoted += 1;
        };
      };
    };

    { promoted; failed = 0; errors = errors.toArray() }
  };
  /// Promote ALL active students in ALL classes from fromSession to toSession in one call.
  /// Iterates every ClassLevel in school order (Play Way → Class 12).
  /// Class 12 students are graduated. Per-class old-balance is computed and stored.
  /// Returns total promoted, total failed (always 0), total graduated, and per-class breakdown.
  public shared func promoteAllClasses(
    fromSession : Text,
    toSession   : Text,
  ) : async PromotionTypes.PromotionAllResult {
    let allClasses : [PromClassLevel] = [
      #PlayWay, #LKG, #UKG,
      #Class1, #Class2, #Class3, #Class4, #Class5, #Class6,
      #Class7, #Class8, #Class9, #Class10, #Class11, #Class12
    ];
    var totalPromoted  : Nat = 0;
    var totalGraduated : Nat = 0;
    let breakdown = List.empty<PromotionTypes.PromotionClassBreakdown>();

    for (cl in allClasses.values()) {
      let matching = students.values()
        |> List.fromIter<PromStudent>(_)
        |> _.filter(func(s : PromStudent) : Bool {
            s.classLevel == cl and s.session == fromSession and s.status == #Active
          })
        |> _.toArray();

      var clPromoted  : Nat = 0;
      var clGraduated : Nat = 0;

      for (student in matching.values()) {
          // Generate a new ID so the original session record is preserved.
        // Key format: "<originalId>_<toSession>" ensures cross-session uniqueness.
        let newStudentId = student.id # "_" # toSession;

        // FIX C: save old-balance against newStudentId + toSession
        // so fees collection can look it up by the promoted student's id.
        let bal = computeOldBalance(student.id, fromSession);
        if (bal > 0.0) {
          let balId = genNextId();
          studentOldBalances.add(balId, {
            id              = balId;
            studentId       = newStudentId;  // FIX C: promoted student id
            sessionId       = toSession;
            amount          = bal;
            previousYearDue = null;
            addedAt         = Time.now();
          });
        };
        copyDiscounts(student.id, fromSession, toSession);

        switch (nextClass(student.classLevel)) {
          case null {
            students.add(newStudentId, { student with id = newStudentId; session = toSession; status = #Graduated });
            // Mark original record as Graduated so it no longer counts as Active
            students.add(student.id, { student with status = #Graduated });
            clGraduated += 1;
          };
          case (?nc) {
            // FIX A: capture newSectionId and use it in the promoted student record
            let newSectionId = findOrCreateSection(nc, student.sectionId);
            students.add(newStudentId, { student with id = newStudentId; classLevel = nc; session = toSession; sectionId = newSectionId; status = #Active });
            // Mark original record as Graduated so it no longer counts as Active
            students.add(student.id, { student with status = #Graduated });
            // FIX B: auto-copy fee plan for nc+toSession if not already present
            let existingPlanForNew = feePlansStore.values()
              |> List.fromIter<{
                  id : Text; classLevel : { #PlayWay; #LKG; #UKG;
                    #Class1; #Class2; #Class3; #Class4; #Class5; #Class6;
                    #Class7; #Class8; #Class9; #Class10; #Class11; #Class12 };
                  sectionId : ?Text; session : Text; monthlyAmounts : [(Text, Nat)] }>(_)
              |> _.find(func(p : {
                  id : Text; classLevel : { #PlayWay; #LKG; #UKG;
                    #Class1; #Class2; #Class3; #Class4; #Class5; #Class6;
                    #Class7; #Class8; #Class9; #Class10; #Class11; #Class12 };
                  sectionId : ?Text; session : Text; monthlyAmounts : [(Text, Nat)] }) : Bool {
                  p.classLevel == nc and p.session == toSession
                });
            if (existingPlanForNew == null) {
              type FPTypeAll = {
                id : Text; classLevel : { #PlayWay; #LKG; #UKG;
                  #Class1; #Class2; #Class3; #Class4; #Class5; #Class6;
                  #Class7; #Class8; #Class9; #Class10; #Class11; #Class12 };
                sectionId : ?Text; session : Text; monthlyAmounts : [(Text, Nat)] };
              let allFromPlansAll = feePlansStore.values()
                |> List.fromIter<FPTypeAll>(_)
                |> _.toArray();
              let spForNc = allFromPlansAll.values()
                |> List.fromIter<FPTypeAll>(_)
                |> _.find(func(p : FPTypeAll) : Bool { p.classLevel == nc and p.session == fromSession });
              let sourcePlanForNew = switch (spForNc) {
                case (?p) ?p;
                case null {
                  // fallback: old class plan in fromSession
                  allFromPlansAll.values()
                    |> List.fromIter<FPTypeAll>(_)
                    |> _.find(func(p : FPTypeAll) : Bool { p.classLevel == student.classLevel and p.session == fromSession })
                };
              };
              switch (sourcePlanForNew) {
                case (?sp) {
                  let newPlanId = sp.id # "_copy_" # toSession;
                  if (not feePlansStore.containsKey(newPlanId)) {
                    feePlansStore.add(newPlanId, { sp with id = newPlanId; classLevel = nc; session = toSession });
                  };
                };
                case null {};
              };
            };
            clPromoted += 1;
          };
        };
      };

      let className = switch cl {
        case (#PlayWay) "Play Way";
        case (#LKG)     "LKG";
        case (#UKG)     "UKG";
        case (#Class1)  "Class 1";
        case (#Class2)  "Class 2";
        case (#Class3)  "Class 3";
        case (#Class4)  "Class 4";
        case (#Class5)  "Class 5";
        case (#Class6)  "Class 6";
        case (#Class7)  "Class 7";
        case (#Class8)  "Class 8";
        case (#Class9)  "Class 9";
        case (#Class10) "Class 10";
        case (#Class11) "Class 11";
        case (#Class12) "Class 12";
      };

      if (clPromoted + clGraduated > 0) {
        breakdown.add({
          className;
          promoted  = clPromoted;
          failed    = 0;
          graduated = clGraduated;
        });
      };
      totalPromoted  += clPromoted;
      totalGraduated += clGraduated;
    };

    {
      totalPromoted;
      totalFailed    = 0;
      totalGraduated;
      breakdown      = breakdown.toArray();
    }
  };

  /// Copy all fee plans from fromSession to toSession.
  /// Existing plans for toSession are preserved; only missing ones are added.
  public shared func copyFeePlanToSession(
    fromSession : Text,
    toSession   : Text
  ) : async PromotionTypes.CopyResult {
    var copied  : Nat = 0;
    var skipped : Nat = 0;
    let errors = List.empty<Text>();
    // Collect all fee plan entries from fromSession
    let fromPlans = feePlansStore.values()
      |> List.fromIter<{
          id : Text; classLevel : { #PlayWay; #LKG; #UKG;
            #Class1; #Class2; #Class3; #Class4; #Class5; #Class6;
            #Class7; #Class8; #Class9; #Class10; #Class11; #Class12 };
          sectionId : ?Text; session : Text; monthlyAmounts : [(Text, Nat)] }>(_)
      |> _.filter(func(p : {
          id : Text; classLevel : { #PlayWay; #LKG; #UKG;
            #Class1; #Class2; #Class3; #Class4; #Class5; #Class6;
            #Class7; #Class8; #Class9; #Class10; #Class11; #Class12 };
          sectionId : ?Text; session : Text; monthlyAmounts : [(Text, Nat)] }) : Bool {
          p.session == fromSession
        })
      |> _.toArray();
    for (plan in fromPlans.values()) {
      // Build deterministic target id: "<originalId>_copy_<toSession>"
      let targetId = plan.id # "_copy_" # toSession;
      // Only copy if target session plan does not already exist
      if (feePlansStore.containsKey(targetId)) {
        skipped += 1;
      } else {
        feePlansStore.add(targetId, { plan with id = targetId; session = toSession });
        copied += 1;
      };
    };
    { copied; skipped; errors = errors.toArray() }
  };

  /// Copy all class timetables tagged with fromSession to toSession.
  public shared func copyTimetableToSession(
    fromSession : Text,
    toSession   : Text
  ) : async PromotionTypes.CopyResult {
    var copied  : Nat = 0;
    var skipped : Nat = 0;
    let errors = List.empty<Text>();
    let fromTTs = classTimetablesStore.values()
      |> List.fromIter<ClassTimetableTypes.ClassTimetable>(_)
      |> _.filter(func(tt : ClassTimetableTypes.ClassTimetable) : Bool { tt.sessionId == fromSession })
      |> _.toArray();
    for (tt in fromTTs.values()) {
      let targetId = tt.id # "_copy_" # toSession;
      if (classTimetablesStore.containsKey(targetId)) {
        skipped += 1;
      } else {
        classTimetablesStore.add(targetId, {
          tt with
          id        = targetId;
          sessionId = toSession;
          updatedAt = Time.now();
        });
        copied += 1;
      };
    };
    { copied; skipped; errors = errors.toArray() }
  };

  /// Copy all exam configuration records from fromSession to toSession.
  public shared func copyExamConfigToSession(
    fromSession : Text,
    toSession   : Text
  ) : async PromotionTypes.CopyResult {
    var copied  : Nat = 0;
    var skipped : Nat = 0;
    let errors = List.empty<Text>();
    let fromConfigs = examConfigsStore.values()
      |> List.fromIter<ExamResultsTypes.ExamConfig>(_)
      |> _.filter(func(ec : ExamResultsTypes.ExamConfig) : Bool { ec.sessionId == fromSession })
      |> _.toArray();
    for (ec in fromConfigs.values()) {
      let targetId = ec.id # "_copy_" # toSession;
      if (examConfigsStore.containsKey(targetId)) {
        skipped += 1;
      } else {
        examConfigsStore.add(targetId, {
          ec with
          id        = targetId;
          sessionId = toSession;
          createdAt = Time.now();
        });
        copied += 1;
      };
    };
    { copied; skipped; errors = errors.toArray() }
  };

  private func copyTeacherAssignmentsToSession(fromSession : Text, toSession : Text) : PromotionTypes.CopyResult {
    var copied  : Nat = 0;
    var skipped : Nat = 0;
    for ((origId, ta) in teacherAssignmentsStore.entries()) {
      if (ta.session == fromSession) {
        let newId = origId # "_copy_" # toSession;
        switch (teacherAssignmentsStore.get(newId)) {
          case (?_) { skipped += 1 };
          case null {
            teacherAssignmentsStore.add(newId, {
              id = newId;
              teacherId = ta.teacherId;
              classLevel = ta.classLevel;
              sectionId = ta.sectionId;
              subjectId = ta.subjectId;
              session = toSession;
            });
            copied += 1;
          };
        };
      };
    };
    { copied; skipped; errors = [] }
  };
};
