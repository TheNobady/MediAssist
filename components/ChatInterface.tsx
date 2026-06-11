"use client";

import { useEffect, useRef, useState } from "react";

type Message = { role: "user" | "assistant"; content: string };

const WELCOME: Message = {
  role: "assistant",
  content:
    "Namaste! I'm the MediAssist FAQ assistant. I can answer questions about our services, volunteering, appointments, and more. How can I help you today?",
};

const SUGGESTIONS = [
  "How do I volunteer?",
  "How do I book an appointment?",
  "Is my data confidential?",
];

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function sendMessage(text?: string) {
    const content = (text ?? input).trim();
    if (!content || streaming) return;

    const userMsg: Message = { role: "user", content };
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    setStreaming(true);

    // placeholder for the assistant reply that will be streamed into
    setMessages((prev) => [...prev, { role: "assistant", content: "" }]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });

      if (!res.ok || !res.body) {
        setMessages((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = {
            role: "assistant",
            content: "Sorry, something went wrong. Please try again.",
          };
          return updated;
        });
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        setMessages((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = {
            role: "assistant",
            content: updated[updated.length - 1].content + chunk,
          };
          return updated;
        });
      }
    } catch {
      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          role: "assistant",
          content: "Network error. Please check your connection and try again.",
        };
        return updated;
      });
    } finally {
      setStreaming(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  const showSuggestions = messages.length === 1 && !streaming;

  return (
    <div className="flex h-[600px] flex-col overflow-hidden rounded-3xl border border-pine/10 bg-paper shadow-[0_1px_0_rgba(21,84,74,0.06)]">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-pine/10 bg-pine px-5 py-3.5">
        <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-cream/15 text-lg">
          🩺
          <span className="absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full border-2 border-pine bg-marigold" />
        </span>
        <div>
          <div className="font-display text-sm font-semibold text-cream">
            MediAssist Assistant
          </div>
          <div className="text-[11px] text-cream/60">
            FAQ only · no medical advice
          </div>
        </div>
      </div>

      {/* Message list */}
      <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-5">
        {messages.map((msg, i) => {
          const isStreamingThis =
            msg.role === "assistant" && streaming && i === messages.length - 1;
          return (
            <div
              key={i}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={[
                  "max-w-[80%] rounded-3xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap",
                  msg.role === "user"
                    ? "rounded-br-md bg-pine text-cream"
                    : "rounded-bl-md border border-pine/10 bg-pine-soft/60 text-ink",
                ].join(" ")}
              >
                {msg.content}
                {isStreamingThis &&
                  (msg.content ? (
                    <span className="ml-1 inline-block h-4 w-2 animate-pulse rounded-sm bg-pine/40 align-middle" />
                  ) : (
                    <span className="inline-flex gap-1 py-1 align-middle">
                      <span className="typing-dot h-1.5 w-1.5 rounded-full bg-pine/50" />
                      <span className="typing-dot h-1.5 w-1.5 rounded-full bg-pine/50" />
                      <span className="typing-dot h-1.5 w-1.5 rounded-full bg-pine/50" />
                    </span>
                  ))}
              </div>
            </div>
          );
        })}

        {showSuggestions && (
          <div className="mt-1 flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => sendMessage(s)}
                className="rounded-full border border-pine/20 bg-paper px-4 py-1.5 text-xs font-semibold text-pine transition-all duration-200 hover:-translate-y-0.5 hover:border-pine/40 hover:bg-pine-soft"
              >
                {s}
              </button>
            ))}
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input area */}
      <div className="flex items-end gap-3 border-t border-pine/10 bg-cream/60 p-4">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={streaming}
          placeholder="Ask a question… (Enter to send, Shift+Enter for new line)"
          rows={2}
          className="flex-1 resize-none rounded-2xl border-2 border-pine/15 bg-paper px-4 py-2.5 text-sm outline-none transition-colors hover:border-pine/30 focus:border-pine disabled:bg-cream/40"
        />
        <button
          onClick={() => sendMessage()}
          disabled={streaming || !input.trim()}
          className="h-[46px] rounded-2xl bg-pine px-6 text-sm font-semibold text-cream transition-all duration-200 hover:bg-pine-deep disabled:bg-mist/50"
        >
          {streaming ? "…" : "Send"}
        </button>
      </div>
    </div>
  );
}
