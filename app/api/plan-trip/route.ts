// app/api/plan-trip/route.ts
import { NextRequest, NextResponse } from "next/server";
import type { TripDetails, Itinerary } from "../../components/trip-planner/types";

const ANTHROPIC_API_URL = "https://api.anthropic.com/v1/messages";

export async function POST(req: NextRequest) {
  try {
    const tripDetails: TripDetails = await req.json();

    if (!tripDetails.duration || !tripDetails.travelStyle || !tripDetails.budget) {
      return NextResponse.json(
        { error: "Please fill in trip duration, travel style, and budget." },
        { status: 400 }
      );
    }

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Server is missing ANTHROPIC_API_KEY." },
        { status: 500 }
      );
    }

    const systemPrompt = `You are a Sri Lanka travel expert. Given a traveler's trip duration, travel style, budget, and optional start date, produce a day-by-day itinerary around Sri Lanka.

Respond ONLY with valid JSON, no markdown fences, no preamble, matching exactly this shape:
{
  "summary": "one paragraph (2-3 sentences) overview of the trip",
  "days": [
    { "day": 1, "title": "short title for the day", "location": "city/region", "activities": ["activity 1", "activity 2", "activity 3"] }
  ]
}`;

    const userPrompt = `Trip duration: ${tripDetails.duration} days
Travel style: ${tripDetails.travelStyle}
Budget range: ${tripDetails.budget}
Start date: ${tripDetails.travelDate ?? "not specified"}

Create a realistic Sri Lanka itinerary matching these preferences.`;

    const response = await fetch(ANTHROPIC_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 2000,
        system: systemPrompt,
        messages: [{ role: "user", content: userPrompt }],
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      return NextResponse.json(
        { error: `Claude API error: ${errText}` },
        { status: 502 }
      );
    }

    const data = await response.json();
    const textBlock = data.content?.find((c: { type: string }) => c.type === "text");
    const rawText: string = textBlock?.text ?? "";

    const cleaned = rawText.replace(/```json|```/g, "").trim();

    let itinerary: Itinerary;
    try {
      itinerary = JSON.parse(cleaned);
    } catch {
      return NextResponse.json(
        { error: "Could not parse itinerary from AI response." },
        { status: 502 }
      );
    }

    return NextResponse.json(itinerary satisfies Itinerary);
  } catch (err) {
    console.error("plan-trip route error:", err);
    return NextResponse.json(
      { error: "Something went wrong generating your itinerary." },
      { status: 500 }
    );
  }
}