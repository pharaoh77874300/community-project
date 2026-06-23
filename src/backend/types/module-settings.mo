module {

  /// A single module's enabled/disabled state for a given role.
  public type RoleModuleEntry = {
    roleName   : Text;   // e.g. "Accountant", "Teacher", "Parent"
    moduleName : Text;   // e.g. "Examination", "Fees", "HR"
    isEnabled  : Bool;
  };

  /// Full module toggle map for one role — returned by getRoleModuleSettings.
  public type RoleModuleSettings = {
    roleName : Text;
    modules  : [(Text, Bool)];   // (moduleName, isEnabled)
  };

  /// Complete set of module toggles across all roles.
  public type AllRoleModuleSettings = [
    RoleModuleSettings
  ];

};
