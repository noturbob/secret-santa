import { Marquee } from "@/components/marquee";
import { NavBar } from "@/components/nav-bar";
import { cn } from "@/lib/utils";

const TONES = {
  sky: "bg-sky-wash",
  white: "bg-white",
  gray: "bg-concrete",
  lavender: "bg-lavender",
  mint: "bg-mint",
} as const;

export function PageShell({
  children,
  tone = "sky",
  nav = true,
}: {
  children: React.ReactNode;
  tone?: keyof typeof TONES;
  nav?: boolean;
}) {
  return (
    <div className={cn("flex min-h-dvh flex-col transition-colors duration-500", TONES[tone])}>
      <Marquee />
      {nav && <NavBar />}
      <main className="relative flex-1 overflow-x-clip">{children}</main>
    </div>
  );
}