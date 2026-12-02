"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import useSWR from "swr";
import { OrnamentTree } from "@/components/ornament-tree";
import { PageShell } from "@/components/page-shell";
import { Ribbon } from "@/components/ribbon";
import { StarSticker } from "@/components/stickers";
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
    <PageShell>
      <section className="relative isolate">
        <Ribbon tone="red" shape="loop" className="absolute inset-x-0 top-0 -z-10 h-[300px] w-full sm:h-[380px]" />
        <StarSticker className="absolute top-2 right-[6%] size-16 rotate-12 sm:size-24" />
        <div className="mx-auto max-w-6xl px-4 pt-6 pb-10 text-center">
          <h1 className="display display-lg">
            Almost
            <br />
            time
          </h1>
          <p className="mx-auto mt-8 max-w-md text-xl leading-tight font-bold">
            {ready} of {total} profiles are done. Bobby spins the roulette when everyone is ready.
          </p>
        </div>
      </section>

      <section className="mx-auto flex max-w-2xl flex-col items-center gap-8 px-4 pb-20">
        {status ? (
          <OrnamentTree users={status.users} />
        ) : (
          <div className="h-72 w-72 animate-pulse rounded-[30px] border-2 border-black bg-white" />
        )}
        {me && !me.profile_complete && (
          <Link href="/profile" className={buttonVariants({ size: "lg" })}>
            Finish my profile
          </Link>
        )}
      </section>
    </PageShell>
  );
}