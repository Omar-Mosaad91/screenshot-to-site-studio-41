/**
 * Centralized API client for the Coach AI FastAPI backend.
 *
 * The backend is NOT connected yet. Endpoint paths, request and response
 * shapes are intentionally left undefined — fill them in to match your
 * existing FastAPI routes. No secrets belong in this file.
 */
export const API_BASE_URL: string | undefined = import.meta.env["VITE_API_BASE_URL"] || undefined;

export const isBackendConnected = () => Boolean(API_BASE_URL);

export class ApiNotConnectedError extends Error {
  constructor() {
    super("Backend not connected. Set VITE_API_BASE_URL to enable live data.");
  }
}

/** Generic request helper. Pass the path of one of your real FastAPI endpoints. */
export async function apiRequest<T>(path: string, init?: RequestInit): Promise<T> {
  if (!API_BASE_URL) throw new ApiNotConnectedError();
  const res = await fetch(`${API_BASE_URL.replace(/\/$/, "")}${path}`, {
    ...init,
    headers: {
      ...(init?.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
      ...init?.headers,
    },
  });
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return res.json() as Promise<T>;
}

// TODO: add typed wrappers once your backend contracts are wired, e.g.
// export const sendCoachMessage = (body: YourSchema) => apiRequest<YourResponse>("/your/path", { method: "POST", body: JSON.stringify(body) });
