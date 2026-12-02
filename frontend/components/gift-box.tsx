"use client";

import { useState } from "react";
import confetti from "canvas-confetti";
import { motion } from "motion/react";

export function GiftBox({ onOpen }: { onOpen: () => void }) {
  const [open, setOpen] = useState(false);

  function pop() {
    if (open) return;
    setOpen(true);
    confetti({ particleCount: 140, spread: 90, origin: { y: 0.6 }, colors: ["#c8374a", "#e8b75b", "#f6efe3", "#3e8e6b"] });
    setTimeout(onOpen, 1100);
  }

  return (
    <div className="flex flex-col items-center gap-8 py-10">
      <p className="font-hand text-3xl text-accent">{open ? "Surprise!" : "Tap to unwrap your giftee"}</p>
      <button
        onClick={pop}
        aria-label="Open your gift"
        className="relative h-56 w-56 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {/* lid */}
        <motion.div
          className="absolute inset-x-0 top-6 h-12 rounded-lg bg-primary"
          animate={open ? { y: -80, rotate: -14, opacity: 0 } : { y: [0, -6, 0] }}
          transition={open ? { duration: 0.7 } : { repeat: Infinity, duration: 2.2 }}
        >
          <span className="absolute top-0 left-1/2 h-full w-9 -translate-x-1/2 bg-accent" />
          <span className="absolute -top-4 left-1/2 size-8 -translate-x-[120%] rounded-full border-4 border-accent" />
          <span className="absolute -top-4 left-1/2 size-8 translate-x-[20%] rounded-full border-4 border-accent" />
        </motion.div>
        {/* body */}
        <div className="absolute inset-x-3 top-[4.5rem] bottom-0 rounded-b-xl bg-primary/90">
          <span className="absolute top-0 left-1/2 h-full w-9 -translate-x-1/2 bg-accent" />
        </div>
      </button>
    </div>
  );
}