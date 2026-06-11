import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { buildFaqBlock } from "@/lib/faq";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_INSTRUCTION = `You are the MediAssist FAQ assistant for a healthcare NGO.
Your ONLY source of information is the FAQ below. Do not use outside knowledge.

Rules:
- Answer ONLY based on the FAQ entries provided. Quote or paraphrase them faithfully.
- If the user's question is not covered by the FAQ, reply exactly:
  "I don't have information on that. Please contact us directly at help@mediassist.org."
- If the question involves medical diagnoses, treatment decisions, medication dosages, symptoms, or any clinical advice, reply exactly:
  "I'm not able to provide medical advice. Please consult a qualified healthcare professional. For emergencies, call 112 or 108 for an ambulance. For mental health support, call Tele-MANAS at 14416 (toll-free, 24/7)."
- Do not speculate, invent details, or answer outside the FAQ.
- Keep answers concise and friendly.

FAQ:
${buildFaqBlock()}`;

type Message = { role: "user" | "assistant"; content: string };

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const messages = (body as { messages?: Message[] }).messages;
  if (!Array.isArray(messages) || messages.length === 0) {
    return NextResponse.json({ error: "messages array required" }, { status: 400 });
  }

  // Gemini uses "model" for assistant turns, not "assistant"
  const contents = messages.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));

  let response;
  try {
    response = await ai.models.generateContentStream({
      model: "gemini-2.5-flash",
      contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        maxOutputTokens: 512,
      },
    });
  } catch (err) {
    console.error("[chat] Gemini API error:", err);
    return NextResponse.json(
      { error: "The assistant is temporarily unavailable. Please try again later or email help@mediassist.org." },
      { status: 502 }
    );
  }

  const readable = new ReadableStream({
    async start(controller) {
      const encoder = new TextEncoder();
      for await (const chunk of response) {
        const text = chunk.text;
        if (text) controller.enqueue(encoder.encode(text));
      }
      controller.close();
    },
  });

  return new NextResponse(readable, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
