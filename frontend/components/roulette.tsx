"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

// Cosmetic only: the real draw happens on the server and is never shown here.
export function Roulette({ names, spinning, done }: { names: string[]; spinning: boolean; done: boolean }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!spinning) return;
    const t = setInterval(() => setActive((i) => (i + 1) % names.length), 90);
    return () => clearInterval(t);
  }, [spinning, names.length]);

  return (
    <div className="flex flex-wrap justify-center gap-3">
      {names.map((n, i) => {
        const lit = spinning && i === active;
        return (
          <div
            key={n}
            className={cn(
              "font-display rounded-full border-2 border-black px-5 py-2 text-xl transition-transform",
              lit ? "scale-110 bg-black text-white" : done ? "bg-mint" : "bg-white",
            )}
          >
            {n}
          </div>
        );
      })}
    </div>
  );
}