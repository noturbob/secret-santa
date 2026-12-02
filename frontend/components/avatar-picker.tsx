"use client";

import { PEOPLE } from "@/lib/types";
import { cn } from "@/lib/utils";

const FILLS = [
  "bg-cranberry text-white",
  "bg-mint text-black",
  "bg-gold text-black",
  "bg-electric text-black",
  "bg-lavender text-black",
  "bg-violet text-white",
];

export function AvatarPicker({ value, onChange }: { value: string; onChange: (name: string) => void }) {
  return (
    <div className="grid grid-cols-3 gap-x-3 gap-y-5 sm:grid-cols-6">
      {PEOPLE.map((name, i) => {
        const selected = value === name;
        return (
          <button
            type="button"
            key={name}
            onClick={() => onChange(name)}
            aria-pressed={selected}
            className="flex flex-col items-center gap-2"
          >
            <span
              className={cn(
                "font-display grid size-16 place-items-center rounded-full border-2 border-black text-2xl transition-transform",
                FILLS[i % FILLS.length],
                selected ? "scale-110 outline-4 outline-offset-2 outline-black" : "hover:-translate-y-0.5",
              )}
            >
              {name[0]}
            </span>
            <span
              className={cn(
                "rounded-full border-2 px-3 py-0.5 text-xs font-bold",
                selected ? "border-black bg-black text-white" : "border-transparent",
              )}
            >
              {name}
            </span>
          </button>
        );
      })}
    </div>
  );
}