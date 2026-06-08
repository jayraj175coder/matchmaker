"use client";

import { useEffect, useState } from "react";
import { fallbackCompatibility, fallbackIntroduction } from "@/ai/prompts";
import type { Profile } from "@/types/profile";

export function useCompatibility(client: Profile, match: Profile, reasons: string[]) {
  const [text, setText] = useState(() => fallbackCompatibility(client, match, reasons));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    fetch("/api/ai/compatibility", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ client, match, reasons })
    })
      .then((res) => res.json())
      .then((data) => {
        if (alive) setText(data.text);
      })
      .catch(() => setText(fallbackCompatibility(client, match, reasons)))
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [client, match, reasons]);

  return { text, loading };
}

export async function generateIntroduction(client: Profile, match: Profile) {
  try {
    const res = await fetch("/api/ai/introduction", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ client, match })
    });
    const data = (await res.json()) as { text: string };
    return data.text;
  } catch {
    return fallbackIntroduction(client, match);
  }
}
