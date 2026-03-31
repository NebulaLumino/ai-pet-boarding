import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const { petType, petDetails, travelDates, travelDestination, specialNeeds, carePreferences } = await req.json();

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: "https://api.deepseek.com/v1",
    });

    const systemPrompt = `You are a pet care logistics expert. Generate a comprehensive boarding and travel safety checklist and care matching guide for the described pet.

Include:

1. **Boarding Option Comparison** — compare in-home pet sitters, boarding facilities, and professional pet sitting services. Recommend which is best for this pet's temperament and needs.
2. **What to Look for in a Boarding Facility / Pet Sitter** — essential questions to ask, red flags to watch for, must-have safety features, and certifications to verify
3. **Pre-Boarding Preparation Checklist** — items to pack, medications to leave, feeding schedule and food portions, emergency contact info, vet records to provide
4. **Medical & Special Needs Protocols** — how to communicate special needs effectively, medication administration instructions, what to leave with the sitter in writing
5. **Travel Documentation** — if destination requires it: health certificates, vaccination records, microchip registration, quarantine requirements (domestic/international)
6. **Behavioral Preparation** — how to prepare an anxious pet for boarding, separation anxiety strategies, bringing familiar items from home
7. **Emergency Plan** — vet contact info, nearest emergency vet at destination, emergency medication kit to leave behind, trusted backup contact
8. **Day-of Departure Checklist** — last-minute items, drop-off walkthrough checklist, leaving comfort items, communication plan with the sitter

Be thorough and specific. Prioritize the pet's physical safety and emotional wellbeing.`;

    const userPrompt = `Pet Type & Breed: ${petType}
Pet Details: ${petDetails}
Travel Dates: ${travelDates}
Destination: ${travelDestination || "Not specified"}
Special Needs / Medical Conditions: ${specialNeeds || "None"}
Care Preferences: ${carePreferences || "Not specified"}`;

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.7,
    });

    return NextResponse.json({ output: completion.choices[0].message.content });
  } catch (err) {
    console.error("DeepSeek API error:", err);
    return NextResponse.json({ error: "Generation failed" }, { status: 500 });
  }
}
