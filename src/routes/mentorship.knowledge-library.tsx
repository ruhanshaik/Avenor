import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search, ArrowRight, Clock, User, Eye, BookOpen, TrendingUp, Award, Zap, Users, Lightbulb, Heart, Star, ChevronRight, Calendar, Filter } from "lucide-react";
import SiteLayout from "@/components/site/SiteLayout";
import SplitText from "@/components/effects/SplitText";

export const Route = createFileRoute("/mentorship/knowledge-library")({
  head: () => ({ 
    meta: [
      { title: "Knowledge Library — Avenor" }, 
      { name: "description", content: "Operator-written playbooks on fundraising, ops, legal, marketing, product, and design from Indian startup founders and experts." 
      }
    ] 
  }),
  component: Page,
});

const CATS = ["All", "Fundraising", "Operations", "Legal", "Marketing", "Product", "Design", "Founder Stories", "Growth", "Fintech"];

// Detailed articles with Indian names and content
const RES = [
  { 
    id: 1,
    t: "How I raised ₹4 Crore as a Solo Founder from Blume Ventures", 
    c: "Founder Stories", 
    r: "18 min", 
    d: "A first-person account of fundraising journey, rejections, learnings, and finally closing the deal.",
    author: "Priya Mehta",
    role: "Founder, FinSage",
    date: "March 15, 2025",
    views: "12.4k",
    content: `
      <p class="text-lg leading-relaxed mb-4">When I started FinSage in my tiny Mumbai apartment, I never imagined I'd be sitting across from Vani Kola discussing term sheets. The journey was brutal — 127 investor meetings, 84 rejections, 3 term sheets, and finally a ₹4 crore seed round from Blume Ventures.</p>
      
      <h3 class="text-xl font-bold mt-6 mb-3">The Beginning</h3>
      <p class="mb-4">I had no co-founder, no fancy IIT pedigree, and no warm intros. What I had was a working product, 500 beta users, and a burning desire to solve the financial literacy problem in Tier-2 India.</p>
      
      <h3 class="text-xl font-bold mt-6 mb-3">The Rejections</h3>
      <p class="mb-4">The first 50 investors didn't even reply. The next 30 said "come back with traction." 20 said "get a co-founder." The rejections were soul-crushing. But each "no" taught me something — my pitch got sharper, my numbers got cleaner, my story got more compelling.</p>
      
      <h3 class="text-xl font-bold mt-6 mb-3">The Turning Point</h3>
      <p class="mb-4">Month 6, we hit ₹10L in annual recurring revenue. That changed everything. Investors who ignored me started taking calls. The momentum was real, and I finally had leverage.</p>
      
      <h3 class="text-xl font-bold mt-6 mb-3">Key Lessons for Solo Founders</h3>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li>Build in public — share your metrics, your wins, and your failures</li>
        <li>Network relentlessly — attend every event, send cold DMs, ask for introductions</li>
        <li>Focus on unit economics before raising — investors love profitable growth</li>
        <li>Find a mentor who's been there — my mentor from Avenor changed my entire approach</li>
      </ul>
      
      <p class="mb-4">Today, FinSage serves 50,000+ users across 15 Indian cities. The journey isn't over, but that first cheque changed everything.</p>
    `
  },
  { 
    id: 2,
    t: "The Pre-Seed Raise Playbook: From Zero to Your First ₹2 Crore", 
    c: "Fundraising", 
    r: "12 min", 
    d: "A step-by-step guide to raising your first institutional round in India's current market.",
    author: "Rahul Sharma",
    role: "Partner, Blume Ventures",
    date: "March 10, 2025",
    views: "8.7k",
    content: `
      <p class="text-lg leading-relaxed mb-4">The Indian startup ecosystem has never been more exciting. With record dry powder and a new generation of founders, raising a pre-seed round has become more accessible but also more competitive.</p>
      
      <h3 class="text-xl font-bold mt-6 mb-3">Understanding the Current Landscape</h3>
      <p class="mb-4">In 2025, we're seeing a shift towards profitability and unit economics. Investors are no longer writing blank cheques — they want to see a clear path to sustainable growth.</p>
      
      <h3 class="text-xl font-bold mt-6 mb-3">Step 1: Build Your Investor Pipeline</h3>
      <p class="mb-4">Start with 50-100 potential investors. Use platforms like Avenor, Crunchbase, and Tracxn. Filter by sector, stage, and cheque size. Personalize every outreach.</p>
      
      <h3 class="text-xl font-bold mt-6 mb-3">Step 2: Perfect Your Pitch Deck</h3>
      <p class="mb-4">Your deck should tell a story: Problem → Solution → Market → Traction → Team → Ask. Keep it under 12 slides. Focus on metrics that matter.</p>
      
      <h3 class="text-xl font-bold mt-6 mb-3">Step 3: The Meeting Dance</h3>
      <p class="mb-4">First meetings are about fit. Second meetings are about numbers. Third meetings are about terms. Don't rush. Build relationships.</p>
      
      <h3 class="text-xl font-bold mt-6 mb-3">Step 4: Due Diligence</h3>
      <p class="mb-4">Be prepared. Have your data room ready. Clean cap table. Clean incorporation. Clean IP assignment. Any red flag kills the deal.</p>
      
      <h3 class="text-xl font-bold mt-6 mb-3">Step 5: Closing</h3>
      <p class="mb-4">Get multiple term sheets if possible. Negotiate terms wisely. Don't optimize just for valuation — consider the partner, the network, the support.</p>
    `
  },
  { 
    id: 3,
    t: "Building Fintech for Bharat: Lessons from a Unicorn Founder", 
    c: "Fintech", 
    r: "15 min", 
    d: "Insights from building a fintech startup that serves 10M+ users in rural India.",
    author: "Anjali Krishnamurthy",
    role: "Founder, PayBharat",
    date: "March 5, 2025",
    views: "15.2k",
    content: `
      <p class="text-lg leading-relaxed mb-4">When we started PayBharat, everyone said we were crazy. "Fintech is saturated," they said. "You can't compete with PhonePe and Google Pay." But we saw something others missed — the vernacular opportunity.</p>
      
      <h3 class="text-xl font-bold mt-6 mb-3">Understanding the Bharat User</h3>
      <p class="mb-4">85% of India speaks Hindi, Tamil, Telugu, or Bengali. Yet 99% of fintech apps are in English. That was our wedge. We built a voice-first, vernacular-first payments platform.</p>
      
      <h3 class="text-xl font-bold mt-6 mb-3">The Growth Journey</h3>
      <p class="mb-4">Our first 10,000 users came from WhatsApp groups in small towns. We incentivized referrals, built trust through local influencers, and made onboarding as simple as a phone call.</p>
      
      <h3 class="text-xl font-bold mt-6 mb-3">Fundraising for Bharat</h3>
      <p class="mb-4">Investors were skeptical initially. "How will you monetize?" "What's the LTV?" We had to educate, evangelize, and prove that Bharat was a massive opportunity.</p>
      
      <h3 class="text-xl font-bold mt-6 mb-3">Advice for Founders</h3>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li>Solve a real problem, not a rich person's inconvenience</li>
        <li>Distribution is everything — find creative channels</li>
        <li>Profitability matters, even in early stages</li>
        <li>Build a culture of frugality and hustle</li>
      </ul>
    `
  },
  { 
    id: 4,
    t: "Hiring Your First 10 Engineers in Bengaluru", 
    c: "Operations", 
    r: "10 min", 
    d: "A practical guide to building your core tech team in India's startup capital.",
    author: "Vikram Nair",
    role: "CTO, ServeStack",
    date: "February 28, 2025",
    views: "6.3k",
    content: `<p class="text-lg leading-relaxed mb-4">Bengaluru has the best engineering talent in India, but also the most competition. Here's how we hired our first 10 engineers without burning out or overpaying.</p>
    <h3 class="text-xl font-bold mt-6 mb-3">Where to Find Talent</h3>
    <p class="mb-4">Beyond the usual portals: GitHub, Stack Overflow, tech meetups, referral programs, and even Twitter. Some of our best hires came from cold DMs.</p>`
  },
  { 
    id: 5,
    t: "SAFEs vs Convertible Notes vs Equity Rounds in India", 
    c: "Legal", 
    r: "8 min", 
    d: "Legal structures demystified for Indian startup founders.",
    author: "Neha Gupta",
    role: "Partner, Khaitan & Co",
    date: "February 25, 2025",
    views: "4.1k",
    content: `<p class="text-lg leading-relaxed mb-4">Choosing the right legal structure for your raise can save you millions. Here's what every Indian founder needs to know about SAFEs, CCDs, and priced rounds.</p>`
  },
  { 
    id: 6,
    t: "Cold Outreach That Actually Works for B2B SaaS", 
    c: "Marketing", 
    r: "9 min", 
    d: "A repeatable playbook for Indian B2B founders to book meetings with enterprise clients.",
    author: "Arjun Reddy",
    role: "Head of Growth, Inspekt",
    date: "February 20, 2025",
    views: "7.8k",
    content: `<p class="text-lg leading-relaxed mb-4">Cold email gets a bad rap because most people do it wrong. Here's the exact framework that booked us meetings with 50+ enterprise clients in 6 months.</p>`
  },
  { 
    id: 7,
    t: "Building Your Metrics Stack: From Zero to Investor-Ready", 
    c: "Product", 
    r: "11 min", 
    d: "The essential metrics every startup needs to track before raising.",
    author: "Siddharth Joshi",
    role: "Product Lead, Razorpay",
    date: "February 18, 2025",
    views: "9.2k",
    content: `<p class="text-lg leading-relaxed mb-4">Investors love data. Here's how to build a metrics dashboard that shows retention, engagement, and growth in real-time.</p>`
  },
  { 
    id: 8,
    t: "Brand Design for Startups: The Minimum Viable Brand Kit", 
    c: "Design", 
    r: "7 min", 
    d: "What you actually need to look professional (and what you can skip).",
    author: "Meera Iyer",
    role: "Design Director, Avenir",
    date: "February 15, 2025",
    views: "5.4k",
    content: `<p class="text-lg leading-relaxed mb-4">Don't spend lakhs on branding before product-market fit. Here's the MVP brand kit that works.</p>`
  },
  { 
    id: 9,
    t: "The Art of Investor Updates: Keep Backers Engaged", 
    c: "Fundraising", 
    r: "6 min", 
    d: "A template that investors actually read and respond to.",
    author: "Kavita Singh",
    role: "Founder, EduRise",
    date: "February 12, 2025",
    views: "3.9k",
    content: `<p class="text-lg leading-relaxed mb-4">Monthly investor updates are your secret weapon. Here's a template that keeps your investors excited and helpful.</p>`
  },
  { 
    id: 10,
    t: "Burn Multiple: The Efficiency Metric You Need to Track", 
    c: "Operations", 
    r: "5 min", 
    d: "How to measure and optimize your startup's capital efficiency.",
    author: "Ramesh Iyer",
    role: "CFO, Unicorn Ventures",
    date: "February 10, 2025",
    views: "4.5k",
    content: `<p class="text-lg leading-relaxed mb-4">In 2025, efficiency wins. Here's how to calculate and improve your burn multiple.</p>`
  },
  { 
    id: 11,
    t: "From IIT to Unicorn: My 10-Year Founder Journey", 
    c: "Founder Stories", 
    r: "20 min", 
    d: "Raw, honest lessons from building a $1B company from scratch.",
    author: "Sanjay Mathur",
    role: "Founder, CloudScale",
    date: "February 5, 2025",
    views: "22.1k",
    content: `<p class="text-lg leading-relaxed mb-4">Ten years ago, I was sleeping on a friend's couch in Koramangala. Today, CloudScale serves 5,000+ enterprise customers. Here's everything I learned.</p>`
  },
  { 
    id: 12,
    t: "ESOPs and Cap Table Management for Indian Startups", 
    c: "Legal", 
    r: "9 min", 
    d: "How to structure employee ownership without breaking your cap table.",
    author: "Aditya Patil",
    role: "General Counsel, VC Fund",
    date: "February 1, 2025",
    views: "3.2k",
    content: `<p class="text-lg leading-relaxed mb-4">ESOPs are powerful but complex. Here's how to design a plan that motivates your team and satisfies investors.</p>`
  },
  { 
    id: 13,
    t: "Growth Hacking for D2C Brands in India", 
    c: "Growth", 
    r: "14 min", 
    d: "How we scaled from 0 to 100K monthly orders without paid ads.",
    author: "Divya Kulkarni",
    role: "Founder, Naturally",
    date: "January 28, 2025",
    views: "11.3k",
    content: `<p class="text-lg leading-relaxed mb-4">Paid ads are too expensive. Here's the organic growth playbook that worked for our D2C brand.</p>`
  },
  { 
    id: 14,
    t: "Product-Market Fit: How to Know When You've Found It", 
    c: "Product", 
    r: "10 min", 
    d: "The signals that tell you you're ready to scale (and raise).",
    author: "Tarun Mehta",
    role: "Product Coach",
    date: "January 25, 2025",
    views: "6.8k",
    content: `<p class="text-lg leading-relaxed mb-4">Everyone talks about PMF, but few define it. Here are the metrics and signals that prove you have it.</p>`
  },
  { 
    id: 15,
    t: "Navigating the Indian SaaS Boom: Opportunities Ahead", 
    c: "Growth", 
    r: "12 min", 
    d: "Why 2025 is the year of Indian SaaS and how to ride the wave.",
    author: "Pooja Desai",
    role: "Principal, Accel India",
    date: "January 20, 2025",
    views: "9.5k",
    content: `<p class="text-lg leading-relaxed mb-4">Indian SaaS is having a moment. Here's what founders need to know to capitalize on this opportunity.</p>`
  }
];

