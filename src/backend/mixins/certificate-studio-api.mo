import Map    "mo:core/Map";
import Time   "mo:core/Time";
import Types  "../types/certificate-studio";
import CertLib "../lib/certificate-studio";

/// Public certificate-studio endpoints.
/// Receives the shared certTemplatesExt map and nextCertId counter from main.mo.
mixin (certTemplates : Map.Map<Text, Types.CertificateTemplate>, nextIdRef : { var value : Nat }) {

  // ── Helpers ──────────────────────────────────────────────────────────────

  func genCertId() : Text {
    let id = nextIdRef.value;
    nextIdRef.value += 1;
    id.toText()
  };

  // ── Save / upsert ────────────────────────────────────────────────────────

  /// Save (create or update) a certificate template.
  /// Pass id="" to auto-generate a new id.
  public shared func saveCertificateTemplate(
    id                 : Text,
    name               : Text,
    printType          : Text,
    elementsJson       : Text,
    backgroundImageUrl : ?Text,
    isActive           : Bool,
    isBuiltIn          : Bool,
  ) : async Types.CertificateTemplate {
    let templateId = if (id == "") { genCertId() } else { id };
    let now = Time.now();
    let existing = certTemplates.get(templateId);
    let createdAt = switch (existing) {
      case (?t) t.createdAt;
      case null now;
    };
    let template : Types.CertificateTemplate = {
      id                 = templateId;
      name;
      printType;
      elementsJson;
      backgroundImageUrl;
      isActive;
      isBuiltIn;
      createdAt;
      updatedAt          = now;
    };
    CertLib.saveTemplate(certTemplates, template)
  };

  // ── Active template management ───────────────────────────────────────────

  /// Set one template as active for its printType; all others of that type become inactive.
  public shared func setActiveTemplate(templateId : Text, printType : Text) : async () {
    CertLib.setActiveTemplate(certTemplates, templateId, printType)
  };

  /// Get the currently active template for a given printType.
  public query func getActiveTemplate(printType : Text) : async ?Types.CertificateTemplate {
    CertLib.getActiveTemplate(certTemplates, printType)
  };

  // ── Query ────────────────────────────────────────────────────────────────

  /// Return all templates for a given printType.
  public query func getTemplatesByType(printType : Text) : async [Types.CertificateTemplate] {
    CertLib.getTemplatesByType(certTemplates, printType)
  };

  /// Return all certificate templates (all types).
  public query func getCertificateTemplates() : async [Types.CertificateTemplate] {
    CertLib.list(certTemplates)
  };

  /// Return a single template by id.
  public query func getCertificateTemplateById(id : Text) : async ?Types.CertificateTemplate {
    CertLib.getById(certTemplates, id)
  };

  // ── Background image ─────────────────────────────────────────────────────

  /// Store a background image URL on a template.
  /// Returns true if the template exists and was updated, false otherwise.
  public shared func setTemplateBackground(templateId : Text, imageUrl : Text) : async Bool {
    switch (certTemplates.get(templateId)) {
      case (?t) {
        ignore CertLib.saveTemplate(
          certTemplates,
          { t with backgroundImageUrl = ?imageUrl; updatedAt = Time.now() },
        );
        true
      };
      case null false;
    }
  };

  // ── Delete ───────────────────────────────────────────────────────────────

  /// Delete a certificate template. Built-in templates cannot be deleted.
  /// Returns true if deleted, false if not found or built-in.
  public shared func deleteCertificateTemplate(id : Text) : async Bool {
    CertLib.deleteTemplate(certTemplates, id)
  };

  // ── Legacy compat ────────────────────────────────────────────────────────

  /// Legacy alias: set one template as the default for its type.
  public shared func setDefaultCertificateTemplate(id : Text) : async () {
    CertLib.setDefault(certTemplates, id)
  };
};
