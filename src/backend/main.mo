import List "mo:core/List";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";

actor {
  type Course = {
    name : Text;
    description : Text;
    duration : Text;
    eligibility : Text;
  };

  type Enquiry = {
    id : Nat;
    name : Text;
    email : Text;
    phone : Text;
    course : Text;
    message : Text;
    timestamp : Int;
  };

  let courses : List.List<Course> = List.fromArray([
    {
      name = "Basic Computer Instructor";
      description = "Fundamentals of computer operation and teaching techniques.";
      duration = "6 months";
      eligibility = "High school diploma";
    },
    {
      name = "Senior Computer Instructor";
      description = "Advanced computer science concepts and instructional methods.";
      duration = "1 year";
      eligibility = "Bachelor's degree in relevant field";
    },
    {
      name = "Informatics Assistant";
      description = "Training in information systems management and support.";
      duration = "9 months";
      eligibility = "Associate degree or equivalent";
    },
  ]);

  let enquiries = List.empty<Enquiry>();
  var nextId = 1;

  public shared ({ caller }) func submitEnquiry(name : Text, email : Text, phone : Text, course : Text, message : Text) : async Nat {
    if (name.size() < 3 or name.size() > 50) { Runtime.trap("Name must be between 3 and 50 characters") };
    if (email.size() < 5 or email.size() > 100) { Runtime.trap("Email must be between 5 and 100 characters") };
    if (phone.size() < 7 or phone.size() > 15) { Runtime.trap("Phone number must be between 7 and 15 characters") };

    let validCourses = courses.toArray().map(func(c) { c.name });
    if (not validCourses.any(func(c) { c == course })) {
      Runtime.trap("Invalid course selection");
    };

    let enquiry : Enquiry = {
      id = nextId;
      name;
      email;
      phone;
      course;
      message;
      timestamp = Time.now();
    };

    enquiries.add(enquiry);
    nextId += 1;

    enquiry.id;
  };

  public query ({ caller }) func getAllEnquiries() : async [Enquiry] {
    enquiries.toArray();
  };

  public query ({ caller }) func getCourses() : async [Course] {
    courses.toArray();
  };
};
