module {

  public type PostStatus = {
    #draft;
    #pending;
    #published;
    #unpublished;
  };

  public type CommentStatus = {
    #pending;
    #approved;
    #rejected;
  };

  public type BlogPost = {
    id : Text;
    title : Text;
    content : Text;
    authorId : Text;
    authorName : Text;
    authorRole : Text;
    status : PostStatus;
    createdAt : Int;
    updatedAt : Int;
  };

  public type BlogComment = {
    id : Text;
    postId : Text;
    authorId : Text;
    authorName : Text;
    content : Text;
    status : CommentStatus;
    createdAt : Int;
  };

  public type ModerationTargetType = {
    #post;
    #comment;
  };

  public type ModerationActionType = {
    #unpublish;
    #delete;
    #approve;
    #reject;
  };

  public type ModerationAction = {
    id : Text;
    targetType : ModerationTargetType;
    targetId : Text;
    action : ModerationActionType;
    actorId : Text;
    actorName : Text;
    timestamp : Int;
    reason : Text;
  };

}
