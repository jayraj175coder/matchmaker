"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Mail, MapPin, Phone, Ruler, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ActivityTimeline } from "@/features/customers/activity-timeline";
import { NotesPanel } from "@/features/customers/notes-panel";
import { StatusSelect } from "@/features/customers/status-select";
import { useCrmStore } from "@/features/crm/crm-store";
import { MatchCard } from "@/features/matches/match-card";
import { SendMatchDialog } from "@/features/matches/send-match-dialog";
import { formatHeight } from "@/lib/utils";
import { getTopMatches } from "@/services/matchmaking";
import { allProfiles, getProfile } from "@/services/profiles";
import type { MatchResult, Profile } from "@/types/profile";

export function CustomerDetailClient({ id }: { id: string }) {
  const profile = getProfile(id);
  const addActivity = useCrmStore((state) => state.addActivity);
  const [selectedMatch, setSelectedMatch] = useState<MatchResult | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    if (profile) addActivity(profile.id, "Profile Viewed", "Profile opened by matchmaker");
  }, [addActivity, profile]);

  const matches = useMemo(() => (profile ? getTopMatches(profile, allProfiles, 10) : []), [profile]);

  if (!profile) notFound();

  return (
    <div className="space-y-6">
      <Button asChild variant="ghost" className="px-0">
        <Link href="/dashboard"><ArrowLeft className="h-4 w-4" /> Back to dashboard</Link>
      </Button>
      <section className="grid gap-6 xl:grid-cols-[1fr_380px]">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <ProfileHero profile={profile} />
          <ProfileSections profile={profile} />
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Sparkles className="h-5 w-5 text-primary" /> Top 10 Match Suggestions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {matches.map((match) => (
                <MatchCard
                  key={match.profile.id}
                  client={profile}
                  match={match}
                  onSend={(nextMatch) => {
                    setSelectedMatch(nextMatch);
                    setDialogOpen(true);
                  }}
                />
              ))}
            </CardContent>
          </Card>
        </motion.div>
        <aside className="space-y-6">
          <StatusSelect profile={profile} />
          <NotesPanel profileId={profile.id} />
          <ActivityTimeline profileId={profile.id} />
        </aside>
      </section>
      <SendMatchDialog client={profile} match={selectedMatch} open={dialogOpen} onOpenChange={setDialogOpen} />
    </div>
  );
}

function ProfileHero({ profile }: { profile: Profile }) {
  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex flex-col gap-5 md:flex-row">
          <Image src={profile.avatar} alt={`${profile.firstName} ${profile.lastName}`} width={132} height={132} className="h-32 w-32 rounded-lg object-cover" />
          <div className="flex-1">
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div>
                <h1 className="text-3xl font-semibold">{profile.firstName} {profile.lastName}</h1>
                <p className="mt-1 text-muted-foreground">{profile.age} · {profile.gender} · {profile.designation} at {profile.company}</p>
              </div>
              <span className="rounded-md bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground">{profile.matchScore}% baseline</span>
            </div>
            <div className="mt-5 grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
              <Info icon={<MapPin className="h-4 w-4" />} label={`${profile.city}, ${profile.country}`} />
              <Info icon={<Ruler className="h-4 w-4" />} label={formatHeight(profile.height)} />
              <Info icon={<Mail className="h-4 w-4" />} label={profile.email} />
              <Info icon={<Phone className="h-4 w-4" />} label={profile.phone} />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function Info({ icon, label }: { icon: ReactNode; label: string }) {
  return <div className="flex min-w-0 items-center gap-2 rounded-md bg-muted px-3 py-2 text-muted-foreground">{icon}<span className="truncate">{label}</span></div>;
}

function ProfileSections({ profile }: { profile: Profile }) {
  const groups = [
    ["Personal", [["First Name", profile.firstName], ["Last Name", profile.lastName], ["Date of Birth", profile.dateOfBirth], ["Marital Status", profile.maritalStatus], ["Languages Known", profile.languagesKnown.join(", ")]]],
    ["Education & Career", [["College", profile.college], ["Degree", profile.degree], ["Income", profile.income], ["Company", profile.company]]],
    ["Family", [["Siblings", profile.siblings], ["Religion", profile.religion], ["Caste", profile.caste], ["Mother Tongue", profile.motherTongue], ["Family Type", profile.familyType], ["Family Values", profile.familyValues]]],
    ["Preferences", [["Want Kids", profile.wantKids], ["Open To Relocate", profile.openToRelocate], ["Open To Pets", profile.openToPets], ["Preferred Age", profile.preferredAgeRange.join(" - ")], ["Preferred Location", profile.preferredLocation.join(", ")], ["Preferred Education", profile.preferredEducation.join(", ")], ["Preferred Income", profile.preferredIncomeRange.join(" - ")]]],
    ["Lifestyle", [["Diet Preference", profile.dietPreference], ["Smoking", profile.smoking], ["Drinking", profile.drinking], ["Horoscope Preference", profile.horoscopePreference], ["Hobbies", profile.hobbies.join(", ")], ["Interests", profile.interests.join(", ")]]]
  ] as const;

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {groups.map(([title, items]) => (
        <Card key={title}>
          <CardHeader>
            <CardTitle>{title}</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2">
            {items.map(([label, value]) => (
              <div key={label} className="rounded-md bg-muted p-3">
                <p className="text-xs font-medium uppercase text-muted-foreground">{label}</p>
                <p className="mt-1 text-sm font-medium">{value}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
