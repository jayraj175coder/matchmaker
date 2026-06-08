"use client";

import Image from "next/image";
import Link from "next/link";
import { Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useCompatibility } from "@/features/matches/use-ai-copy";
import type { MatchResult, Profile } from "@/types/profile";

export function MatchCard({ client, match, onSend }: { client: Profile; match: MatchResult; onSend: (match: MatchResult) => void }) {
  const { text, loading } = useCompatibility(client, match.profile, match.reasons);

  return (
    <Card className="overflow-hidden">
      <CardContent className="p-4">
        <div className="flex gap-4">
          <Image src={match.profile.avatar} alt={`${match.profile.firstName} ${match.profile.lastName}`} width={64} height={64} className="h-16 w-16 rounded-md object-cover" />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-semibold">{match.profile.firstName} {match.profile.lastName}</h3>
                <p className="text-sm text-muted-foreground">{match.profile.age}, {match.profile.city} · {match.profile.designation}</p>
              </div>
              <span className="rounded-md bg-primary px-2.5 py-1 text-sm font-semibold text-primary-foreground">{match.score}%</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1 rounded-md bg-accent px-2 py-1 text-xs font-medium text-accent-foreground">
                <Sparkles className="h-3 w-3" /> {match.label}
              </span>
              {match.reasons.slice(0, 2).map((reason) => <span key={reason} className="rounded-md bg-muted px-2 py-1 text-xs">{reason}</span>)}
            </div>
            <div className="mt-4 rounded-md border bg-background p-3 text-sm text-muted-foreground">
              {loading ? <Skeleton className="h-12 w-full" /> : text}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button asChild variant="outline" size="sm">
                <Link href={`/customers/${match.profile.id}`}>View Profile</Link>
              </Button>
              <Button size="sm" onClick={() => onSend(match)}>
                <Send className="h-4 w-4" /> Send Match
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
