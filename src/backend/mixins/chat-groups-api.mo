import Map        "mo:core/Map";
import List       "mo:core/List";
import Time       "mo:core/Time";
import Int        "mo:core/Int";
import ChatTypes  "../types/chat";
import Messaging  "../lib/messaging";

/// Chat group management mixin — class/section/route groups, messaging, read-receipts.
mixin (
  chatGroups      : Map.Map<Text, ChatTypes.ChatGroup>,
  chatMessages    : Map.Map<Nat,  ChatTypes.ChatMessage>,
  nextChatMsgId   : { var value : Nat },
  sessions        : Map.Map<Text, { id : Text; sessionName : Text; startDate : Text; endDate : Text; isActive : Bool; isArchived : Bool; createdAt : Int }>,
  sections        : Map.Map<Text, { id : Text; classLevel : { #PlayWay; #LKG; #UKG; #Class1; #Class2; #Class3; #Class4; #Class5; #Class6; #Class7; #Class8; #Class9; #Class10; #Class11; #Class12 }; sectionName : Text; roomNo : ?Text; teacherId : ?Text }>,
  routes          : Map.Map<Text, { id : Text; routeName : Text; routeNo : Text; busNo : Text; driverName : Text; driverMobile : Text; capacity : Nat }>,
  students        : Map.Map<Text, { id : Text; admNo : Text; fullName : Text; fatherName : Text; motherName : Text; fatherMobile : Text; motherMobile : ?Text; dateOfBirth : Text; gender : Text; currentAddress : Text; permanentAddress : Text; classLevel : { #PlayWay; #LKG; #UKG; #Class1; #Class2; #Class3; #Class4; #Class5; #Class6; #Class7; #Class8; #Class9; #Class10; #Class11; #Class12 }; sectionId : Text; session : Text; photoUrl : ?Text; status : { #Active; #Discontinued; #Graduated }; bloodGroup : ?Text; religion : ?Text; category : ?Text; aadhaarNo : ?Text; transportRouteId : ?Text; transportPickupPointId : ?Text; busNo : ?Text; createdAt : Int; mobile : ?Text; srNo : ?Text; penNo : ?Text; apaarNo : ?Text; prevSchool : ?Text; admissionDate : ?Text }>,
) {

  // ── Helper: enroll students into their class and section groups ─────────
  func enrollStudentsToClassGroups(sessionId : Text) {
    for ((_, student) in students.entries()) {
      if (student.session != sessionId or student.status != #Active) {}  // skip
      else {
        let cls = chatClassLevelText(student.classLevel);
        let classGroupId = "class_" # sessionId # "_" # cls;
        switch (chatGroups.get(classGroupId)) {
          case (?grp) {
            let alreadyIn = grp.memberIds.find(func(uid : Text) : Bool { uid == student.id }) != null;
            if (not alreadyIn) {
              chatGroups.add(classGroupId, { grp with memberIds = grp.memberIds.concat([student.id]) });
            };
          };
          case null {};
        };
        // Section group: look up section name from sectionId
        switch (sections.get(student.sectionId)) {
          case (?sec) {
            let secGroupId = "section_" # sessionId # "_" # cls # "_" # sec.sectionName;
            switch (chatGroups.get(secGroupId)) {
              case (?grp) {
                let alreadyIn = grp.memberIds.find(func(uid : Text) : Bool { uid == student.id }) != null;
                if (not alreadyIn) {
                  chatGroups.add(secGroupId, { grp with memberIds = grp.memberIds.concat([student.id]) });
                };
              };
              case null {};
            };
          };
          case null {};
        };
      };
    };
  };

  // ── Helper: class level to text ────────────────────────────────────────────
  func chatClassLevelText(cl : { #PlayWay; #LKG; #UKG; #Class1; #Class2; #Class3; #Class4; #Class5; #Class6; #Class7; #Class8; #Class9; #Class10; #Class11; #Class12 }) : Text {
    switch (cl) {
      case (#PlayWay) "Play Way"; case (#LKG) "LKG"; case (#UKG) "UKG";
      case (#Class1)  "Class 1";  case (#Class2)  "Class 2";  case (#Class3)  "Class 3";
      case (#Class4)  "Class 4";  case (#Class5)  "Class 5";  case (#Class6)  "Class 6";
      case (#Class7)  "Class 7";  case (#Class8)  "Class 8";  case (#Class9)  "Class 9";
      case (#Class10) "Class 10"; case (#Class11) "Class 11"; case (#Class12) "Class 12";
    }
  };

  // ─────────────────────────────────────────────────────────────────────────
  // PUBLIC ENDPOINTS
  // ─────────────────────────────────────────────────────────────────────────

  /// Auto-create class/section and route groups for the given session.
  /// Idempotent — re-calling for same session only adds missing groups.
  /// Returns total number of groups created this call.
  public shared func initChatGroupsForSession(sessionId : Text) : async Nat {
    // Gather distinct class levels from sections
    let classNames = List.empty<Text>();
    let sectionNames = List.empty<Text>();
    for ((_, sec) in sections.entries()) {
      let cls = chatClassLevelText(sec.classLevel);
      if (classNames.find(func(c : Text) : Bool { c == cls }) == null) {
        classNames.add(cls);
      };
      if (sectionNames.find(func(s : Text) : Bool { s == sec.sectionName }) == null) {
        sectionNames.add(sec.sectionName);
      };
    };
    let routeList = routes.values()
      |> List.fromIter<{ id : Text; routeName : Text; routeNo : Text; busNo : Text; driverName : Text; driverMobile : Text; capacity : Nat }>(_)
      |> _.map<{ id : Text; routeName : Text; routeNo : Text; busNo : Text; driverName : Text; driverMobile : Text; capacity : Nat }, { id : Text; name : Text }>(
           func(r) { { id = r.id; name = r.routeName } }
         )
      |> _.toArray();
    let c1 = Messaging.initClassGroups(chatGroups, sessionId, classNames.toArray(), sectionNames.toArray());
    let c2 = Messaging.initRouteGroups(chatGroups, sessionId, routeList);
    enrollStudentsToClassGroups(sessionId);
    c1 + c2
  };

  /// Send a message to a group. Returns the new message id.
  public shared func sendGroupMessage(
    groupId    : Text,
    senderName : Text,
    senderType : Text,
    content    : Text,
  ) : async Nat {
    let st : ChatTypes.SenderType = switch (senderType) {
      case "Staff"   #Staff;
      case "Admin"   #Admin;
      case _         #Student;
    };
    Messaging.sendGroupMessage(
      chatMessages, nextChatMsgId, groupId,
      "anonymous", senderName, st, content,
    )
  };

  /// Get messages in a group newer than `since` (nanoseconds epoch).
  public query func getGroupMessagesSince(
    groupId : Text,
    since   : Int,
  ) : async [ChatTypes.ChatMessage] {
    Messaging.getGroupMessagesSince(chatMessages, groupId, since)
  };

  /// List all chat groups (across all sessions).
  public query func getMyGroups() : async [ChatTypes.ChatGroup] {
    Messaging.listGroups(chatGroups)
  };

  /// Get latest `limit` messages in a group, sorted newest-first.
  public query func getGroupMessages(
    groupId : Text,
    limit   : Nat,
  ) : async [ChatTypes.ChatMessage] {
    Messaging.getGroupMessagesLatest(chatMessages, groupId, limit)
  };

  /// Mark a message as read by the given userId.
  public shared func markChatMessageRead(
    groupId   : Text,
    userId    : Text,
    messageId : Nat,
  ) : async Bool {
    Messaging.markMessageRead(chatMessages, groupId, userId, messageId)
  };

  /// List all groups for a specific session.
  public query func getGroupsBySession(sessionId : Text) : async [ChatTypes.ChatGroup] {
    chatGroups.values()
      |> List.fromIter<ChatTypes.ChatGroup>(_)
      |> _.filter(func(g : ChatTypes.ChatGroup) : Bool { g.sessionId == sessionId })
      |> _.toArray()
  };

}
