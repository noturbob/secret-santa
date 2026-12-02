"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

// Purely cosmetic: the real draw happens server-side and is never shown here.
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
          <motion.div
            key={n}
            animate={{ scale: lit ? 1.12 : 1 }}
            className={cn(
              "rounded-full border px-5 py-2 font-display text-lg transition-colors",
              lit && "glow-gold border-accent bg-accent text-accent-foreground",
              !lit && done && "border-pine bg-pine/20",
              !lit && !done && "bg-card",
            )}
          >
            {n}
          </motion.div>
        );
      })}
    </div>
  );
}