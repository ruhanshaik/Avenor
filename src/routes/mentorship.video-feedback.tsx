import { createFileRoute } from "@tanstack/react-router";
import { Check, Play, Clock, Users, ArrowRight, Video, FileText, Send } from "lucide-react";
import { useState } from "react";
import SiteLayout from "@/components/site/SiteLayout";
import SplitText from "@/components/effects/SplitText";

export const Route = createFileRoute("/mentorship/video-feedback")({
  head: () => ({ 
    meta: [
      { title: "Video Feedback — Avenor" }, 
      { name: "description", content: "Get async video feedback on your pitch from operators and investors." 
      }
    ] 
  }),
  component: Page,
});

const DUMMY_VIDEOS = [
  {
    id: 1,
    title: "How to structure your pitch deck",
    duration: "12:34",
    thumbnail: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=450&fit=crop",
    author: "Riya Sharma",
    role: "Former VC @ Sequoia",
    views: "2.4k views"
  },
  {
    id: 2,
    title: "Perfecting your investor narrative",
    duration: "08:22",
    thumbnail: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&h=450&fit=crop",
    author: "Devon Wright",
    role: "Angel Investor, 10+ exits",
    views: "1.8k views"
  },
  {
    id: 3,
    title: "Common pitch mistakes to avoid",
    duration: "15:47",
    thumbnail: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=450&fit=crop",
    author: "Mei Tanaka",
    role: "Product Leader @ Stripe",
    views: "3.1k views"
  },
];

