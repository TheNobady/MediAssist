import type { Metadata } from "next";
import { Fraunces, Albert_Sans } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["opsz", "SOFT", "WONK"],
});

const albert = Albert_Sans({
  subsets: ["latin"],
  variable: "--font-albert",
});

export const metadata: Metadata = {
  title: "MediAssist — Community Healthcare Support",
  description: "Healthcare support by community volunteers",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${albert.variable}`}>
      <body className="grain relative min-h-screen bg-cream text-ink antialiased">
        <header className="sticky top-0 z-20 border-b border-pine/10 bg-cream/85 backdrop-blur-md">
          <nav className="mx-auto flex h-16 max-w-5xl items-center gap-8 px-5">
            <Link
              href="/"
              className="flex items-baseline gap-1 font-display text-2xl font-semibold tracking-tight text-pine"
            >
              Medi<span className="text-marigold">Assist</span>
              <span className="ml-1 inline-block h-2 w-2 rounded-full bg-terra" />
            </Link>
            <div className="ml-auto flex items-center gap-1 text-sm font-medium">
              {[
                { href: "/", label: "Home" },
                { href: "/register", label: "Register" },
                { href: "/chat", label: "FAQ Chat" },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="rounded-full px-4 py-1.5 text-ink/70 transition-colors hover:bg-pine-soft hover:text-pine"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </nav>
        </header>

        <main className="relative z-10 mx-auto max-w-5xl px-5 py-12">{children}</main>

        <footer className="relative z-10 border-t border-pine/10 py-6 text-center text-xs text-mist">
          © {new Date().getFullYear()} MediAssist NGO · help@mediassist.org ·
          Emergency <strong className="text-terra">112</strong> · Ambulance{" "}
          <strong className="text-terra">108</strong> · Tele-MANAS{" "}
          <strong className="text-terra">14416</strong>
        </footer>
      </body>
    </html>
  );
}
