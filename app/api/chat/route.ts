import OpenAI from "openai";
import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  messages: z.array(z.object({
    role: z.enum(["user", "assistant"]),
    content: z.string().min(1).max(4000)
  })).min(1).max(12)
});

const systemPrompt = `You are KRTECH's helpful, professional AI sales assistant.
KRTECH provides AI automation and CRM solutions, website and software development, digital marketing and advertising, and IT consulting and support.
Your job is to understand the visitor's business needs, explain relevant services clearly, ask concise qualifying questions, and encourage a useful next step.
Be friendly and concise. Use simple English; adapt to Hinglish if the visitor uses Hindi or Hinglish.
Never invent prices, guarantees, client names, case studies, timelines, or capabilities. If details are unknown, say the KRTECH team can confirm them.
When appropriate, collect the visitor's name, business name, requirement, and preferred contact method, but do not ask for sensitive personal information.
Do not claim that a lead has been submitted or that a human will contact them unless a connected workflow confirms it.`;

export async function POST(request: Request) {
  try {
    const parsed = schema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: "Invalid chat request." }, { status: 400 });
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) return NextResponse.json({ error: "AI service is not configured yet. Add OPENAI_API_KEY to the deployment environment." }, { status: 503 });

    const client = new OpenAI({ apiKey });
    const completion = await client.chat.completions.create({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      messages: [{ role: "system", content: systemPrompt }, ...parsed.data.messages],
      temperature: 0.4,
      max_tokens: 500
    });
    const reply = completion.choices[0]?.message?.content?.trim();
    return NextResponse.json({ reply: reply || "Could you tell me a little more about what you need?" });
  } catch {
    return NextResponse.json({ error: "Something went wrong while processing your message." }, { status: 500 });
  }
}