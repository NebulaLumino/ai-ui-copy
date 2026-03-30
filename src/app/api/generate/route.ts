import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";
const client = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.DEEPSEEK_API_KEY || "" });

export async function POST(req: NextRequest) {
  try {
    const { productType, tone, audience, featureName, context } = await req.json();
    if (!productType?.trim()) return NextResponse.json({ error: "Product type is required." }, { status: 400 });

    const userContent = [
      "Generate UI copy for a digital product:",
      "**Product Type:** " + (productType || "B2B SaaS dashboard"),
      "**Tone:** " + (tone || "Professional, clear, helpful"),
      "**Audience:** " + (audience || "Product managers, ops teams"),
      "**Feature/Context:** " + (featureName || "Empty states, button labels, error messages, onboarding tooltips"),
      "**Specific Context:** " + (context || "User just completed onboarding and sees dashboard for first time"),
      "",
      "Generate ALL of the following UI copy categories:",
      "## 1. Button Labels (10 examples with context: primary, secondary, destructive)",
      "## 2. Empty States (5 examples with headlines + body copy + CTA)",
      "## 3. Error Messages (5 user-friendly error messages — not technical jargon)",
      "## 4. Confirmation Messages (3 delete confirmations, 3 success messages)",
      "## 5. Onboarding Tooltips (5 progressive disclosure tooltips)",
      "## 6. Placeholder Text (3 input fields, 3 search bars)",
      "## 7. Microcopy (notifications, loading states, character counters)",
      "## 8. Onboarding Headlines (5 section headlines to guide users through setup)",
    ].join("\n");

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [{ role: "system", content: "You are an expert UX writer and product copywriter." }, { role: "user", content: userContent }],
      max_tokens: 1400, temperature: 0.7,
    });
    return NextResponse.json({ result: completion.choices[0]?.message?.content || "" });
  } catch { return NextResponse.json({ error: "UI copy generation failed." }, { status: 500 }); }
}
