const DEFAULT = [
  "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&h=80&fit=crop&crop=faces",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=faces",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=faces",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=faces",
  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=faces",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&h=80&fit=crop&crop=faces",
];

export default function AvatarCircles({
  numPeople = 200,
  caption,
  avatars = DEFAULT,
}: {
  numPeople?: number;
  caption?: string;
  avatars?: string[];
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex -space-x-2">
        {avatars.slice(0, 5).map((src, i) => (
          <img
            key={i}
            src={src}
            alt=""
            className="h-9 w-9 rounded-full border-2 border-background object-cover"
          />
        ))}

        {/* Avenor Logo */}
        <div className="h-9 w-9 rounded-full border-2 border-background bg-white grid place-items-center overflow-hidden">
          <img
            src="/logo.svg"
            alt="Avenor"
            className="h-6 w-6 object-contain"
          />
        </div>

        {/* Count */}
        <span className="h-9 w-9 rounded-full border-2 border-background bg-primary text-primary-foreground text-xs font-semibold grid place-items-center">
          +{numPeople}
        </span>
      </div>

      {caption && (
        <span className="text-sm text-muted-foreground">
          {caption}
        </span>
      )}
    </div>
  );
}