function Page() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    pitchDeck: null as File | null,
    pitchVideo: null as File | null,
    videoLink: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Prepare WhatsApp message
    const message = `*New Video Feedback Request*
    
*Name:* ${formData.name}
*Email:* ${formData.email}
*Company:* ${formData.company}
*Video Link:* ${formData.videoLink || "Not provided"}
*Pitch Deck:* ${formData.pitchDeck ? formData.pitchDeck.name : "Not uploaded"}
*Pitch Video:* ${formData.pitchVideo ? formData.pitchVideo.name : "Not uploaded"}

Submitted from Avenor Video Feedback Form`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/9192622444607?text=${encodedMessage}`;
    
    setTimeout(() => {
      window.open(whatsappUrl, "_blank");
      setIsSubmitting(false);
      // Reset form
      setFormData({ name: "", email: "", company: "", pitchDeck: null, pitchVideo: null, videoLink: "" });
      // Reset file inputs
      const fileInputs = document.querySelectorAll('input[type="file"]');
      fileInputs.forEach((input: any) => { input.value = ""; });
    }, 500);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, field: string) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({ ...formData, [field]: e.target.files[0] });
    }
  };

  return (
    <SiteLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5 pointer-events-none"></div>
        <div className="mx-auto max-w-4xl px-5 py-16 md:py-24 text-center relative">
          <span className="inline-block px-3 py-1 bg-primary/10 rounded-full text-primary text-xs font-semibold tracking-wider mb-4">
            Mentorship
          </span>
          <SplitText as="h1" className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4">
            Video  Feedback  on  ur  Pitch
          </SplitText>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Upload your deck and pitch video. Get an async video review from a vetted operator or investor.
          </p>
        </div>
      </section>

      {/* How It Works - Quick Stats */}
      <section className="mx-auto max-w-7xl px-5 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Video, label: "Record your pitch", value: "2-3 min" },
            { icon: FileText, label: "Upload deck", value: "PDF format" },
            { icon: Users, label: "Expert review", value: "48h turnaround" },
            { icon: Clock, label: "Video response", value: "5-10 min" },
          ].map((item) => (
            <div key={item.label} className="text-center p-4 rounded-xl bg-card border border-border">
              <item.icon className="h-6 w-6 text-primary mx-auto mb-2" />
              <div className="text-sm font-semibold">{item.label}</div>
              <div className="text-xs text-muted-foreground">{item.value}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Submission Form - Styled Container */}
      <section className="mx-auto max-w-4xl px-5 py-12">
        <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-lg">
          <div className="bg-gradient-to-r from-primary/10 to-primary/5 px-6 py-4 border-b border-border">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Send className="h-5 w-5 text-primary" />
              Submit Your Pitch for Review
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Fill out the form below and our team will get back to you with video feedback within 48 hours
            </p>
          </div>
          
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium mb-1.5 text-foreground">Full Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5 text-foreground">Email Address *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  placeholder="john@startup.com"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1.5 text-foreground">Company / Startup Name</label>
              <input
                type="text"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                placeholder="Your startup name"
              />
            </div>
            
            <div className="border-t border-border pt-5">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <FileText className="h-4 w-4 text-primary" />
                Pitch Deck
              </h3>
              <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
                <input
                  type="file"
                  accept=".pdf,.ppt,.pptx"
                  onChange={(e) => handleFileChange(e, "pitchDeck")}
                  className="hidden"
                  id="pitchDeck"
                />
                <label htmlFor="pitchDeck" className="cursor-pointer block">
                  <div className="text-primary mb-2">📄</div>
                  <div className="text-sm font-medium">Click to upload or drag and drop</div>
                  <div className="text-xs text-muted-foreground mt-1">PDF, PPT (Max 20MB)</div>
                  {formData.pitchDeck && (
                    <div className="mt-3 text-xs text-primary font-medium">{formData.pitchDeck.name}</div>
                  )}
                </label>
              </div>
            </div>
            
            <div className="border-t border-border pt-5">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <Video className="h-4 w-4 text-primary" />
                Pitch Video
              </h3>
              <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors mb-3">
                <input
                  type="file"
                  accept="video/mp4,.mov"
                  onChange={(e) => handleFileChange(e, "pitchVideo")}
                  className="hidden"
                  id="pitchVideo"
                />
                <label htmlFor="pitchVideo" className="cursor-pointer block">
                  <div className="text-primary mb-2">🎥</div>
                  <div className="text-sm font-medium">Upload video file</div>
                  <div className="text-xs text-muted-foreground mt-1">MP4 or MOV (Max 100MB)</div>
                  {formData.pitchVideo && (
                    <div className="mt-3 text-xs text-primary font-medium">{formData.pitchVideo.name}</div>
                  )}
                </label>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5 text-foreground">Or paste a video link (Loom, YouTube, etc.)</label>
                <input
                  type="url"
                  value={formData.videoLink}
                  onChange={(e) => setFormData({ ...formData, videoLink: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  placeholder="https://loom.com/... or https://youtube.com/..."
                />
              </div>
            </div>
            
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 rounded-lg bg-primary text-white font-semibold hover:bg-primary-dark transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSubmitting ? "Submitting..." : "Submit for Review"}
              <Send className="h-4 w-4" />
            </button>
            
            <p className="text-xs text-muted-foreground text-center">
              By submitting, you agree to receive feedback via WhatsApp. Your information will be kept confidential.
            </p>
          </form>
        </div>
      </section>

      {/* Dummy Videos Section */}
      <section className="mx-auto max-w-7xl px-5 py-12">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-block px-3 py-1 bg-primary/10 rounded-full text-primary text-xs font-semibold tracking-wider mb-4">
            Sample Feedback Videos
          </span>
          <SplitText as="h2" className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            See what video feedback looks like
          </SplitText>
          <p className="text-muted-foreground">
            Watch examples of how our experts review pitch decks and provide actionable insights
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DUMMY_VIDEOS.map((video) => (
            <div key={video.id} className="group rounded-xl border border-border bg-card overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="relative aspect-video overflow-hidden bg-gray-900 cursor-pointer">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
                    <Play className="h-6 w-6 text-white ml-1" />
                  </div>
                </div>
                <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                  {video.duration}
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-foreground mb-1 line-clamp-1">{video.title}</h3>
                <p className="text-xs text-primary font-medium">{video.author}</p>
                <p className="text-xs text-muted-foreground">{video.role}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">{video.views}</span>
                  <button 
                    onClick={() => window.open("https://wa.me/9192622444607", "_blank")}
                    className="text-xs text-primary hover:underline"
                  >
                    Request similar feedback →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-5xl px-5 py-12 mb-12">
        <div className="grid md:grid-cols-2 gap-5">
          {[
            { q: "Honest, specific, and actionable. Got me ready for my next investor meeting.", n: "Lena R., Founder" },
            { q: "Better than any office hours I've sat in. The async format is a cheat code.", n: "Sam P., Founder" },
          ].map((t) => (
            <div key={t.n} className="p-6 rounded-xl border border-border bg-card">
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-500">★</span>
                ))}
              </div>
              <p className="text-base font-medium leading-relaxed">"{t.q}"</p>
              <div className="mt-4 text-sm text-muted-foreground">— {t.n}</div>
            </div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}