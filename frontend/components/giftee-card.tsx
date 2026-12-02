"use client";
/* eslint-disable @next/next/no-img-element */

import { Copy } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { WishTag } from "@/components/wish-tag";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { photoUrl } from "@/lib/api";
import type { GifteeData } from "@/lib/types";

export function GifteeCard({ g }: { g: GifteeData }) {
  async function copy() {
    await navigator.clipboard.writeText(g.address);
    toast.success("Address copied");
  }

  return (
    <motion.div
      initial={{ opacity: 0, rotateY: 90 }}
      animate={{ opacity: 1, rotateY: 0 }}
      transition={{ type: "spring", duration: 0.9 }}
      className="flex flex-col gap-6"
    >
      <Card className="items-center gap-4 text-center">
        <p className="text-lg font-bold">You’re the Secret Santa of</p>
        <div className="font-display grid size-44 place-items-center overflow-hidden rounded-full border-2 border-black bg-gold text-6xl">
          {g.photo_v > 0 ? <img src={photoUrl(g.id, g.photo_v)} alt={g.name} className="size-full object-cover" /> : g.name[0]}
        </div>
        <h2 className="display display-md">{g.name}</h2>
        <Badge className="bg-mint">Budget ₹{g.budget.toLocaleString("en-IN")}</Badge>
      </Card>

      <section>
        <h2 className="mb-3 text-2xl font-bold">Their wish tags</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {g.wishes.map((w, i) => (
            <WishTag key={w.prompt} prompt={w.prompt} answer={w.answer} tone={i} />
          ))}
        </div>
      </section>

      <Card className="flex-row items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold text-black/70">Ship to</p>
          <p className="mt-1 font-bold whitespace-pre-line">{g.address}</p>
        </div>
        <Button variant="outline" size="icon" onClick={copy} aria-label="Copy address">
          <Copy />
        </Button>
      </Card>

      <p className="text-center text-lg font-bold">Shh. Don’t tell a soul.</p>
    </motion.div>
  );
}