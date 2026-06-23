import Map   "mo:core/Map";
import List  "mo:core/List";
import Time  "mo:core/Time";
import Types "../types/certificate-studio";

module {
  public type CertificateTemplate = Types.CertificateTemplate;
  public type Store = Map.Map<Text, CertificateTemplate>;

  /// Upsert a certificate template (insert or overwrite by id).
  public func saveTemplate(
    store    : Store,
    template : CertificateTemplate,
  ) : CertificateTemplate {
    store.add(template.id, template);
    template
  };

  /// Set one template as the active template for its printType,
  /// deactivating all other templates of the same printType.
  public func setActiveTemplate(
    store     : Store,
    templateId : Text,
    printType  : Text,
  ) : () {
    let now = Time.now();
    store.forEach(func(k, t) {
      if (t.printType == printType) {
        store.add(k, { t with isActive = (k == templateId); updatedAt = now })
      }
    })
  };

  /// Return the active template for a given printType, or null if none is active.
  public func getActiveTemplate(
    store     : Store,
    printType : Text,
  ) : ?CertificateTemplate {
    store.values()
      |> List.fromIter<CertificateTemplate>(_)
      |> _.find(func(t : CertificateTemplate) : Bool {
          t.printType == printType and t.isActive
        })
  };

  /// Return all templates for a given printType.
  public func getTemplatesByType(
    store     : Store,
    printType : Text,
  ) : [CertificateTemplate] {
    store.values()
      |> List.fromIter<CertificateTemplate>(_)
      |> _.filter(func(t : CertificateTemplate) : Bool { t.printType == printType })
      |> _.toArray()
  };

  /// Delete a template by id. Built-in templates cannot be deleted.
  /// Returns true if deleted, false if not found or built-in.
  public func deleteTemplate(
    store : Store,
    id    : Text,
  ) : Bool {
    switch (store.get(id)) {
      case (?t) {
        if (t.isBuiltIn) { return false };
        store.remove(id);
        true
      };
      case null false;
    }
  };

  /// Return every template in the store.
  public func list(store : Store) : [CertificateTemplate] {
    store.values()
      |> List.fromIter<CertificateTemplate>(_)
      |> _.toArray()
  };

  /// Return a template by id, or null if not found.
  public func getById(store : Store, id : Text) : ?CertificateTemplate {
    store.get(id)
  };

  // ── Legacy compat aliases (kept so existing call sites compile) ──────────

  /// Legacy alias: upsert a template (delegates to saveTemplate).
  public func save(
    store    : Store,
    template : CertificateTemplate,
  ) : CertificateTemplate {
    saveTemplate(store, template)
  };

  /// Legacy alias: delete a template without the built-in guard.
  public func remove(store : Store, id : Text) : () {
    store.remove(id)
  };

  /// Legacy alias: set default (delegates to setActiveTemplate).
  public func setDefault(store : Store, id : Text) : () {
    switch (store.get(id)) {
      case (?t) { setActiveTemplate(store, id, t.printType) };
      case null {};
    }
  };
};
