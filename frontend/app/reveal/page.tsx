"use client";

import { useState } from "react";
import Link from "next/link";
import useSWR from "swr";
import { GiftBox } from "@/components/gift-box";
import { GifteeCard } from "@/components/giftee-card";
import { NavBar } from "@/components/nav-bar";
import { buttonVariants } from "@/components/ui/button";
import type { Assignment } from "@/lib/types";

export default function RevealPage() {
  const { data } = useSWR<Assignment>("/me/assignment");
  const [opened, setOpened] = useState(false);

  return (
    <>
      <NavBar />
      <main className="relative z-10 mx-auto max-w-2xl px-4 py-8">
        {!data && <div className="h-72 animate-pulse rounded-2xl bg-card" />}

        {data && !data.drawn && (
          <div className="space-y-4 py-16 text-center">
            <p className="font-hand text-3xl text-accent">not quite yet…</p>
            <h1 className="text-3xl">The draw hasn’t happened</h1>
            <Link href="/waiting" className={buttonVariants({ variant: "secondary" })}>
              Back to the lobby
            </Link>
          </div>
        )}

        {data?.drawn && data.giftee && (opened ? <GifteeCard g={data.giftee} /> : <GiftBox onOpen={() => setOpened(true)} />)}
      </main>
    </>
  );
}