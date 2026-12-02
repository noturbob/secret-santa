"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Gift } from "lucide-react";
import { useSWRConfig } from "swr";
import { toast } from "sonner";
import { AvatarPicker } from "@/components/avatar-picker";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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
    if (!name) return toast.error("Tap your name first");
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
    <main className="relative z-10 grid min-h-dvh place-items-center px-4 py-10">
      <Card className="glow-gold w-full max-w-xl">
        <CardHeader className="items-center text-center">
          <Gift className="size-8 text-accent" />
          <CardTitle className="text-3xl">Secret Santa</CardTitle>
          <CardDescription className="font-hand text-xl text-accent">who are you, mysterious friend?</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={submit} className="space-y-6">
            <AvatarPicker value={name} onChange={setName} />
            <Input
              type="password"
              placeholder="Your password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Button type="submit" className="w-full" disabled={busy || !name || !password}>
              {busy ? "Opening the door…" : "Come on in"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}