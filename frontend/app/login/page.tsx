"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSWRConfig } from "swr";
import { toast } from "sonner";
import { AvatarPicker } from "@/components/avatar-picker";
import { PageShell } from "@/components/page-shell";
import { Ribbon } from "@/components/ribbon";
import { CandyCaneSticker, GiftSticker, TreeSticker } from "@/components/stickers";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api";
import type { Me } from "@/lib/types";

export default function LoginPage() {
  const router = useRouter();
  const { mutate } = useSWRConfig();
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name) return toast.error("Pick your name first");
    setBusy(true);
    try {
      const me = await api<Me>("/auth/login", { method: "POST", body: JSON.stringify({ name, password }) });
      await mutate("/me", me, { revalidate: false });
      router.replace("/");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Login failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <PageShell nav={false}>
      <section className="relative isolate">
        <Ribbon tone="blue" shape="wave" className="absolute inset-x-0 top-6 -z-10 h-[300px] w-full sm:h-[420px]" />
        <GiftSticker className="absolute top-4 left-[2%] size-20 -rotate-12 sm:top-10 sm:size-32" />
        <TreeSticker className="absolute top-24 right-[2%] size-20 rotate-6 sm:size-36" />
        <CandyCaneSticker className="absolute right-[14%] bottom-0 size-16 -rotate-12 sm:size-24" />

        <div className="mx-auto max-w-6xl px-4 pt-14 pb-10 text-center">
          <h1 className="display display-xl">
            Secret
            <br />
            Santa
          </h1>
          <p className="mx-auto mt-8 max-w-md text-2xl leading-tight font-bold">
            Six friends, one draw. Pick your name to get in.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-xl px-4 pb-20">
        <Card>
          <form onSubmit={submit} className="flex flex-col gap-6">
            <fieldset className="border-0 p-0">
              <legend className="mb-4 text-xl font-bold">Choose your name</legend>
              <AvatarPicker value={name} onChange={setName} />
            </fieldset>
            <Input
              type="password"
              aria-label="Password"
              placeholder="Your password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Button type="submit" size="lg" disabled={busy || !name || !password}>
              {busy ? "Opening the door…" : "Come in"}
            </Button>
          </form>
        </Card>
      </section>
    </PageShell>
  );
}