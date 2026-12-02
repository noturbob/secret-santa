"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Gift, LogOut } from "lucide-react";
import { useSWRConfig } from "swr";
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
    <header className="relative z-10 border-b bg-background/60 backdrop-blur">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-display text-lg">
          <Gift className="size-5 text-accent" /> Secret Santa
        </Link>
        <nav className="flex flex-1 items-center justify-center gap-1 overflow-x-auto">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "rounded-full px-3 py-1 text-sm whitespace-nowrap transition-colors",
                path === l.href ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          {me && <span className="hidden text-sm text-muted-foreground sm:inline">{me.name}</span>}
          <Button variant="ghost" size="icon" onClick={logout} aria-label="Log out">
            <LogOut className="size-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}