import Map       "mo:core/Map";
import List      "mo:core/List";
import Time      "mo:core/Time";
import Int       "mo:core/Int";
import Types     "../types/messaging";
import ChatTypes "../types/chat";

module {

  // ══════════════════════════════════════════════════════════════════════════
  // CHAT GROUPS
  // ══════════════════════════════════════════════════════════════════════════

  /// Create class-level groups for a session from classes and sections lists.
  public func initClassGroups(
    groups    : Map.Map<Text, ChatTypes.ChatGroup>,
    sessionId : Text,
    classes   : [Text],
    sections  : [Text],
  ) : Nat {
    var created = 0;
    for (cls in classes.values()) {
      let groupId = "class_" # sessionId # "_" # cls;
      switch (groups.get(groupId)) {
        case (?_) {};
        case null {
          groups.add(groupId, {
            id         = groupId;
            name       = cls # " Class Group";
            groupType  = #Class;
            classLevel = ?cls;
            sectionId  = null;
            routeId    = null;
            memberIds  = [];
            createdAt  = Time.now();
            sessionId;
          });
          created += 1;
        };
      };
      for (sec in sections.values()) {
        let secGroupId = "section_" # sessionId # "_" # cls # "_" # sec;
        switch (groups.get(secGroupId)) {
          case (?_) {};
          case null {
            groups.add(secGroupId, {
              id         = secGroupId;
              name       = cls # " - " # sec;
              groupType  = #Section;
              classLevel = ?cls;
              sectionId  = ?sec;
              routeId    = null;
              memberIds  = [];
              createdAt  = Time.now();
              sessionId;
            });
            created += 1;
          };
        };
      };
    };
    created
  };

  /// Create route groups for a session.
  public func initRouteGroups(
    groups    : Map.Map<Text, ChatTypes.ChatGroup>,
    sessionId : Text,
    routes    : [{ id : Text; name : Text }],
  ) : Nat {
    var created = 0;
    for (route in routes.values()) {
      let groupId = "route_" # sessionId # "_" # route.id;
      switch (groups.get(groupId)) {
        case (?_) {};
        case null {
          groups.add(groupId, {
            id         = groupId;
            name       = "Route: " # route.name;
            groupType  = #Route;
            classLevel = null;
            sectionId  = null;
            routeId    = ?route.id;
            memberIds  = [];
            createdAt  = Time.now();
            sessionId;
          });
          created += 1;
        };
      };
    };
    created
  };

  /// List all chat groups.
  public func listGroups(
    groups : Map.Map<Text, ChatTypes.ChatGroup>,
  ) : [ChatTypes.ChatGroup] {
    groups.values()
      |> List.fromIter<ChatTypes.ChatGroup>(_)
      |> _.toArray()
  };

  /// Send a message to a group. Returns new message id.
  public func sendGroupMessage(
    messages   : Map.Map<Nat, ChatTypes.ChatMessage>,
    nextId     : { var value : Nat },
    groupId    : Text,
    senderId   : Text,
    senderName : Text,
    senderType : ChatTypes.SenderType,
    content    : Text,
  ) : Nat {
    let id = nextId.value;
    nextId.value += 1;
    messages.add(id, {
      id;
      groupId;
      senderId;
      senderName;
      senderType;
      content;
      timestamp = Time.now();
      readBy = [];
    });
    id
  };

  /// Get messages newer than `since` (nanoseconds epoch). Returns up to 200.
  public func getGroupMessagesSince(
    messages : Map.Map<Nat, ChatTypes.ChatMessage>,
    groupId  : Text,
    since    : Int,
  ) : [ChatTypes.ChatMessage] {
    messages.values()
      |> List.fromIter<ChatTypes.ChatMessage>(_)
      |> _.filter(func(m : ChatTypes.ChatMessage) : Bool {
           m.groupId == groupId and m.timestamp > since
         })
      |> _.sort(func(a, b) { Int.compare(a.timestamp, b.timestamp) })
      |> _.toArray()
  };

  /// Get latest `limit` messages in a group.
  public func getGroupMessagesLatest(
    messages : Map.Map<Nat, ChatTypes.ChatMessage>,
    groupId  : Text,
    limit    : Nat,
  ) : [ChatTypes.ChatMessage] {
    let all = messages.values()
      |> List.fromIter<ChatTypes.ChatMessage>(_)
      |> _.filter(func(m : ChatTypes.ChatMessage) : Bool { m.groupId == groupId })
      |> _.sort(func(a, b) { Int.compare(b.timestamp, a.timestamp) });
    let sz   = all.size();
    let take = if (limit < sz) limit else sz;
    all.sliceToArray(0, take)
  };

  /// Mark a message as read by a user.
  public func markMessageRead(
    messages  : Map.Map<Nat, ChatTypes.ChatMessage>,
    groupId   : Text,
    userId    : Text,
    messageId : Nat,
  ) : Bool {
    switch (messages.get(messageId)) {
      case (?m) {
        if (m.groupId != groupId) return false;
        let already = m.readBy.find(func(uid : Text) : Bool { uid == userId }) != null;
        if (not already) {
          messages.add(messageId, { m with readBy = m.readBy.concat([userId]) });
        };
        true
      };
      case null false;
    }
  };

  // ── Default template seeds ───────────────────────────────────────────────

  let DEFAULT_TEMPLATES : [(Text, Text, Text, [Text])] = [
    // (key, title, body, placeholders)
    ("fees_reminder",        "Fees Reminder",
      "Dear {{parentName}}, fees of \u{20B9}{{amount}} for {{studentName}} (Adm. {{admNo}}) are due on {{date}}. Please pay promptly.",
      ["{{parentName}}", "{{studentName}}", "{{admNo}}", "{{amount}}", "{{date}}"]),
    ("receipt_sent",         "Fee Receipt",
      "Dear {{parentName}}, payment of \u{20B9}{{amount}} received for {{studentName}} (Adm. {{admNo}}). Receipt No: {{receiptNo}}. Thank you.",
      ["{{parentName}}", "{{studentName}}", "{{admNo}}", "{{amount}}", "{{receiptNo}}"]),
    ("admission_confirm",    "Admission Confirmed",
      "Dear {{parentName}}, {{studentName}} has been admitted to {{className}}. Adm. No: {{admNo}}. Welcome!",
      ["{{parentName}}", "{{studentName}}", "{{className}}", "{{admNo}}"]),
    ("exam_schedule",        "Exam Schedule",
      "Dear {{parentName}}, exam schedule for {{studentName}} ({{className}}): {{examName}} starts on {{date}}. Best wishes!",
      ["{{parentName}}", "{{studentName}}", "{{className}}", "{{examName}}", "{{date}}"]),
    ("holiday_notice",       "Holiday Notice",
      "Dear Parent, school will remain closed on {{date}} for {{reason}}. Enjoy the holiday!",
      ["{{date}}", "{{reason}}"]),
    ("attendance_alert",     "Attendance Alert",
      "Dear {{parentName}}, {{studentName}} (Adm. {{admNo}}, {{className}}) was marked absent on {{date}}. Please contact school if needed.",
      ["{{parentName}}", "{{studentName}}", "{{admNo}}", "{{className}}", "{{date}}"]),
    ("result_published",     "Result Published",
      "Dear {{parentName}}, the {{examName}} result for {{studentName}} ({{className}}) has been published. Please log in to view.",
      ["{{parentName}}", "{{studentName}}", "{{className}}", "{{examName}}"]),
    ("tc_issued",            "Transfer Certificate Issued",
      "Dear {{parentName}}, Transfer Certificate for {{studentName}} (Adm. {{admNo}}) has been issued. Please collect from school.",
      ["{{parentName}}", "{{studentName}}", "{{admNo}}"]),
    ("birthday_wish",        "Birthday Greetings",
      "Happy Birthday {{studentName}}! Wishing you a wonderful day from everyone at school.",
      ["{{studentName}}"]),
    ("general_announcement", "General Announcement",
      "Dear {{parentName}}, {{message}} — School Management",
      ["{{parentName}}", "{{message}}"]),
  ];

  /// Seed default templates into the store if it is empty.
  public func seedDefaultTemplates(
    store      : Map.Map<Text, Types.MessageTemplate>,
    nextIdRef  : { var value : Nat },
  ) : () {
    if (not store.isEmpty()) return;
    for ((key, title, body, placeholders) in DEFAULT_TEMPLATES.values()) {
      let id = nextIdRef.value;
      nextIdRef.value += 1;
      store.add(key, {
        id           = id.toText();
        templateKey  = key;
        title;
        channel      = "any";
        bodyTemplate = body;
        placeholders;
        updatedAt    = Time.now();
      });
    };
  };

  /// Save or update a MessageTemplate in the store.
  public func saveTemplate(
    store    : Map.Map<Text, Types.MessageTemplate>,
    template : Types.MessageTemplate,
  ) : Types.MessageTemplate {
    store.add(template.templateKey, template);
    template
  };

  /// Get a template by key.
  public func getTemplate(
    store : Map.Map<Text, Types.MessageTemplate>,
    key   : Text,
  ) : ?Types.MessageTemplate {
    store.get(key)
  };

  /// List all templates.
  public func listTemplates(
    store : Map.Map<Text, Types.MessageTemplate>,
  ) : [Types.MessageTemplate] {
    store.values()
      |> List.fromIter<Types.MessageTemplate>(_)
      |> _.toArray()
  };

  // ── Save a new DirectMessage to the store ──────────────────────────────
  public func save(
    store : Map.Map<Text, Types.DirectMessage>,
    msg   : Types.DirectMessage,
  ) : Types.DirectMessage {
    store.add(msg.id, msg);
    msg
  };

  // ── Retrieve last N messages sorted by sentAt descending ───────────────
  public func recent(
    store : Map.Map<Text, Types.DirectMessage>,
    limit : Nat,
  ) : [Types.DirectMessage] {
    let all = store.values()
      |> List.fromIter<Types.DirectMessage>(_)
      |> _.sort<Types.DirectMessage>(
           func(a : Types.DirectMessage, b : Types.DirectMessage) {
             // Descending: compare b vs a
             b.sentAt.compare(a.sentAt)
           }
         );
    let sz = all.size();
    let take = if (limit < sz) { limit } else { sz };
    all.sliceToArray(0, take)
  };

  // ── Retrieve all messages sent to a specific student ───────────────────
  public func byRecipient(
    store      : Map.Map<Text, Types.DirectMessage>,
    studentId  : Text,
  ) : [Types.DirectMessage] {
    store.values()
      |> List.fromIter<Types.DirectMessage>(_)
      |> _.filter(func(m : Types.DirectMessage) : Bool {
           switch (m.toStudentId) {
             case (?sid) sid == studentId;
             case null   false;
           }
         })
      |> _.toArray()
  };

  // ── Update the deliveryStatus of a message ─────────────────────────────
  public func updateStatus(
    store  : Map.Map<Text, Types.DirectMessage>,
    id     : Text,
    status : Text,
  ) : Bool {
    switch (store.get(id)) {
      case (?m) {
        store.add(id, { m with deliveryStatus = status });
        true
      };
      case null false;
    }
  };

}
