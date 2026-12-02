"use client";

import { SWRConfig } from "swr";
import { Snow } from "@/components/snow";
import { Toaster } from "@/components/ui/sonner";
import { fetcher } from "@/lib/api";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SWRConfig value={{ fetcher, shouldRetryOnError: false, revalidateOnFocus: false }}>
      <Snow />
      {children}
      <Toaster theme="dark" position="top-center" />
    </SWRConfig>
  );
}