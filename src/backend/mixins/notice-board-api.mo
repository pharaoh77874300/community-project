import Map "mo:core/Map";
import Time "mo:core/Time";
import NoticeBoardTypes "../types/notice-board";

mixin (
  notices : Map.Map<Nat, NoticeBoardTypes.Notice>,
  noticeIdCounter : { var value : Nat },
) {

  public func postNotice(
    title : Text,
    content : Text,
    scopeType : Text,
    scopeValue : Text,
    postedBy : Text,
    postedByRole : Text,
    expiresAt : ?Int,
  ) : async { #ok : Nat; #err : Text } {
    let scope : NoticeBoardTypes.NoticeScope = switch (scopeType) {
      case "class" { #ClassSpecific(scopeValue) };
      case "route" { #RouteWise(scopeValue) };
      case _ { #SchoolWide };
    };
    let id = noticeIdCounter.value;
    let notice : NoticeBoardTypes.Notice = {
      id;
      title;
      content;
      scope;
      postedBy;
      postedByRole;
      createdAt = Time.now();
      expiresAt;
    };
    notices.add(id, notice);
    noticeIdCounter.value += 1;
    #ok(id);
  };

  public func deleteNotice(id : Nat) : async { #ok : (); #err : Text } {
    switch (notices.get(id)) {
      case null { #err("Notice not found") };
      case (?_) {
        notices.remove(id);
        #ok(());
      };
    };
  };

  public query func getAllNotices() : async [NoticeBoardTypes.Notice] {
    let all = notices.values().toArray();
    all.sort(func(a, b) { if (a.createdAt > b.createdAt) #less else if (a.createdAt < b.createdAt) #greater else #equal });
  };

  public query func getNoticesForScope(
    classId : Text,
    routeId : Text,
  ) : async [NoticeBoardTypes.Notice] {
    let now = Time.now();
    let all = notices.values().toArray();
    let filtered = all.filter(func(n : NoticeBoardTypes.Notice) : Bool {
      let notExpired = switch (n.expiresAt) {
        case (?exp) { exp > now };
        case null { true };
      };
      if (not notExpired) return false;
      switch (n.scope) {
        case (#SchoolWide) true;
        case (#ClassSpecific(cid)) { cid == classId };
        case (#RouteWise(rid)) { rid == routeId };
      };
    });
    filtered.sort(func(a, b) { if (a.createdAt > b.createdAt) #less else if (a.createdAt < b.createdAt) #greater else #equal });
  };

  public query func getNoticesForClass(classId : Text) : async [NoticeBoardTypes.Notice] {
    let now = Time.now();
    let all = notices.values().toArray();
    let filtered = all.filter(func(n : NoticeBoardTypes.Notice) : Bool {
      let notExpired = switch (n.expiresAt) {
        case (?exp) { exp > now };
        case null { true };
      };
      if (not notExpired) return false;
      switch (n.scope) {
        case (#SchoolWide) true;
        case (#ClassSpecific(cid)) { cid == classId };
        case _ { false };
      };
    });
    filtered.sort(func(a, b) { if (a.createdAt > b.createdAt) #less else if (a.createdAt < b.createdAt) #greater else #equal });
  };
};
