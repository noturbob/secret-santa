"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useSWRConfig } from "swr";
import { GiftSticker } from "@/components/stickers";
import { Button } from "@/components/ui/button";
import { useMe } from "@/hooks/use-me";
import { api } from "@/lib/api";
import { cn } from "@/lib/utils";

export function NavBar() {
  const { me } = useMe();
  const path = usePathname();
  const router = useRouter();
  const { mutate } = useSWRConfig();

  const links = [
    { href: "/profile", label: "Profile" },
    { href: "/waiting", label: "Lobby" },
    { href: "/reveal", label: "My giftee" },
    ...(me?.role === "admin" ? [{ href: "/admin", label: "Admin" }] : []),
  ];

  async function logout() {
    await api("/auth/logout", { method: "POST" }).catch(() => {});
    await mutate(() => true, undefined, { revalidate: false });
    router.replace("/login");
  }

  return (
    <header className="relative z-20">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-4">
        <Link
          href="/"
          aria-label="Home"
          className="grid size-12 shrink-0 place-items-center rounded-full border-2 border-black bg-white"
        >
          <GiftSticker className="size-8" />
        </Link>

        <nav className="flex flex-1 items-center justify-center gap-1.5 overflow-x-auto py-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "rounded-full border-2 border-black px-4 py-2 text-xs font-bold tracking-[0.03em] whitespace-nowrap",
                path === l.href ? "bg-gold" : "bg-white hover:bg-mist",
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          {me && <span className="hidden text-sm font-bold sm:inline">{me.name}</span>}
          <Button size="sm" onClick={logout}>
            Log out
          </Button>
        </div>
      </div>
    </header>
  );
}