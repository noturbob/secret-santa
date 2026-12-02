"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import useSWR from "swr";
import { PageShell } from "@/components/page-shell";
import { GiftSticker } from "@/components/stickers";
import { useMe } from "@/hooks/use-me";
import type { Status } from "@/lib/types";

export default function Home() {
  const router = useRouter();
  const { me } = useMe();
  const { data: status } = useSWR<Status>(me ? "/status" : null);

  useEffect(() => {
    if (!me || !status) return;
    router.replace(!me.profile_complete ? "/profile" : status.draw_done ? "/reveal" : "/waiting");
  }, [me, status, router]);

  return (
    <PageShell nav={false}>
      <div className="grid min-h-[60dvh] place-items-center">
        <GiftSticker className="size-28 animate-pulse" />
      </div>
    </PageShell>
  );
}