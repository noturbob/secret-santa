"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import useSWR from "swr";
import { NavBar } from "@/components/nav-bar";
import { OrnamentTree } from "@/components/ornament-tree";
import { buttonVariants } from "@/components/ui/button";
import { useMe } from "@/hooks/use-me";
import type { Status } from "@/lib/types";

export default function WaitingPage() {
  const router = useRouter();
  const { me } = useMe();
  const { data: status } = useSWR<Status>("/status", { refreshInterval: 10000 });

  useEffect(() => {
    if (status?.draw_done) router.replace("/reveal");
  }, [status, router]);

  const ready = status?.users.filter((u) => u.complete).length ?? 0;
  const total = status?.users.length ?? 0;

  return (
    <>
      <NavBar />
      <main className="relative z-10 mx-auto flex max-w-2xl flex-col items-center gap-6 px-4 py-10 text-center">
        <p className="font-hand text-2xl text-accent">the tree is lighting up…</p>
        <h1 className="text-4xl">Waiting for the draw</h1>
        <p className="text-muted-foreground">
          {ready} of {total} profiles are ready. Once everyone is done, Bobby will spin the roulette.
        </p>
        {status ? (
          <OrnamentTree users={status.users} />
        ) : (
          <div className="h-72 w-64 animate-pulse rounded-2xl bg-card" />
        )}
        {me && !me.profile_complete && (
          <Link href="/profile" className={buttonVariants()}>
            Finish my profile
          </Link>
        )}
      </main>
    </>
  );
}