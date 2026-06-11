# MediAssist

A concept-level healthcare-support web app for an NGO. Built with Next.js (App Router), Tailwind CSS, and the Gemini API.

**Live demo:** [mediassist-sable.vercel.app](https://mediassist-sable.vercel.app)

## Features

- **Registration form** — sign up as a volunteer or for patient-support services, with client-side validation and a clear success state.
- **FAQ chatbot** — a grounded AI assistant that answers only from a fixed FAQ knowledge base (`lib/faq.ts`). It refuses medical advice and redirects clinical or urgent questions to a professional or helpline (112 / 108 / Tele-MANAS 14416).

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy the env template and add your Gemini API key (get one at [Google AI Studio](https://aistudio.google.com/app/apikey)):

   ```bash
   cp .env.local.example .env.local
   ```

3. Run the dev server:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## How the API key stays server-side

The Gemini SDK is only imported in `app/api/chat/route.ts`, which runs on the server. The key is read from `GEMINI_API_KEY` (never prefixed with `NEXT_PUBLIC_`), so it is never bundled into client JavaScript or exposed to the browser.

## Project Structure

```
app/
  page.tsx            # Home
  register/page.tsx   # Registration page
  chat/page.tsx       # FAQ chat page
  api/register/       # POST — validates and accepts registrations
  api/chat/           # POST — streams grounded Gemini responses
components/
  RegisterForm.tsx
  ChatInterface.tsx
lib/
  faq.ts              # The FAQ knowledge base
```

## Disclaimer

MediAssist is a concept project and not a real medical service. In an emergency, call **112** (India) or **108** for an ambulance. For mental health support, call Tele-MANAS at **14416**.
