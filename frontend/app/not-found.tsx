import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="relative z-10 grid min-h-dvh place-items-center px-4 text-center">
      <div className="space-y-4">
        <p className="font-hand text-3xl text-accent">Oh no, lost in the snow…</p>
        <h1 className="text-4xl">Page not found</h1>
        <Link href="/" className={buttonVariants()}>
          Back home
        </Link>
      </div>
    </main>
  );
}