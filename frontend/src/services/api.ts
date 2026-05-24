import { apiBaseUrl } from "../lib/config";

type ApiOptions = RequestInit & {
  skipJson?: boolean;
};

export async function apiRequest<T>(path: string, options: ApiOptions = {}): Promise<T> {
  const response = await fetch(`${apiBaseUrl}${path}`, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers
    },
    ...options
  });

  if (!response.ok) {
    const body = await response.json().catch(() => undefined);
    throw new Error(body?.error?.message ?? "Request failed.");
  }

  if (options.skipJson || response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}
