import Map "mo:core/Map";
import Types "../types/module-settings";
import ModuleSettingsLib "../lib/module-settings";

mixin (
  moduleSettingsStore : Map.Map<Text, Bool>
) {

  /// Enable or disable a module for a specific role.
  /// roleName: e.g. "Accountant" | "Teacher" | "Parent" | "Driver" | "Student"
  /// moduleName: e.g. "Examination" | "Fees" | "HR" | "Attendance" | "Transport"
  public shared func setModuleEnabled(
    roleName   : Text,
    moduleName : Text,
    enabled    : Bool
  ) : async () {
    ModuleSettingsLib.setModuleEnabled(moduleSettingsStore, roleName, moduleName, enabled)
  };

  /// Query whether a module is enabled for a given role (defaults true if unset).
  public query func getModuleEnabled(
    roleName   : Text,
    moduleName : Text
  ) : async Bool {
    ModuleSettingsLib.getModuleEnabled(moduleSettingsStore, roleName, moduleName)
  };

  /// Get the full module on/off map for one role.
  public query func getRoleModuleSettings(
    roleName : Text
  ) : async Types.RoleModuleSettings {
    ModuleSettingsLib.getRoleModuleSettings(moduleSettingsStore, roleName)
  };

  /// Get module on/off settings for every role in one call.
  public query func getAllRoleModuleSettings() : async Types.AllRoleModuleSettings {
    ModuleSettingsLib.getAllRoleModuleSettings(moduleSettingsStore)
  };

};
