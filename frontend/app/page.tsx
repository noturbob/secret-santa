"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Gift } from "lucide-react";
import useSWR from "swr";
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
    <main className="relative z-10 grid min-h-dvh place-items-center">
      <Gift className="size-10 animate-pulse text-accent" />
    </main>
  );
}