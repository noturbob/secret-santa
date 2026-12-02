"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import useSWR from "swr";
import { toast } from "sonner";
import { PageShell } from "@/components/page-shell";
import { Ribbon } from "@/components/ribbon";
import { Roulette } from "@/components/roulette";
import { BaubleSticker } from "@/components/stickers";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";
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
      <PageShell tone="gray">
        <div className="mx-auto h-64 max-w-2xl animate-pulse rounded-[30px] border-2 border-black bg-white" />
      </PageShell>
    );
  }

  const ready = status.users.filter((u) => u.complete).length;
  const waiting = status.users.length - ready;

  async function runDraw() {
    setConfirming(false);
    setSpinning(true);
    try {
      // let the roulette spin for a moment even if the server answers instantly
      await Promise.all([api("/admin/draw", { method: "POST" }), new Promise((r) => setTimeout(r, 3500))]);
      await mutate();
      toast.success("Everyone has a Secret Santa");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "The draw failed");
    } finally {
      setSpinning(false);
    }
  }

  return (
    <PageShell tone="gray">
      <section className="relative isolate">
        <Ribbon tone="mint" shape="wave" className="absolute inset-x-0 top-0 -z-10 h-[280px] w-full sm:h-[360px]" />
        <BaubleSticker className="absolute top-2 right-[6%] size-16 rotate-12 sm:size-24" />
        <div className="mx-auto max-w-6xl px-4 pt-6 pb-10 text-center">
          <h1 className="display display-lg">
            The
            <br />
            draw
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-2xl px-4 pb-20">
        <Card className="gap-6">
          <CardHeader className="text-center">
            <CardDescription className="text-base">
              Pairings are sealed on the server. This page never shows who got whom.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-6">
            <Roulette names={status.users.map((u) => u.name)} spinning={spinning} done={status.draw_done} />

            <ul className="flex flex-col gap-2">
              {status.users.map((u) => (
                <li
                  key={u.id}
                  className="flex items-center justify-between rounded-full border-2 border-black bg-white py-2 pr-2 pl-5"
                >
                  <span className="font-bold">{u.name}</span>
                  <Badge className={u.complete ? "bg-mint" : "bg-white"}>{u.complete ? "Ready" : "Not done yet"}</Badge>
                </li>
              ))}
            </ul>

            <div className="text-center">
              {status.draw_done ? (
                <p className="rounded-full border-2 border-black bg-mint px-5 py-3 font-bold">
                  The draw is done. Everyone can open their gift.
                </p>
              ) : (
                <Button size="lg" disabled={waiting > 0 || spinning} onClick={() => setConfirming(true)}>
                  {waiting > 0 ? `Waiting on ${waiting} profile${waiting === 1 ? "" : "s"}` : "Spin the roulette"}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </section>

      <Dialog open={confirming} onOpenChange={setConfirming}>
        <DialogContent className="rounded-[30px] border-2 border-black bg-white p-6 shadow-none ring-0">
          <DialogHeader>
            <DialogTitle>Run the draw now?</DialogTitle>
            <DialogDescription>This can only happen once and can’t be undone.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirming(false)}>
              Not yet
            </Button>
            <Button onClick={runDraw}>Run the draw</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PageShell>
  );
}