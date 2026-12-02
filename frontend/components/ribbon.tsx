"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";

const TONES = {
  blue: { shade: "#2f84e6", base: "#4da2ff", light: "#a9d3ff" },
  red: { shade: "#c4202f", base: "#ee3347", light: "#ff9aa5" },
  mint: { shade: "#2fb877", base: "#55db9c", light: "#b1f2d3" },
} as const;

const PATHS = {
  wave: "M -80 210 C 160 20, 420 20, 620 170 S 980 330, 1280 90",
  loop: "M -80 90 C 260 -60, 480 340, 700 170 S 960 -10, 1280 210",
} as const;

// An "inflatable" tube faked with solid layers (shade, body, highlight) plus a noise grain.
export function Ribbon({
  tone = "blue",
  shape = "wave",
  className,
}: {
  tone?: keyof typeof TONES;
  shape?: keyof typeof PATHS;
  className?: string;
}) {
  const id = useId().replace(/:/g, "");
  const c = TONES[tone];
  const d = PATHS[shape];

  return (
    <svg
      viewBox="0 0 1200 340"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
      focusable="false"
      className={cn("pointer-events-none", className)}
    >
      <defs>
        <mask id={`m-${id}`}>
          <path d={d} fill="none" stroke="#fff" strokeWidth="76" strokeLinecap="round" />
        </mask>
        <filter id={`g-${id}`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="4" />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0.9 0 0 0 -0.32" />
        </filter>
      </defs>
      <path d={d} fill="none" stroke={c.shade} strokeWidth="76" strokeLinecap="round" transform="translate(0 10)" />
      <path d={d} fill="none" stroke={c.base} strokeWidth="76" strokeLinecap="round" />
      <path
        d={d}
        fill="none"
        stroke={c.light}
        strokeWidth="14"
        strokeLinecap="round"
        transform="translate(0 -18)"
        opacity="0.9"
      />
      <rect width="1200" height="340" filter={`url(#g-${id})`} mask={`url(#m-${id})`} opacity="0.45" />
    </svg>
  );
}