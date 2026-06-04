const TEXT = [
  { word: "Structured Fundraising", color: "dark" },
  { word: "Venture Intelligence", color: "blue" },
  { word: "Startup Metrics", color: "dark" },
  { word: "Investor Discovery", color: "blue" },
  { word: "AI-Powered Insights", color: "dark" },
  { word: "Continuous Reporting", color: "blue" },
  { word: "Smart Capital", color: "dark" },
  { word: "Live Portfolios", color: "blue" },
  { word: "Signal Alerts", color: "dark" },
  { word: "Founder Network", color: "blue" },
];

export default function MarqueeText() {
  // Create repeating pattern for seamless loop
  const repeatCount = 2;
  const allItems = Array(repeatCount).fill(TEXT).flat();

  return (
    <div className="overflow-hidden border-y border-border bg-surface py-4 md:py-6">
      <div className="whitespace-nowrap animate-marquee">
        {allItems.map((item, idx) => (
          <span
            key={idx}
            className={`text-2xl md:text-3xl lg:text-4xl font-black uppercase tracking-tight px-4 ${
              item.color === "blue" ? "text-primary" : "text-foreground/90"
            }`}
          >
            {item.word}
            {idx < allItems.length - 1 && (
              <span className="text-muted-foreground/40 mx-2">•</span>
            )}
          </span>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .animate-marquee {
          animation: marquee 25s linear infinite;
          display: inline-flex;
          white-space: nowrap;
        }
      `}</style>
    </div>
  );
}