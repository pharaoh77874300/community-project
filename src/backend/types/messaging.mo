module {
  public type DirectMessage = {
    id           : Text;
    fromUsername : Text;
    toStudentId  : ?Text;
    toClassLevel : ?Text;
    toSection    : ?Text;
    channel      : Text;          // "whatsapp" | "sms" | "push" | "in-app"
    message      : Text;
    sentAt       : Text;          // ISO timestamp or dd/mm/yyyy HH:MM string
    deliveryStatus : Text;        // "pending" | "sent" | "failed"
    templateKey  : ?Text;         // key into appSettings.messageTemplates
  };

  /// Structured message template with placeholder metadata.
  public type MessageTemplate = {
    id           : Text;
    templateKey  : Text;    // e.g. "fees_reminder"
    title        : Text;    // human-readable name
    channel      : Text;    // default channel: "whatsapp" | "sms" | "push" | "any"
    bodyTemplate : Text;    // body with {{placeholders}}
    placeholders : [Text];  // e.g. ["{{parentName}}", "{{amount}}"]
    updatedAt    : Int;     // nanoseconds epoch
  };
}
