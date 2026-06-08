"use client";

import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useCrmStore } from "@/features/crm/crm-store";

export function ActivityTimeline({ profileId }: { profileId: string }) {
  const allActivities = useCrmStore((state) => state.activities);
  const activities = useMemo(() => allActivities.filter((activity) => activity.profileId === profileId).slice(0, 8), [allActivities, profileId]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Activity Timeline</CardTitle>
      </CardHeader>
      <CardContent>
        {activities.length === 0 ? <p className="rounded-md border border-dashed p-4 text-sm text-muted-foreground">Timeline events will appear as the profile is reviewed.</p> : null}
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="relative pl-5">
              <span className="absolute left-0 top-1.5 h-2.5 w-2.5 rounded-full bg-primary" />
              <p className="text-sm font-medium">{activity.type}</p>
              <p className="text-sm text-muted-foreground">{activity.message}</p>
              <p className="mt-1 text-xs text-muted-foreground">{new Date(activity.createdAt).toLocaleString()}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
