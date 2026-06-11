import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col gap-16 py-6">
      {/* Hero */}
      <section className="relative">
        {/* decorative medical-cross motif */}
        <div
          aria-hidden
          className="absolute -top-8 right-0 hidden select-none font-display text-[11rem] leading-none text-pine/[0.06] sm:block"
        >
          +
        </div>
        <div
          aria-hidden
          className="absolute top-24 right-28 hidden select-none font-display text-[5rem] leading-none text-marigold/15 sm:block"
        >
          +
        </div>

        <p className="rise rise-1 mb-4 inline-block rounded-full border border-pine/15 bg-paper px-4 py-1 text-xs font-semibold tracking-widest text-pine uppercase">
          A community healthcare initiative
        </p>
        <h1 className="rise rise-2 max-w-2xl font-display text-5xl leading-[1.08] font-semibold tracking-tight text-pine-deep sm:text-6xl">
          Care finds its way to{" "}
          <em className="text-marigold not-italic underline decoration-marigold/40 decoration-4 underline-offset-8">
            people
          </em>
          , through people.
        </h1>
        <p className="rise rise-3 mt-6 max-w-xl text-lg leading-relaxed text-ink/65">
          MediAssist connects volunteers with patients who need navigational and
          emotional support. We are not a clinical service — we help people find
          the right resources at the right time.
        </p>
      </section>

      {/* CTA cards */}
      <section className="rise rise-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Link
          href="/register"
          className="group relative overflow-hidden rounded-3xl border border-pine/10 bg-paper p-8 shadow-[0_1px_0_rgba(21,84,74,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-pine/25 hover:shadow-[0_16px_40px_-16px_rgba(21,84,74,0.35)]"
        >
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-pine-soft text-2xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
            📋
          </div>
          <h2 className="font-display text-2xl font-semibold text-pine-deep">
            Register
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink/60">
            Join as a volunteer or register for patient-support services. Fill in
            a short form and our team will reach out.
          </p>
          <span className="mt-5 inline-block text-sm font-semibold text-marigold transition-transform duration-300 group-hover:translate-x-1">
            Get started →
          </span>
        </Link>

        <Link
          href="/chat"
          className="group relative overflow-hidden rounded-3xl border border-pine/10 bg-pine p-8 text-cream transition-all duration-300 hover:-translate-y-1 hover:bg-pine-deep hover:shadow-[0_16px_40px_-16px_rgba(14,61,54,0.55)]"
        >
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-cream/10 text-2xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
            💬
          </div>
          <h2 className="font-display text-2xl font-semibold">FAQ Chat</h2>
          <p className="mt-2 text-sm leading-relaxed text-cream/70">
            Have questions? Our AI assistant answers common questions about our
            services, volunteering, and more.
          </p>
          <span className="mt-5 inline-block text-sm font-semibold text-marigold transition-transform duration-300 group-hover:translate-x-1">
            Ask away →
          </span>
        </Link>
      </section>

      {/* Emergency strip */}
      <section className="rounded-3xl border border-terra/20 bg-terra-soft p-6 sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <span className="text-3xl">🚨</span>
          <div className="flex-1">
            <h3 className="font-display text-lg font-semibold text-terra">
              In an emergency, don&apos;t wait for us.
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-ink/65">
              MediAssist is not an emergency service. If you or someone near you
              is in immediate danger, call the national emergency number now.
            </p>
          </div>
          <div className="flex shrink-0 gap-3 text-center">
            {[
              { num: "112", label: "Emergency" },
              { num: "108", label: "Ambulance" },
              { num: "14416", label: "Tele-MANAS" },
            ].map((e) => (
              <div
                key={e.num}
                className="rounded-2xl border border-terra/20 bg-paper px-4 py-2.5"
              >
                <div className="font-display text-xl font-bold text-terra">
                  {e.num}
                </div>
                <div className="text-[10px] font-semibold tracking-wider text-ink/50 uppercase">
                  {e.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
