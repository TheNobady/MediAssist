import RegisterForm from "@/components/RegisterForm";

export default function RegisterPage() {
  return (
    <div className="mx-auto max-w-lg">
      <p className="rise rise-1 mb-3 inline-block rounded-full border border-pine/15 bg-paper px-4 py-1 text-xs font-semibold tracking-widest text-pine uppercase">
        Join us
      </p>
      <h1 className="rise rise-2 font-display text-4xl font-semibold tracking-tight text-pine-deep">
        Register
      </h1>
      <p className="rise rise-3 mt-2 mb-9 text-sm leading-relaxed text-ink/60">
        Join MediAssist as a volunteer or register for patient-support services.
      </p>
      <div className="rise rise-4">
        <RegisterForm />
      </div>
    </div>
  );
}
