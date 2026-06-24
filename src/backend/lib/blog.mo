import Map "mo:core/Map";
import List "mo:core/List";
import Text "mo:core/Text";
import Int "mo:core/Int";
import Time "mo:core/Time";
import Debug "mo:core/Debug";
import Types "../types/blog";

module {

  public type BlogPost = Types.BlogPost;
  public type BlogComment = Types.BlogComment;
  public type ModerationAction = Types.ModerationAction;
  public type PostStatus = Types.PostStatus;
  public type CommentStatus = Types.CommentStatus;
  public type ModerationTargetType = Types.ModerationTargetType;
  public type ModerationActionType = Types.ModerationActionType;

  public func createPost(
    posts : Map.Map<Text, BlogPost>,
    nextPostId : { var value : Nat },
    title : Text,
    content : Text,
    authorId : Text,
    authorName : Text,
    authorRole : Text,
  ) : BlogPost {
    let id = nextPostId.value.toText();
    nextPostId.value += 1;
    let now = Time.now();
    let post : BlogPost = {
      id;
      title;
      content;
      authorId;
      authorName;
      authorRole;
      status = #draft;
      createdAt = now;
      updatedAt = now;
    };
    posts.add(id, post);
    post
  };

  public func getPost(posts : Map.Map<Text, BlogPost>, id : Text) : ?BlogPost {
    posts.get(id)
  };

  public func updatePost(
    posts : Map.Map<Text, BlogPost>,
    id : Text,
    title : Text,
    content : Text,
  ) : ?BlogPost {
    switch (posts.get(id)) {
      case null { null };
      case (?existing) {
        let updated = { existing with title; content; updatedAt = Time.now() };
        posts.add(id, updated);
        ?updated
      };
    }
  };

  public func deletePost(posts : Map.Map<Text, BlogPost>, id : Text) : Bool {
    if (posts.containsKey(id)) {
      posts.remove(id);
      true
    } else {
      false
    }
  };

  public func listPosts(posts : Map.Map<Text, BlogPost>) : [BlogPost] {
    posts.values()
      |> List.fromIter<BlogPost>(_)
      |> _.filter(func(p : BlogPost) : Bool { p.status == #published })
      |> _.toArray()
      |> Array.sort<BlogPost>(_, func(a, b) { Int.compare(b.createdAt, a.createdAt) })
  };

  public func listPostsByAuthor(posts : Map.Map<Text, BlogPost>, authorId : Text) : [BlogPost] {
    posts.values()
      |> List.fromIter<BlogPost>(_)
      |> _.filter(func(p : BlogPost) : Bool { p.authorId == authorId and p.status == #published })
      |> _.toArray()
      |> Array.sort<BlogPost>(_, func(a, b) { Int.compare(b.createdAt, a.createdAt) })
  };

  public func createComment(
    comments : Map.Map<Text, BlogComment>,
    nextCommentId : { var value : Nat },
    postId : Text,
    authorId : Text,
    authorName : Text,
    content : Text,
  ) : BlogComment {
    let id = nextCommentId.value.toText();
    nextCommentId.value += 1;
    let comment : BlogComment = {
      id;
      postId;
      authorId;
      authorName;
      content;
      status = #pending;
      createdAt = Time.now();
    };
    comments.add(id, comment);
    comment
  };

  public func getCommentsForPost(comments : Map.Map<Text, BlogComment>, postId : Text) : [BlogComment] {
    comments.values()
      |> List.fromIter<BlogComment>(_)
      |> _.filter(func(c : BlogComment) : Bool { c.postId == postId and c.status == #approved })
      |> _.toArray()
      |> Array.sort<BlogComment>(_, func(a, b) { Int.compare(b.createdAt, a.createdAt) })
  };

  public func deleteComment(comments : Map.Map<Text, BlogComment>, id : Text) : Bool {
    if (comments.containsKey(id)) {
      comments.remove(id);
      true
    } else {
      false
    }
  };

  public func listComments(comments : Map.Map<Text, BlogComment>) : [BlogComment] {
    comments.values()
      |> List.fromIter<BlogComment>(_)
      |> _.toArray()
      |> Array.sort<BlogComment>(_, func(a, b) { Int.compare(b.createdAt, a.createdAt) })
  };

  public func moderatePost(
    posts : Map.Map<Text, BlogPost>,
    moderationActions : Map.Map<Text, ModerationAction>,
    nextModActionId : { var value : Nat },
    postId : Text,
    action : ModerationActionType,
    actorId : Text,
    actorName : Text,
    reason : Text,
  ) : ?BlogPost {
    switch (posts.get(postId)) {
      case null { null };
      case (?post) {
        let now = Time.now();
        let modId = nextModActionId.value.toText();
        nextModActionId.value += 1;
        let updatedPost = switch (action) {
          case (#unpublish) { { post with status = #unpublished; updatedAt = now } };
          case (#delete) {
            posts.remove(postId);
            moderationActions.add(modId, {
              id = modId;
              targetType = #post;
              targetId = postId;
              action;
              actorId;
              actorName;
              timestamp = now;
              reason;
            });
            return null;
          };
          case (#approve) { { post with status = #published; updatedAt = now } };
          case (#reject) { { post with status = #unpublished; updatedAt = now } };
        };
        posts.add(postId, updatedPost);
        moderationActions.add(modId, {
          id = modId;
          targetType = #post;
          targetId = postId;
          action;
          actorId;
          actorName;
          timestamp = now;
          reason;
        });
        ?updatedPost
      };
    }
  };

  public func moderateComment(
    comments : Map.Map<Text, BlogComment>,
    moderationActions : Map.Map<Text, ModerationAction>,
    nextModActionId : { var value : Nat },
    commentId : Text,
    action : ModerationActionType,
    actorId : Text,
    actorName : Text,
    reason : Text,
  ) : ?BlogComment {
    switch (comments.get(commentId)) {
      case null { null };
      case (?comment) {
        let now = Time.now();
        let modId = nextModActionId.value.toText();
        nextModActionId.value += 1;
        let updatedComment = switch (action) {
          case (#approve) { { comment with status = #approved } };
          case (#reject) { { comment with status = #rejected } };
          case (#delete) {
            comments.remove(commentId);
            moderationActions.add(modId, {
              id = modId;
              targetType = #comment;
              targetId = commentId;
              action;
              actorId;
              actorName;
              timestamp = now;
              reason;
            });
            return null;
          };
          case (#unpublish) { { comment with status = #rejected } };
        };
        comments.add(commentId, updatedComment);
        moderationActions.add(modId, {
          id = modId;
          targetType = #comment;
          targetId = commentId;
          action;
          actorId;
          actorName;
          timestamp = now;
          reason;
        });
        ?updatedComment
      };
    }
  };

  public func listModerationActions(moderationActions : Map.Map<Text, ModerationAction>) : [ModerationAction] {
    moderationActions.values()
      |> List.fromIter<ModerationAction>(_)
      |> _.toArray()
      |> Array.sort<ModerationAction>(_, func(a, b) { Int.compare(b.timestamp, a.timestamp) })
  };

}
