import Map "mo:core/Map";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Int "mo:core/Int";
import Time "mo:core/Time";
import Debug "mo:core/Debug";
import Types "../types/blog";
import BlogLib "../lib/blog";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";
import Principal "mo:core/Principal";
import AuthTypes "../types/auth";
import AuthLib "../lib/auth";

mixin (
  posts : Map.Map<Text, Types.BlogPost>,
  comments : Map.Map<Text, Types.BlogComment>,
  moderationActions : Map.Map<Text, Types.ModerationAction>,
  nextPostId : { var value : Nat },
  nextCommentId : { var value : Nat },
  nextModActionId : { var value : Nat },
  auditLogs : Map.Map<Text, AuthTypes.AuditLog>,
  rolePermissions : Map.Map<Text, AuthTypes.RolePermissions>,
  userRoleMap : Map.Map<Text, AuthTypes.UserRole>
) {

  // ── Permission helper ─────────────────────────────────────────────────────

  func requirePermission(actorId : Text, moduleId : Text, action : Text) : () {
    switch (userRoleMap.get(actorId)) {
      case null { Runtime.trap("Unauthorized: No role found") };
      case (?role) {
        if (role == #Admin) return; // Admin bypass
        if (not AuthLib.checkPerm(rolePermissions, role, moduleId, action)) {
          Runtime.trap("Unauthorized: Missing permission " # action # " on " # moduleId)
        };
      };
    }
  };

  public shared ({ caller }) func createPost(
    title : Text,
    content : Text,
    authorId : Text,
    authorName : Text,
    authorRole : Text,
  ) : async Types.BlogPost {
    requirePermission(authorId, "blog", "create");
    let post = BlogLib.createPost(posts, nextPostId, title, content, authorId, authorName, authorRole);
    AuthLib.addAuditLog(auditLogs, authorId, "postCreated", "blog", "Created post: " # post.id # " | Title: " # title);
    post
  };

  public query func getPost(id : Text) : async ?Types.BlogPost {
    BlogLib.getPost(posts, id)
  };

  public shared ({ caller }) func updatePost(
    actorId : Text,
    id : Text,
    title : Text,
    content : Text,
  ) : async ?Types.BlogPost {
    requirePermission(actorId, "blog", "edit");
    switch (BlogLib.getPost(posts, id)) {
      case null { null };
      case (?post) {
        if (post.authorId != actorId and post.authorRole != "Admin" and post.authorRole != "Principal") {
          Runtime.trap("Unauthorized: Only the author or a moderator can update this post");
        };
        let before = debug_show(post);
        let result = BlogLib.updatePost(posts, id, title, content);
        switch (result) {
          case (?updated) {
            let after = debug_show(updated);
            AuthLib.addAuditLog(auditLogs, actorId, "postUpdated", "blog", "Post: " # id # " | Before: " # before # " | After: " # after);
          };
          case null {};
        };
        result
      };
    }
  };

  public shared ({ caller }) func deletePost(actorId : Text, id : Text) : async Bool {
    requirePermission(actorId, "blog", "delete");
    switch (BlogLib.getPost(posts, id)) {
      case null { false };
      case (?post) {
        if (post.authorId != actorId and post.authorRole != "Admin" and post.authorRole != "Principal") {
          Runtime.trap("Unauthorized: Only the author or a moderator can delete this post");
        };
        let before = debug_show(post);
        let result = BlogLib.deletePost(posts, id);
        if (result) {
          AuthLib.addAuditLog(auditLogs, actorId, "postDeleted", "blog", "Deleted post: " # id # " | Before: " # before);
        };
        result
      };
    }
  };

  public query func listPosts() : async [Types.BlogPost] {
    BlogLib.listPosts(posts)
  };

  public query func listPostsByAuthor(authorId : Text) : async [Types.BlogPost] {
    BlogLib.listPostsByAuthor(posts, authorId)
  };

  public shared ({ caller }) func createComment(
    postId : Text,
    authorId : Text,
    authorName : Text,
    content : Text,
  ) : async Types.BlogComment {
    if (authorId != caller.toText()) {
      Runtime.trap("Unauthorized: Comment author must match caller");
    };
    BlogLib.createComment(comments, nextCommentId, postId, authorId, authorName, content)
  };

  public query func getCommentsForPost(postId : Text) : async [Types.BlogComment] {
    BlogLib.getCommentsForPost(comments, postId)
  };

  public shared ({ caller }) func deleteComment(id : Text) : async Bool {
    switch (comments.get(id)) {
      case null { false };
      case (?comment) {
        if (comment.authorId != caller.toText()) {
          Runtime.trap("Unauthorized: Only the author can delete this comment");
        };
        BlogLib.deleteComment(comments, id)
      };
    }
  };

  public query func listComments() : async [Types.BlogComment] {
    BlogLib.listComments(comments)
  };

  public shared ({ caller }) func moderatePost(
    postId : Text,
    action : Types.ModerationActionType,
    actorId : Text,
    actorName : Text,
    reason : Text,
  ) : async ?Types.BlogPost {
    if (actorId != caller.toText()) {
      Runtime.trap("Unauthorized: Actor must match caller");
    };
    requirePermission(actorId, "blog", "manage");
    switch (BlogLib.getPost(posts, postId)) {
      case null { null };
      case (?post) {
        let before = debug_show(post);
        let result = BlogLib.moderatePost(posts, moderationActions, nextModActionId, postId, action, actorId, actorName, reason);
        switch (result) {
          case (?updated) {
            let after = debug_show(updated);
            AuthLib.addAuditLog(auditLogs, actorId, "postModerated", "blog", "Post: " # postId # " | Action: " # debug_show(action) # " | Before: " # before # " | After: " # after # " | Reason: " # reason);
          };
          case null {};
        };
        result
      };
    }
  };

  public shared ({ caller }) func moderateComment(
    commentId : Text,
    action : Types.ModerationActionType,
    actorId : Text,
    actorName : Text,
    reason : Text,
  ) : async ?Types.BlogComment {
    if (actorId != caller.toText()) {
      Runtime.trap("Unauthorized: Actor must match caller");
    };
    requirePermission(actorId, "blog", "manage");
    switch (comments.get(commentId)) {
      case null { null };
      case (?comment) {
        let before = debug_show(comment);
        let result = BlogLib.moderateComment(comments, moderationActions, nextModActionId, commentId, action, actorId, actorName, reason);
        switch (result) {
          case (?updated) {
            let after = debug_show(updated);
            AuthLib.addAuditLog(auditLogs, actorId, "commentModerated", "blog", "Comment: " # commentId # " | Action: " # debug_show(action) # " | Before: " # before # " | After: " # after # " | Reason: " # reason);
          };
          case null {};
        };
        result
      };
    }
  };

  public query func listModerationActions() : async [Types.ModerationAction] {
    BlogLib.listModerationActions(moderationActions)
  };

}
