"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { useCrmStore } from "@/features/crm/crm-store";
import { generateIntroduction } from "@/features/matches/use-ai-copy";
import type { MatchResult, Profile } from "@/types/profile";

export function SendMatchDialog({ client, match, open, onOpenChange }: { client: Profile; match: MatchResult | null; open: boolean; onOpenChange: (open: boolean) => void }) {
  const [intro, setIntro] = useState("");
  const [loading, setLoading] = useState(false);
  const sendMatch = useCrmStore((state) => state.sendMatch);

  useEffect(() => {
    if (!match || !open) return;
    setLoading(true);
    generateIntroduction(client, match.profile)
      .then(setIntro)
      .finally(() => setLoading(false));
  }, [client, match, open]);

  if (!match) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogTitle>Send curated match</DialogTitle>
        <DialogDescription>
          {match.profile.firstName} {match.profile.lastName} · {match.score}% compatibility
        </DialogDescription>
        <div className="rounded-md border bg-background p-4">
          <p className="mb-2 text-xs font-semibold uppercase text-muted-foreground">AI generated introduction</p>
          {loading ? <Skeleton className="h-20 w-full" /> : <p className="text-sm leading-6">{intro}</p>}
        </div>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button
            disabled={loading}
            onClick={() => {
              sendMatch(client.id, match.profile.id, intro);
              toast.success("Match shared successfully.");
              onOpenChange(false);
            }}
          >
            Send Match
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
