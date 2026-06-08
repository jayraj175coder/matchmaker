import profiles from "@/data/profiles.json";
import type { Profile } from "@/types/profile";

export const allProfiles = profiles as Profile[];

export function getProfile(id: string) {
  return allProfiles.find((profile) => profile.id === id);
}

export function getFilterOptions() {
  return {
    cities: Array.from(new Set(allProfiles.map((profile) => profile.city))).sort(),
    religions: Array.from(new Set(allProfiles.map((profile) => profile.religion))).sort(),
    maritalStatuses: Array.from(new Set(allProfiles.map((profile) => profile.maritalStatus))).sort()
  };
}
