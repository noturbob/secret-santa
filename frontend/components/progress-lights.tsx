import { cn } from "@/lib/utils";

export function ProgressLights({ total, current }: { total: number; current: number }) {
  return (
    <div
      className="flex gap-1"
      role="progressbar"
      aria-label="Profile progress"
      aria-valuemin={1}
      aria-valuemax={total}
      aria-valuenow={current + 1}
    >
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className={cn(
            "h-3 flex-1 rounded-full border-2 border-black",
            i < current && "bg-black",
            i === current && "bg-gold",
            i > current && "bg-white",
          )}
        />
      ))}
    </div>
  );
}