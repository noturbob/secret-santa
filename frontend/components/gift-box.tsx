"use client";

import { useState } from "react";
import confetti from "canvas-confetti";
import { motion } from "motion/react";

export function GiftBox({ onOpen }: { onOpen: () => void }) {
  const [open, setOpen] = useState(false);

  function pop() {
    if (open) return;
    setOpen(true);
    confetti({
      particleCount: 160,
      spread: 100,
      origin: { y: 0.6 },
      colors: ["#ee3347", "#ffd731", "#55db9c", "#4da2ff", "#e9ccff", "#5c4ade"],
      disableForReducedMotion: true,
    });
    setTimeout(onOpen, 1100);
  }

  return (
    <div className="flex flex-col items-center gap-10 py-10 text-center">
      <div className="flex flex-col gap-3">
        <h1 className="display display-md">{open ? "Surprise" : "Tap the box"}</h1>
        <p className="text-xl font-bold">{open ? "Here comes your giftee." : "Your giftee is inside."}</p>
      </div>

      <button onClick={pop} aria-label="Open your gift" className="relative h-72 w-72">
        {/* body */}
        <div className="absolute inset-x-5 top-28 bottom-0 overflow-hidden rounded-b-[28px] border-2 border-black bg-cranberry">
          <span className="absolute inset-y-0 left-1/2 w-14 -translate-x-1/2 border-x-2 border-black bg-gold" />
        </div>
        {/* lid */}
        <motion.div
          className="absolute inset-x-0 top-14 h-16 rounded-[22px] border-2 border-black bg-cranberry"
          animate={open ? { y: -150, rotate: -16, opacity: 0 } : { y: [0, -8, 0] }}
          transition={open ? { duration: 0.7 } : { repeat: Infinity, duration: 2.2 }}
        >
          <span className="absolute inset-y-0 left-1/2 w-14 -translate-x-1/2 border-x-2 border-black bg-gold" />
          <span className="absolute -top-9 left-1/2 size-11 -translate-x-[110%] rounded-full border-2 border-black bg-gold" />
          <span className="absolute -top-9 left-1/2 size-11 translate-x-[10%] rounded-full border-2 border-black bg-gold" />
        </motion.div>
      </button>
    </div>
  );
}