import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { prompt } = await req.json();

  let reply = "I'm here to listen.";

  if (prompt.includes("sad") || prompt.includes("depressed")) {
    reply = "I'm sorry you're feeling this way. You’re not alone.";
  } else if (prompt.includes("happy")) {
    reply = "That’s great to hear! What made your day good?";
  } else if (prompt.includes("stress")) {
    reply = "Stress can be overwhelming. Try taking a short break.";
  }

  return NextResponse.json({ reply });
}
