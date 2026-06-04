import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { FileText, Bell, Share2, Calendar, ArrowRight, Linkedin, Mail } from "lucide-react";
import SiteLayout from "@/components/site/SiteLayout";
import Threads from "@/components/effects/Threads";
import SplitText from "@/components/effects/SplitText";
import ScaleInText from "@/components/effects/ScaleInText";
import NetworkVisualization from "@/components/site/NetworkVisualization";
import MarqueeText from "@/components/site/MarqueeText";
import AvatarCircles from "@/components/site/AvatarCircles";
import FundingModal from "@/components/site/FundingModal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Avenor — Raise Smarter. Invest Sharper." },
      { name: "description", content: "Clarity before capital. Structured workflows, AI-powered insights, and continuous startup intelligence for founders and investors." },
      { property: "og:title", content: "Avenor — Clarity Before Capital" },
      { property: "og:description", content: "Raise smarter. Invest sharper." },
    ],
  }),
  component: Home,
});

function Home() {
  const [modal, setModal] = useState(false);
  return (
    <SiteLayout>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-70">
          <Threads color={[0.4, 0.3, 0.9]} amplitude={1.5} enableMouseInteraction />
        </div>
        <div className="mx-auto max-w-7xl px-5 py-20 md:py-28 grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Hero Text */}
          <div className="order-1 lg:order-1 space-y-6">
            <span className="inline-block text-xs font-semibold tracking-wider uppercase text-primary bg-accent px-3 py-1.5 rounded-full">
              Clarity Before Capital
            </span>
            <ScaleInText
              text={`Raise Smarter.
Invest Sharper.`}
            />
            <SplitText as="p" className="text-lg text-muted-foreground max-w-xl leading-relaxed">
              Avenor helps startups raise smarter and helps investors discover high-signal opportunities through structured workflows, AI-powered insights, and continuous startup intelligence.
            </SplitText>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setModal(true)}
                className="px-5 py-3 rounded-md bg-primary text-primary-foreground font-medium hover:bg-[var(--primary-hover)] transition shadow-[var(--shadow-soft)] cursor-target"
              >
                Apply Now
              </button>
              <Link
                to="/portfolio"
                className="px-5 py-3 rounded-md border border-border font-medium hover:bg-secondary transition cursor-target"
              >
                Explore Platform
              </Link>
            </div>
            <AvatarCircles numPeople={200} caption="200+ founders already building" />
          </div>
{/* Right Side - Network Visualization Only */}
<div className="order-2 lg:order-2 flex justify-center lg:justify-end relative">
  <div className="w-full max-w-xs md:max-w-sm relative z-10">
    <NetworkVisualization />
  </div>
</div>
        </div>
      </section>

      {/* MARQUEE SCROLLER */}
      <MarqueeText />

      {/* BENTO GRID - FEATURES (ORIGINAL LAYOUT, FIXED OVERLAP) */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="max-w-2xl mb-12">
          <SplitText as="h2" className="text-4xl md:text-5xl font-bold tracking-tight">
            Fundraise With Structure
          </SplitText>
          <p className="mt-4 text-muted-foreground">
            A connected platform for live metrics, signals, and discovery.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Card 1 - Operational Portfolios (col-span-1) */}
          <div className="lg:col-span-1 relative overflow-hidden rounded-2xl border border-border bg-card p-6 hover-lift group">
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <FileText className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Operational Portfolios</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Founders submit live metrics every 2 weeks — revenue, users, burn, milestones.
              </p>
              <a href="#" className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary group-hover:gap-2 transition-all">
                Learn more <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="absolute bottom-0 right-0 left-0 h-24 overflow-hidden opacity-30 pointer-events-none z-0">
              <div className="flex gap-2 p-3 text-[8px] font-mono text-primary/30">
                {["MRR.csv", "users.json", "burn.xlsx"].map((f) => (
                  <div key={f} className="px-1.5 py-0.5 rounded bg-primary/5 border border-primary/10">{f}</div>
                ))}
              </div>
            </div>
          </div>

          {/* Card 2 - Investor Alerts (col-span-2) */}
          <div className="lg:col-span-2 relative overflow-hidden rounded-2xl border border-border bg-card p-6 hover-lift group">
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <Bell className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Investor Alerts</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Investors get notified when tracked startups hit signal thresholds.
              </p>
              <a href="#" className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary group-hover:gap-2 transition-all">
                Learn more <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="absolute bottom-3 right-3 space-y-1 opacity-40 pointer-events-none z-0">
              {["Lattice hit $50K MRR", "OrbitDB grew 22%", "Helio extended runway"].map((t) => (
                <div key={t} className="rounded-md bg-background px-2 py-1 text-[9px] shadow-sm border border-border">
                  <span className="text-primary font-semibold">●</span> {t}
                </div>
              ))}
            </div>
          </div>

          {/* Card 3 - Network Intelligence (col-span-2) */}
          <div className="lg:col-span-2 relative overflow-hidden rounded-2xl border border-border bg-card p-6 hover-lift group">
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <Share2 className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Network Intelligence</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                AI maps relationships between founders, investors, and opportunities.
              </p>
              <a href="#" className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary group-hover:gap-2 transition-all">
                Learn more <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-16 opacity-20 pointer-events-none z-0">
              <svg className="w-full h-full" preserveAspectRatio="none">
                {[10, 25, 40].map((y) => (
                  <line key={y} x1="0" y1={y} x2="100%" y2={y} stroke="#6366f1" strokeWidth="1" strokeDasharray="4 4" />
                ))}
              </svg>
            </div>
          </div>

          {/* Card 4 - Fundraising Timeline (col-span-1) */}
          <div className="lg:col-span-1 relative overflow-hidden rounded-2xl border border-border bg-card p-6 hover-lift group">
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <Calendar className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Fundraising Timeline</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Track your raise calendar, investor pipeline, and follow-up cadence.
              </p>
              <a href="#" className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary group-hover:gap-2 transition-all">
                Learn more <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="absolute bottom-3 right-3 grid grid-cols-7 gap-0.5 opacity-30 pointer-events-none z-0">
              {Array.from({ length: 14 }).map((_, i) => (
                <div key={i} className={`h-1.5 w-1.5 rounded-sm ${[2, 5, 8, 11].includes(i) ? "bg-primary" : "bg-primary/30"}`} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS - 3 STEPS */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <SplitText as="h2" className="text-4xl md:text-5xl font-bold tracking-tight">
            How it works
          </SplitText>
          <p className="mt-4 text-muted-foreground">
            Three steps to a continuously discoverable startup.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { n: "01", t: "Apply & Onboard", d: "Submit your startup profile and connect your metrics." },
            { n: "02", t: "Report Consistently", d: "Update your operational portfolio every two weeks." },
            { n: "03", t: "Get Discovered", d: "Investors find you through live data, not cold decks." },
          ].map((s) => (
            <div key={s.n} className="p-8 rounded-2xl border border-border bg-card hover-lift">
              <div className="text-6xl font-black text-primary/20">{s.n}</div>
              <h3 className="mt-4 text-xl font-bold">{s.t}</h3>
              <p className="mt-2 text-muted-foreground text-sm">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* GLOBE CTA SECTION */}
      <section className="mx-auto max-w-7xl px-5 py-24">
        <div className="rounded-3xl bg-surface border border-border p-10 md:p-16 text-center relative overflow-hidden">
          <GlobeDecor />
          <div className="relative">
            <SplitText as="h2" className="text-3xl md:text-5xl font-bold tracking-tight max-w-3xl mx-auto">
              Connect with the right investors ?
            </SplitText>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
              A global network of verified investors, accelerators, and operators — surfaced by data, not warm intros.
            </p>
            <div className="mt-8 flex justify-center">
              <AvatarCircles numPeople={200} caption="Trusted by 200+ founders" />
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                onClick={() => setModal(true)}
                className="px-5 py-3 rounded-md bg-primary text-primary-foreground font-medium hover:bg-[var(--primary-hover)] cursor-target"
              >
                Start Your Application
              </button>
              <Link
                to="/connect"
                className="px-5 py-3 rounded-md border border-border bg-background font-medium hover:bg-secondary cursor-target"
              >
                Talk to Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* TEAM SECTION */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="max-w-2xl mb-12">
          <SplitText as="h2" className="text-4xl md:text-5xl font-bold tracking-tight">
            Founder & The Team
          </SplitText>
          <p className="mt-4 text-muted-foreground">
            Operators and builders behind Avenor.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <TeamCard
            name="Pranav Gautam"
            role="CEO & CO-FOUNDER"
            bio="Entrepreneur and venture intelligence expert. Leading Avenor's mission to revolutionize fundraising."
            avatar="/pranav.jpeg"
            linkedinUrl="https://www.linkedin.com/in/pranav-gautam-3bb920391"
            email="pranavgautam416@gmail.com"
          />

          <TeamCard
            name="Akshay Singh"
            role="CO-FOUNDER"
            bio="Technology innovator and startup architect. Driving Avenor's product and engineering vision."
            avatar="/Akshay.jpeg"
            linkedinUrl="https://www.linkedin.com/in/akshay-singh"
            email="akshaykumarsingh795@gmail.com"
          />

          <TeamCard
            name="Amit Nayan"
            role="TEAM MEMBER"
            bio="Supporting growth, operations and platform development."
            avatar="/Amit.jpeg"
            email="amitnayan314@gmail.com"
          />
        </div>
      </section>

      <FundingModal open={modal} onClose={() => setModal(false)} />
    </SiteLayout>
  );
}

// ============ COMPONENTS ============

function BentoCard({
  icon: Icon,
  title,
  desc,
  className = "",
  decor,
}: {
  icon: typeof FileText;
  title: string;
  desc: string;
  className?: string;
  decor?: React.ReactNode;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-border bg-card p-6 hover-lift group ${className}`}
    >
      <div className="absolute inset-0 opacity-60 pointer-events-none">{decor}</div>
      <div className="relative">
        <Icon className="h-6 w-6 text-primary" />
        <h3 className="mt-3 text-lg font-bold">{title}</h3>
        <p className="mt-1.5 text-sm text-muted-foreground">{desc}</p>
        <a
          href="#"
          className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary cursor-target"
        >
          Learn more <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}

function MetricsDecor() {
  return (
    <div className="absolute bottom-0 right-0 left-0 h-32 overflow-hidden">
      <div className="space-y-1.5 p-4 text-[10px] font-mono text-primary/40">
        {["MRR.csv", "users_weekly.json", "burn_q3.xlsx", "milestones.md", "runway.json"].map((f) => (
          <div key={f} className="px-2 py-1 rounded bg-primary/5 border border-primary/10">
            {f}
          </div>
        ))}
      </div>
    </div>
  );
}

function AlertsDecor() {
  return (
    <div className="absolute bottom-2 right-2 left-2 md:left-1/2 space-y-2">
      {["Lattice hit $50K MRR", "OrbitDB grew 22% WoW", "Helio extended runway"].map((t, i) => (
        <div
          key={t}
          className="rounded-lg border border-border bg-background p-2.5 text-xs shadow-[var(--shadow-soft)]"
          style={{ animation: `fade-up .6s ${i * 0.15}s both` }}
        >
          <span className="text-primary font-semibold">●</span> {t}
        </div>
      ))}
    </div>
  );
}

function BeamsDecor() {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 200" preserveAspectRatio="none">
      <defs>
        <linearGradient id="g1" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6366f1" stopOpacity="0" />
          <stop offset="0.5" stopColor="#6366f1" stopOpacity=".5" />
          <stop offset="1" stopColor="#6366f1" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[40, 80, 120, 160].map((y) => (
        <path key={y} d={`M0 ${y} Q200 ${y - 30} 400 ${y}`} fill="none" stroke="url(#g1)" strokeWidth="1.5" />
      ))}
    </svg>
  );
}

function CalendarDecor() {
  return (
    <div className="absolute bottom-2 right-2 grid grid-cols-7 gap-1 p-2">
      {Array.from({ length: 21 }).map((_, i) => (
        <div
          key={i}
          className={`h-4 w-4 rounded-sm ${[3, 8, 12, 17].includes(i) ? "bg-primary/60" : "bg-primary/10"}`}
        />
      ))}
    </div>
  );
}

function GlobeDecor() {
  return (
    <div className="absolute inset-0 grid place-items-center pointer-events-none">
      <div className="relative w-[500px] h-[500px] opacity-30">
        {[100, 160, 220, 280].map((r) => (
          <div
            key={r}
            className="absolute rounded-full border border-primary/30 animate-spin-slow"
            style={{
              width: r * 2,
              height: r * 2,
              left: `calc(50% - ${r}px)`,
              top: `calc(50% - ${r}px)`,
              animationDuration: `${r / 3}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

function Testimonial({
  quote,
  name,
  role,
  avatar,
  big = false,
}: {
  quote: string;
  name: string;
  role: string;
  avatar: string;
  big?: boolean;
}) {
  return (
    <div className={`rounded-2xl border border-border bg-card p-8 ${big ? "lg:row-span-2" : ""}`}>
      <p className={`${big ? "text-2xl" : "text-base"} font-medium leading-relaxed text-foreground`}>
        "{quote}"
      </p>
      <div className="mt-6 flex items-center gap-3">
        <img src={avatar} alt={name} className="h-11 w-11 rounded-full object-cover" />
        <div>
          <div className="font-semibold text-sm">{name}</div>
          <div className="text-xs text-muted-foreground">{role}</div>
        </div>
      </div>
    </div>
  );
}

function TeamCard({
  name,
  role,
  bio,
  avatar,
  linkedinUrl,
  email,
}: {
  name: string;
  role: string;
  bio: string;
  avatar: string;
  linkedinUrl?: string;
  email?: string;
}) {
  return (
    <div className="p-8 rounded-2xl border border-border bg-card text-center hover-lift">
      <img
        src={avatar}
        alt={name}
        className="
          mx-auto
          h-36
          w-36
          md:h-44
          md:w-44
          rounded-full
          object-cover
          object-center
          border-4
          border-primary/20
          shadow-lg
        "
        loading="lazy"
        onError={(e) => {
          console.error(`Failed to load image: ${avatar}`);
          (e.target as HTMLImageElement).src = "https://via.placeholder.com/176?text=Avatar";
        }}
      />
      <h3 className="mt-5 text-xl font-bold">{name}</h3>
      <div className="text-sm text-primary font-semibold mt-1">{role}</div>
      <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{bio}</p>
      <div className="mt-5 flex justify-center gap-4 text-muted-foreground">
        {linkedinUrl && (
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-primary transition-colors cursor-target"
          >
            <Linkedin className="h-5 w-5" />
          </a>
        )}
        {email && (
          <a
            href={`mailto:${email}`}
            aria-label="Email"
            className="hover:text-primary transition-colors cursor-target"
          >
            <Mail className="h-5 w-5" />
          </a>
        )}
      </div>
    </div>
  );
}