"use client";
/* eslint-disable @next/next/no-img-element */

import { Copy } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { WishTag } from "@/components/wish-tag";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
      className="space-y-6"
    >
      <Card className="glow-gold overflow-hidden">
        <CardHeader className="items-center text-center">
          <p className="font-hand text-2xl text-accent">you are the Secret Santa of</p>
          <div className="grid size-40 place-items-center overflow-hidden rounded-full border-2 border-accent bg-muted font-display text-5xl">
            {g.photo_v > 0 ? (
              <img src={photoUrl(g.id, g.photo_v)} alt={g.name} className="size-full object-cover" />
            ) : (
              g.name[0]
            )}
          </div>
          <CardTitle className="text-4xl">{g.name}</CardTitle>
          <Badge>Budget ₹{g.budget.toLocaleString("en-IN")}</Badge>
        </CardHeader>
      </Card>

      <section className="space-y-3">
        <h2 className="text-2xl">Their wish tags</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {g.wishes.map((w) => (
            <WishTag key={w.prompt} prompt={w.prompt} answer={w.answer} />
          ))}
        </div>
      </section>

      <Card>
        <CardContent className="flex items-start justify-between gap-4 pt-6">
          <div>
            <p className="text-xs tracking-wide text-muted-foreground uppercase">Ship to</p>
            <p className="mt-1 whitespace-pre-line">{g.address}</p>
          </div>
          <Button variant="secondary" size="icon" onClick={copy} aria-label="Copy address">
            <Copy className="size-4" />
          </Button>
        </CardContent>
      </Card>
      <p className="text-center font-hand text-xl text-muted-foreground">Shh. Don’t tell a soul. 🤫</p>
    </motion.div>
  );
}