import Map "mo:core/Map";
import Types "../types/module-settings";
import List "mo:core/List";

module {

  /// Set (or toggle) a single module's enabled state for a role.
  /// Key in store: "roleName#moduleName".
  public func setModuleEnabled(
    store      : Map.Map<Text, Bool>,
    roleName   : Text,
    moduleName : Text,
    enabled    : Bool
  ) : () {
    store.add(roleName # "#" # moduleName, enabled)
  };

  /// Get whether a specific module is enabled for a role.
  /// Defaults to true when no explicit record exists (open by default).
  public func getModuleEnabled(
    store      : Map.Map<Text, Bool>,
    roleName   : Text,
    moduleName : Text
  ) : Bool {
    switch (store.get(roleName # "#" # moduleName)) {
      case (?v) v;
      case null true;   // default: module is enabled
    }
  };

  /// Return the full module toggle map for one role.
  public func getRoleModuleSettings(
    store    : Map.Map<Text, Bool>,
    roleName : Text
  ) : Types.RoleModuleSettings {
    let prefix = roleName # "#";
    let modules = store.entries()
      |> List.fromIter(_)
      |> _.filterMap(func((k, v)) {
          if (k.startsWith(#text prefix)) {
            let modName = switch (k.stripStart(#text prefix)) {
              case (?s) s;
              case null k;
            };
            ?(modName, v)
          } else null
        })
      |> _.map(func(pair) = pair)
      |> _.toArray();
    { roleName; modules }
  };

  /// Return module settings for every role.
  public func getAllRoleModuleSettings(
    store : Map.Map<Text, Bool>
  ) : Types.AllRoleModuleSettings {
    let allRoles : [Text] = [
      "Admin", "Principal", "Accountant", "Teacher",
      "Student", "Parent", "Driver", "Librarian"
    ];
    allRoles.map<Text, Types.RoleModuleSettings>(func(role) {
      getRoleModuleSettings(store, role)
    })
  };

};
