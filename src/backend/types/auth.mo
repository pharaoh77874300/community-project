module {

  public type UserRole = {
    #Admin;
    #Principal;
    #Teacher;
    #Student;
    #Parent;
    #Accountant;
    #Librarian;
    #Driver;
  };

  public type AppUser = {
    id : Nat;
    username : Text;
    passwordHash : Text;
    role : UserRole;
    isActive : Bool;
    contactInfo : ?Text;  // encrypted contact info
  };

  public type LoginResult = {
    #ok : { userId : Nat; username : Text; role : Text };
    #err : Text;
    #locked : { remainingSeconds : Nat; message : Text };
  };

  /// Per-module permission flags for a given role.
  public type ModulePermission = {
    moduleId  : Text;   // e.g. "students", "fees", "hr"
    canView   : Bool;
    canCreate : Bool;
    canEdit   : Bool;
    canDelete : Bool;
    canExport : Bool;
    canManageBlog : Bool;
  };

  /// Full permission set for one role.
  /// Password strength policy configuration.
  public type PasswordPolicy = {
    minLength : Nat;
    requireUppercase : Bool;
    requireLowercase : Bool;
    requireDigit : Bool;
    requireSpecial : Bool;
  };

  public type PasswordStrengthResult = {
    score : Nat;        // 0-5
    labelText : Text;   // "Weak", "Fair", "Good", "Strong", "Very Strong"
    passedRules : [Text];
    failedRules : [Text];
  };

  /// Account lockout state per user.
  public type LockoutState = {
    failedAttempts : Nat;
    lastFailedAt : Int;  // timestamp in nanoseconds
    lockedUntil : Int;   // timestamp in nanoseconds, 0 = not locked
  };

  /// Audit log action categories.
  public type AuditActionType = {
    #userCreated;
    #userUpdated;
    #userDeleted;
    #passwordChanged;
    #passwordReset;
    #accountLocked;
    #accountUnlocked;
    #roleChanged;
    #permissionsUpdated;
    #postModerated;
    #commentModerated;
    #loginSuccess;
    #loginFailed;
  };

  public type RolePermissions = {
    role              : UserRole;
    modulePermissions : [ModulePermission];
    /// (moduleName, isEnabled) — controls whole-module visibility per role.
    /// Empty list means all modules enabled (backward-compat default).
    moduleEnabled     : [(Text, Bool)];
  };

  public type AuditLog = {
    id : Text;
    userId : Text;
    action : Text;
    moduleName : Text;
    details : Text;
    timestamp : Int;
  };

  public type PaginatedAuditLogs = {
    logs : [AuditLog];
    total : Nat;
    page : Nat;
    pageSize : Nat;
  };

};
