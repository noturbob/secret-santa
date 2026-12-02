"use client";
/* eslint-disable @next/next/no-img-element */

import { Check, Hourglass } from "lucide-react";
import { motion } from "motion/react";
import { photoUrl } from "@/lib/api";
import type { StatusUser } from "@/lib/types";

const SPOTS = [
  [150, 98],
  [118, 150],
  [182, 150],
  [92, 212],
  [150, 204],
  [208, 212],
  [150, 268],
];

export function OrnamentTree({ users }: { users: StatusUser[] }) {
  return (
    <div className="flex flex-col items-center gap-6">
      <svg viewBox="0 0 300 340" className="w-64 max-w-full" role="img" aria-label="A tree with one ornament per person">
        <polygon points="150,34 92,132 208,132" fill="#1f4a39" />
        <polygon points="150,82 72,202 228,202" fill="#245640" />
        <polygon points="150,142 52,286 248,286" fill="#2b6249" />
        <rect x="136" y="286" width="28" height="32" rx="3" fill="#6b4226" />
        <text x="150" y="40" textAnchor="middle" fontSize="30" fill="#e8b75b">
          ★
        </text>
        {users.map((u, i) => {
          const [x, y] = SPOTS[i % SPOTS.length];
          return (
            <motion.circle
              key={u.id}
              cx={x}
              cy={y}
              r={9}
              fill={u.complete ? "#e8b75b" : "#3a4a44"}
              style={{ filter: u.complete ? "drop-shadow(0 0 6px #e8b75b)" : undefined }}
              animate={u.complete ? { opacity: [0.7, 1, 0.7] } : { opacity: 0.7 }}
              transition={{ repeat: Infinity, duration: 2 + i * 0.3 }}
            />
          );
        })}
      </svg>

      <ul className="flex flex-wrap justify-center gap-3">
        {users.map((u) => (
          <li key={u.id} className="flex items-center gap-2 rounded-full border bg-card py-1 pr-3 pl-1">
            <span className="grid size-8 place-items-center overflow-hidden rounded-full bg-muted text-sm">
              {u.has_photo ? (
                <img src={photoUrl(u.id, u.photo_v)} alt="" className="size-full object-cover" />
              ) : (
                u.name[0]
              )}
            </span>
            <span className="text-sm">{u.name}</span>
            {u.complete ? <Check className="size-4 text-pine" /> : <Hourglass className="size-4 text-muted-foreground" />}
          </li>
        ))}
      </ul>
    </div>
  );
}