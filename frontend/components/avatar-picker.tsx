"use client";

import { PEOPLE } from "@/lib/types";
import { cn } from "@/lib/utils";

const GRADS = [
  ["#c8374a", "#7a1f2b"],
  ["#3e8e6b", "#1f4a39"],
  ["#e8b75b", "#9a6b1c"],
  ["#8a5cc2", "#4a2f73"],
  ["#d9712f", "#8a3f12"],
  ["#4a8fc2", "#245077"],
];

export function AvatarPicker({ value, onChange }: { value: string; onChange: (name: string) => void }) {
  return (
    <div className="grid grid-cols-3 gap-4 sm:grid-cols-6">
      {PEOPLE.map((name, i) => {
        const [from, to] = GRADS[i % GRADS.length];
        const selected = value === name;
        return (
          <button
            type="button"
            key={name}
            onClick={() => onChange(name)}
            aria-pressed={selected}
            className="group flex flex-col items-center gap-2 outline-none"
          >
            <span
              className={cn(
                "grid size-16 place-items-center rounded-full font-display text-2xl ring-2 ring-transparent transition",
                "group-focus-visible:ring-ring",
                selected ? "glow-gold scale-110 ring-accent" : "opacity-75 group-hover:opacity-100",
              )}
              style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
            >
              {name[0]}
            </span>
            <span className={cn("text-sm", selected ? "text-accent" : "text-muted-foreground")}>{name}</span>
          </button>
        );
      })}
    </div>
  );
}