import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { SnowflakeSticker } from "@/components/stickers";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <PageShell nav={false}>
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-8 px-4 py-20 text-center">
        <SnowflakeSticker className="size-28 rotate-12" />
        <h1 className="display display-lg">
          Lost
          <br />
          in the
          <br />
          snow
        </h1>
        <p className="text-xl font-bold">That page doesn’t exist.</p>
        <Link href="/" className={buttonVariants({ size: "lg" })}>
          Back home
        </Link>
      </div>
    </PageShell>
  );
}