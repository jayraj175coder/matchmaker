import type { Profile } from "@/types/profile";

export function compatibilityPrompt(client: Profile, match: Profile, reasons: string[]) {
  return `Write one warm, professional Indian matchmaking compatibility explanation in 45 words or less.
Client: ${client.firstName} ${client.lastName}, ${client.age}, ${client.city}, ${client.degree}, ${client.designation}, ${client.familyValues} family values, wants kids: ${client.wantKids}.
Match: ${match.firstName} ${match.lastName}, ${match.age}, ${match.city}, ${match.degree}, ${match.designation}, ${match.familyValues} family values, wants kids: ${match.wantKids}.
Reasons: ${reasons.join("; ")}.`;
}

export function introductionPrompt(client: Profile, match: Profile) {
  return `Write a polished personalized introduction from a matchmaker in 45 words or less.
Address ${client.firstName}. Introduce ${match.firstName}, a ${match.designation} from ${match.city}. Mention one shared value or interest. Keep it premium and human.`;
}

export function fallbackCompatibility(client: Profile, match: Profile, reasons: string[]) {
  return `${client.firstName} and ${match.firstName} show strong compatibility through ${reasons.slice(0, 3).join(", ").toLowerCase()}. Their backgrounds, lifestyle preferences, and relationship expectations give the matchmaker a meaningful basis for a thoughtful introduction.`;
}

export function fallbackIntroduction(client: Profile, match: Profile) {
  const shared = client.interests.find((interest) => match.interests.includes(interest)) ?? match.familyValues.toLowerCase() + " family values";
  return `Hi ${client.firstName}, we'd like to introduce ${match.firstName}, a ${match.designation} from ${match.city} who shares your interest in ${shared} and values a considered, family-oriented relationship.`;
}
