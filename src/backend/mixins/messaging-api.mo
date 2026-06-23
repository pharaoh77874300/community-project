import Map          "mo:core/Map";
import List         "mo:core/List";
import Time         "mo:core/Time";
import MsgTypes     "../types/messaging";
import MessagingLib "../lib/messaging";

mixin (
  directMessages   : Map.Map<Text, MsgTypes.DirectMessage>,
  messageTemplates : { var value : Map.Map<Text, Text> },
  msgTemplateStore : Map.Map<Text, MsgTypes.MessageTemplate>,
  nextMsgTmplId    : { var value : Nat },
) {

  // ── Send (save) a direct message ─────────────────────────────────────────
  public shared func sendDirectMessage(
    msg : MsgTypes.DirectMessage,
  ) : async MsgTypes.DirectMessage {
    MessagingLib.save(directMessages, msg)
  };

  // ── Get last N messages descending by sentAt ────────────────────────
  public query func getDirectMessages(
    limit : Nat,
  ) : async [MsgTypes.DirectMessage] {
    MessagingLib.recent(directMessages, limit)
  };

  // ── Get all messages for a specific student ────────────────────────
  public query func getDirectMessagesByRecipient(
    toStudentId : Text,
  ) : async [MsgTypes.DirectMessage] {
    MessagingLib.byRecipient(directMessages, toStudentId)
  };

  // ── Update delivery status ──────────────────────────────────────────────
  public shared func updateMessageDeliveryStatus(
    id     : Text,
    status : Text,
  ) : async Bool {
    MessagingLib.updateStatus(directMessages, id, status)
  };

  // ── Legacy key->body templates (backward-compat) ────────────────────
  public query func getMessageTemplates() : async [(Text, Text)] {
    messageTemplates.value.toArray()
  };

  public shared func updateMessageTemplate(
    key      : Text,
    template : Text,
  ) : async () {
    messageTemplates.value.add(key, template)
  };

  // ── Structured MessageTemplate CRUD ────────────────────────────────

  /// List all structured MessageTemplate records.
  /// Seeds the 10 defaults on first call if the store is empty.
  public query func listMessageTemplates() : async [MsgTypes.MessageTemplate] {
    MessagingLib.seedDefaultTemplates(msgTemplateStore, nextMsgTmplId);
    MessagingLib.listTemplates(msgTemplateStore)
  };

  /// Get a single MessageTemplate by templateKey.
  public query func getMessageTemplate(key : Text) : async ?MsgTypes.MessageTemplate {
    MessagingLib.getTemplate(msgTemplateStore, key)
  };

  /// Save or update a MessageTemplate.
  public shared func saveMessageTemplate(
    template : MsgTypes.MessageTemplate,
  ) : async MsgTypes.MessageTemplate {
    MessagingLib.saveTemplate(msgTemplateStore, template)
  };

}
