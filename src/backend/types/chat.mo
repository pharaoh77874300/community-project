module {

  public type SenderType = { #Student; #Staff; #Admin };

  public type GroupType = { #Class; #Section; #Route; #Custom };

  /// A chat group — auto-created class/section/route groups or custom.
  public type ChatGroup = {
    id         : Text;
    name       : Text;
    groupType  : GroupType;
    classLevel : ?Text;   // class name/level string for class + section groups
    sectionId  : ?Text;
    routeId    : ?Text;
    memberIds  : [Text];  // empty = all school members can see it
    createdAt  : Int;
    sessionId  : Text;
  };

  /// A message sent inside a group.
  public type ChatMessage = {
    id         : Nat;
    groupId    : Text;
    senderId   : Text;
    senderName : Text;
    senderType : SenderType;
    content    : Text;
    timestamp  : Int;
    readBy     : [Text];
  };

}
