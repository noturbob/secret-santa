"use client";

import { useState } from "react";
import Link from "next/link";
import useSWR from "swr";
import { GiftBox } from "@/components/gift-box";
import { GifteeCard } from "@/components/giftee-card";
import { PageShell } from "@/components/page-shell";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Assignment } from "@/lib/types";

export default function RevealPage() {
  const { data } = useSWR<Assignment>("/me/assignment");
  const [opened, setOpened] = useState(false);
  const revealed = Boolean(data?.drawn && data.giftee && opened);

  return (
    <PageShell tone={revealed ? "lavender" : "sky"}>
      <div className="mx-auto max-w-2xl px-4 py-8 pb-20">
        {!data && <div className="h-72 animate-pulse rounded-[30px] border-2 border-black bg-white" />}

        {data && !data.drawn && (
          <Card className="items-center gap-5 py-12 text-center">
            <h1 className="display display-md">Not yet</h1>
            <p className="text-lg font-bold">The draw hasn’t happened.</p>
            <Link href="/waiting" className={buttonVariants({ variant: "outline" })}>
              Back to the lobby
            </Link>
          </Card>
        )}

        {data?.drawn && data.giftee && (opened ? <GifteeCard g={data.giftee} /> : <GiftBox onOpen={() => setOpened(true)} />)}
      </div>
    </PageShell>
  );
}