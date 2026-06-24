import Map "mo:core/Map";
import List "mo:core/List";
import Text "mo:core/Text";
import AuthLib "../lib/auth";
import AuthTypes "../types/auth";
import Nat "mo:core/Nat";
import Time "mo:core/Time";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";

/// Auth mixin — username/password login, user management, and role permissions.
mixin (
  appUsers           : Map.Map<Text, AuthTypes.AppUser>,
  nextAppUserId      : { var value : Nat },
  rolePermissions    : Map.Map<Text, AuthTypes.RolePermissions>,
  userRoleMap        : Map.Map<Text, AuthTypes.UserRole>,   // userId (Text) -> role
  lockoutMap         : Map.Map<Text, AuthTypes.LockoutState>,
  auditLogs          : Map.Map<Text, AuthTypes.AuditLog>
) {

  // ── Login hints ─────────────────────────────────────────────────────────────

  /// Return per-role login hint strings for display above the login form.
  public query func getLoginHints() : async [{ role : Text; hint : Text }] {
    [
      { role = "Parent";    hint = "User ID: Your mobile number  |  Password: psmkgs" },
      { role = "Student";   hint = "User ID: Admission number  |  Password: Date of birth (ddmmyyyy, e.g. 15082010)" },
      { role = "Staff";     hint = "User ID: Your email address  |  Password: Your mobile number" },
      { role = "Admin";     hint = "User ID: admin  |  Password: as set by administrator" },
      { role = "Accountant"; hint = "User ID: as assigned  |  Password: as set by administrator" },
      { role = "Principal"; hint = "User ID: as assigned  |  Password: as set by administrator" },
    ]
  };

  // ── Permission helper ─────────────────────────────────────────────────────

  func requireAuthPermission(actorUsername : Text, moduleId : Text, action : Text) : () {
    switch (appUsers.get(actorUsername)) {
      case null { Runtime.trap("Unauthorized: Actor not found") };
      case (?actorUser) {
        if (actorUser.role == #Admin) return; // Admin bypass
        if (not AuthLib.checkPerm(rolePermissions, actorUser.role, moduleId, action)) {
          Runtime.trap("Unauthorized: Missing permission " # action # " on " # moduleId)
        };
      };
    }
  };

  func requireAdminOrPrincipal(actorUsername : Text) : () {
    switch (appUsers.get(actorUsername)) {
      case null { Runtime.trap("Unauthorized: Actor not found") };
      case (?actorUser) {
        if (actorUser.role != #Admin and actorUser.role != #Principal) {
          Runtime.trap("Unauthorized: Only Admin or Principal can perform this action")
        };
      };
    }
  };

  // ── Password policy ───────────────────────────────────────────────────────

  /// Return the current password policy configuration.
  public query func getPasswordPolicy() : async AuthTypes.PasswordPolicy {
    AuthLib.defaultPasswordPolicy()
  };

  /// Real-time password strength analysis for frontend feedback.
  public query func checkPasswordStrength(password : Text) : async AuthTypes.PasswordStrengthResult {
    AuthLib.analyzePasswordStrength(password, AuthLib.defaultPasswordPolicy())
  };

  // ── Login ───────────────────────────────────────────────────────────────

  public shared func loginUser(username : Text, password : Text) : async AuthTypes.LoginResult {
    let result = AuthLib.login(appUsers, lockoutMap, username, password);
    switch (result) {
      case (#ok(info)) {
        AuthLib.addAuditLog(auditLogs, username, "loginSuccess", "auth", "User logged in: " # username # " | Role: " # info.role);
      };
      case (#locked(info)) {
        AuthLib.addAuditLog(auditLogs, username, "accountLocked", "auth", "Account locked for: " # username # " | Remaining: " # info.remainingSeconds.toText() # "s");
      };
      case (#err(msg)) {
        // Only log failed login if it's not an already-locked account (those are logged above)
        if (not msg.contains(#text "locked")) {
          AuthLib.addAuditLog(auditLogs, username, "loginFailed", "auth", "Failed login for: " # username # " | Reason: " # msg);
        };
      };
    };
    result
  };

  // ── User management ──────────────────────────────────────────────────

  /// Return all app users.
  public query func getAppUsers() : async [AuthTypes.AppUser] {
    let users = appUsers.values()
      |> List.fromIter<AuthTypes.AppUser>(_)
      |> _.toArray();
    users.map<AuthTypes.AppUser, AuthTypes.AppUser>(func(u) {
      {
        u with
        contactInfo = switch (u.contactInfo) {
          case null null;
          case (?ci) ?AuthLib.decryptField(ci);
        };
      };
    });
  };

  /// Create or update an app user.
  public shared func createOrUpdateUser(
    actorUsername : Text,
    username : Text,
    password : Text,
    role     : Text,
    isActive : Bool,
    contactInfo : ?Text
  ) : async { #ok : Nat; #err : Text } {
    requireAuthPermission(actorUsername, "users", "edit");
    if (password != "") {
      let policy = AuthLib.defaultPasswordPolicy();
      switch (AuthLib.isStrongPassword(password, policy)) {
        case (#err(msg)) { return #err(msg) };
        case (#ok) {};
      };
    };
    let resolvedRole = switch (AuthLib.textToRole(role)) {
      case (?r) r;
      case null #Teacher;
    };
    let encryptedContactInfo = switch (contactInfo) {
      case null null;
      case (?ci) ?AuthLib.encryptField(ci);
    };
    switch (appUsers.get(username)) {
      case (?existing) {
        let updated : AuthTypes.AppUser = {
          existing with
          passwordHash = if (password == "") existing.passwordHash else AuthLib.doHashPassword(password);
          role         = resolvedRole;
          isActive;
          contactInfo  = encryptedContactInfo;
        };
        appUsers.add(username, updated);
        userRoleMap.add(existing.id.toText(), resolvedRole);
        let before = debug_show(existing);
        let after = debug_show(updated);
        AuthLib.addAuditLog(auditLogs, actorUsername, "userUpdated", "auth", "User: " # username # " | Before: " # before # " | After: " # after);
        #ok(existing.id)
      };
      case null {
        if (password == "") { return #err("Password is required for new users") };
        let id = nextAppUserId.value;
        nextAppUserId.value += 1;
        let newUser : AuthTypes.AppUser = {
          id;
          username;
          passwordHash = AuthLib.doHashPassword(password);
          role         = resolvedRole;
          isActive;
          contactInfo  = encryptedContactInfo;
        };
        appUsers.add(username, newUser);
        userRoleMap.add(id.toText(), resolvedRole);
        AuthLib.addAuditLog(auditLogs, actorUsername, "userCreated", "auth", "Created user: " # username # " | Role: " # role # " | Active: " # (if (isActive) "true" else "false"));
        #ok(id)
      };
    }
  };

  /// Change password for the authenticated user (old password required).
  public shared func changePassword(
    username    : Text,
    oldPassword : Text,
    newPassword : Text
  ) : async { #ok; #err : Text } {
    switch (appUsers.get(username)) {
      case null { #err("User not found") };
      case (?user) {
        if (not user.isActive) { return #err("Account is disabled") };
        if (user.passwordHash != AuthLib.doHashPassword(oldPassword)) {
          return #err("Current password is incorrect")
        };
        let policy = AuthLib.defaultPasswordPolicy();
        switch (AuthLib.isStrongPassword(newPassword, policy)) {
          case (#err(msg)) { return #err(msg) };
          case (#ok) {};
        };
        appUsers.add(username, { user with passwordHash = AuthLib.doHashPassword(newPassword) });
        AuthLib.addAuditLog(auditLogs, username, "passwordChanged", "auth", "Password changed for: " # username);
        #ok
      };
    }
  };

  /// Admin-only: forcefully reset a user's password without knowing the old one.
  public shared func resetUserPasswordAdmin(
    actorUsername : Text,
    targetUsername : Text,
    newPassword    : Text
  ) : async { #ok; #err : Text } {
    requireAuthPermission(actorUsername, "users", "edit");
    switch (appUsers.get(actorUsername)) {
      case null { return #err("Admin not found") };
      case (?admin) {
        if (admin.role != #Admin and admin.role != #Principal) { return #err("Only Admin or Principal can reset passwords") };
      };
    };
    let policy = AuthLib.defaultPasswordPolicy();
    switch (AuthLib.isStrongPassword(newPassword, policy)) {
      case (#err(msg)) { return #err(msg) };
      case (#ok) {};
    };
    switch (appUsers.get(targetUsername)) {
      case null { #err("Target user not found") };
      case (?user) {
        appUsers.add(targetUsername, { user with passwordHash = AuthLib.doHashPassword(newPassword) });
        AuthLib.addAuditLog(auditLogs, actorUsername, "passwordReset", "auth", "Reset password for: " # targetUsername);
        #ok
      };
    }
  };

  /// Toggle isActive status for a user by username.
  public shared func setAppUserActive(actorUsername : Text, username : Text, isActive : Bool) : async Bool {
    requireAuthPermission(actorUsername, "users", "edit");
    switch (appUsers.get(username)) {
      case null    false;
      case (?user) {
        appUsers.add(username, { user with isActive });
        let action = if (isActive) "userActivated" else "userDeactivated";
        AuthLib.addAuditLog(auditLogs, actorUsername, action, "auth", "Set active=" # (if (isActive) "true" else "false") # " for: " # username);
        true
      };
    }
  };


  // ── Auto-register helpers ─────────────────────────────────────────────────

  /// Auto-register a Student AppUser.
  /// username = admNo, passwordHash = DOB formatted as ddmmyyyy (strip slashes).
  public shared func registerStudentUser(
    studentId : Text,
    admNo     : Text,
    dobDdMmYyyy : Text,         // dd/mm/yyyy as stored
  ) : async Nat {
    // Strip slashes: "15/08/2010" -> "15082010"
    let cleaned = dobDdMmYyyy.replace(#char '/', "");
    AuthLib.registerUser(appUsers, nextAppUserId, admNo, cleaned, #Student);
    switch (appUsers.get(admNo)) {
      case (?u) {
        userRoleMap.add(u.id.toText(), #Student);
        AuthLib.addAuditLog(auditLogs, admNo, "userCreated", "auth", "Auto-registered student: " # admNo);
        u.id
      };
      case null 0;
    }
  };

  /// Auto-register a Parent AppUser.
  /// username = fatherMobile (or motherMobile), password = fixed string "psmkgs".
  public shared func registerParentUser(
    studentId    : Text,
    mobileNumber : Text,
  ) : async Nat {
    AuthLib.registerUser(appUsers, nextAppUserId, mobileNumber, "psmkgs", #Parent);
    switch (appUsers.get(mobileNumber)) {
      case (?u) {
        userRoleMap.add(u.id.toText(), #Parent);
        AuthLib.addAuditLog(auditLogs, mobileNumber, "userCreated", "auth", "Auto-registered parent: " # mobileNumber);
        u.id
      };
      case null 0;
    }
  };

  /// Auto-register a Staff AppUser.
  /// username = email (lower-cased), password = mobile number.
  public shared func registerStaffUser(
    staffId : Text,
    email   : Text,
    mobile  : Text,
    role    : AuthTypes.UserRole,
  ) : async Nat {
    let emailLower = email.toLower();
    AuthLib.registerUser(appUsers, nextAppUserId, emailLower, mobile, role);
    switch (appUsers.get(emailLower)) {
      case (?u) {
        userRoleMap.add(u.id.toText(), role);
        AuthLib.addAuditLog(auditLogs, emailLower, "userCreated", "auth", "Auto-registered staff: " # emailLower # " | Role: " # AuthLib.roleToText(role));
        u.id
      };
      case null 0;
    }
  };

  // ── Role permissions ────────────────────────────────────────────────

  /// Return stored role permissions for all roles.
  public query func getRolePermissions() : async [AuthTypes.RolePermissions] {
    rolePermissions.values() |> List.fromIter<AuthTypes.RolePermissions>(_) |> _.toArray()
  };

  /// Admin-callable: replace the module permissions for a specific role.
  public shared func updateRolePermissions(
    actorUsername : Text,
    role        : AuthTypes.UserRole,
    permissions : [AuthTypes.ModulePermission]
  ) : async () {
    requireAuthPermission(actorUsername, "users", "edit");
    let roleKey = AuthLib.roleToText(role);
    let current : AuthTypes.RolePermissions = switch (rolePermissions.get(roleKey)) {
      case (?rp) rp;
      case null  ({ role = role; modulePermissions = []; moduleEnabled = [] });
    };
    let before = debug_show(current.modulePermissions);
    rolePermissions.add(roleKey, { current with modulePermissions = permissions });
    let after = debug_show(permissions);
    AuthLib.addAuditLog(auditLogs, actorUsername, "permissionsUpdated", "auth", "Role: " # roleKey # " | Before: " # before # " | After: " # after);
  };

  /// Check whether a user (by userId Text) has a permission on a module.
  public query func checkPermission(userId : Text, moduleId : Text, action : Text) : async Bool {
    let role = switch (userRoleMap.get(userId)) {
      case (?r) r;
      case null return false;
    };
    AuthLib.checkPerm(rolePermissions, role, moduleId, action)
  };

  /// Return the full module permission list for the user's role.
  public query func getUserPermissions(userId : Text) : async [AuthTypes.ModulePermission] {
    let role = switch (userRoleMap.get(userId)) {
      case (?r) r;
      case null return [];
    };
    let roleKey = AuthLib.roleToText(role);
    switch (rolePermissions.get(roleKey)) {
      case null  [];
      case (?rp) rp.modulePermissions;
    }
  };

  // ── Account lockout ───────────────────────────────────────────────────

  /// Admin-only: unlock a locked account.
  public shared func unlockAccountAdmin(
    actorUsername : Text,
    targetUsername : Text
  ) : async { #ok; #err : Text } {
    requireAuthPermission(actorUsername, "users", "edit");
    switch (appUsers.get(actorUsername)) {
      case null { #err("Admin not found") };
      case (?admin) {
        if (admin.role != #Admin and admin.role != #Principal) { return #err("Only Admin or Principal can unlock accounts") };
        if (AuthLib.unlockAccount(lockoutMap, targetUsername)) {
          AuthLib.addAuditLog(auditLogs, actorUsername, "accountUnlocked", "auth", "Unlocked account: " # targetUsername);
          #ok
        } else {
          #err("Account was not locked")
        };
      };
    }
  };

  /// Admin-only: list all currently locked accounts.
  public query func getLockedAccountsAdmin(actorUsername : Text) : async [{ username : Text; failedAttempts : Nat; remainingSeconds : Nat }] {
    requireAdminOrPrincipal(actorUsername);
    AuthLib.getLockedAccounts(lockoutMap)
  };

  // ── Admin password reset ──────────────────────────────────────────────

  /// Reset the admin account password to the default and clear any lockout.
  /// Callable by any authenticated user with admin role, or as a safe init helper.
  public shared func resetAdminPassword(actorUsername : Text) : async { #ok; #err : Text } {
    switch (appUsers.get(actorUsername)) {
      case null { return #err("Unauthorized: Actor not found") };
      case (?actorUser) {
        if (actorUser.role != #Admin) {
          return #err("Unauthorized: Only Admin can reset admin password")
        };
      };
    };
    if (AuthLib.resetAdminPassword(appUsers, lockoutMap)) {
      AuthLib.addAuditLog(auditLogs, actorUsername, "passwordReset", "auth", "Admin password reset to default for: admin");
      #ok
    } else {
      #err("Admin user not found")
    }
  };

  // ── Audit log ─────────────────────────────────────────────────────────

  /// Add a new audit log entry.
  public shared func addAuditLog(
    actorId : Text,
    action : Text,
    moduleName : Text,
    details : Text
  ) : async () {
    AuthLib.addAuditLog(auditLogs, actorId, action, moduleName, details);
  };

  /// Get all audit logs (sorted newest first).
  public query func getAuditLogs() : async [AuthTypes.AuditLog] {
    AuthLib.getAuditLogs(auditLogs)
  };

  /// Get paginated audit logs with optional filtering.
  public query func getPaginatedAuditLogs(
    page : Nat,
    pageSize : Nat,
    filterAction : ?Text,
    filterUserId : ?Text,
    filterModuleName : ?Text
  ) : async AuthTypes.PaginatedAuditLogs {
    AuthLib.getPaginatedAuditLogs(auditLogs, page, pageSize, filterAction, filterUserId, filterModuleName)
  };

  /// Get audit logs for a specific user.
  public query func getAuditLogsByUser(userId : Text) : async [AuthTypes.AuditLog] {
    AuthLib.getAuditLogsByUser(auditLogs, userId)
  };

  /// Get audit logs for a specific action type.
  public query func getAuditLogsByAction(action : Text) : async [AuthTypes.AuditLog] {
    AuthLib.getAuditLogsByAction(auditLogs, action)
  };

};
