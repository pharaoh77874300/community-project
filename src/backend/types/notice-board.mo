module {
  public type NoticeScope = {
    #SchoolWide;
    #ClassSpecific : Text;
    #RouteWise : Text;
  };

  public type Notice = {
    id : Nat;
    title : Text;
    content : Text;
    scope : NoticeScope;
    postedBy : Text;
    postedByRole : Text;
    createdAt : Int;
    expiresAt : ?Int;
  };
};
