export type Gender = "Male" | "Female";
export type JourneyStatus =
  | "New Lead"
  | "Verified"
  | "Active Search"
  | "Shortlisted"
  | "Match Sent"
  | "Meeting Scheduled"
  | "Engaged";

export type MatchLabel = "High Potential Match" | "Promising Match" | "Worth Reviewing";

export interface Profile {
  id: string;
  firstName: string;
  lastName: string;
  gender: Gender;
  dateOfBirth: string;
  age: number;
  country: string;
  city: string;
  height: number;
  email: string;
  phone: string;
  languagesKnown: string[];
  college: string;
  degree: string;
  income: string;
  incomeLpa: number;
  company: string;
  designation: string;
  siblings: string;
  religion: string;
  caste: string;
  wantKids: "Yes" | "No" | "Undecided";
  openToRelocate: "Yes" | "No" | "Maybe";
  openToPets: "Yes" | "No" | "Maybe";
  dietPreference: string;
  smoking: "No" | "Occasionally";
  drinking: "No" | "Occasionally";
  motherTongue: string;
  familyType: "Nuclear" | "Joint";
  familyValues: "Traditional" | "Moderate" | "Liberal";
  horoscopePreference: "Must match" | "Preferred" | "Not required";
  hobbies: string[];
  interests: string[];
  preferredAgeRange: [number, number];
  preferredLocation: string[];
  preferredEducation: string[];
  preferredIncomeRange: [string, string];
  maritalStatus: "Never Married" | "Divorced" | "Widowed";
  journeyStatus: JourneyStatus;
  matchScore: number;
  avatar: string;
}

export interface MatchResult {
  profile: Profile;
  score: number;
  label: MatchLabel;
  reasons: string[];
  aiExplanation?: string;
}

export interface Note {
  id: string;
  profileId: string;
  body: string;
  createdAt: string;
  updatedAt: string;
}

export type ActivityType = "Profile Viewed" | "Match Sent" | "Notes Added" | "Notes Edited" | "Notes Deleted" | "Status Changed";

export interface Activity {
  id: string;
  profileId: string;
  type: ActivityType;
  message: string;
  createdAt: string;
}
