module {
  /// Full certificate template with multi-template-per-type support.
  /// printType values: "fees-receipt" | "desk-slip" | "demand-notice" | "id-card" |
  ///   "tc" | "bonafide" | "admit-card" | "staff-id-card" | "admission-card" |
  ///   "result" | "experience-letter"
  public type CertificateTemplate = {
    id                : Text;
    name              : Text;
    printType         : Text;   // one of the 11 print types above
    elementsJson      : Text;   // serialised [{type,x,y,w,h,value,...}] blob
    backgroundImageUrl: ?Text;  // object-storage URL for background image
    isActive          : Bool;   // only one template per printType is active at a time
    isBuiltIn         : Bool;   // built-in templates cannot be deleted
    createdAt         : Int;    // nanoseconds since epoch
    updatedAt         : Int;    // nanoseconds since epoch
  };
};
