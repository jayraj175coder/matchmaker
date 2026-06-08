import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const cities = ["Mumbai", "Delhi", "Pune", "Bangalore", "Ahmedabad", "Hyderabad", "Chennai"];
const religions = ["Hindu", "Muslim", "Christian", "Sikh", "Jain", "Buddhist"];
const castes = {
  Hindu: ["Brahmin", "Rajput", "Kayastha", "Maratha", "Reddy", "Nair", "Agarwal"],
  Muslim: ["Sunni", "Shia", "Syed", "Pathan"],
  Christian: ["Catholic", "Protestant", "Syrian Christian"],
  Sikh: ["Jat Sikh", "Khatri", "Ramgarhia"],
  Jain: ["Digambar", "Shwetambar"],
  Buddhist: ["Neo Buddhist", "Mahar"]
};
const maleFirst = ["Aarav", "Arjun", "Vihaan", "Aditya", "Kabir", "Rohan", "Ishaan", "Karan", "Dev", "Siddharth", "Yash", "Nikhil", "Rahul", "Ayaan", "Vivaan"];
const femaleFirst = ["Aanya", "Riya", "Saanvi", "Anika", "Meera", "Isha", "Diya", "Kavya", "Priya", "Neha", "Avni", "Tanya", "Zoya", "Sara", "Naina"];
const lastNames = ["Sharma", "Mehta", "Patel", "Iyer", "Rao", "Kapoor", "Khan", "Desai", "Reddy", "Nair", "Singh", "Gupta", "Joshi", "Chatterjee", "Thomas", "Bose", "Malhotra", "Jain"];
const colleges = ["IIT Bombay", "Delhi University", "BITS Pilani", "IIM Bangalore", "Symbiosis Pune", "NIT Trichy", "Christ University", "St. Xavier's College", "Anna University", "Osmania University"];
const degrees = ["B.Tech", "MBA", "B.Com", "M.Tech", "MBBS", "CA", "BA Economics", "B.Des", "MS Computer Science", "LLB"];
const companies = ["Infosys", "Tata Consultancy Services", "Reliance", "HDFC Bank", "Flipkart", "Zomato", "Deloitte", "Accenture", "Microsoft", "Byju's", "Apollo Hospitals", "Wipro"];
const designations = ["Software Engineer", "Product Manager", "Data Analyst", "Doctor", "Chartered Accountant", "Consultant", "Marketing Manager", "UX Designer", "Operations Lead", "Founder"];
const statuses = ["New Lead", "Verified", "Active Search", "Shortlisted", "Match Sent", "Meeting Scheduled", "Engaged"];
const diets = ["Vegetarian", "Non-Vegetarian", "Eggetarian", "Vegan", "Jain"];
const motherTongues = ["Hindi", "Marathi", "Gujarati", "Tamil", "Telugu", "Kannada", "Malayalam", "Punjabi", "Bengali", "Urdu"];
const languages = ["English", "Hindi", "Marathi", "Gujarati", "Tamil", "Telugu", "Kannada", "Malayalam", "Punjabi", "Bengali", "Urdu"];
const familyTypes = ["Nuclear", "Joint"];
const familyValues = ["Traditional", "Moderate", "Liberal"];
const hobbies = ["travel", "reading", "fitness", "music", "cooking", "photography", "trekking", "theatre", "cricket", "yoga"];
const interests = ["startups", "social impact", "films", "finance", "design", "food trails", "technology", "spirituality", "art", "languages"];

function pick(list, index, offset = 0) {
  return list[(index + offset) % list.length];
}

function phone(index) {
  return `+91 9${String(800000000 + index * 7391).slice(0, 9)}`;
}

