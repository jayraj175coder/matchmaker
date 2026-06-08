import OpenAI from "openai";
import { NextResponse } from "next/server";
import { fallbackIntroduction, introductionPrompt } from "@/ai/prompts";
import type { Profile } from "@/types/profile";

export async function POST(request: Request) {
  const { client, match } = (await request.json()) as { client: Profile; match: Profile };

  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json({ text: fallbackIntroduction(client, match), provider: "local-fallback" });
  }

  try {
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
      messages: [{ role: "user", content: introductionPrompt(client, match) }],
      temperature: 0.65,
      max_tokens: 120
    });
    return NextResponse.json({ text: response.choices[0]?.message.content ?? fallbackIntroduction(client, match), provider: "openai" });
  } catch {
    return NextResponse.json({ text: fallbackIntroduction(client, match), provider: "local-fallback" });
  }
}
