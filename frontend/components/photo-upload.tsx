"use client";
/* eslint-disable @next/next/no-img-element */

import { useRef, useState } from "react";
import { Camera } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useMe } from "@/hooks/use-me";
import { api, photoUrl } from "@/lib/api";
import { squareWebp } from "@/lib/image";

export function PhotoUpload() {
  const { me, mutate } = useMe();
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      const blob = await squareWebp(file);
      setPreview(URL.createObjectURL(blob));
      await api("/me/photo", { method: "PUT", body: blob, headers: { "Content-Type": blob.type } });
      await mutate();
      toast.success("Photo saved");
    } catch {
      toast.error("Couldn't upload that photo. Try another one.");
    } finally {
      setBusy(false);
    }
  }

  const src = preview ?? (me?.has_photo ? photoUrl(me.id, me.photo_v) : null);

  return (
    <Card className="glow-gold">
      <CardHeader className="items-center text-center">
        <p className="font-hand text-xl text-accent">Let’s start with your face</p>
        <CardTitle className="text-2xl">Add a photo</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-5">
        <div className="grid size-44 place-items-center overflow-hidden rounded-full border-2 border-dashed border-accent/60 bg-muted">
          {src ? (
            <img src={src} alt="Your photo" className="size-full object-cover" />
          ) : (
            <Camera className="size-10 text-muted-foreground" />
          )}
        </div>
        <input ref={inputRef} type="file" accept="image/*" hidden onChange={onFile} />
        <Button type="button" variant="secondary" disabled={busy} onClick={() => inputRef.current?.click()}>
          {busy ? "Uploading…" : src ? "Change photo" : "Choose a photo"}
        </Button>
      </CardContent>
    </Card>
  );
}