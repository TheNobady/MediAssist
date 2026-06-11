import ChatInterface from "@/components/ChatInterface";

export default function ChatPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <p className="rise rise-1 mb-3 inline-block rounded-full border border-pine/15 bg-paper px-4 py-1 text-xs font-semibold tracking-widest text-pine uppercase">
        Always on
      </p>
      <h1 className="rise rise-2 font-display text-4xl font-semibold tracking-tight text-pine-deep">
        FAQ Assistant
      </h1>
      <p className="rise rise-3 mt-2 mb-7 text-sm leading-relaxed text-ink/60">
        Ask about our services, volunteering, appointments, and more. This
        assistant answers from our FAQ only and cannot provide medical advice.
      </p>
      <div className="rise rise-4">
        <ChatInterface />
      </div>
      <p className="mt-5 text-center text-xs text-mist">
        Emergency <strong className="text-terra">112</strong> · Ambulance{" "}
        <strong className="text-terra">108</strong> · Mental health support
        (Tele-MANAS) <strong className="text-terra">14416</strong>
      </p>
    </div>
  );
}
