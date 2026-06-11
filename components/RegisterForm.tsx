"use client";

import { useState } from "react";

type Role = "volunteer" | "patient-support";
type FormState = "idle" | "submitting" | "success" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RegisterForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role | "">("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formState, setFormState] = useState<FormState>("idle");
  const [serverError, setServerError] = useState("");

  function validate() {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = "Name is required.";
    if (!email.trim() || !EMAIL_RE.test(email)) errs.email = "A valid email is required.";
    if (!role) errs.role = "Please select a role.";
    if (!message.trim()) errs.message = "Message is required.";
    return errs;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setFormState("submitting");
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, role, message }),
      });
      if (res.ok) {
        setFormState("success");
      } else {
        const data = await res.json();
        setServerError(data.error ?? "Something went wrong. Please try again.");
        setFormState("error");
      }
    } catch {
      setServerError("Network error. Please check your connection.");
      setFormState("error");
    }
  }

  if (formState === "success") {
    return (
      <div className="rise flex flex-col items-center gap-4 rounded-3xl border border-pine/15 bg-pine-soft p-12 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-pine text-3xl text-cream">
          ✓
        </span>
        <h2 className="font-display text-3xl font-semibold text-pine-deep">
          You&apos;re registered!
        </h2>
        <p className="max-w-sm text-sm leading-relaxed text-ink/65">
          Thank you for reaching out. Our team will contact you at{" "}
          <strong className="text-pine">{email}</strong> within{" "}
          {role === "volunteer" ? "3–5 business days" : "48 hours"}.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col gap-5 rounded-3xl border border-pine/10 bg-paper p-7 shadow-[0_1px_0_rgba(21,84,74,0.06)] sm:p-9"
    >
      {formState === "error" && (
        <div className="rounded-xl border border-terra/25 bg-terra-soft px-4 py-3 text-sm text-terra">
          {serverError}
        </div>
      )}

      <Field label="Full Name" error={errors.name}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Asha Verma"
          className={inputClass(!!errors.name)}
        />
      </Field>

      <Field label="Email Address" error={errors.email}>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="asha@example.com"
          className={inputClass(!!errors.email)}
        />
      </Field>

      <Field label="I want to join as" error={errors.role}>
        <div className="grid grid-cols-2 gap-3">
          {(
            [
              { value: "volunteer", label: "Volunteer", icon: "🤝" },
              { value: "patient-support", label: "Patient Support", icon: "🫶" },
            ] as const
          ).map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setRole(opt.value)}
              className={[
                "flex flex-col items-center gap-1.5 rounded-2xl border-2 px-4 py-4 text-sm font-semibold transition-all duration-200",
                role === opt.value
                  ? "border-pine bg-pine-soft text-pine-deep"
                  : errors.role
                    ? "border-terra/40 bg-paper text-ink/60 hover:border-pine/40"
                    : "border-pine/15 bg-paper text-ink/60 hover:border-pine/40 hover:bg-pine-soft/50",
              ].join(" ")}
            >
              <span className="text-2xl">{opt.icon}</span>
              {opt.label}
            </button>
          ))}
        </div>
      </Field>

      <Field label="Message" error={errors.message}>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us a bit about yourself or how we can help…"
          rows={4}
          className={inputClass(!!errors.message) + " resize-none"}
        />
      </Field>

      <button
        type="submit"
        disabled={formState === "submitting"}
        className="mt-1 rounded-2xl bg-pine px-6 py-3.5 font-semibold text-cream transition-all duration-200 hover:-translate-y-0.5 hover:bg-pine-deep hover:shadow-[0_10px_24px_-10px_rgba(14,61,54,0.5)] disabled:translate-y-0 disabled:bg-mist disabled:shadow-none"
      >
        {formState === "submitting" ? "Submitting…" : "Submit Registration"}
      </button>
    </form>
  );
}

function inputClass(hasError: boolean) {
  return [
    "w-full rounded-xl border-2 px-4 py-2.5 text-sm outline-none transition-colors bg-cream/60",
    "focus:border-pine focus:bg-paper",
    hasError ? "border-terra/50 bg-terra-soft/60" : "border-pine/15 hover:border-pine/30",
  ].join(" ");
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-bold tracking-wider text-pine uppercase">
        {label}
      </label>
      {children}
      {error && <p className="text-xs font-medium text-terra">{error}</p>}
    </div>
  );
}
