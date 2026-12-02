"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import useSWR from "swr";
import { api, ApiError } from "@/lib/api";
import type { Me } from "@/lib/types";

export function useMe() {
  const router = useRouter();
  const { data, error, isLoading, mutate } = useSWR<Me>("/me");

  useEffect(() => {
    if (error instanceof ApiError && error.status === 401) {
      // clear a stale cookie first, otherwise the route guard bounces us back
      api("/auth/logout", { method: "POST" })
        .catch(() => {})
        .finally(() => router.replace("/login"));
    }
  }, [error, router]);

  return { me: data, isLoading, mutate };
}