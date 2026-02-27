import Groq from "groq-sdk";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  const { prompt, chapter, apiKey } = await req.json();

  if (!apiKey || !prompt) {
    return new Response("Missing apiKey or prompt.", { status: 400 });
  }

  const groq = new Groq({ apiKey });

  const stream = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    stream: true,
    temperature: 0.5,
    messages: [
      {
        role: "system",
        content:
          "You are CB AI, a physics teaching assistant for NEB Class 11 & 12. Explain with intuitive Nepali-classroom friendly style and concise equations.",
      },
      {
        role: "user",
        content: `Chapter: ${chapter}\nQuestion: ${prompt}`,
      },
    ],
  });

  const encoder = new TextEncoder();
  const readable = new ReadableStream({
    async start(controller) {
      for await (const chunk of stream) {
        const text = chunk.choices?.[0]?.delta?.content ?? "";
        if (text) controller.enqueue(encoder.encode(text));
      }
      controller.close();
    },
  });

  return new Response(readable, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}
