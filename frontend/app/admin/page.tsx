"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import useSWR from "swr";
import { toast } from "sonner";
import { NavBar } from "@/components/nav-bar";
import { Roulette } from "@/components/roulette";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useMe } from "@/hooks/use-me";
import { api } from "@/lib/api";
import type { Status } from "@/lib/types";

export default function AdminPage() {
  const router = useRouter();
  const { me } = useMe();
  const { data: status, mutate } = useSWR<Status>("/status", { refreshInterval: 8000 });
  const [confirming, setConfirming] = useState(false);
  const [spinning, setSpinning] = useState(false);

  useEffect(() => {
    if (me && me.role !== "admin") router.replace("/");
  }, [me, router]);

  if (!me || !status) {
    return (
      <>
        <NavBar />
        <main className="relative z-10 mx-auto max-w-2xl px-4 py-10">
          <div className="h-64 animate-pulse rounded-2xl bg-card" />
        </main>
      </>
    );
  }

  const allReady = status.users.every((u) => u.complete);
  const ready = status.users.filter((u) => u.complete).length;

  async function runDraw() {
    setConfirming(false);
    setSpinning(true);
    try {
      // let the roulette spin for a moment even if the server answers instantly
      await Promise.all([api("/admin/draw", { method: "POST" }), new Promise((r) => setTimeout(r, 3500))]);
      await mutate();
      toast.success("Everyone has a Secret Santa 🎁");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "The draw failed");
    } finally {
      setSpinning(false);
    }
  }

  return (
    <>
      <NavBar />
      <main className="relative z-10 mx-auto max-w-2xl space-y-6 px-4 py-10">
        <Card className="glow-gold">
          <CardHeader className="text-center">
            <p className="font-hand text-2xl text-accent">the big moment</p>
            <CardTitle className="text-3xl">The Draw</CardTitle>
            <CardDescription>
              Pairings are sealed server-side. This page never shows who got whom.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <Roulette names={status.users.map((u) => u.name)} spinning={spinning} done={status.draw_done} />
            <ul className="space-y-2">
              {status.users.map((u) => (
                <li key={u.id} className="flex items-center justify-between rounded-lg border bg-muted/40 px-4 py-2">
                  <span>{u.name}</span>
                  <Badge variant={u.complete ? "default" : "secondary"}>{u.complete ? "Ready" : "Not done yet"}</Badge>
                </li>
              ))}
            </ul>
            <div className="text-center">
              {status.draw_done ? (
                <p className="font-hand text-2xl text-pine">The draw is done. Everyone can open their gift.</p>
              ) : (
                <Button size="lg" disabled={!allReady || spinning} onClick={() => setConfirming(true)}>
                  {allReady ? "Spin the roulette" : `Waiting on ${status.users.length - ready} profile(s)`}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        <Dialog open={confirming} onOpenChange={setConfirming}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Run the draw now?</DialogTitle>
              <DialogDescription>This can only be done once, and it can’t be undone.</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="ghost" onClick={() => setConfirming(false)}>
                Not yet
              </Button>
              <Button onClick={runDraw}>Do it</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </main>
    </>
  );
}