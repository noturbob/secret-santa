import { cn } from "@/lib/utils";

const TONES = ["bg-lavender", "bg-mint", "bg-gold", "bg-electric", "bg-white"];

export function WishTag({ prompt, answer, tone }: { prompt: string; answer: string; tone: number }) {
  return (
    <div className={cn("relative rounded-[20px] border-2 border-black p-4 pl-12", TONES[tone % TONES.length])}>
      <span className="absolute top-4 left-4 size-4 rounded-full border-2 border-black bg-lavender" />
      <p className="text-xs font-bold text-black/70">{prompt}</p>
      <p className="mt-1 text-xl leading-snug font-bold">{answer}</p>
    </div>
  );
}