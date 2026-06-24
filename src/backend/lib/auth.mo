import Map "mo:core/Map";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Int "mo:core/Int";
import Time "mo:core/Time";
import Array "mo:core/Array";
import Char "mo:core/Char";
import Types "../types/auth";
import List "mo:core/List";
import Blob "mo:core/Blob";

module {

  public type AppUser = Types.AppUser;
  public type UserRole = Types.UserRole;
  public type LoginResult = Types.LoginResult;
  public type ModulePermission = Types.ModulePermission;
  public type RolePermissions = Types.RolePermissions;
  public type AuditLog = Types.AuditLog;

  // ── Encryption helpers ──────────────────────────────────────────────

  // Simple XOR-based encryption for at-rest storage of sensitive fields.
  // Uses a fixed 16-byte key with byte-level XOR operations only.
  let ENCRYPTION_KEY : [Nat8] = [
    0x4e, 0x61, 0x74, 0x69, 0x6f, 0x6e, 0x61, 0x6c,
    0x53, 0x63, 0x68, 0x6f, 0x6f, 0x6c, 0x45, 0x52,
  ];

  func xorByte(a : Nat8, b : Nat8) : Nat8 {
    Nat8.fromIntWrap(Nat8.toNat(a) + Nat8.toNat(b) - 2 * Nat8.toNat(a) * Nat8.toNat(b) / 256)
  };

  func xorEncryptBytes(bytes : [Nat8]) : [Nat8] {
    Array.tabulate(bytes.size(), func(i : Nat) : Nat8 {
      let keyByte = ENCRYPTION_KEY[i % ENCRYPTION_KEY.size()];
      Nat8.fromIntWrap(Nat8.toNat(bytes[i]) + Nat8.toNat(keyByte) - 2 * (Nat8.toNat(bytes[i]) * Nat8.toNat(keyByte) / 256))
    })
  };

  func xorDecryptBytes(bytes : [Nat8]) : [Nat8] {
    xorEncryptBytes(bytes)
  };

  func bytesToHex(bytes : [Nat8]) : Text {
    var hex = "";
    for (b in bytes.values()) {
      let high = Nat8.toNat(b) / 16;
      let low = Nat8.toNat(b) % 16;
      hex #= high.toText() # low.toText();
    };
    hex
  };

  func hexToBytes(hex : Text) : [Nat8] {
    if (hex.size() == 0) return [];
    let size = hex.size() / 2;
    let chars = hex.toIter();
    Array.tabulate(size, func(i : Nat) : Nat8 {
      let high = switch (chars.next()) { case (?c) hexCharToNat8(c); case null (0 : Nat8) };
      let low = switch (chars.next()) { case (?c) hexCharToNat8(c); case null (0 : Nat8) };
      Nat8.fromNat(Nat8.toNat(high) * 16 + Nat8.toNat(low))
    })
  };

  func hexCharToNat8(c : Char) : Nat8 {
    let code = c.toNat32();
    if (code >= 48 and code <= 57) { Nat8.fromNat(Nat32.toNat(code - 48)) }
    else if (code >= 97 and code <= 102) { Nat8.fromNat(Nat32.toNat(code - 87)) }
    else if (code >= 65 and code <= 70) { Nat8.fromNat(Nat32.toNat(code - 55)) }
    else { 0 }
  };

  func encodePassword(plain : Text) : Text {
    let bytes = plain.encodeUtf8().toArray();
    let encrypted = xorEncryptBytes(bytes);
    bytesToHex(encrypted)
  };

  func decodePassword(encoded : Text) : Text {
    let bytes = hexToBytes(encoded);
    let decrypted = xorDecryptBytes(bytes);
    switch (Blob.fromArray(decrypted).decodeUtf8()) { case (?t) t; case null "" }
  };

  // ── Password policy ───────────────────────────────────────────────

  /// Default password strength policy.
  public func defaultPasswordPolicy() : Types.PasswordPolicy {
    {
      minLength = 8;
      requireUppercase = true;
      requireLowercase = true;
      requireDigit = true;
      requireSpecial = true;
    }
  };

  /// Validate password strength against policy.
  public func isStrongPassword(password : Text, policy : Types.PasswordPolicy) : { #ok; #err : Text } {
    if (password.size() < policy.minLength) {
      return #err("Password must be at least " # policy.minLength.toText() # " characters");
    };
    var hasUpper = false;
    var hasLower = false;
    var hasDigit = false;
    var hasSpecial = false;
    for (c in password.chars()) {
      let code = c.toNat32();
      if (code >= 65 and code <= 90) { hasUpper := true }
      else if (code >= 97 and code <= 122) { hasLower := true }
      else if (code >= 48 and code <= 57) { hasDigit := true }
      else { hasSpecial := true };
    };
    if (policy.requireUppercase and not hasUpper) {
      return #err("Password must contain at least one uppercase letter");
    };
    if (policy.requireLowercase and not hasLower) {
      return #err("Password must contain at least one lowercase letter");
    };
    if (policy.requireDigit and not hasDigit) {
      return #err("Password must contain at least one digit");
    };
    if (policy.requireSpecial and not hasSpecial) {
      return #err("Password must contain at least one special character");
    };
    #ok
  };

  /// Real-time password strength analysis.
  public func analyzePasswordStrength(password : Text, policy : Types.PasswordPolicy) : Types.PasswordStrengthResult {
    var passed = List.empty<Text>();
    var failed = List.empty<Text>();
    var score : Nat = 0;

    if (password.size() >= policy.minLength) {
      score += 1;
      passed.add("Minimum length (" # policy.minLength.toText() # ")");
    } else {
      failed.add("Minimum length (" # policy.minLength.toText() # ")");
    };

    var hasUpper = false;
    var hasLower = false;
    var hasDigit = false;
    var hasSpecial = false;
    for (c in password.chars()) {
      let code = c.toNat32();
      if (code >= 65 and code <= 90) { hasUpper := true }
      else if (code >= 97 and code <= 122) { hasLower := true }
      else if (code >= 48 and code <= 57) { hasDigit := true }
      else { hasSpecial := true };
    };

    if (hasUpper) { score += 1; passed.add("Uppercase letter") } else { failed.add("Uppercase letter") };
    if (hasLower) { score += 1; passed.add("Lowercase letter") } else { failed.add("Lowercase letter") };
    if (hasDigit) { score += 1; passed.add("Digit") } else { failed.add("Digit") };
    if (hasSpecial) { score += 1; passed.add("Special character") } else { failed.add("Special character") };

    // Bonus for extra length
    if (password.size() >= 12) { score += 1; passed.add("Extra length (12+)") };

    let strengthLabel = switch (score) {
      case (0 or 1) "Weak";
      case (2) "Fair";
      case (3) "Good";
      case (4) "Strong";
      case (5 or 6) "Very Strong";
      case _ "Weak";
    };

    {
      score = score;
      labelText = strengthLabel;
      passedRules = passed.toArray();
      failedRules = failed.toArray();
    }
  };

  // ── Account lockout ─────────────────────────────────────────────────

  /// Default lockout configuration.
  public func defaultLockoutConfig() : { maxAttempts : Nat; cooldownSeconds : Nat } {
    { maxAttempts = 5; cooldownSeconds = 900 }  // 5 attempts, 15 min cooldown
  };

  /// Check if account is locked.
  public func isAccountLocked(
    lockoutMap : Map.Map<Text, Types.LockoutState>,
    username : Text,
    _config : { maxAttempts : Nat; cooldownSeconds : Nat }
  ) : ?{ remainingSeconds : Nat; message : Text } {
    switch (lockoutMap.get(username)) {
      case null null;
      case (?state) {
        if (state.lockedUntil > Time.now()) {
          let remaining = Int.toNat((state.lockedUntil - Time.now()) / 1_000_000_000);
          ?{ remainingSeconds = remaining; message = "Account locked. Try again in " # remaining.toText() # " seconds." }
        } else { null }
      };
    }
  };

  /// Record a failed login attempt and lock account if threshold reached.
  public func recordFailedAttempt(
    lockoutMap : Map.Map<Text, Types.LockoutState>,
    username : Text,
    _config : { maxAttempts : Nat; cooldownSeconds : Nat }
  ) : () {
    let now = Time.now();
    let newState = switch (lockoutMap.get(username)) {
      case null { { failedAttempts = 1; lastFailedAt = now; lockedUntil = 0 } };
      case (?state) {
        let attempts = state.failedAttempts + 1;
        let lockedUntil = if (attempts >= _config.maxAttempts) {
          now + (_config.cooldownSeconds * 1_000_000_000)
        } else { 0 };
        { failedAttempts = attempts; lastFailedAt = now; lockedUntil }
      };
    };
    lockoutMap.add(username, newState);
  };

  /// Clear failed attempts on successful login.
  public func clearFailedAttempts(lockoutMap : Map.Map<Text, Types.LockoutState>, username : Text) : () {
    lockoutMap.remove(username);
  };

  /// Reset admin password to default and clear lockout.
  public func resetAdminPassword(
    appUsers : Map.Map<Text, AppUser>,
    lockoutMap : Map.Map<Text, Types.LockoutState>
  ) : Bool {
    let adminUsername = "admin";
    let newHash = encodePassword("Admin@123");
    switch (appUsers.get(adminUsername)) {
      case null false;
      case (?user) {
        appUsers.add(adminUsername, { user with passwordHash = newHash });
        lockoutMap.remove(adminUsername);
        true
      };
    }
  };

  /// Admin unlock of a locked account.
  public func unlockAccount(lockoutMap : Map.Map<Text, Types.LockoutState>, username : Text) : Bool {
    if (lockoutMap.containsKey(username)) {
      lockoutMap.remove(username);
      true
    } else { false }
  };

  /// Get all currently locked accounts.
  public func getLockedAccounts(
    lockoutMap : Map.Map<Text, Types.LockoutState>
  ) : [{ username : Text; failedAttempts : Nat; remainingSeconds : Nat }] {
    let now = Time.now();
    lockoutMap.entries()
      |> List.fromIter<(Text, Types.LockoutState)>(_)
      |> _.filter(func((_, state)) { state.lockedUntil > now })
      |> _.map<(Text, Types.LockoutState), { username : Text; failedAttempts : Nat; remainingSeconds : Nat }>(
        func((username, state)) {
          let remaining = Int.toNat((state.lockedUntil - now) / 1_000_000_000);
          { username; failedAttempts = state.failedAttempts; remainingSeconds = remaining }
        }
      )
      |> _.toArray()
  };

  // ── Field encryption ────────────────────────────────────────────────

  /// Encrypt a sensitive field for at-rest storage.
  public func encryptField(plain : Text) : Text { encodePassword(plain) };

  /// Decrypt a sensitive field.
  public func decryptField(encoded : Text) : Text { decodePassword(encoded) };

  // ── User management ─────────────────────────────────────────────────

  /// Seed the default admin user into the map if absent.
  /// Seed the default admin user into the map if absent.
  /// If admin already exists, recompute and store the current password hash
  /// so that the stored hash always matches the current encodePassword logic.
  public func seedAdmin(appUsers : Map.Map<Text, AppUser>, nextUserId : { var value : Nat }) : () {
    let adminUsername = "admin";
    let currentHash = encodePassword("Admin@123");
    switch (appUsers.get(adminUsername)) {
      case null {
        let id = nextUserId.value;
        nextUserId.value += 1;
        appUsers.add(adminUsername, {
          id;
          username     = adminUsername;
          passwordHash = currentHash;
          role         = #Admin;
          isActive     = true;
          contactInfo  = null;
        });
      };
      case (?existing) {
        // Ensure the stored hash matches the current encodePassword output
        // so upgrades that changed encodePassword do not break login.
        appUsers.add(adminUsername, { existing with passwordHash = currentHash });
      };
    };
  };

  /// Register a non-admin user into appUsers so loginUser() can authenticate them.
  /// Idempotent: if username already exists the entry is updated in place.
  public func registerUser(
    appUsers   : Map.Map<Text, AppUser>,
    nextUserId : { var value : Nat },
    username   : Text,
    password   : Text,
    role       : UserRole
  ) : () {
    switch (appUsers.get(username)) {
      case (?existing) {
        // Update password and role; preserve id
        appUsers.add(username, { existing with
          passwordHash = encodePassword(password);
          role;
        });
      };
      case null {
        let id = nextUserId.value;
        nextUserId.value += 1;
        appUsers.add(username, {
          id;
          username;
          passwordHash = encodePassword(password);
          role;
          isActive = true;
          contactInfo = null;
        });
      };
    };
  };

  /// Validate username + password with lockout support.
  public func login(
    appUsers : Map.Map<Text, AppUser>,
    lockoutMap : Map.Map<Text, Types.LockoutState>,
    username : Text,
    password : Text
  ) : LoginResult {
    let config = defaultLockoutConfig();
    switch (isAccountLocked(lockoutMap, username, config)) {
      case (?lockout) { return #locked(lockout) };
      case null {};
    };
    switch (appUsers.get(username)) {
      case null {
        recordFailedAttempt(lockoutMap, username, config);
        #err("Invalid username or password")
      };
      case (?user) {
        if (not user.isActive) { return #err("Account is disabled") };
        if (decodePassword(user.passwordHash) != password) {
          recordFailedAttempt(lockoutMap, username, config);
          return #err("Invalid username or password")
        };
        clearFailedAttempts(lockoutMap, username);
        #ok({ userId = user.id; username = user.username; role = roleToText(user.role) })
      };
    }
  };

  /// Convert UserRole variant to Text.
  public func roleToText(role : UserRole) : Text {
    switch (role) {
      case (#Admin)      "Admin";
      case (#Principal)  "Principal";
      case (#Teacher)    "Teacher";
      case (#Student)    "Student";
      case (#Parent)     "Parent";
      case (#Accountant) "Accountant";
      case (#Librarian)  "Librarian";
      case (#Driver)     "Driver";
    }
  };

  /// Convert Text to UserRole variant.
  public func textToRole(text : Text) : ?UserRole {
    switch (text) {
      case "Admin"      ?#Admin;
      case "SuperAdmin" ?#Admin;
      case "Principal"  ?#Principal;
      case "Teacher"    ?#Teacher;
      case "Student"    ?#Student;
      case "Parent"     ?#Parent;
      case "Accountant" ?#Accountant;
      case "Librarian"  ?#Librarian;
      case "Driver"     ?#Driver;
      case _            null;
    }
  };

  /// Encode a plain-text password (for upsert in mixin).
  public func doHashPassword(plain : Text) : Text { encodePassword(plain) };

  // ── Permission helpers ────────────────────────────────────────────

  let ALL_MODULES : [Text] = [
    "academics", "students", "fees", "attendance", "hr",
    "transport", "reports", "communication", "library",
    "inventory", "analytics", "expenses", "settings",
    "users", "timetable", "examination", "syllabus", "chat", "blog"
  ];

  func fullPerm(moduleId : Text) : ModulePermission {
    { moduleId; canView = true; canCreate = true; canEdit = true; canDelete = true; canExport = true; canManageBlog = true }
  };
  func viewOnly(moduleId : Text) : ModulePermission {
    { moduleId; canView = true; canCreate = false; canEdit = false; canDelete = false; canExport = false; canManageBlog = false }
  };
  func viewExport(moduleId : Text) : ModulePermission {
    { moduleId; canView = true; canCreate = false; canEdit = false; canDelete = false; canExport = true; canManageBlog = false }
  };
  func noAccess(moduleId : Text) : ModulePermission {
    { moduleId; canView = false; canCreate = false; canEdit = false; canDelete = false; canExport = false; canManageBlog = false }
  };
  func viewCreate(moduleId : Text) : ModulePermission {
    { moduleId; canView = true; canCreate = true; canEdit = false; canDelete = false; canExport = false; canManageBlog = false }
  };
  func viewCreateEdit(moduleId : Text) : ModulePermission {
    { moduleId; canView = true; canCreate = true; canEdit = true; canDelete = false; canExport = true; canManageBlog = false }
  };

  public func defaultRolePermissions() : [RolePermissions] {
    [
      { role = #Admin;
        modulePermissions = ALL_MODULES.map<Text, ModulePermission>(func m = fullPerm(m));
        moduleEnabled = [] },
      { role = #Principal;
        modulePermissions = ALL_MODULES.map<Text, ModulePermission>(func m {
          if (m == "users" or m == "settings") viewOnly(m) else viewCreateEdit(m)
        }); moduleEnabled = [] },
      { role = #Accountant;
        modulePermissions = ALL_MODULES.map<Text, ModulePermission>(func m {
          switch (m) {
            case "fees"          fullPerm(m);
            case "reports"       viewExport(m);
            case "students"      viewOnly(m);
            case "communication" viewCreate(m);
            case "inventory"     viewExport(m);
            case "expenses"      viewExport(m);
            case _               noAccess(m);
          }
        }); moduleEnabled = [] },
      { role = #Teacher;
        modulePermissions = ALL_MODULES.map<Text, ModulePermission>(func m {
          switch (m) {
            case "academics"   fullPerm(m);
            case "syllabus"    fullPerm(m);
            case "students"    viewOnly(m);
            case "attendance"  viewCreate(m);
            case "timetable"   viewOnly(m);
            case "examination" viewOnly(m);
            case "chat"        viewCreate(m);
            case "reports"     viewExport(m);
            case _             noAccess(m);
          }
        }); moduleEnabled = [] },
      { role = #Student;
        modulePermissions = ALL_MODULES.map<Text, ModulePermission>(func m {
          switch (m) {
            case "academics"  viewOnly(m);
            case "fees"       viewOnly(m);
            case "attendance" viewOnly(m);
            case "syllabus"   viewOnly(m);
            case "chat"       viewCreate(m);
            case _            noAccess(m);
          }
        }); moduleEnabled = [] },
      { role = #Parent;
        modulePermissions = ALL_MODULES.map<Text, ModulePermission>(func m {
          switch (m) {
            case "fees"       viewOnly(m);
            case "attendance" viewOnly(m);
            case _            noAccess(m);
          }
        }); moduleEnabled = [] },
      { role = #Driver;
        modulePermissions = ALL_MODULES.map<Text, ModulePermission>(func m {
          switch (m) {
            case "transport"  viewCreateEdit(m);
            case "attendance" viewCreate(m);
            case _            noAccess(m);
          }
        }); moduleEnabled = [] },
      { role = #Librarian;
        modulePermissions = ALL_MODULES.map<Text, ModulePermission>(func m {
          switch (m) {
            case "library"  fullPerm(m);
            case "students" viewOnly(m);
            case _          noAccess(m);
          }
        }); moduleEnabled = [] },
    ]
  };

  /// Seed default role permissions into the store (no-op if already populated).
  public func seedRolePermissions(store : Map.Map<Text, RolePermissions>) : () {
    if (not store.isEmpty()) return;
    for (rp in defaultRolePermissions().values()) {
      store.add(roleToText(rp.role), rp);
    };
  };

  /// Check if a role has a specific permission action on a module.
  public func checkPerm(
    store    : Map.Map<Text, RolePermissions>,
    role     : UserRole,
    moduleId : Text,
    action   : Text
  ) : Bool {
    switch (store.get(roleToText(role))) {
      case null false;
      case (?rp) {
        switch (rp.modulePermissions.find(func(mp : ModulePermission) : Bool { mp.moduleId == moduleId })) {
          case null false;
          case (?mp) {
            switch (action) {
              case "view"   mp.canView;
              case "create" mp.canCreate;
              case "edit"   mp.canEdit;
              case "delete" mp.canDelete;
              case "export" mp.canExport;
              case _        false;
            }
          };
        }
      };
    }
  };

  /// Reset a user's stored password back to the role-appropriate default.
  /// Student → DOB (ddmmyyyy), Parent → "psmkgs", everyone else → mobile number.
  public func resetPasswordToDefault(
    appUsers : Map.Map<Text, AppUser>,
    userId   : Text,
    role     : Text,
    dob      : Text,
    mobile   : Text,
  ) : Bool {
    switch (appUsers.get(userId)) {
      case null false;
      case (?user) {
        let newPwd = switch (role) {
          case "student" dob;
          case "Student" dob;
          case "parent"  "psmkgs";
          case "Parent"  "psmkgs";
          case _         mobile;
        };
        appUsers.add(userId, { user with passwordHash = encodePassword(newPwd) });
        true
      };
    }
  };

  public func addAuditLog(
    auditLogs : Map.Map<Text, AuditLog>,
    actorId : Text,
    action : Text,
    moduleName : Text,
    details : Text
  ) : () {
    let id = Time.now().toNat().toText();
    auditLogs.add(id, {
      id;
      userId = actorId;
      action;
      moduleName;
      details;
      timestamp = Time.now();
    });
  };

  public func getAuditLogs(auditLogs : Map.Map<Text, AuditLog>) : [AuditLog] {
    auditLogs.values()
      |> List.fromIter<AuditLog>(_)
      |> _.toArray()
      |> _.sort<AuditLog>(func(a, b) { Int.compare(b.timestamp, a.timestamp) })
  };

  public func getPaginatedAuditLogs(
    auditLogs : Map.Map<Text, AuditLog>,
    page : Nat,
    pageSize : Nat,
    filterAction : ?Text,
    filterUserId : ?Text,
    filterModuleName : ?Text
  ) : Types.PaginatedAuditLogs {
    let allLogs = getAuditLogs(auditLogs);

    let filtered = allLogs.filter(func(log) {
      let actionMatch = switch (filterAction) {
        case null true;
        case (?action) log.action == action;
      };
      let userMatch = switch (filterUserId) {
        case null true;
        case (?userId) log.userId == userId;
      };
      let moduleMatch = switch (filterModuleName) {
        case null true;
        case (?moduleName) log.moduleName == moduleName;
      };
      actionMatch and userMatch and moduleMatch
    });

    let total = filtered.size();
    let start = page * pageSize;
    if (start >= total) {
      return { logs = []; total; page; pageSize };
    };
    let end = Nat.min(start + pageSize, total);
    let pageLogs = Array.tabulate(end - start, func(i : Nat) : AuditLog {
      filtered[start + i]
    });

    { logs = pageLogs; total; page; pageSize }
  };

  public func getAuditLogsByUser(auditLogs : Map.Map<Text, AuditLog>, userId : Text) : [AuditLog] {
    auditLogs.values()
      |> List.fromIter<AuditLog>(_)
      |> _.filter(func(log) { log.userId == userId })
      |> _.toArray()
      |> _.sort<AuditLog>(func(a, b) { Int.compare(b.timestamp, a.timestamp) })
  };

  public func getAuditLogsByAction(auditLogs : Map.Map<Text, AuditLog>, action : Text) : [AuditLog] {
    auditLogs.values()
      |> List.fromIter<AuditLog>(_)
      |> _.filter(func(log) { log.action == action })
      |> _.toArray()
      |> _.sort<AuditLog>(func(a, b) { Int.compare(b.timestamp, a.timestamp) })
  };
};
