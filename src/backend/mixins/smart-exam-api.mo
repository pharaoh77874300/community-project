import Map "mo:core/Map";
import Time "mo:core/Time";
import SmartExamLib "../lib/smart-exam";
import SmartExamTypes "../types/smart-exam";
import PCTypes "../types/payroll-calendar";
import PayLib "../lib/payroll-calendar";

/// Smart Exam Timetable mixin — AI-generated timetable with drag-and-drop subject reordering.
/// State slices injected: smartExamTimetables, nextSmartExamId, examCalendarStore, nextExamCalId.
mixin (
  smartExamTimetables : Map.Map<Nat, SmartExamTypes.SmartExamTimetable>,
  nextSmartExamId     : { var value : Nat },
  examCalendarStore   : Map.Map<Text, PCTypes.ExamCalendarEntry>,
  nextExamCalId       : { var value : Nat }
) {

  /// Create a new smart exam timetable and return its id.
  /// Also auto-syncs the exam date range to the academic calendar so it appears
  /// on the calendar grid and in the student dashboard.
  public shared func createSmartExamTimetable(
    timetable : SmartExamTypes.SmartExamTimetable
  ) : async Nat {
    let id = SmartExamLib.create(smartExamTimetables, nextSmartExamId, timetable);
    // Auto-sync to academic calendar
    ignore PayLib.addExamEntryWithSession(
      examCalendarStore,
      nextExamCalId,
      timetable.examName,
      timetable.startDate,
      "All",
      Time.now(),
      timetable.startDate,
      timetable.endDate,
      ?timetable.sessionId,
      ?"exam"
    );
    id
  };

  /// Return all smart exam timetables, optionally filtered by sessionId.
  public query func getSmartExamTimetables(sessionId : ?Text) : async [SmartExamTypes.SmartExamTimetable] {
    SmartExamLib.getAll(smartExamTimetables, sessionId)
  };

  /// Return a specific timetable by id.
  public query func getSmartExamTimetableById(id : Nat) : async ?SmartExamTypes.SmartExamTimetable {
    SmartExamLib.getById(smartExamTimetables, id)
  };

  /// Update an existing timetable (e.g. after subject reorder or save). Returns true if found.
  public shared func updateSmartExamTimetable(
    id        : Nat,
    timetable : SmartExamTypes.SmartExamTimetable
  ) : async Bool {
    SmartExamLib.update(smartExamTimetables, id, timetable)
  };

  /// Delete a smart exam timetable. Returns true if found.
  public shared func deleteSmartExamTimetable(id : Nat) : async Bool {
    SmartExamLib.delete(smartExamTimetables, id)
  };

  /// Generate a smart exam schedule from the given parameters.
  /// Returns an array of SmartTimetableEntry sorted by date then class order.
  public query func generateSmartExamSchedule(
    params : SmartExamTypes.GenerateScheduleParams
  ) : async [SmartExamTypes.SmartTimetableEntry] {
    SmartExamLib.generateSchedule(params)
  };

};
