/* eslint-disable @next/next/no-img-element */
import { Check, Hourglass } from "lucide-react";
import { photoUrl } from "@/lib/api";
import type { StatusUser } from "@/lib/types";

const SPOTS = [
  [150, 98],
  [118, 160],
  [182, 160],
  [108, 236],
  [150, 214],
  [192, 236],
  [150, 268],
];
const FILLS = ["#ee3347", "#ffd731", "#4da2ff", "#e9ccff", "#ee3347", "#ffd731", "#4da2ff"];
const O = { stroke: "#000", strokeWidth: 3, strokeLinejoin: "round" } as const;

export function OrnamentTree({ users }: { users: StatusUser[] }) {
  return (
    <div className="flex flex-col items-center gap-8">
      <svg viewBox="0 0 300 340" className="w-72 max-w-full" role="img" aria-label="A tree with one ornament per person">
        <rect x="130" y="286" width="40" height="34" rx="4" fill="#5c4ade" {...O} />
        <polygon points="150,142 40,290 260,290" fill="#55db9c" {...O} />
        <polygon points="150,82 64,204 236,204" fill="#55db9c" {...O} />
        <polygon points="150,34 96,132 204,132" fill="#55db9c" {...O} />
        <g transform="translate(120 -4) scale(0.6)">
          <polygon
            points="50,8 61.2,36.6 91.9,38.4 68.1,57.9 75.9,87.6 50,71 24.1,87.6 31.9,57.9 8.2,38.4 38.8,36.6"
            fill="#ffd731"
            stroke="#000"
            strokeWidth="5"
            strokeLinejoin="round"
          />
        </g>
        {users.map((u, i) => {
          const [x, y] = SPOTS[i % SPOTS.length];
          return (
            <circle
              key={u.id}
              cx={x}
              cy={y}
              r={10}
              fill={u.complete ? FILLS[i % FILLS.length] : "#fff"}
              strokeDasharray={u.complete ? undefined : "3 4"}
              {...O}
            />
          );
        })}
      </svg>

      <ul className="flex flex-wrap justify-center gap-3">
        {users.map((u) => (
          <li key={u.id} className="flex items-center gap-2 rounded-full border-2 border-black bg-white py-1 pr-3 pl-1">
            <span className="font-display grid size-9 place-items-center overflow-hidden rounded-full border-2 border-black bg-lavender text-sm">
              {u.has_photo ? <img src={photoUrl(u.id, u.photo_v)} alt="" className="size-full object-cover" /> : u.name[0]}
            </span>
            <span className="text-sm font-bold">{u.name}</span>
            <span
              className={`grid size-6 place-items-center rounded-full border-2 border-black ${u.complete ? "bg-mint" : "bg-white"}`}
            >
              {u.complete ? <Check className="size-3.5" /> : <Hourglass className="size-3.5" />}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}