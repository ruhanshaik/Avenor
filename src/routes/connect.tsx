import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, User, Users, Briefcase, GraduationCap } from "lucide-react";
import SiteLayout from "@/components/site/SiteLayout";
import SplitText from "@/components/effects/SplitText";

export const Route = createFileRoute("/connect")({
  head: () => ({
    meta: [
      { title: "Connect.in — Build Your Dream Team — Avenor" },
      { name: "description", content: "Tell us about your startup and what you need. We'll match you with the right people, skills, and resources." },
    ],
  }),
  component: Connect,
});

const inputCls = "w-full px-3.5 py-2.5 rounded-md border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition";

const ROLES = [
  { i: User, t: "Solo Founder seeking team" },
  { i: Users, t: "Founder with co-founder seeking advisors" },
  { i: Briefcase, t: "Investor seeking deal flow" },
  { i: GraduationCap, t: "Mentor offering expertise" },
];

const NEEDS = ["Technical Co-Founder","Business Co-Founder","Designer","Marketing Lead","Advisor","Legal Support","Fundraising Help","Product Manager","Operations","Other"];

function Connect() {
  const [role, setRole] = useState(0);
  const [pitch, setPitch] = useState("");
  const [done, setDone] = useState(false);
  const submit = (e: React.FormEvent) => { e.preventDefault(); setDone(true); window.scrollTo({ top: 0, behavior: "smooth" }); };

  return (
    <SiteLayout>
      <section className="mx-auto max-w-4xl px-5 py-16">
        <div className="text-center mb-12">
          <span className="text-xs uppercase tracking-wider font-semibold text-primary">Connect.in</span>
          <SplitText as="h1" className="mt-3 text-4xl md:text-6xl font-black tracking-tight">Build Your Dream Team</SplitText>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">Tell us about your startup and what you're looking for. We'll match you with the right people, skills, and resources.</p>
        </div>

        {done ? (
          <div className="rounded-2xl border border-border bg-card p-12 text-center">
            <div className="mx-auto w-14 h-14 rounded-full bg-primary/10 grid place-items-center mb-4"><Check className="h-7 w-7 text-primary" /></div>
            <h2 className="text-2xl font-bold">Your application has been received</h2>
            <p className="mt-2 text-muted-foreground">Expect to hear from us within 5 business days.</p>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-10">
            <div>
              <h2 className="font-bold mb-3 text-sm uppercase tracking-wider text-muted-foreground">I am a…</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {ROLES.map((r, i) => (
                  <button type="button" key={r.t} onClick={() => setRole(i)} className={`flex items-center gap-3 p-4 rounded-xl border text-left transition ${role === i ? "border-primary bg-accent" : "border-border hover:border-primary/50"}`}>
                    <r.i className={`h-5 w-5 ${role === i ? "text-primary" : "text-muted-foreground"}`} />
                    <span className="font-medium text-sm">{r.t}</span>
                  </button>
                ))}
              </div>
            </div>

            <Section title="About You">
              <div className="grid sm:grid-cols-2 gap-4">
                <L label="First Name" req><input className={inputCls} required /></L>
                <L label="Last Name" req><input className={inputCls} required /></L>
                <L label="Email" req><input type="email" className={inputCls} required /></L>
                <L label="Phone"><input className={inputCls} /></L>
                <L label="LinkedIn URL"><input className={inputCls} placeholder="https://" /></L>
                <L label="Location"><input className={inputCls} placeholder="City, Country" /></L>
              </div>
            </Section>

            <Section title="Your Startup">
              <div className="grid sm:grid-cols-2 gap-4">
                <L label="Company Name"><input className={inputCls} /></L>
                <L label="Stage">
                  <select className={inputCls}><option>Idea</option><option>Pre-seed</option><option>Seed</option><option>Series A+</option></select>
                </L>
                <L label="Industry"><input className={inputCls} placeholder="SaaS, Fintech, …" /></L>
                <L label="Website"><input className={inputCls} placeholder="https://" /></L>
                <L label="Current MRR"><input className={inputCls} /></L>
                <L label="Team size"><input type="number" className={inputCls} /></L>
              </div>
              <L label={`Elevator Pitch (${pitch.length}/300)`}>
                <textarea maxLength={300} value={pitch} onChange={(e) => setPitch(e.target.value)} rows={4} className={inputCls} />
              </L>
            </Section>

            <Section title="What You Need">
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {NEEDS.map((n) => (
                  <label key={n} className="flex items-center gap-2 p-3 rounded-md border border-border hover:bg-secondary cursor-pointer text-sm">
                    <input type="checkbox" /> {n}
                  </label>
                ))}
              </div>
              <L label="What's your biggest challenge right now?">
                <textarea rows={4} className={inputCls} />
              </L>
              <L label="Preferred engagement">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {["Full-time","Part-time","Advisory","Flexible"].map((v) => (
                    <label key={v} className="cursor-pointer">
                      <input type="radio" name="engagement" className="peer sr-only" />
                      <span className="block text-center text-sm py-2 rounded-md border border-border peer-checked:border-primary peer-checked:bg-accent peer-checked:text-primary">{v}</span>
                    </label>
                  ))}
                </div>
              </L>
            </Section>

            <Section title="Attachments">
              <div className="grid sm:grid-cols-2 gap-4">
                <L label="Pitch Deck (PDF)"><input type="file" accept="application/pdf" className={inputCls} /></L>
                <L label="Pitch Deck Link"><input className={inputCls} placeholder="https://" /></L>
              </div>
            </Section>

            <label className="flex items-start gap-2 text-sm">
              <input type="checkbox" required className="mt-1" />
              <span className="text-muted-foreground">I agree to Avenor's privacy policy and consent to processing of my information.</span>
            </label>

            <button className="w-full sm:w-auto px-8 py-3.5 rounded-md bg-primary text-primary-foreground font-semibold hover:bg-[var(--primary-hover)] transition shadow-[var(--shadow-soft)]">
              Send My Application
            </button>
          </form>
        )}
      </section>
    </SiteLayout>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-4">
      <h3 className="font-bold text-sm uppercase tracking-wider text-muted-foreground">{title}</h3>
      <div className="space-y-4">{children}</div>
    </div>
  );
}
function L({ label, req, children }: { label: string; req?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-sm font-medium mb-1.5">{label}{req && <span className="text-primary"> *</span>}</span>
      {children}
    </label>
  );
}
