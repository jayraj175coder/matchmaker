"use client";

import { motion } from "framer-motion";
import { ArrowUpDown, Heart, Sparkles, Users, UserPlus, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useCrmStore } from "@/features/crm/crm-store";
import { getFilterOptions, allProfiles } from "@/services/profiles";

const options = getFilterOptions();
const stats: { label: string; value: number; Icon: LucideIcon }[] = [
  ["Total Clients", allProfiles.length, Users],
  ["Active Matches", 0, Heart],
  ["New Profiles", allProfiles.filter((profile) => profile.journeyStatus === "New Lead").length, UserPlus],
  ["Success Potential %", Math.round(allProfiles.reduce((sum, profile) => sum + profile.matchScore, 0) / allProfiles.length), Sparkles]
].map(([label, value, Icon]) => ({ label: label as string, value: value as number, Icon: Icon as LucideIcon }));

export default function DashboardPage() {
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("All");
  const [religion, setReligion] = useState("All");
  const [maritalStatus, setMaritalStatus] = useState("All");
  const [ageSort, setAgeSort] = useState<"asc" | "desc">("asc");
  const statuses = useCrmStore((state) => state.statuses);
  const sentMatches = useCrmStore((state) => state.sentMatches);

  const rows = useMemo(() => {
    return allProfiles
      .filter((profile) => `${profile.firstName} ${profile.lastName}`.toLowerCase().includes(query.toLowerCase()))
      .filter((profile) => (city === "All" ? true : profile.city === city))
      .filter((profile) => (religion === "All" ? true : profile.religion === religion))
      .filter((profile) => (maritalStatus === "All" ? true : profile.maritalStatus === maritalStatus))
      .sort((a, b) => (ageSort === "asc" ? a.age - b.age : b.age - a.age));
  }, [ageSort, city, maritalStatus, query, religion]);

  const active = allProfiles.filter((profile) => ["Active Search", "Shortlisted", "Match Sent"].includes(statuses[profile.id] ?? profile.journeyStatus)).length;
  const displayStats = stats.map((item) => (item.label === "Active Matches" ? { ...item, value: active + sentMatches.length } : item));

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-medium text-primary">Operations Dashboard</p>
          <h1 className="text-3xl font-semibold tracking-normal">Client matchmaking workspace</h1>
        </div>
        <Button asChild>
          <Link href={`/customers/${allProfiles[0].id}`}>
            <Sparkles className="h-4 w-4" /> Review top profile
          </Link>
        </Button>
      </div>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {displayStats.map(({ label, value, Icon }, index) => (
          <motion.div key={label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.04 }}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm text-muted-foreground">{label}</CardTitle>
                <Icon className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-semibold">{value}</div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </section>

      <section className="rounded-lg border bg-card">
        <div className="grid gap-3 border-b p-4 md:grid-cols-5">
          <Input placeholder="Search by name" value={query} onChange={(event) => setQuery(event.target.value)} />
          <Filter value={city} onValueChange={setCity} items={options.cities} placeholder="City" />
          <Filter value={religion} onValueChange={setReligion} items={options.religions} placeholder="Religion" />
          <Filter value={maritalStatus} onValueChange={setMaritalStatus} items={options.maritalStatuses} placeholder="Marital status" />
          <Button variant="outline" onClick={() => setAgeSort(ageSort === "asc" ? "desc" : "asc")}>
            <ArrowUpDown className="h-4 w-4" /> Age {ageSort}
          </Button>
        </div>
        <div className="table-scroll overflow-x-auto">
          <table className="w-full min-w-[900px] text-sm">
            <thead className="bg-muted/60 text-left text-xs uppercase text-muted-foreground">
              <tr>
                {["Name", "Age", "City", "Religion", "Marital Status", "Journey Status", "Match Score", "Actions"].map((head) => (
                  <th key={head} className="px-4 py-3 font-semibold">{head}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((profile) => (
                <tr key={profile.id} className="border-t">
                  <td className="px-4 py-3 font-medium">{profile.firstName} {profile.lastName}</td>
                  <td className="px-4 py-3">{profile.age}</td>
                  <td className="px-4 py-3">{profile.city}</td>
                  <td className="px-4 py-3">{profile.religion}</td>
                  <td className="px-4 py-3">{profile.maritalStatus}</td>
                  <td className="px-4 py-3"><Badge label={statuses[profile.id] ?? profile.journeyStatus} /></td>
                  <td className="px-4 py-3"><span className="font-semibold text-primary">{profile.matchScore}%</span></td>
                  <td className="px-4 py-3">
                    <Button asChild variant="outline" size="sm">
                      <Link href={`/customers/${profile.id}`}>View Profile</Link>
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {rows.length === 0 ? <div className="p-10 text-center text-sm text-muted-foreground">No clients match the selected filters.</div> : null}
      </section>
    </div>
  );
}

function Filter({ value, onValueChange, items, placeholder }: { value: string; onValueChange: (value: string) => void; items: string[]; placeholder: string }) {
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="All">All {placeholder}</SelectItem>
        {items.map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}
      </SelectContent>
    </Select>
  );
}