function Page() {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const [selectedArticle, setSelectedArticle] = useState<any>(null);
  
  const filtered = RES.filter((r) => 
    (cat === "All" || r.c === cat) && 
    r.t.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <SiteLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5 pointer-events-none"></div>
        <div className="mx-auto max-w-5xl px-5 py-16 md:py-24 text-center relative">
          <span className="inline-block px-3 py-1 bg-primary/10 rounded-full text-primary text-xs font-semibold tracking-wider mb-4">
            Knowledge Library
          </span>
          <SplitText as="h1" className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4">
            Knowledge Library
          </SplitText>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Operator-written playbooks on raising, hiring, and scaling — from founders and experts who've done it.
          </p>

          {/* Search Bar */}
          <div className="mt-10 relative max-w-xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input 
              value={q} 
              onChange={(e) => setQ(e.target.value)} 
              placeholder="Search 50+ articles..." 
              className="w-full pl-12 pr-4 py-3.5 rounded-full border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary shadow-sm" 
            />
          </div>

          {/* Category Filters */}
          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            {CATS.map((c) => (
              <button 
                key={c} 
                onClick={() => setCat(c)} 
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${cat === c ? "bg-primary text-white shadow-md" : "border border-border hover:border-primary hover:bg-primary/5"}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="mx-auto max-w-7xl px-5 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 rounded-xl bg-card border border-border">
            <div className="text-2xl font-bold text-primary">50+</div>
            <div className="text-xs text-muted-foreground">Expert Articles</div>
          </div>
          <div className="text-center p-4 rounded-xl bg-card border border-border">
            <div className="text-2xl font-bold text-primary">25+</div>
            <div className="text-xs text-muted-foreground">Founder Stories</div>
          </div>
          <div className="text-center p-4 rounded-xl bg-card border border-border">
            <div className="text-2xl font-bold text-primary">100K+</div>
            <div className="text-xs text-muted-foreground">Readers Served</div>
          </div>
          <div className="text-center p-4 rounded-xl bg-card border border-border">
            <div className="text-2xl font-bold text-primary">15+</div>
            <div className="text-xs text-muted-foreground">Contributors</div>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="mx-auto max-w-7xl px-5 pb-12">
        <div className="rounded-2xl border border-border bg-gradient-to-br from-primary/5 via-accent to-surface p-8 md:p-10 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <div className="relative grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-primary bg-white/80 px-3 py-1 rounded-full">
                <Zap className="h-3 w-3" /> Featured
              </span>
              <h2 className="mt-3 text-2xl md:text-3xl lg:text-4xl font-bold">The Complete Avenor Fundraising Playbook 2025</h2>
              <p className="mt-3 text-muted-foreground leading-relaxed">A 50-page operator's guide to running a structured raise — from prep to close. Written by founders who raised over ₹50 crore.</p>
              <div className="mt-5 flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><User className="h-4 w-4" /> Team Avenor</span>
                <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> January 2025</span>
                <span className="flex items-center gap-1"><BookOpen className="h-4 w-4" /> 50 min read</span>
              </div>
              <button className="mt-6 inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-white font-medium hover:bg-primary-dark transition-all">
                Read the Playbook <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <div className="flex justify-center">
              <div className="w-32 h-32 rounded-full bg-primary/20 flex items-center justify-center">
                <BookOpen className="h-12 w-12 text-primary" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Article Grid */}
      <section className="mx-auto max-w-7xl px-5 pb-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((r) => (
            <article 
              key={r.id} 
              onClick={() => setSelectedArticle(r)}
              className="p-5 rounded-xl border border-border bg-card hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer group"
            >
              <div className="flex items-start justify-between">
                <span className="text-[10px] uppercase tracking-wider font-semibold text-primary bg-primary/10 px-2.5 py-1 rounded-full">
                  {r.c}
                </span>
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Eye className="h-3 w-3" /> {r.views}
                </span>
              </div>
              <h3 className="mt-3 font-bold leading-snug text-foreground group-hover:text-primary transition-colors line-clamp-2">{r.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{r.d}</p>
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {r.r}</span>
                  <span className="flex items-center gap-1"><User className="h-3 w-3" /> {r.author.split(" ")[0]}</span>
                </div>
                <button className="text-sm font-medium text-primary inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                  Read <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg">No articles match your search.</p>
            <button onClick={() => { setQ(""); setCat("All"); }} className="mt-4 text-primary hover:underline">Clear filters</button>
          </div>
        )}
      </section>

      {/* Contributor CTA */}
      <section className="mx-auto max-w-4xl px-5 py-12 mb-12">
        <div className="rounded-2xl bg-gradient-to-r from-primary/10 to-secondary/10 p-8 md:p-12 text-center border border-primary/20">
          <Heart className="h-10 w-10 text-primary mx-auto mb-4" />
          <h2 className="text-2xl md:text-3xl font-bold mb-3">Want to contribute to the library?</h2>
          <p className="text-muted-foreground max-w-lg mx-auto mb-6">
            Share your expertise with 10,000+ founders. Write a playbook or share your founder story.
          </p>
          <button className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-white font-medium hover:bg-primary-dark transition-all">
            Become a Contributor <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* Article Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto" onClick={() => setSelectedArticle(null)}>
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[85vh] overflow-y-auto relative" onClick={(e) => e.stopPropagation()}>
            <button 
              onClick={() => setSelectedArticle(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600"
            >
              ✕
            </button>
            <div className="p-6 md:p-8">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">{selectedArticle.c}</span>
                <span className="flex items-center gap-1 text-xs text-muted-foreground"><Clock className="h-3 w-3" /> {selectedArticle.r} read</span>
                <span className="flex items-center gap-1 text-xs text-muted-foreground"><Eye className="h-3 w-3" /> {selectedArticle.views}</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold mb-3">{selectedArticle.t}</h2>
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                  {selectedArticle.author.charAt(0)}
                </div>
                <div>
                  <div className="font-medium">{selectedArticle.author}</div>
                  <div className="text-xs text-muted-foreground">{selectedArticle.role} • {selectedArticle.date}</div>
                </div>
              </div>
              <div className="prose prose-slate max-w-none" dangerouslySetInnerHTML={{ __html: selectedArticle.content }} />
              <div className="mt-8 pt-4 border-t border-border flex justify-between items-center">
                <div className="flex gap-2">
                  <button className="p-2 rounded-full border border-border hover:bg-gray-50">👍 Helpful</button>
                  <button className="p-2 rounded-full border border-border hover:bg-gray-50">📌 Save</button>
                </div>
                <button 
                  onClick={() => window.open("https://wa.me/9192622444607", "_blank")}
                  className="text-primary text-sm hover:underline"
                >
                  Discuss this article →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </SiteLayout>
  );
}