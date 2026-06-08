import OpenAI from "openai";
import { NextResponse } from "next/server";
import { compatibilityPrompt, fallbackCompatibility } from "@/ai/prompts";
import type { Profile } from "@/types/profile";

export async function POST(request: Request) {
  const { client, match, reasons } = (await request.json()) as { client: Profile; match: Profile; reasons: string[] };

  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json({ text: fallbackCompatibility(client, match, reasons), provider: "local-fallback" });
  }

  try {
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
      messages: [{ role: "user", content: compatibilityPrompt(client, match, reasons) }],
      temperature: 0.55,
      max_tokens: 120
    });
    return NextResponse.json({ text: response.choices[0]?.message.content ?? fallbackCompatibility(client, match, reasons), provider: "openai" });
  } catch {
    return NextResponse.json({ text: fallbackCompatibility(client, match, reasons), provider: "local-fallback" });
  }
}
