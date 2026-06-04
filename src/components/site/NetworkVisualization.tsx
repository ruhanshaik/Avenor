const AVATARS = [
  "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&h=80&fit=crop&crop=faces",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=faces",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=faces",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=faces",
  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=faces",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&h=80&fit=crop&crop=faces",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&crop=faces",
  "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=80&h=80&fit=crop&crop=faces",
];

function Ring({ radius, count, size, duration, reverse = false, offset = 0 }: { radius: number; count: number; size: number; duration: number; reverse?: boolean; offset?: number }) {
  return (
    <div
      className="absolute inset-0"
      style={{
        animation: `${reverse ? "spin-reverse" : "spin-slow"} ${duration}s linear infinite`,
      }}
    >
      <div className="absolute inset-0 rounded-full border border-primary/15" style={{ inset: `calc(50% - ${radius}px)`, width: radius * 2, height: radius * 2 }} />
      {Array.from({ length: count }).map((_, i) => {
        const a = (i / count) * Math.PI * 2;
        const x = Math.cos(a) * radius;
        const y = Math.sin(a) * radius;
        return (
          <img
            key={i}
            src={AVATARS[(i + offset) % AVATARS.length]}
            alt=""
            className="absolute rounded-full border-2 border-background shadow-[var(--shadow-soft)] object-cover"
            style={{
              width: size,
              height: size,
              left: `calc(50% + ${x}px - ${size / 2}px)`,
              top: `calc(50% + ${y}px - ${size / 2}px)`,
            }}
          />
        );
      })}
    </div>
  );
}

export default function NetworkVisualization() {
  return (
    <div className="relative aspect-square w-full max-w-xs mx-auto">
      <Ring radius={45} count={3} size={28} duration={20} />
      <Ring radius={90} count={6} size={32} duration={35} reverse offset={2} />
      <Ring radius={140} count={9} size={26} duration={55} offset={1} />

      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center h-16 w-16 rounded-full bg-background border-2 border-primary/20 shadow-[var(--shadow-lift)]">
        <img 
          src="/LogoA.svg" 
          alt="Avenor Logo" 
          className="h-10 w-10 object-contain drop-shadow-sm"
        />
      </div>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-20 w-20 rounded-full bg-primary/15 animate-ping" />
    </div>
  );
}
