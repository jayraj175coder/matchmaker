"use client";

import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useCrmStore } from "@/features/crm/crm-store";
import type { JourneyStatus, Profile } from "@/types/profile";

const statuses: JourneyStatus[] = ["New Lead", "Verified", "Active Search", "Shortlisted", "Match Sent", "Meeting Scheduled", "Engaged"];

export function StatusSelect({ profile }: { profile: Profile }) {
  const current = useCrmStore((state) => state.statuses[profile.id] ?? profile.journeyStatus);
  const setStatus = useCrmStore((state) => state.setStatus);

  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
      <Badge label={current} />
      <Select value={current} onValueChange={(value) => setStatus(profile.id, value as JourneyStatus)}>
        <SelectTrigger className="w-56">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {statuses.map((status) => <SelectItem key={status} value={status}>{status}</SelectItem>)}
        </SelectContent>
      </Select>
    </div>
  );
}
