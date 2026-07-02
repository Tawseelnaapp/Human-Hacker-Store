import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      queryFn: async ({ queryKey }) => apiFetch(queryKey.join("")),
      retry: false,
      refetchOnWindowFocus: false,
      staleTime: 30_000,
    },
  },
});

export async function apiFetch<T = unknown>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    credentials: "include",
    headers: options?.body ? { "Content-Type": "application/json" } : undefined,
    ...options,
  });
  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const body = await res.json();
      if (body?.error) message = body.error;
    } catch {
      // non-JSON error body
    }
    const err = new Error(message) as Error & { status: number };
    err.status = res.status;
    throw err;
  }
  return res.json();
}

export const apiPost = <T = unknown>(url: string, body?: unknown) =>
  apiFetch<T>(url, { method: "POST", body: body === undefined ? undefined : JSON.stringify(body) });
export const apiPut = <T = unknown>(url: string, body: unknown) =>
  apiFetch<T>(url, { method: "PUT", body: JSON.stringify(body) });
export const apiDelete = <T = unknown>(url: string) => apiFetch<T>(url, { method: "DELETE" });
