export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

export async function api<T = unknown>(path: string, init: RequestInit = {}): Promise<T> {
  const headers: Record<string, string> = {
    ...(typeof init.body === "string" ? { "Content-Type": "application/json" } : {}),
    ...(init.headers as Record<string, string> | undefined),
  };
  const res = await fetch(`/api${path}`, { credentials: "same-origin", ...init, headers });
  if (!res.ok) {
    let message = res.statusText || "Request failed";
    try {
      message = (await res.json()).error ?? message;
    } catch {}
    throw new ApiError(res.status, message);
  }
  return res.json() as Promise<T>;
}

export const fetcher = (path: string) => api(path);

export const photoUrl = (id: number, v: number) => `/api/photos/${id}?v=${v}`;