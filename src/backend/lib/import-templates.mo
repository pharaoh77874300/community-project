
module {
  /// Return a CSV string (headers + 2 example rows) for the requested module.
  /// module_ must be one of: "students" | "staff" | "fees"
  /// Uses Indian conventions: INR (₹), class names (Play Way/LKG/UKG/Class 1-12), session YYYY-YY.
  public func getTemplate(module_ : Text) : Text {
    switch (module_) {
      case "students" {
        "Adm No,Student Name,Father Name,Mother Name,Class,Section,Session,Date of Birth,Gender,Phone,Address,Aadhar No\n" #
        "1001,Arjun Sharma,Rajesh Sharma,Priya Sharma,Class 1,A,2026-27,01/01/2018,Male,9876543210,123 MG Road,123456789012\n" #
        "1002,Priya Patel,Suresh Patel,Kavita Patel,LKG,B,2026-27,15/03/2020,Female,9876543211,456 Nehru Nagar,234567890123"
      };
      case "staff" {
        "Staff ID,Name,Designation,Department,Phone,Email,Joining Date,Salary,Gender\n" #
        "S001,Ramesh Kumar,Teacher,Science,9876543212,ramesh@school.in,01/04/2023,25000,Male\n" #
        "S002,Sunita Verma,Teacher,Mathematics,9876543213,sunita@school.in,01/06/2022,28000,Female"
      };
      case "fees" {
        "Adm No,Student Name,Class,Fee Head,Amount,Due Date,Session\n" #
        "1001,Arjun Sharma,Class 1,Tuition Fee,5000,10/04/2026,2026-27\n" #
        "1002,Priya Patel,LKG,Tuition Fee,4500,10/04/2026,2026-27"
      };
      case _ {
        "Template not found. Supported modules: students, staff, fees"
      };
    }
  };
};
