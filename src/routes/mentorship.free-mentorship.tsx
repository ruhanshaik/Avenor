import { createFileRoute } from "@tanstack/react-router";
import SiteLayout from "@/components/site/SiteLayout";
import SplitText from "@/components/effects/SplitText";
import { Users, Calendar, Target, MessageCircle, ArrowRight, Sparkles, Clock, CheckCircle } from "lucide-react";

export const Route = createFileRoute("/mentorship/free-mentorship")({
  head: () => ({ 
    meta: [
      { title: "Free Mentorship — Avenor" }, 
      { name: "description", content: "Get free mentorship from experienced founders, operators, and investors. 30-minute sessions, no fees." 
      }
    ] 
  }),
  component: Page,
});

function Page() {
  const handleWhatsAppRedirect = () => {
    window.open("https://wa.me/9192622444607", "_blank");
  };

  return (
    <SiteLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5 pointer-events-none"></div>
        <div className="mx-auto max-w-5xl px-5 py-16 md:py-24 text-center relative">
          <span className="inline-block px-3 py-1 bg-primary/10 rounded-full text-primary text-xs font-semibold tracking-wider mb-4">
            Free Mentorship Program
          </span>
          <SplitText as="h1" className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4">
            Free Mentorship
          </SplitText>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Book a session with founders and operators who've been there. No fees, no fluff — just real conversations that help you move forward.
          </p>
        </div>
      </section>

      {/* Why Mentorship Section */}
      <section className="mx-auto max-w-7xl px-5 py-12">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl border border-border bg-card text-center hover:shadow-lg transition-all duration-300">
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Users className="h-7 w-7 text-primary" />
            </div>
            <h3 className="text-lg font-bold mb-2">Experienced Mentors</h3>
            <p className="text-sm text-muted-foreground">Learn from founders, operators, and investors who have built and scaled successful companies.</p>
          </div>
          <div className="p-6 rounded-2xl border border-border bg-card text-center hover:shadow-lg transition-all duration-300">
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Clock className="h-7 w-7 text-primary" />
            </div>
            <h3 className="text-lg font-bold mb-2">30-Minute Sessions</h3>
            <p className="text-sm text-muted-foreground">Focused, actionable conversations that respect your time and deliver real value.</p>
          </div>
          <div className="p-6 rounded-2xl border border-border bg-card text-center hover:shadow-lg transition-all duration-300">
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Sparkles className="h-7 w-7 text-primary" />
            </div>
            <h3 className="text-lg font-bold mb-2">Completely Free</h3>
            <p className="text-sm text-muted-foreground">No hidden costs, no strings attached — just genuine support from the Avenor community.</p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gradient-to-b from-white to-gray-50/50 border-y border-border">
        <div className="mx-auto max-w-7xl px-5 py-16 md:py-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3 py-1 bg-primary/10 rounded-full text-primary text-xs font-semibold tracking-wider mb-4">
              Simple Process
            </span>
            <SplitText as="h2" className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              How It Works
            </SplitText>
            <p className="text-muted-foreground">
              Get started in three easy steps and get the guidance you need
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl border border-border bg-card hover-lift text-center">
              <div className="w-16 h-16 rounded-full bg-primary/15 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-black text-primary">01</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Pick Your Focus</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Choose the area where you need guidance — fundraising, product, growth, operations, or leadership.
              </p>
            </div>
            
            <div className="p-6 rounded-xl border border-border bg-card hover-lift text-center">
              <div className="w-16 h-16 rounded-full bg-primary/15 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-black text-primary">02</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Book Your Session</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Reach out via WhatsApp and schedule your free 30-minute mentoring session with an expert.
              </p>
            </div>
            
            <div className="p-6 rounded-xl border border-border bg-card hover-lift text-center">
              <div className="w-16 h-16 rounded-full bg-primary/15 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-black text-primary">03</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Get Unblocked</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Walk away with actionable advice, a clear next step, and a mentor who genuinely wants to see you succeed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What You'll Get */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block px-3 py-1 bg-primary/10 rounded-full text-primary text-xs font-semibold tracking-wider mb-4">
              What You'll Get
            </span>
            <SplitText as="h2" className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              More than just advice
            </SplitText>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Our mentors don't just tell you what to do — they help you figure out how to do it. Each session is tailored to your specific challenges and goals.
            </p>
            <div className="space-y-3">
              {[
                "Honest feedback on your fundraising strategy",
                "Practical next steps you can implement immediately",
                "Connections to resources and tools that actually work",
                "A sounding board for your toughest decisions"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl p-8 border border-primary/20">
            <div className="text-center">
              <Calendar className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Ready to get started?</h3>
              <p className="text-muted-foreground text-sm mb-6">
                Your first mentoring session is completely free. No obligations, just real help.
              </p>
              <button 
                onClick={handleWhatsAppRedirect}
                className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-semibold hover:bg-primary-dark transition-all duration-200 hover:gap-3"
              >
                Book Your Free Session <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Become a Mentor CTA */}
      <section className="mx-auto max-w-4xl px-5 py-16 mb-16">
        <div className="rounded-2xl bg-gradient-to-br from-gray-900 to-gray-800 text-white p-8 md:p-12 text-center">
          <div className="flex justify-center mb-4">
            <MessageCircle className="h-12 w-12 text-primary-light" />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold mb-3">Want to become a mentor?</h2>
          <p className="text-gray-300 mb-6 max-w-lg mx-auto">
            Pay it forward — just 30 minutes a week can make a massive difference for a founder.
          </p>
          <button 
            onClick={handleWhatsAppRedirect}
            className="inline-flex items-center gap-2 bg-white text-gray-900 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-all duration-200"
          >
            Apply to Mentor <ArrowRight className="h-4 w-4" />
          </button>
          <p className="text-xs text-gray-400 mt-4">
            Clicking will open WhatsApp — just send us a message saying "Interested in mentoring"
          </p>
        </div>
      </section>
    </SiteLayout>
  );
}