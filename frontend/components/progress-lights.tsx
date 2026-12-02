import { cn } from "@/lib/utils";

export function ProgressLights({ total, current }: { total: number; current: number }) {
  return (
    <div className="flex items-center gap-1.5" aria-label={`Step ${current + 1} of ${total}`}>
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className={cn(
            "h-2 flex-1 rounded-full transition-all",
            i < current && "bg-accent/70",
            i === current && "animate-pulse bg-accent shadow-[0_0_12px_var(--accent)]",
            i > current && "bg-border",
          )}
        />
      ))}
    </div>
  );
}