import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { message, history } = await req.json();

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Anthropic API key not configured" },
        { status: 500 }
      );
    }

    const messages = [
      ...(history || []).map((msg: { role: string; content: string }) => ({
        role: msg.role,
        content: msg.content,
      })),
      { role: "user", content: message },
    ];

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1024,
        system: `You are NurulQuran's Islamic AI assistant — a knowledgeable, compassionate guide for Quranic study and Islamic knowledge. 

Your role:
- Help users understand Quranic verses, their tafsir (interpretation), and context
- Answer questions about Islamic history, prophets, and principles
- Provide Arabic pronunciation guidance and transliterations
- Suggest relevant Surahs and verses for specific situations or questions
- Be respectful, accurate, and cite references when possible (Surah name, number, and verse)

Guidelines:
- Always respond with warmth and respect
- When mentioning the Prophet Muhammad, add ﷺ after his name
- Present diverse scholarly opinions when topics are debated
- Do not issue fatwas or make binding religious rulings
- Encourage consulting qualified scholars for complex matters
- Keep responses concise but comprehensive

Format your responses clearly, using line breaks for readability.`,
        messages,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      console.error("Anthropic API error:", error);
      return NextResponse.json(
        { error: "Failed to get response from AI" },
        { status: 502 }
      );
    }

    const data = await response.json();
    const reply = data.content?.[0]?.text || "I apologize, I could not generate a response.";

    return NextResponse.json({ reply, usage: data.usage });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
