export function WishTag({ prompt, answer }: { prompt: string; answer: string }) {
  return (
    <div className="relative rounded-xl border bg-card p-4 pl-9">
      <span className="absolute top-4 left-3 size-3 rounded-full bg-background ring-1 ring-border" />
      <p className="text-xs tracking-wide text-muted-foreground uppercase">{prompt}</p>
      <p className="mt-1 font-hand text-2xl leading-tight text-accent">{answer}</p>
    </div>
  );
}