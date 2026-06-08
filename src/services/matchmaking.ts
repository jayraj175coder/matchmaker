import type { MatchLabel, MatchResult, Profile } from "@/types/profile";

function withinRange(age: number, range: [number, number]) {
  return age >= range[0] && age <= range[1];
}

function scoreLabel(score: number): MatchLabel {
  if (score >= 88) return "High Potential Match";
  if (score >= 76) return "Promising Match";
  return "Worth Reviewing";
}

function add(points: number, reason: string, reasons: string[], current: number) {
  if (points > 0) reasons.push(reason);
  return current + points;
}

export function scoreMatch(client: Profile, candidate: Profile): Omit<MatchResult, "profile"> {
  const reasons: string[] = [];
  let score = 42;

  if (client.gender === candidate.gender) {
    return { score: 0, label: "Worth Reviewing", reasons: ["Same gender profile held for manual review"] };
  }

  if (client.gender === "Male") {
    score = add(withinRange(candidate.age, client.preferredAgeRange) ? 12 : 3, "Age aligns with preferred range", reasons, score);
    score = add(candidate.age <= client.age ? 10 : 2, "Female partner is younger or similar age", reasons, score);
    score = add(candidate.incomeLpa >= client.incomeLpa * 0.55 ? 8 : 3, "Income expectations are balanced", reasons, score);
    score = add(candidate.height <= client.height ? 8 : 3, "Height preference is compatible", reasons, score);
    score = add(client.wantKids === candidate.wantKids ? 10 : client.wantKids === "Undecided" || candidate.wantKids === "Undecided" ? 5 : 0, "Children preferences are aligned", reasons, score);
    score = add(client.religion === candidate.religion ? 12 : 3, "Religion compatibility is strong", reasons, score);
    score = add(client.dietPreference === candidate.dietPreference ? 8 : 2, "Lifestyle and diet are compatible", reasons, score);
  } else {
    score = add(candidate.incomeLpa >= client.incomeLpa ? 10 : 4, "Career stage and income expectations fit well", reasons, score);
    score = add(client.familyValues === candidate.familyValues ? 12 : 4, "Similar family values", reasons, score);
    score = add(client.openToRelocate === candidate.openToRelocate || candidate.city === client.city || candidate.openToRelocate === "Maybe" ? 10 : 3, "Compatible relocation preferences", reasons, score);
    score = add(client.familyType === candidate.familyType ? 7 : 3, "Family type preferences are comfortable", reasons, score);
    score = add(client.wantKids === candidate.wantKids ? 10 : client.wantKids === "Undecided" || candidate.wantKids === "Undecided" ? 5 : 0, "Children preferences are aligned", reasons, score);
    score = add(client.preferredEducation.includes(candidate.degree) || candidate.degree === client.degree ? 8 : 3, "Strong education match", reasons, score);
    score = add(client.smoking === candidate.smoking && client.drinking === candidate.drinking ? 8 : 2, "Lifestyle habits are compatible", reasons, score);
  }

  const sharedInterests = client.interests.filter((interest) => candidate.interests.includes(interest));
  if (sharedInterests.length > 0) {
    score = add(Math.min(sharedInterests.length * 3, 6), `Shared interest in ${sharedInterests.join(", ")}`, reasons, score);
  }

  const finalScore = Math.max(0, Math.min(99, score));
  return {
    score: finalScore,
    label: scoreLabel(finalScore),
    reasons: reasons.slice(0, 4)
  };
}

export function getTopMatches(client: Profile, profiles: Profile[], limit = 10): MatchResult[] {
  return profiles
    .filter((profile) => profile.id !== client.id && profile.gender !== client.gender)
    .map((profile) => ({ profile, ...scoreMatch(client, profile) }))
    .filter((match) => match.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