function dobFromAge(age, index) {
  const year = 2026 - age;
  const month = String((index % 12) + 1).padStart(2, "0");
  const day = String((index % 27) + 1).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

const profiles = Array.from({ length: 120 }, (_, i) => {
  const id = `tdc-${String(i + 1).padStart(3, "0")}`;
  const gender = i % 2 === 0 ? "Female" : "Male";
  const age = gender === "Female" ? 24 + (i % 12) : 27 + (i % 13);
  const city = pick(cities, i, Math.floor(i / 7));
  const religion = pick(religions, i, Math.floor(i / 9));
  const caste = pick(castes[religion], i, 2);
  const firstName = gender === "Female" ? pick(femaleFirst, i, 3) : pick(maleFirst, i, 4);
  const lastName = pick(lastNames, i, 5);
  const incomeLpa = gender === "Female" ? 9 + (i % 28) : 12 + (i % 42);
  const height = gender === "Female" ? 152 + (i % 22) : 165 + (i % 24);
  const status = pick(statuses, i, Math.floor(i / 10));
  const score = 62 + ((i * 13) % 36);
  const hobbySet = [pick(hobbies, i), pick(hobbies, i, 4), pick(hobbies, i, 7)];
  const interestSet = [pick(interests, i, 2), pick(interests, i, 5), pick(interests, i, 8)];

  return {
    id,
    firstName,
    lastName,
    gender,
    dateOfBirth: dobFromAge(age, i),
    age,
    country: "India",
    city,
    height,
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i + 1}@example.com`,
    phone: phone(i + 1),
    languagesKnown: Array.from(new Set(["English", pick(languages, i, 1), pick(languages, i, 5)])).slice(0, 3),
    college: pick(colleges, i, 1),
    degree: pick(degrees, i, 2),
    income: `${incomeLpa} LPA`,
    incomeLpa,
    company: pick(companies, i, 3),
    designation: pick(designations, i, 4),
    siblings: i % 4 === 0 ? "No siblings" : `${1 + (i % 3)} sibling${i % 3 === 0 ? "" : "s"}`,
    religion,
    caste,
    wantKids: i % 5 === 0 ? "Undecided" : i % 3 === 0 ? "No" : "Yes",
    openToRelocate: i % 5 === 0 ? "Maybe" : i % 4 !== 0 ? "Yes" : "No",
    openToPets: i % 6 === 0 ? "Maybe" : i % 3 !== 0 ? "Yes" : "No",
    dietPreference: pick(diets, i, 1),
    smoking: i % 11 === 0 ? "Occasionally" : "No",
    drinking: i % 7 === 0 ? "Occasionally" : "No",
    motherTongue: pick(motherTongues, i, 2),
    familyType: pick(familyTypes, i),
    familyValues: pick(familyValues, i, 1),
    horoscopePreference: i % 3 === 0 ? "Must match" : i % 3 === 1 ? "Preferred" : "Not required",
    hobbies: hobbySet,
    interests: interestSet,
    preferredAgeRange: gender === "Female" ? [age, age + 5] : [Math.max(22, age - 5), age],
    preferredLocation: [city, pick(cities, i, 2), pick(cities, i, 4)],
    preferredEducation: [pick(degrees, i, 3), "MBA", "B.Tech"],
    preferredIncomeRange: gender === "Female" ? [`${Math.max(10, incomeLpa)} LPA`, `${incomeLpa + 30} LPA`] : [`${Math.max(6, incomeLpa - 12)} LPA`, `${incomeLpa + 18} LPA`],
    maritalStatus: i % 17 === 0 ? "Divorced" : i % 23 === 0 ? "Widowed" : "Never Married",
    journeyStatus: status,
    matchScore: score,
    avatar: `https://images.unsplash.com/photo-${gender === "Female" ? "1494790108377-be9c29b29330" : "1500648767791-00dcc994a43e"}?auto=format&fit=crop&w=300&q=80&sig=${i}`
  };
});

const out = join(process.cwd(), "src", "data", "profiles.json");
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, JSON.stringify(profiles, null, 2));
console.log(`Generated ${profiles.length} profiles at ${out}`);
