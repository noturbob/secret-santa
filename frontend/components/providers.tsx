"use client";

import { MotionConfig } from "motion/react";
import { SWRConfig } from "swr";
import { Toaster } from "@/components/ui/sonner";
import { fetcher } from "@/lib/api";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SWRConfig value={{ fetcher, shouldRetryOnError: false, revalidateOnFocus: false }}>
        {children}
        <Toaster theme="light" position="top-center" />
      </SWRConfig>
    </MotionConfig>
  );
}