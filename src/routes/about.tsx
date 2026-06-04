import { createFileRoute } from "@tanstack/react-router";
import { Twitter, Linkedin, BarChart3, Sparkles, Activity, GitBranch, BellRing, BookOpen, ArrowRight } from "lucide-react";
import SiteLayout from "@/components/site/SiteLayout";
import SplitText from "@/components/effects/SplitText";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Avenor" },
      { name: "description", content: "Why Avenor exists, how it works, and the features that power structured venture intelligence." },
      { property: "og:title", content: "About Avenor" },
    ],
  }),
  component: About,
});

const STEPS = [
  { n: "01", t: "Create Your Operational Portfolio", d: "Connect your startup metrics, set your update cadence, and publish your live profile to the Avenor network." },
  { n: "02", t: "Report Every Two Weeks", d: "Submit structured updates: MRR, user growth, burn rate, runway, key wins, and strategic progress. No fluff. Real data only." },
  { n: "03", t: "Investors Discover You", d: "Verified investors browse live portfolios filtered by stage, sector, and traction metrics. High-signal founders surface automatically." },
];

const FEATURES = [
  { i: BarChart3, t: "Structured Metric Reporting", d: "Consistent, comparable data across every founder." },
  { i: Sparkles, t: "AI-Powered Investor Matching", d: "Surface the investors most likely to write a check." },
  { i: Activity, t: "Live Operational Portfolio", d: "A continuously updated profile that replaces the static deck." },
  { i: GitBranch, t: "Fundraise Pipeline Tracker", d: "Track conversations, follow-ups, and stage transitions." },
  { i: BellRing, t: "Investor Signal Alerts", d: "Be notified the moment a tracked startup hits a threshold." },
  { i: BookOpen, t: "Knowledge Library Access", d: "Operator-written playbooks on raising, hiring, and scaling." },
];

function About() {
  return (
    <SiteLayout>
      {/* Founder Section - Only Pranav */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-start">
          {/* Image - Left side on desktop, top on mobile */}
          <div className="order-1 lg:order-1">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 shadow-xl">
              <img 
                src="/pranav.jpeg" 
                alt="Pranav, Founder & CEO" 
                className="w-full h-full object-cover object-top"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=1000&fit=crop";
                }}
              />
              {/* Decorative badge */}
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-semibold text-primary shadow-md">
                Founder & CEO
              </div>
            </div>
          </div>

          {/* Content - Right side on desktop, bottom on mobile */}
          <div className="order-2 lg:order-2">
            <div className="inline-block px-3 py-1 bg-primary/10 rounded-full text-primary text-xs font-semibold tracking-wider mb-4">
              Meet the founder
            </div>
            <SplitText as="h1" className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-foreground mb-2">
              Pranav Gautam
            </SplitText>
            <div className="text-primary font-semibold text-lg mb-6">Founder & CEO, Avenor</div>
            
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p className="text-base">
                Pranav spent years on both sides of the table — as an operator inside early-stage startups and as an investor backing them. The pattern was always the same: the best founders were buried under outdated decks and warm-intro gatekeeping.
              </p>
              <p className="text-base">
                Fundraising was opaque, relationship-gated, and inefficient for everyone. Investors missed signal because they couldn't see what was happening between cycles. Founders wasted weeks chasing intros instead of building.
              </p>
              <p className="text-base">
                Avenor exists to fix that. By bringing structure, transparency, and continuous intelligence to early-stage fundraising, Avenor turns the raise into a real workflow — not a popularity contest.
              </p>
            </div>
            
            <div className="mt-8 flex gap-3">
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-2.5 rounded-full border border-border hover:border-primary hover:bg-primary/5 transition-all duration-200"
              >
                <Twitter className="h-4 w-4 text-muted-foreground hover:text-primary transition-colors" />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-2.5 rounded-full border border-border hover:border-primary hover:bg-primary/5 transition-all duration-200"
              >
                <Linkedin className="h-4 w-4 text-muted-foreground hover:text-primary transition-colors" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-gradient-to-b from-white to-gray-50/50 border-y border-border">
        <div className="mx-auto max-w-7xl px-5 py-16 md:py-24">
          <div className="max-w-2xl mb-12 md:mb-16">
            <div className="inline-block px-3 py-1 bg-primary/10 rounded-full text-primary text-xs font-semibold tracking-wider mb-4">
              The Process
            </div>
            <SplitText as="h2" className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
              How Avenor works
            </SplitText>
            <p className="mt-4 text-muted-foreground text-lg">
              Three simple steps to transform your fundraising journey
            </p>
          </div>
          
          <div className="space-y-12 md:space-y-20">
            {STEPS.map((s, i) => (
              <div key={s.n} className={`flex flex-col ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 md:gap-12 items-center`}>
                {/* Image/Number block */}
                <div className="w-full lg:w-1/2">
                  <div className="aspect-video rounded-2xl bg-gradient-to-br from-primary/5 via-primary/10 to-primary/5 border border-primary/20 flex items-center justify-center relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="text-7xl md:text-8xl lg:text-9xl font-black text-primary/20 group-hover:scale-110 transition-transform duration-300">
                      {s.n}
                    </div>
                  </div>
                </div>
                
                {/* Content block */}
                <div className="w-full lg:w-1/2">
                  <div className="text-4xl md:text-5xl font-black text-primary/30 mb-2">{s.n}</div>
                  <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground mb-3">{s.t}</h3>
                  <p className="text-muted-foreground text-base md:text-lg leading-relaxed">{s.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:py-24">
        <div className="max-w-2xl mb-12">
          <div className="inline-block px-3 py-1 bg-primary/10 rounded-full text-primary text-xs font-semibold tracking-wider mb-4">
            Capabilities
          </div>
          <SplitText as="h2" className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
            Everything you need to raise smarter
          </SplitText>
          <p className="mt-4 text-muted-foreground text-lg">
            Powerful tools designed for modern fundraising
          </p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {FEATURES.map((f, idx) => (
            <div 
              key={f.t} 
              className="group p-6 rounded-xl border border-border bg-card hover:shadow-lg hover:border-primary/30 transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${idx * 0.05}s` }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                <f.i className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">{f.t}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto max-w-7xl px-5 py-16 mb-16">
        <div className="rounded-2xl bg-gradient-to-br from-primary/5 via-primary/10 to-primary/5 border border-primary/20 p-8 md:p-16 text-center">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight mb-4">
            Ready to transform your fundraising?
          </h2>
          <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto mb-8">
            Join hundreds of founders who have raised smarter with Avenor.
          </p>
          <a 
            href="/connect" 
            className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-semibold hover:bg-primary-dark transition-all duration-200 hover:gap-3"
          >
            Start Your Application <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </SiteLayout>
  );
}