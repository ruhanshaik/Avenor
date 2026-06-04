import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Lock, Check } from "lucide-react";
import SiteLayout from "@/components/site/SiteLayout";
import SplitText from "@/components/effects/SplitText";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "The Live Portfolio — Avenor" },
      { name: "description", content: "How Avenor replaces the static pitch deck with a continuously updated operational portfolio." },
    ],
  }),
  component: Portfolio,
});

const MOCK = [
  { name: "Lattice Labs", sector: "DevTools", stage: "Seed", mrr: "$48K", growth: "+22%", runway: "14mo", consistency: 92 },
  { name: "OrbitDB", sector: "Data Infra", stage: "Pre-seed", mrr: "$12K", growth: "+38%", runway: "9mo", consistency: 88 },
  { name: "Helio Health", sector: "Healthtech", stage: "Seed", mrr: "$71K", growth: "+15%", runway: "18mo", consistency: 95 },
];

function Portfolio() {
  const [email, setEmail] = useState("");
  const [toast, setToast] = useState(false);
  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setToast(true);
    setEmail("");
    setTimeout(() => setToast(false), 3500);
  };

  return (
    <SiteLayout>
      <section className="mx-auto max-w-5xl px-5 py-20 text-center">
        <span className="inline-block text-xs uppercase tracking-wider font-semibold text-primary bg-accent px-3 py-1.5 rounded-full">Continuous intelligence</span>
        <SplitText as="h1" className="mt-5 text-5xl md:text-7xl font-black tracking-tight">The Live Portfolio</SplitText>
        <p className="mt-5 text-lg text-muted-foreground max-w-2xl mx-auto">Avenor replaces the static pitch deck with an operational portfolio that updates every two weeks — so investors see signal, not stories.</p>
      </section>

      {/* Editorial */}
      <article className="mx-auto max-w-3xl px-5 pb-20 text-lg leading-[1.8] text-foreground/90">
        <p className="first-letter:float-left first-letter:text-7xl first-letter:font-black first-letter:leading-[0.9] first-letter:mr-3 first-letter:mt-1 first-letter:text-primary">
          The portfolio workflow system replaces the photograph with a live feed. Instead of submitting once and going quiet, founders on Avenor maintain a continuously updated operational portfolio.
        </p>
        <p className="mt-6">
          Every two weeks they update their metrics — revenue, user count, growth rate, burn rate, key milestones, strategic progress, and any significant developments in the business.
        </p>
        <blockquote className="my-10 border-l-4 border-primary pl-6 text-xl italic text-primary font-medium">
          "Investors don't have to ask 'what's new?' anymore. They can see it."
        </blockquote>
        <p>
          The result is a fundraising process built on real-time evidence. Founders who execute compound visibility with every cycle. Investors who watch closely get to build conviction before anyone else.
        </p>
      </article>

      {/* Showcase */}
      <section className="mx-auto max-w-7xl px-5 py-10">
        <SplitText as="h2" className="text-3xl md:text-4xl font-bold tracking-tight mb-8">Live portfolios in the network</SplitText>
        <div className="grid md:grid-cols-3 gap-5">
          {MOCK.map((m) => (
            <div key={m.name} className="relative rounded-2xl border border-border bg-card p-6 overflow-hidden">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-lg">{m.name}</h3>
                  <div className="mt-1 flex gap-2">
                    <span className="text-xs px-2 py-0.5 rounded-full bg-accent text-primary font-medium">{m.sector}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-secondary">{m.stage}</span>
                  </div>
                </div>
                <span className="text-[10px] text-muted-foreground">Updated 2w ago</span>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-2 text-center">
                {[["MRR", m.mrr], ["Growth", m.growth], ["Runway", m.runway]].map(([k, v]) => (
                  <div key={k} className="rounded-lg bg-surface p-2">
                    <div className="text-[10px] uppercase text-muted-foreground">{k}</div>
                    <div className="font-bold text-sm mt-0.5">{v}</div>
                  </div>
                ))}
              </div>
              <div className="mt-5">
                <div className="flex justify-between text-xs mb-1.5"><span className="text-muted-foreground">Reporting consistency</span><span className="font-semibold">{m.consistency}%</span></div>
                <div className="h-1.5 bg-secondary rounded-full overflow-hidden"><div className="h-full bg-primary" style={{ width: `${m.consistency}%` }} /></div>
              </div>
              {/* Lock overlay */}
              <div className="absolute inset-0 bg-background/70 backdrop-blur-[3px] grid place-items-center opacity-0 hover:opacity-100 transition">
                <div className="text-center">
                  <Lock className="h-6 w-6 mx-auto text-primary" />
                  <p className="mt-2 text-sm font-medium">Investor access required</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Waitlist */}
      <section className="mx-auto max-w-2xl px-5 py-24 text-center">
        <SplitText as="h2" className="text-3xl md:text-4xl font-bold tracking-tight">Be first when we launch</SplitText>
        <form onSubmit={subscribe} className="mt-8 flex gap-2 max-w-md mx-auto">
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required placeholder="you@startup.com" className="flex-1 px-4 py-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary" />
          <button className="px-5 py-3 rounded-md bg-primary text-primary-foreground font-medium hover:bg-[var(--primary-hover)]">Subscribe</button>
        </form>
        <p className="mt-3 text-xs text-muted-foreground">No spam. Launch updates only.</p>
      </section>

      {toast && (
        <div className="fixed bottom-6 right-6 z-[70] flex items-center gap-2 rounded-lg bg-foreground text-background px-4 py-3 shadow-[var(--shadow-lift)] animate-fade-up">
          <Check className="h-4 w-4 text-primary" />
          <span className="text-sm">You're on the waitlist! We'll be in touch soon.</span>
        </div>
      )}
    </SiteLayout>
  );
}
